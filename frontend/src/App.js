import React, { useState, useEffect, useRef, useCallback } from "react";
import { Camera, FlipHorizontal, Images, Settings, Download, RotateCcw, Loader } from "lucide-react";
import { useGPS } from "./hooks/useGPS";
import { useCamera } from "./hooks/useCamera";
import StampOverlay from "./components/StampOverlay";
import Gallery from "./components/Gallery";
import SettingsPanel from "./components/SettingsPanel";
import "./App.css";

const DEFAULT_STAMP = {
  showMap: true,
  showGPS: true,
  showAddress: true,
  showDateTime: true,
  showWeather: true,
  stampColor: "white",
  stampPosition: "bottom-left",
};

const STORAGE_KEY = "gps_camera_photos";

export default function App() {
  const { gps, address, weather } = useGPS();
  const { videoRef, isReady, error, startCamera, flipCamera, captureFrame } = useCamera();

  const [photos, setPhotos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch { return []; }
  });
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [showGallery, setShowGallery] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [stampSettings, setStampSettings] = useState(DEFAULT_STAMP);
  const [shutter, setShutter] = useState(false);
  const stampRef = useRef(null);

  useEffect(() => { startCamera(); }, []); // eslint-disable-line

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(photos.slice(-50))); }
    catch (e) { console.warn("Storage full"); }
  }, [photos]);

  const handleCapture = useCallback(() => {
    const dataUrl = captureFrame();
    if (!dataUrl) return;
    setShutter(true);
    setTimeout(() => setShutter(false), 200);
    const photo = { id: Date.now(), dataUrl, address, gps: { ...gps } };
    setPhotos((prev) => [photo, ...prev]);
    setCapturedPhoto(photo);
  }, [captureFrame, address, gps]);

  const handleDelete = (id) => setPhotos((prev) => prev.filter((p) => p.id !== id));

  const handleDownload = () => {
    if (!capturedPhoto) return;
    const a = document.createElement("a");
    a.href = capturedPhoto.dataUrl;
    a.download = `gps-photo-${capturedPhoto.id}.jpg`;
    a.click();
  };

  if (showGallery) {
    return <Gallery photos={photos} onDelete={handleDelete} onClose={() => setShowGallery(false)} />;
  }

  if (capturedPhoto) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col z-40">
        <div className="flex-1 flex items-center justify-center bg-black">
          <img src={capturedPhoto.dataUrl} alt="Captured" className="max-w-full max-h-full object-contain" />
        </div>
        <div className="bg-zinc-950 p-6 flex gap-4">
          <button
            onClick={() => setCapturedPhoto(null)}
            className="flex-1 py-3 rounded-2xl border border-zinc-700 flex items-center justify-center gap-2 text-sm font-medium active:scale-95 transition-transform"
          >
            <RotateCcw size={18} /> Retake
          </button>
          <button
            onClick={handleDownload}
            className="flex-1 py-3 rounded-2xl bg-yellow-400 text-black flex items-center justify-center gap-2 text-sm font-bold active:scale-95 transition-transform"
          >
            <Download size={18} /> Save
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black overflow-hidden" style={{ fontFamily: "IBM Plex Sans, sans-serif" }}>
      {/* Shutter flash */}
      {shutter && <div className="absolute inset-0 bg-white z-50 opacity-80 pointer-events-none" />}

      {/* Camera Video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Error / Loading state */}
      {!isReady && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black">
          <Loader size={40} className="animate-spin text-yellow-400 mb-4" />
          <p className="text-sm opacity-60">Starting camera…</p>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black p-8 text-center">
          <div className="text-5xl mb-4">📷</div>
          <p className="text-yellow-400 font-bold mb-2">Camera Access Needed</p>
          <p className="text-xs opacity-60 mb-4">{error}</p>
          <button
            onClick={() => startCamera()}
            className="px-6 py-3 bg-yellow-400 text-black rounded-2xl font-bold text-sm"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Top Bar */}
      <div className="absolute top-0 w-full px-4 pt-safe-top pt-4 flex justify-between items-center z-30 bg-gradient-to-b from-black/70 to-transparent">
        <div className="flex flex-col">
          <span className="text-xs font-mono opacity-50 uppercase tracking-widest">GPS Camera</span>
          {gps.loading ? (
            <span className="text-xs opacity-40">Getting location…</span>
          ) : gps.error ? (
            <span className="text-xs text-red-400 opacity-70">No GPS</span>
          ) : (
            <span className="text-xs font-mono text-yellow-300 opacity-80">
              {gps.lat?.toFixed(5)}° {gps.lng?.toFixed(5)}°
            </span>
          )}
        </div>
        <button
          onClick={() => setShowSettings(true)}
          className="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center active:scale-90 transition-transform"
        >
          <Settings size={18} />
        </button>
      </div>

      {/* Stamp Overlay */}
      <StampOverlay
        ref={stampRef}
        gps={gps}
        address={address}
        weather={weather}
        stampSettings={stampSettings}
      />

      {/* Bottom Controls */}
      <div className="absolute bottom-0 w-full px-6 pb-10 pb-safe-bottom flex justify-between items-center z-30 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-16">
        {/* Gallery thumbnail */}
        <button
          onClick={() => setShowGallery(true)}
          className="w-14 h-14 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 active:scale-90 transition-transform"
        >
          {photos[0] ? (
            <img src={photos[0].dataUrl} alt="" className="w-full h-full object-cover" />
          ) : (
            <Images size={22} className="m-auto text-zinc-500" />
          )}
        </button>

        {/* Capture Button */}
        <button
          onClick={handleCapture}
          disabled={!isReady}
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform disabled:opacity-30"
        >
          <div className="w-14 h-14 rounded-full bg-white" />
        </button>

        {/* Flip Camera */}
        <button
          onClick={flipCamera}
          className="w-14 h-14 rounded-full bg-black/40 backdrop-blur flex items-center justify-center active:scale-90 transition-transform"
        >
          <FlipHorizontal size={22} />
        </button>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setShowSettings(false)} />
          <SettingsPanel
            stampSettings={stampSettings}
            onChange={setStampSettings}
            onClose={() => setShowSettings(false)}
          />
        </>
      )}
    </div>
  );
}
