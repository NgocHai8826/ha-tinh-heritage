"use client";

import { useEffect } from "react";

const FIVE_MINUTES_MS = 5 * 60 * 1000;

export function AutoSyncManager() {
  useEffect(() => {
    let active = true;

    async function triggerAutoSync() {
      try {
        const res = await fetch("/api/heritage/auto-sync", {
          method: "POST",
          cache: "no-store",
        });
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          ok?: boolean;
          synced?: boolean;
          totalItems?: number;
          totalSongs?: number;
        };
        if (data.ok && data.synced) {
          window.dispatchEvent(
            new CustomEvent("heritage:updated", {
              detail: { totalItems: data.totalItems },
            })
          );
          window.dispatchEvent(
            new CustomEvent("vigiam:updated", {
              detail: { totalSongs: data.totalSongs },
            })
          );
        }
      } catch {
        // Bỏ qua lỗi mạng tạm thời ở luồng nền
      }
    }

    // Kiểm tra sau khi mở trang 1.5s, sau đó tự đồng bộ lại mỗi 5 phút
    const initialTimer = setTimeout(() => {
      void triggerAutoSync();
    }, 1500);

    const intervalId = setInterval(() => {
      void triggerAutoSync();
    }, FIVE_MINUTES_MS);

    return () => {
      active = false;
      clearTimeout(initialTimer);
      clearInterval(intervalId);
    };
  }, []);

  return null;
}
