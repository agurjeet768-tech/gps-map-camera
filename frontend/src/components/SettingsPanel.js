import React from "react";
import { X } from "lucide-react";

const POSITIONS = ["bottom-left", "bottom-right", "top-left", "top-right"];
const COLORS = ["white", "yellow", "blue", "green"];
const COLOR_PREVIEW = {
  white: "bg-white",
  yellow: "bg-yellow-400",
  blue: "bg-blue-400",
  green: "bg-green-400",
};

export default function SettingsPanel({ stampSettings, onChange, onClose }) {
  const update = (key, val) => onChange({ ...stampSettings, [key]: val });
  const toggle = (key) => update(key, !stampSettings[key]);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-zinc-950 rounded-t-3xl border-t border-zinc-800 p-6 shadow-2xl">
      {/* Handle */}
      <div className="w-10 h-1 bg-zinc-700 rounded-full mx-auto mb-5" />
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-base font-bold" style={{ fontFamily: "Chivo, sans-serif" }}>Stamp Settings</h3>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10"><X size={18} /></button>
      </div>

      {/* Toggles */}
      <div className="space-y-3 mb-5">
        {[
          { key: "showMap", label: "🗺️ Show Map" },
          { key: "showGPS", label: "📍 GPS Coordinates" },
          { key: "showAddress", label: "🏠 Address" },
          { key: "showDateTime", label: "🕐 Date & Time" },
          { key: "showWeather", label: "🌤️ Weather" },
        ].map(({ key, label }) => (
          <div key={key} className="flex justify-between items-center">
            <span className="text-sm opacity-80">{label}</span>
            <button
              onClick={() => toggle(key)}
              className={`w-12 h-6 rounded-full transition-colors ${stampSettings[key] ? "bg-yellow-400" : "bg-zinc-700"}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mx-0.5 ${stampSettings[key] ? "translate-x-6" : "translate-x-0"}`} />
            </button>
          </div>
        ))}
      </div>

      {/* Color */}
      <div className="mb-4">
        <p className="text-xs opacity-50 uppercase tracking-widest mb-2">Stamp Color</p>
        <div className="flex gap-3">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => update("stampColor", c)}
              className={`w-8 h-8 rounded-full ${COLOR_PREVIEW[c]} border-2 transition-all ${stampSettings.stampColor === c ? "border-white scale-110" : "border-transparent"}`}
            />
          ))}
        </div>
      </div>

      {/* Position */}
      <div>
        <p className="text-xs opacity-50 uppercase tracking-widest mb-2">Stamp Position</p>
        <div className="grid grid-cols-2 gap-2">
          {POSITIONS.map((p) => (
            <button
              key={p}
              onClick={() => update("stampPosition", p)}
              className={`py-2 px-3 rounded-xl text-xs border transition-all ${stampSettings.stampPosition === p ? "border-yellow-400 bg-yellow-400/10 text-yellow-300" : "border-zinc-700 text-zinc-400"}`}
            >
              {p.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
