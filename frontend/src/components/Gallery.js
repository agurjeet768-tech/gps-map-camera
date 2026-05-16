import React, { useState } from "react";
import { X, Download, Trash2, ArrowLeft } from "lucide-react";

export default function Gallery({ photos, onDelete, onClose }) {
  const [preview, setPreview] = useState(null);

  const handleDownload = (photo) => {
    const a = document.createElement("a");
    a.href = photo.dataUrl;
    a.download = `gps-photo-${photo.id}.jpg`;
    a.click();
  };

  const handleDelete = (id) => {
    onDelete(id);
    if (preview && preview.id === id) setPreview(null);
  };

  if (preview) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex flex-col">
        <div className="flex items-center justify-between p-4 bg-zinc-950/80 backdrop-blur">
          <button onClick={() => setPreview(null)} className="p-2 rounded-full hover:bg-white/10">
            <ArrowLeft size={22} />
          </button>
          <span className="text-sm font-mono opacity-60">{new Date(preview.id).toLocaleString("en-IN")}</span>
          <div className="flex gap-2">
            <button onClick={() => handleDownload(preview)} className="p-2 rounded-full hover:bg-white/10">
              <Download size={20} className="text-yellow-400" />
            </button>
            <button onClick={() => handleDelete(preview.id)} className="p-2 rounded-full hover:bg-white/10">
              <Trash2 size={20} className="text-red-400" />
            </button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center bg-black">
          <img src={preview.dataUrl} alt="Captured" className="max-w-full max-h-full object-contain" />
        </div>
        {preview.address && (
          <div className="p-4 bg-zinc-950/80 text-xs font-mono opacity-70 text-center">{preview.address}</div>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-zinc-950 border-b border-zinc-800">
        <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10">
          <X size={22} />
        </button>
        <h2 className="text-lg font-bold" style={{ fontFamily: "Chivo, sans-serif" }}>Gallery</h2>
        <span className="text-xs opacity-50">{photos.length} photos</span>
      </div>

      {photos.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center opacity-30">
          <div className="text-6xl mb-4">📷</div>
          <p className="text-sm font-mono">No photos yet</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-0.5 bg-zinc-900 content-start">
          {photos.map((photo) => (
            <button
              key={photo.id}
              onClick={() => setPreview(photo)}
              className="relative aspect-square bg-zinc-800 overflow-hidden group"
            >
              <img src={photo.dataUrl} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-active:bg-black/30 transition-colors" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
