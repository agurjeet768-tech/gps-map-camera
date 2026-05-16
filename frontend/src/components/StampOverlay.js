import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";

// Fix default marker icon for leaflet + webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function StampOverlay({ gps, address, weather, stampSettings }) {
  const { showMap, showGPS, showAddress, showDateTime, showWeather, stampColor, stampPosition } = stampSettings;
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  const posClass = {
    "bottom-left": "bottom-28 left-3",
    "bottom-right": "bottom-28 right-3",
    "top-left": "top-16 left-3",
    "top-right": "top-16 right-3",
  }[stampPosition] || "bottom-28 left-3";

  const colorMap = {
    white: "bg-black/60 border-white/20 text-white",
    yellow: "bg-black/70 border-yellow-400/40 text-yellow-300",
    blue: "bg-black/70 border-blue-400/40 text-blue-200",
    green: "bg-black/70 border-green-400/40 text-green-300",
  };
  const colorClass = colorMap[stampColor] || colorMap.white;

  return (
    <div className={`absolute ${posClass} z-30 pointer-events-none`} style={{ maxWidth: "70vw" }}>
      <div className={`${colorClass} rounded-xl border backdrop-blur-md p-3 flex gap-3 shadow-2xl`}>
        {/* Mini Map */}
        {showMap && gps.lat && (
          <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border border-white/20 pointer-events-none">
            <MapContainer
              center={[gps.lat, gps.lng]}
              zoom={15}
              style={{ width: "100%", height: "100%" }}
              zoomControl={false}
              dragging={false}
              touchZoom={false}
              scrollWheelZoom={false}
              doubleClickZoom={false}
              attributionControl={false}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[gps.lat, gps.lng]} />
            </MapContainer>
          </div>
        )}

        {/* Data */}
        <div className="flex flex-col gap-1 text-xs font-mono">
          {showGPS && gps.lat && (
            <div>
              <div className="opacity-60 text-[10px] uppercase tracking-widest">GPS</div>
              <div className="font-semibold">{gps.lat.toFixed(6)}°N</div>
              <div className="font-semibold">{gps.lng.toFixed(6)}°E</div>
              {gps.accuracy && <div className="opacity-50 text-[10px]">±{gps.accuracy}m</div>}
            </div>
          )}
          {showAddress && address && (
            <div className="mt-1">
              <div className="opacity-60 text-[10px] uppercase tracking-widest">Address</div>
              <div className="font-medium leading-tight text-[11px]" style={{ maxWidth: "140px" }}>{address}</div>
            </div>
          )}
          {showDateTime && (
            <div className="mt-1">
              <div className="opacity-60 text-[10px] uppercase tracking-widest">Date / Time</div>
              <div className="font-semibold">{dateStr}</div>
              <div className="font-semibold">{timeStr}</div>
            </div>
          )}
          {showWeather && weather && (
            <div className="mt-1">
              <div className="opacity-60 text-[10px] uppercase tracking-widest">Weather</div>
              <div>{weather.description}</div>
              <div>{weather.temp}°C · Wind {weather.wind} km/h</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
