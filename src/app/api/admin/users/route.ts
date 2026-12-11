import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { isConfiguredAdminEmail } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await connectDB();
    const users = await User.find({})
      .select("name email role isVerified totalPoints quizzesCompleted createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      ok: true,
      users: users.map((u) => ({
        _id: String(u._id),
        name: u.name,
        email: u.email,
        role: isConfiguredAdminEmail(u.email) ? "admin" : u.role,
        isVerified: Boolean(u.isVerified),
        totalPoints: u.totalPoints ?? 0,
        quizzesCompleted: u.quizzesCompleted ?? 0,
        isConfiguredAdmin: isConfiguredAdminEmail(u.email),
        isSelf: String(u._id) === auth.session.userId,
        createdAt: u.createdAt,
      })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tải danh sách người dùng.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireAdmin();
    if (auth.response) return auth.response;

    await connectDB();
    const body = (await req.json()) as {
      userId?: string;
      role?: "user" | "admin";
      isVerified?: boolean;
    };
    const userId = String(body.userId || "").trim();
    if (!userId) {
      return NextResponse.json(
        { ok: false, error: "Thiếu mã người dùng." },
        { status: 400 }
      );
    }

    const target = await User.findById(userId);
    if (!target) {
      return NextResponse.json(
        { ok: false, error: "Không tìm thấy tài khoản." },
        { status: 404 }
      );
    }

    if (body.role !== undefined) {
      if (body.role !== "user" && body.role !== "admin") {
        return NextResponse.json(
          { ok: false, error: "Vai trò không hợp lệ." },
          { status: 400 }
        );
      }
      if (body.role === "user" && String(target._id) === auth.session.userId) {
        return NextResponse.json(
          { ok: false, error: "Không thể tự hạ quyền quản trị của chính mình." },
          { status: 400 }
        );
      }
      if (body.role === "user" && isConfiguredAdminEmail(target.email)) {
        return NextResponse.json(
          {
            ok: false,
            error: "Không thể gỡ quyền admin của tài khoản cấu hình trong ADMIN_EMAILS.",
          },
          { status: 400 }
        );
      }
      target.role = body.role;
    }

    if (typeof body.isVerified === "boolean") {
      if (!body.isVerified && String(target._id) === auth.session.userId) {
        return NextResponse.json(
          { ok: false, error: "Không thể hủy xác thực tài khoản đang đăng nhập." },
          { status: 400 }
        );
      }
      target.isVerified = body.isVerified;
    }

    await target.save();
    return NextResponse.json({
      ok: true,
      message: `Đã cập nhật tài khoản ${target.email}.`,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi cập nhật người dùng.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
