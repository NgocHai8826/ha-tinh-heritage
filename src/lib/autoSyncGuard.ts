import connectDB from "@/lib/mongodb";
import SyncState from "@/models/SyncState";

export const FIVE_MINUTES_MS = 5 * 60 * 1000;
const LOCK_DURATION_MS = 45 * 1000;
const SYNC_KEY = "heritage_auto_sync";

export async function tryClaimFiveMinuteSyncSlot(): Promise<{
  claimed: boolean;
  nextSyncInSeconds: number;
}> {
  await connectDB();

  const now = new Date();
  const fiveMinutesAgo = new Date(now.getTime() - FIVE_MINUTES_MS);
  const lockExpiry = new Date(now.getTime() + LOCK_DURATION_MS);

  // Tạo bản ghi mốc sync nếu chưa tồn tại (trạng thái sẵn sàng chạy ngay lần đầu)
  await SyncState.updateOne(
    { key: SYNC_KEY },
    {
      $setOnInsert: {
        key: SYNC_KEY,
        lastRunAt: new Date(0),
        lockedUntil: new Date(0),
      },
    },
    { upsert: true }
  );

  // Chiếm quyền chạy nguyên tử (atomic) nếu đã qua 5 phút và không có instance khác đang chạy
  const claimedDoc = await SyncState.findOneAndUpdate(
    {
      key: SYNC_KEY,
      lastRunAt: { $lte: fiveMinutesAgo },
      lockedUntil: { $lte: now },
    },
    {
      $set: {
        lockedUntil: lockExpiry,
      },
    },
    { new: true }
  );

  if (claimedDoc) {
    return { claimed: true, nextSyncInSeconds: 0 };
  }

  const current = await SyncState.findOne({ key: SYNC_KEY }).lean();
  const elapsed = current ? now.getTime() - current.lastRunAt.getTime() : 0;
  const remainingMs = Math.max(0, FIVE_MINUTES_MS - elapsed);

  return {
    claimed: false,
    nextSyncInSeconds: Math.ceil(remainingMs / 1000),
  };
}

export async function markSyncCompleted(): Promise<void> {
  await connectDB();
  const now = new Date();
  await SyncState.updateOne(
    { key: SYNC_KEY },
    {
      $set: {
        lastRunAt: now,
        lockedUntil: now,
      },
    },
    { upsert: true }
  );
}

export async function releaseSyncLockOnly(): Promise<void> {
  await connectDB();
  await SyncState.updateOne(
    { key: SYNC_KEY },
    {
      $set: {
        lockedUntil: new Date(0),
      },
    }
  );
}
