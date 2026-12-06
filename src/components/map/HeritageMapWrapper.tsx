"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  LocateFixed,
  Navigation,
  MapPin,
  Route,
  ExternalLink,
  Compass,
  Loader2,
} from "lucide-react";
import type {
  MapHeritageNode,
  MapRouteInfo,
} from "@/components/map/HeritageMapClient";

const DynamicHeritageMap = dynamic(
  () => import("@/components/map/HeritageMapClient"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] w-full items-center justify-center rounded-2xl border border-[#E2D3B8] bg-[#F4ECE0] text-sm text-[#6E2215] lg:h-[620px]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#8B2E1E]" />
        Đang tải Bản đồ Di sản Hà Tĩnh (OpenStreetMap)...
      </div>
    ),
  }
);

const DEFAULT_HA_TINH_CITY = {
  lat: 18.3428,
  lng: 105.9014,
  label: "Trung tâm TP. Hà Tĩnh (Vị trí mẫu)",
};

export function HeritageMapWrapper() {
  const searchParams = useSearchParams();
  const focusSlug = searchParams.get("focus");

  const [userLocation, setUserLocation] = useState(DEFAULT_HA_TINH_CITY);
  const [items, setItems] = useState<MapHeritageNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [routeInfo, setRouteInfo] = useState<MapRouteInfo | null>(null);
  const [loadingNearby, setLoadingNearby] = useState(true);
  const [routingLoading, setRoutingLoading] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<string>(
    "Đang dùng vị trí trung tâm TP. Hà Tĩnh. Bạn có thể bật GPS thực tế."
  );

  useEffect(() => {
    let active = true;
    fetch(
      `/api/heritage/nearby?lat=${userLocation.lat}&lng=${userLocation.lng}&maxKm=300`,
      { cache: "no-store" }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: MapHeritageNode[] } | null) => {
        if (!active || !data) return;
        const list = data.items ?? [];
        setItems(list);
        if (focusSlug) {
          const found = list.find((i) => i.slug === focusSlug);
          if (found) setSelectedId(found._id);
        } else if (list.length > 0) {
          setSelectedId((prev) => prev ?? list[0]._id);
        }
      })
      .finally(() => {
        if (active) setLoadingNearby(false);
      });
    return () => {
      active = false;
    };
  }, [focusSlug, userLocation.lat, userLocation.lng]);

  function handleDetectGps() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsStatus(
        "Trình duyệt không hỗ trợ Geolocation. Đang dùng vị trí mẫu TP. Hà Tĩnh."
      );
      return;
    }

    setGpsStatus("Đang lấy tọa độ GPS thực tế của bạn...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLoc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: "Vị trí GPS thực tế của bạn",
        };
        setUserLocation(nextLoc);
        setRouteInfo(null);
        setGpsStatus(
          `Đã định vị GPS thành công (${nextLoc.lat.toFixed(4)}, ${nextLoc.lng.toFixed(4)}).`
        );
      },
      () => {
        setUserLocation(DEFAULT_HA_TINH_CITY);
        setGpsStatus(
          "Không thể truy cập GPS (hoặc bạn đã từ chối). Đang dùng vị trí mẫu tại TP. Hà Tĩnh."
        );
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function handleUseMockHaTinh() {
    setUserLocation(DEFAULT_HA_TINH_CITY);
    setRouteInfo(null);
    setGpsStatus("Đã chuyển về vị trí giả lập tại TP. Hà Tĩnh (18.3428, 105.9014).");
  }

  function handlePickLocationOnMap(lat: number, lng: number) {
    setUserLocation({
      lat,
      lng,
      label: "Vị trí bạn đã chọn trên bản đồ",
    });
    setRouteInfo(null);
    setGpsStatus(
      `Đã đặt vị trí xuất phát tại (${lat.toFixed(4)}, ${lng.toFixed(4)}) và tính lại khoảng cách.`
    );
  }

  async function handleDrawOsrmRoute(target: MapHeritageNode) {
    setSelectedId(target._id);
    setRoutingLoading(true);
    const [destLng, destLat] = target.location.coordinates;

    try {
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${userLocation.lng},${userLocation.lat};${destLng},${destLat}?overview=full&geometries=geojson`;
      const res = await fetch(osrmUrl, { signal: AbortSignal.timeout(5500) });
      if (!res.ok) throw new Error("OSRM error");

      const data = (await res.json()) as {
        routes?: Array<{
          distance: number;
          duration: number;
          geometry: { coordinates: [number, number][] };
        }>;
      };

      const route = data.routes?.[0];
      if (route?.geometry?.coordinates?.length) {
        // OSRM trả về [lng, lat] -> Leaflet Polyline cần [lat, lng]
        const latLngs: [number, number][] = route.geometry.coordinates.map(
          ([lng, lat]) => [lat, lng]
        );
        setRouteInfo({
          coordinates: latLngs,
          distanceKm: Math.round((route.distance / 1000) * 10) / 10,
          durationMinutes: Math.max(1, Math.round(route.duration / 60)),
          targetName: target.title.vi,
        });
      }
    } catch {
      // Fallback đường thẳng nếu OSRM tạm thời gián đoạn
      setRouteInfo({
        coordinates: [
          [userLocation.lat, userLocation.lng],
          [destLat, destLng],
        ],
        distanceKm: target.distanceKm ?? 0,
        durationMinutes: Math.max(5, Math.round((target.distanceKm ?? 10) * 1.4)),
        targetName: target.title.vi,
      });
    } finally {
      setRoutingLoading(false);
    }
  }

  const selectedSite = items.find((i) => i._id === selectedId) ?? items[0] ?? null;

  return (
    <div className="space-y-6">
      {/* Control Toolbar */}
      <div className="giay-do-surface flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#6E2215]">
            <Compass className="h-4 w-4 text-[#8B2E1E]" />
            <span>{userLocation.label}</span>
          </div>
          <p className="text-xs text-[#5A4A42]">{gpsStatus}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDetectGps}
            className="inline-flex items-center gap-2 rounded-xl bg-[#8B2E1E] px-4 py-2.5 text-xs font-semibold text-[#FAF6EE] shadow-sm transition hover:bg-[#6E2215]"
          >
            <LocateFixed className="h-4 w-4 text-[#F3DC99]" />
            Định vị GPS của tôi
          </button>
          <button
            type="button"
            onClick={handleUseMockHaTinh}
            className="inline-flex items-center gap-2 rounded-xl border border-[#C59B27] bg-[#FAF6EE] px-4 py-2.5 text-xs font-semibold text-[#6E2215] transition hover:bg-[#F4ECE0]"
          >
            <MapPin className="h-4 w-4 text-[#8B2E1E]" />
            Vị trí mẫu TP. Hà Tĩnh
          </button>
        </div>
      </div>

      {/* Route Banner */}
      {routeInfo && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#C59B27] bg-gradient-to-r from-[#6E2215] to-[#8B2E1E] p-4 text-[#FAF6EE] shadow-md sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Route className="h-6 w-6 shrink-0 text-[#F3DC99]" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#F3DC99] uppercase">
                Lộ trình OSRM đề xuất
              </p>
              <p className="text-sm font-bold">
                Đến {routeInfo.targetName}: {routeInfo.distanceKm} km (~
                {routeInfo.durationMinutes} phút di chuyển)
              </p>
            </div>
          </div>
          {selectedSite && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${selectedSite.location.coordinates[1]},${selectedSite.location.coordinates[0]}&travelmode=driving`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-xl bg-[#F3DC99] px-4 py-2 text-xs font-bold text-[#6E2215] transition hover:brightness-105 sm:self-auto"
            >
              Mở Google Maps chỉ đường
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}

      {/* Map + Nearby List Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <DynamicHeritageMap
            items={items}
            userLocation={userLocation}
            selectedId={selectedId}
            routeInfo={routeInfo}
            onSelectSite={(site) => setSelectedId(site._id)}
            onDrawRoute={(site) => void handleDrawOsrmRoute(site)}
            onPickLocation={handlePickLocationOnMap}
          />
        </div>

        {/* Nearby Sorted List */}
        <div className="flex flex-col rounded-2xl border border-[#E2D3B8] bg-[#FFFDF8] p-4 shadow-sm lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#E2D3B8] pb-3">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#6E2215]">
                Gợi ý di sản gần bạn
              </h3>
              <p className="text-xs text-[#5A4A42]">
                {items.length > 0
                  ? `Sắp xếp theo khoảng cách GPS (${items.length} điểm di sản)`
                  : "Đang tải danh sách điểm di sản gần bạn..."}
              </p>
            </div>
            {loadingNearby && (
              <Loader2 className="h-4 w-4 animate-spin text-[#8B2E1E]" />
            )}
          </div>

          <div className="mt-3 flex-1 space-y-3 overflow-y-auto pr-1 lg:max-h-[530px]">
            {items.map((item, idx) => {
              const active = item._id === selectedId;
              const [lng, lat] = item.location.coordinates;
              return (
                <div
                  key={item._id}
                  onClick={() => setSelectedId(item._id)}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    active
                      ? "border-[#8B2E1E] bg-[#F4ECE0] shadow-sm"
                      : "border-[#E2D3B8] bg-[#FAF6EE]/60 hover:border-[#C59B27]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8B2E1E] text-[11px] font-bold text-[#F3DC99]">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif text-sm font-bold text-[#6E2215]">
                        {item.title.vi}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#5A4A42]">
                        {item.district}
                      </p>
                    </div>
                    {typeof item.distanceKm === "number" && (
                      <span className="shrink-0 rounded-lg bg-[#2B5B5E]/10 px-2 py-0.5 text-xs font-bold text-[#2B5B5E]">
                        {item.distanceKm} km
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={routingLoading}
                      onClick={(e) => {
                        e.stopPropagation();
                        void handleDrawOsrmRoute(item);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#8B2E1E] px-3 py-1.5 text-xs font-semibold text-[#FAF6EE] transition hover:bg-[#6E2215] disabled:opacity-50"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      {routingLoading && active ? "Đang tìm..." : "Vẽ đường đi"}
                    </button>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${lat},${lng}&travelmode=driving`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2D3B8] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A3B32] hover:border-[#8B2E1E]"
                    >
                      Google Maps
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
