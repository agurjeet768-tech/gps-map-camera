import { useState, useRef, useCallback } from "react";

export function useCamera() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [facingMode, setFacingMode] = useState("environment");
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);

  const startCamera = useCallback(async (facing = facingMode) => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          setIsReady(true);
          setError(null);
        };
      }
    } catch (e) {
      setError(e.message || "Camera access denied");
      setIsReady(false);
    }
  }, [facingMode]);

  const flipCamera = useCallback(() => {
    const next = facingMode === "environment" ? "user" : "environment";
    setFacingMode(next);
    startCamera(next);
  }, [facingMode, startCamera]);

  const captureFrame = useCallback((stampCanvasRef) => {
    if (!videoRef.current || !isReady) return null;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Draw stamp overlay if provided
    if (stampCanvasRef && stampCanvasRef.current) {
      const stamp = stampCanvasRef.current;
      const margin = 16;
      const sw = Math.min(stamp.width, canvas.width * 0.5);
      const sh = (sw / stamp.width) * stamp.height;
      ctx.drawImage(stamp, margin, canvas.height - sh - margin, sw, sh);
    }

    return canvas.toDataURL("image/jpeg", 0.92);
  }, [isReady]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsReady(false);
  }, []);

  return { videoRef, isReady, error, facingMode, startCamera, flipCamera, captureFrame, stopCamera };
}
