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
import { useLanguage } from "@/components/LanguageProvider";

const DynamicHeritageMap = dynamic(
  () => import("@/components/map/HeritageMapClient"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] w-full items-center justify-center rounded-2xl border border-[#E2D3B8] bg-[#F4ECE0] text-sm text-[#6E2215] lg:h-[620px]">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#8B2E1E]" />
        Loading Ha Tinh Heritage Map...
      </div>
    ),
  }
);

const DEFAULT_HA_TINH_CITY = {
  lat: 18.3428,
  lng: 105.9014,
  label: {
    vi: "Trung tâm TP. Hà Tĩnh (Vị trí mẫu)",
    en: "Ha Tinh City Center (Sample Position)",
  },
};

export function HeritageMapWrapper() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const focusSlug = searchParams.get("focus");

  const [userLocation, setUserLocation] = useState(DEFAULT_HA_TINH_CITY);
  const [items, setItems] = useState<MapHeritageNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cameraMode, setCameraMode] = useState<"site" | "user">("site");
  const [routeInfo, setRouteInfo] = useState<MapRouteInfo | null>(null);
  const [loadingNearby, setLoadingNearby] = useState(true);
  const [routingLoading, setRoutingLoading] = useState(false);
  const [gpsStatus, setGpsStatus] = useState<{ vi: string; en: string }>({
    vi: "Đang dùng vị trí trung tâm TP. Hà Tĩnh. Bạn có thể bật GPS thực tế.",
    en: "Using Ha Tinh City Center as default. You can enable live GPS or click the map.",
  });

  useEffect(() => {
    let active = true;
    fetch(
      `/api/heritage/nearby?lat=${userLocation.lat}&lng=${userLocation.lng}&maxKm=2500`,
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
      setGpsStatus({
        vi: "Trình duyệt không hỗ trợ Geolocation. Đang dùng vị trí mẫu TP. Hà Tĩnh.",
        en: "Geolocation unsupported in this browser. Using Ha Tinh City sample position.",
      });
      return;
    }

    setGpsStatus({
      vi: "Đang lấy tọa độ GPS thực tế của bạn...",
      en: "Fetching your live GPS coordinates...",
    });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextLoc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: {
            vi: "Vị trí GPS thực tế của bạn",
            en: "Your Live GPS Position",
          },
        };
        setUserLocation(nextLoc);
        setRouteInfo(null);
        setCameraMode("site");
        setGpsStatus({
          vi: `Đã định vị GPS thành công (${nextLoc.lat.toFixed(4)}, ${nextLoc.lng.toFixed(4)}). Đang hiển thị đủ di sản Hà Tĩnh kèm khoảng cách thực tế.`,
          en: `GPS locked (${nextLoc.lat.toFixed(4)}, ${nextLoc.lng.toFixed(4)}). Showing Ha Tinh landmarks with live distances.`,
        });
      },
      () => {
        setUserLocation(DEFAULT_HA_TINH_CITY);
        setGpsStatus({
          vi: "Không thể truy cập GPS (hoặc bạn đã từ chối). Đang dùng vị trí mẫu tại TP. Hà Tĩnh.",
          en: "Could not access GPS (or permission denied). Using Ha Tinh City Center.",
        });
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function handleUseMockHaTinh() {
    setUserLocation(DEFAULT_HA_TINH_CITY);
    setRouteInfo(null);
    setCameraMode("site");
    setGpsStatus({
      vi: "Đã chuyển về vị trí giả lập tại TP. Hà Tĩnh (18.3428, 105.9014).",
      en: "Reset to Ha Tinh City sample coordinates (18.3428, 105.9014).",
    });
  }

  function handlePickLocationOnMap(lat: number, lng: number) {
    setUserLocation({
      lat,
      lng,
      label: {
        vi: "Vị trí bạn đã chọn trên bản đồ",
        en: "Custom Map Starting Point",
      },
    });
    setRouteInfo(null);
    setCameraMode("site");
    setGpsStatus({
      vi: `Đã đặt vị trí xuất phát tại (${lat.toFixed(4)}, ${lng.toFixed(4)}) và tính lại khoảng cách.`,
      en: `Starting point set to (${lat.toFixed(4)}, ${lng.toFixed(4)}) and distances recalculated.`,
    });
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
        const latLngs: [number, number][] = route.geometry.coordinates.map(
          ([lng, lat]) => [lat, lng]
        );
        setRouteInfo({
          coordinates: latLngs,
          distanceKm: Math.round((route.distance / 1000) * 10) / 10,
          durationMinutes: Math.max(1, Math.round(route.duration / 60)),
          targetName: target.title,
        });
      }
    } catch {
      setRouteInfo({
        coordinates: [
          [userLocation.lat, userLocation.lng],
          [destLat, destLng],
        ],
        distanceKm: target.distanceKm ?? 0,
        durationMinutes: Math.max(5, Math.round((target.distanceKm ?? 10) * 1.4)),
        targetName: target.title,
      });
    } finally {
      setRoutingLoading(false);
    }
  }

  const selectedSite = items.find((i) => i._id === selectedId) ?? items[0] ?? null;
  const nearestKm = items[0]?.distanceKm;
  const isOutsideHaTinh = typeof nearestKm === "number" && nearestKm > 150;

  return (
    <div className="space-y-6">
      {/* Control Toolbar */}
      <div className="giay-do-surface flex flex-col gap-4 rounded-2xl p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#F5C767]">
            <Compass className="h-4 w-4 text-[#F5C767]" />
            <span>{userLocation.label[lang]}</span>
          </div>
          <p className="text-xs text-[#E5D7C6]">{gpsStatus[lang]}</p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDetectGps}
            className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/60 bg-[#9E2A1C] px-4 py-2.5 text-xs font-semibold text-[#F8F1E7] shadow-sm transition hover:brightness-110"
          >
            <LocateFixed className="h-4 w-4 text-[#F5C767]" />
            {lang === "vi" ? "Định vị GPS của tôi" : "Detect My GPS"}
          </button>
          <button
            type="button"
            onClick={handleUseMockHaTinh}
            className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/50 bg-[#1B0905]/75 px-4 py-2.5 text-xs font-semibold text-[#F5C767] transition hover:bg-[#3B170E]"
          >
            <MapPin className="h-4 w-4 text-[#F5C767]" />
            {lang === "vi"
              ? "Vị trí mẫu TP. Hà Tĩnh"
              : "Ha Tinh City Sample"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRouteInfo(null);
              setCameraMode((prev) => (prev === "user" ? "site" : "user"));
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-[#F5C767]/50 bg-[#1B0905]/75 px-4 py-2.5 text-xs font-semibold text-[#E5D7C6] transition hover:border-[#F5C767]/80 hover:text-[#F5C767]"
          >
            <Compass className="h-4 w-4 text-[#F5C767]" />
            {cameraMode === "user"
              ? lang === "vi"
                ? "Xem cụm di sản Hà Tĩnh"
                : "Focus Ha Tinh Sites"
              : lang === "vi"
                ? "Xem vị trí của tôi"
                : "Focus My Location"}
          </button>
        </div>
      </div>

      {isOutsideHaTinh && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F5C767]/35 bg-[#240E09]/80 px-4 py-2.5 text-xs text-[#E5D7C6]">
          <span>
            {lang === "vi"
              ? `Vị trí hiện tại của bạn đang cách cụm di sản Hà Tĩnh khoảng ${nearestKm} km. Hệ thống vẫn giữ nguyên điểm xuất phát của bạn và hiển thị đủ các địa danh Hà Tĩnh.`
              : `Your current position is ~${nearestKm} km from Ha Tinh. Your origin is preserved and all Ha Tinh landmarks remain listed.`}
          </span>
          <button
            type="button"
            onClick={() => {
              setRouteInfo(null);
              setCameraMode(cameraMode === "user" ? "site" : "user");
            }}
            className="font-semibold text-[#F5C767] underline underline-offset-4 hover:brightness-110"
          >
            {cameraMode === "user"
              ? lang === "vi"
                ? "Chuyển về di sản Hà Tĩnh"
                : "Jump to Ha Tinh"
              : lang === "vi"
                ? "Xem lại vị trí của tôi"
                : "View my location"}
          </button>
        </div>
      )}

      {/* Route Banner */}
      {routeInfo && (
        <div className="flex flex-col gap-3 rounded-2xl border border-[#F5C767]/55 bg-gradient-to-r from-[#5B170E]/95 via-[#8B271A]/90 to-[#6B2110]/95 p-4 text-[#F8F1E7] shadow-md backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Route className="h-6 w-6 shrink-0 text-[#F5C767]" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#F5C767] uppercase">
                {lang === "vi"
                  ? "Lộ trình di chuyển đề xuất"
                  : "Recommended Route"}
              </p>
              <p className="text-sm font-bold">
                {lang === "vi"
                  ? `Đến ${routeInfo.targetName.vi}: ${routeInfo.distanceKm} km (~${routeInfo.durationMinutes} phút di chuyển)`
                  : `To ${routeInfo.targetName.en}: ${routeInfo.distanceKm} km (~${routeInfo.durationMinutes} min drive)`}
              </p>
            </div>
          </div>
          {selectedSite && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${selectedSite.location.coordinates[1]},${selectedSite.location.coordinates[0]}&travelmode=driving`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#F5C767]/60 bg-[#F5C767] px-4 py-2 text-xs font-bold text-[#2A0E08] transition hover:brightness-105 sm:self-auto"
            >
              {lang === "vi"
                ? "Mở Google Maps chỉ đường"
                : "Open Google Maps Directions"}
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
            userLocation={{
              lat: userLocation.lat,
              lng: userLocation.lng,
              label: userLocation.label[lang],
            }}
            selectedId={selectedId}
            cameraMode={cameraMode}
            routeInfo={routeInfo}
            lang={lang}
            onSelectSite={(site) => {
              setCameraMode("site");
              setSelectedId(site._id);
            }}
            onDrawRoute={(site) => {
              setCameraMode("site");
              void handleDrawOsrmRoute(site);
            }}
            onPickLocation={handlePickLocationOnMap}
          />
        </div>

        {/* Nearby Sorted List */}
        <div className="giay-do-surface flex flex-col rounded-2xl p-4 shadow-sm lg:col-span-4">
          <div className="flex items-center justify-between border-b border-[#F5C767]/25 pb-3">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#F5C767]">
                {lang === "vi"
                  ? "Gợi ý di sản gần bạn"
                  : "Nearby Heritage Sites"}
              </h3>
              <p className="text-xs text-[#E5D7C6]">
                {items.length > 0
                  ? lang === "vi"
                    ? `Sắp xếp theo khoảng cách GPS (${items.length} điểm di sản)`
                    : `Sorted by GPS proximity (${items.length} landmarks)`
                  : lang === "vi"
                  ? "Đang tải danh sách điểm di sản gần bạn..."
                  : "Loading nearby heritage sites..."}
              </p>
            </div>
            {loadingNearby && (
              <Loader2 className="h-4 w-4 animate-spin text-[#F5C767]" />
            )}
          </div>

          <div className="mt-3 flex-1 space-y-3 overflow-y-auto pr-1 lg:max-h-[530px]">
            {items.map((item, idx) => {
              const active = item._id === selectedId;
              const [lng, lat] = item.location.coordinates;
              return (
                <div
                  key={item._id}
                  onClick={() => {
                    setCameraMode("site");
                    setSelectedId(item._id);
                  }}
                  className={`cursor-pointer rounded-xl border p-3.5 transition ${
                    active
                      ? "border-[#F5C767]/75 bg-[#3B170E]/85 shadow-sm"
                      : "border-[#F5C767]/25 bg-[#1B0905]/65 hover:border-[#F5C767]/55"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#F5C767]/40 bg-[#9E2A1C] text-[11px] font-bold text-[#F5C767]">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif text-sm font-bold text-[#F5C767]">
                        {item.title[lang]}
                      </h4>
                      <p className="mt-0.5 text-xs text-[#E5D7C6]">
                        {item.district}
                      </p>
                    </div>
                    {typeof item.distanceKm === "number" && (
                      <span className="shrink-0 rounded-lg border border-emerald-400/35 bg-emerald-950/60 px-2 py-0.5 text-xs font-bold text-emerald-200">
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
                      className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/50 bg-[#9E2A1C] px-3 py-1.5 text-xs font-semibold text-[#F8F1E7] transition hover:brightness-110 disabled:opacity-50"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#F5C767]" />
                      {routingLoading && active
                        ? lang === "vi"
                          ? "Đang tìm..."
                          : "Routing..."
                        : lang === "vi"
                        ? "Vẽ đường đi"
                        : "Draw Route"}
                    </button>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${lat},${lng}&travelmode=driving`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#F5C767]/35 bg-[#1B0905]/75 px-3 py-1.5 text-xs font-semibold text-[#F5C767] hover:bg-[#3B170E]"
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
