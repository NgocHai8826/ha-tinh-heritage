import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import MediaAsset from "@/models/MediaAsset";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Media ID không hợp lệ." }, { status: 400 });
    }

    await connectDB();
    const asset = await MediaAsset.findById(id).lean();
    if (!asset || !asset.data) {
      return NextResponse.json({ error: "Không tìm thấy tệp ảnh." }, { status: 404 });
    }

    const bytes = Buffer.isBuffer(asset.data)
      ? new Uint8Array(asset.data)
      : new Uint8Array(Buffer.from(asset.data as ArrayBufferLike));

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": asset.contentType || "image/jpeg",
        "Content-Length": String(bytes.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Lỗi tải ảnh." }, { status: 500 });
  }
}
