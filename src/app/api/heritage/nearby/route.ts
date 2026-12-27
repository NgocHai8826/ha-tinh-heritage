import { NextRequest, NextResponse } from "next/server";
import { ensureDatabaseSeeded } from "@/lib/seed";
import { serializePublicHeritageImages } from "@/lib/imageLicense";
import HeritageItem, { type IHeritageItem } from "@/models/HeritageItem";

export const dynamic = "force-dynamic";

function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 100) / 100;
}

export async function GET(req: NextRequest) {
  try {
    await ensureDatabaseSeeded();

    const latParam = Number(req.nextUrl.searchParams.get("lat") ?? "18.3428");
    const lngParam = Number(req.nextUrl.searchParams.get("lng") ?? "105.9014");
    const maxKm = Number(req.nextUrl.searchParams.get("maxKm") ?? "150");

    if (
      !Number.isFinite(latParam) ||
      !Number.isFinite(lngParam) ||
      latParam < -90 ||
      latParam > 90 ||
      lngParam < -180 ||
      lngParam > 180
    ) {
      return NextResponse.json(
        { ok: false, error: "Tọa độ GPS không hợp lệ." },
        { status: 400 }
      );
    }

    try {
      let geoResults = await HeritageItem.aggregate<
        IHeritageItem & { distanceMeters: number }
      >([
        {
          $geoNear: {
            near: { type: "Point", coordinates: [lngParam, latParam] },
            distanceField: "distanceMeters",
            maxDistance: Math.max(maxKm, 10) * 1000,
            spherical: true,
          },
        },
        { $limit: 100 },
      ]);

      // Nếu người dùng ở ngoài bán kính (vd: Nha Trang, Hà Nội, TP.HCM), vẫn trả toàn bộ di sản sắp theo khoảng cách
      if (geoResults.length === 0) {
        geoResults = await HeritageItem.aggregate<
          IHeritageItem & { distanceMeters: number }
        >([
          {
            $geoNear: {
              near: { type: "Point", coordinates: [lngParam, latParam] },
              distanceField: "distanceMeters",
              spherical: true,
            },
          },
          { $limit: 100 },
        ]);
      }

      return NextResponse.json({
        ok: true,
        origin: { lat: latParam, lng: lngParam },
        method: "mongodb-2dsphere",
        items: geoResults.map((doc) => {
          const publicImg = serializePublicHeritageImages(doc);
          return {
            ...doc,
            _id: String(doc._id),
            imageUrl: publicImg.imageUrl,
            imageAttribution: publicImg.imageAttribution,
            gallery: publicImg.gallery,
            distanceKm: Math.round((doc.distanceMeters / 1000) * 100) / 100,
          };
        }),
      });
    } catch {
      // Haversine fallback nếu index 2dsphere đang khởi tạo
      const allItems = await HeritageItem.find({}).lean();
      const sorted = allItems
        .map((doc) => {
          const [docLng, docLat] = doc.location.coordinates;
          const publicImg = serializePublicHeritageImages(doc);
          return {
            ...doc,
            _id: String(doc._id),
            imageUrl: publicImg.imageUrl,
            imageAttribution: publicImg.imageAttribution,
            gallery: publicImg.gallery,
            distanceKm: haversineKm(latParam, lngParam, docLat, docLng),
          };
        })
        .sort((a, b) => a.distanceKm - b.distanceKm);

      return NextResponse.json({
        ok: true,
        origin: { lat: latParam, lng: lngParam },
        method: "haversine-fallback",
        items: sorted,
      });
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Lỗi tìm kiếm di sản lân cận.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
