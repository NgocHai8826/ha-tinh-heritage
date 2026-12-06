"use client";

import React, { useEffect, useMemo, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";

// Khắc phục lỗi mất icon mặc định của Leaflet khi build trên Next.js / Webpack
delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export interface MapHeritageNode {
  _id: string;
  slug: string;
  title: { vi: string; en: string };
  category: string;
  district: string;
  address: { vi: string; en: string };
  summary: { vi: string; en: string };
  location: {
    type: "Point";
    coordinates: [number, number]; // [lng, lat]
  };
  distanceKm?: number;
}

export interface MapRouteInfo {
  coordinates: [number, number][]; // [lat, lng] for Leaflet Polyline
  distanceKm: number;
  durationMinutes: number;
  targetName: string;
}

type TileLayerMode = "osm-de" | "esri-street" | "esri-topo" | "esri-satellite";

const TILE_CONFIGS: Record<
  TileLayerMode,
  {
    label: string;
    url: string;
    attribution: string;
  }
> = {
  "osm-de": {
    label: "Đường phố (OSM)",
    url: "https://tile.openstreetmap.de/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  "esri-street": {
    label: "Bản đồ Chi tiết",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri &mdash; OpenStreetMap contributors",
  },
  "esri-topo": {
    label: "Địa hình (Topo)",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri &mdash; World Topo Map",
  },
  "esri-satellite": {
    label: "Ảnh Vệ tinh",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
  },
};

function createHeritagePin(isSelected: boolean): L.DivIcon {
  const bg = isSelected ? "#C59B27" : "#8B2E1E";
  const ring = isSelected ? "#6E2215" : "#F3DC99";
  return L.divIcon({
    className: "custom-heritage-pin",
    iconSize: [34, 42],
    iconAnchor: [17, 40],
    popupAnchor: [0, -36],
    html: `<svg width="34" height="42" viewBox="0 0 34 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 0C7.611 0 0 7.611 0 17C0 29.75 17 42 17 42C17 42 34 29.75 34 17C34 7.611 26.389 0 17 0Z" fill="${bg}"/>
      <circle cx="17" cy="17" r="7.5" fill="${ring}"/>
      <circle cx="17" cy="17" r="3" fill="${bg}"/>
    </svg>`,
  });
}

function createUserPin(): L.DivIcon {
  return L.divIcon({
    className: "custom-heritage-pin",
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
    html: `<div style="width:28px;height:28px;border-radius:9999px;background:#2B5B5E;border:3px solid #FAF6EE;box-shadow:0 2px 10px rgba(0,0,0,0.35);display:flex;align-items:center;justify-content:center;">
      <div style="width:8px;height:8px;border-radius:9999px;background:#F3DC99;"></div>
    </div>`,
  });
}

function MapViewportController({
  center,
  routeCoords,
}: {
  center: [number, number];
  routeCoords: [number, number][];
}) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);
    return () => clearTimeout(timer);
  }, [map]);

  useEffect(() => {
    if (routeCoords.length > 1) {
      const bounds = L.latLngBounds(routeCoords);
      map.fitBounds(bounds, { padding: [50, 50] });
    } else {
      map.setView(center, 10, { animate: true });
    }
  }, [center, routeCoords, map]);

  return null;
}

function MapClickPicker({
  onPickLocation,
}: {
  onPickLocation?: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      if (onPickLocation) {
        onPickLocation(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

export default function HeritageMapClient({
  items,
  userLocation,
  selectedId,
  routeInfo,
  onSelectSite,
  onDrawRoute,
  onPickLocation,
}: {
  items: MapHeritageNode[];
  userLocation: { lat: number; lng: number; label: string };
  selectedId: string | null;
  routeInfo: MapRouteInfo | null;
  onSelectSite: (item: MapHeritageNode) => void;
  onDrawRoute: (item: MapHeritageNode) => void;
  onPickLocation?: (lat: number, lng: number) => void;
}) {
  const [tileMode, setTileMode] = useState<TileLayerMode>("osm-de");

  const center: [number, number] = useMemo(() => {
    const selected = items.find((i) => i._id === selectedId);
    if (selected) {
      return [selected.location.coordinates[1], selected.location.coordinates[0]];
    }
    return [userLocation.lat, userLocation.lng];
  }, [items, selectedId, userLocation]);

  const userIcon = useMemo(() => createUserPin(), []);
  const tileConfig = TILE_CONFIGS[tileMode];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#F5C767]/35 bg-[#240E09]/80 shadow-xl backdrop-blur-md">
      {/* Thanh chuyển kiểu bản đồ */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5C767]/25 bg-[#1B0905]/85 px-3 py-2 text-xs">
        <span className="font-medium text-[#E5D7C6]">
          Chạm vào bản đồ để đặt vị trí xuất phát tùy chọn
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(TILE_CONFIGS) as TileLayerMode[]).map((modeKey) => (
            <button
              key={modeKey}
              type="button"
              onClick={() => setTileMode(modeKey)}
              className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                tileMode === modeKey
                  ? "border border-[#F5C767]/60 bg-[#9E2A1C] text-[#F8F1E7]"
                  : "border border-[#F5C767]/30 bg-[#240E09]/85 text-[#E5D7C6] hover:border-[#F5C767]/60 hover:text-[#F5C767]"
              }`}
            >
              {TILE_CONFIGS[modeKey].label}
            </button>
          ))}
        </div>
      </div>

      <MapContainer
        center={[userLocation.lat, userLocation.lng]}
        zoom={10}
        className="h-[520px] w-full lg:h-[600px]"
      >
        <TileLayer
          key={tileMode}
          attribution={tileConfig.attribution}
          url={tileConfig.url}
          eventHandlers={{
            tileerror: () => {
              if (tileMode === "osm-de") {
                setTileMode("esri-street");
              }
            },
          }}
        />

        <MapViewportController
          center={center}
          routeCoords={routeInfo?.coordinates ?? []}
        />
        <MapClickPicker onPickLocation={onPickLocation} />

        {/* Vị trí hiện tại của người dùng */}
        <Marker
          position={[userLocation.lat, userLocation.lng]}
          icon={userIcon}
        >
          <Popup>
            <div className="text-xs">
              <p className="font-bold text-[#2B5B5E]">{userLocation.label}</p>
              <p className="mt-0.5 text-[#5A4A42]">
                {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
              </p>
            </div>
          </Popup>
        </Marker>

        {/* Các điểm di sản Hà Tĩnh */}
        {items.map((item) => {
          const [lng, lat] = item.location.coordinates;
          const isSelected = item._id === selectedId;
          return (
            <Marker
              key={item._id}
              position={[lat, lng]}
              icon={createHeritagePin(isSelected)}
              eventHandlers={{
                click: () => onSelectSite(item),
              }}
            >
              <Popup>
                <div className="min-w-[210px] space-y-2 text-xs">
                  <span className="inline-block rounded bg-[#F4ECE0] px-2 py-0.5 font-semibold text-[#8B2E1E]">
                    {item.district}
                  </span>
                  <h4 className="font-serif text-sm font-bold text-[#6E2215]">
                    {item.title.vi}
                  </h4>
                  <p className="text-[#4A3B32]">{item.address.vi}</p>
                  {typeof item.distanceKm === "number" && (
                    <p className="font-semibold text-[#2B5B5E]">
                      Cách bạn: {item.distanceKm} km (đường chim bay)
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onDrawRoute(item)}
                      className="rounded-lg bg-[#8B2E1E] px-2.5 py-1.5 font-semibold text-white hover:bg-[#6E2215]"
                    >
                      Vẽ đường đi
                    </button>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${lat},${lng}&travelmode=driving`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#C59B27] bg-[#FAF6EE] px-2.5 py-1.5 font-semibold text-[#6E2215]"
                    >
                      Google Maps
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Đường đi OSRM */}
        {routeInfo && routeInfo.coordinates.length > 1 && (
          <Polyline
            positions={routeInfo.coordinates}
            pathOptions={{
              color: "#8B2E1E",
              weight: 5,
              opacity: 0.85,
            }}
          />
        )}
      </MapContainer>
    </div>
  );
}
