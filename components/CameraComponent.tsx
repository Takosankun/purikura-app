"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Camera, AlertCircle, RefreshCw } from "lucide-react";

interface CameraComponentProps {
  onPhotoCaptured: (imageData: string) => void;
  isCapturing: boolean;
  onCapture: () => void;
  isMultiShot?: boolean;
  currentShot?: number;
  totalShots?: number;
}

export default function CameraComponent({
  onPhotoCaptured,
  isCapturing,
  onCapture,
  isMultiShot = false,
  currentShot = 0,
  totalShots = 5,
}: CameraComponentProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  // prevent double init under React 18 StrictMode (dev)
  const startedRef = useRef(false);

  const stopStream = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
    }
  }, [stream]);

  const initializeCamera = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // DO NOT stopStream() here — that caused the loop.
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });

      setStream(mediaStream);

      if (videoRef.current) {
        const v = videoRef.current;
        v.srcObject = mediaStream;
        // play after metadata, improves reliability on Safari/iOS
        v.onloadedmetadata = () => v.play().catch(() => {});
      }

      setIsLoading(false);
      setRetryCount(0);
    } catch (err) {
      console.error("Camera error:", err);
      setError("Camera not available. Please check permissions and try again.");
      setIsLoading(false);
      setRetryCount((prev) => prev + 1);
    }
  }, []); // <-- no stream dep

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    initializeCamera();

    return () => {
      // stop tracks on unmount
      stopStream();
    };
  }, [initializeCamera, stopStream]);

  // on Retry, explicitly stop & re-init
  const handleRetry = () => {
    stopStream();
    initializeCamera();
  };

  // Capture photo
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !stream) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) return;

    // Set canvas size to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert to base64
    const imageData = canvas.toDataURL("image/jpeg", 0.9);
    onPhotoCaptured(imageData);
  }, [stream, onPhotoCaptured]);

  // Handle camera capture when isCapturing changes
  useEffect(() => {
    if (isCapturing && stream) {
      // Wait for countdown to complete (3 seconds) then capture
      const timer = setTimeout(() => {
        capturePhoto();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isCapturing, stream, capturePhoto]);

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-4xl mx-auto aspect-video bg-neutral-100 rounded-2xl flex items-center justify-center"
      >
        <div className="text-center p-8 max-w-md">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-neutral-800 mb-2">
            Camera Error
          </h3>
          <p className="text-neutral-600 mb-6 text-sm leading-relaxed">
            {error}
          </p>

          <div className="space-y-3">
            <button onClick={handleRetry} className="btn-primary w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again ({retryCount})
            </button>

            <button
              onClick={() => {
                // Force permission request
                navigator.mediaDevices
                  .getUserMedia({ video: true })
                  .then(() => initializeCamera())
                  .catch(() => {
                    alert(
                      "Please allow camera access in your browser settings and refresh the page."
                    );
                  });
              }}
              className="btn-secondary w-full"
            >
              Allow Camera Access
            </button>

            <div className="text-xs text-neutral-500 mt-4 space-y-1">
              <p>
                <strong>Quick Fix:</strong>
              </p>
              <p>1. Click "Allow Camera Access"</p>
              <p>2. Allow camera permission when prompted</p>
              <p>3. Refresh the page</p>
              <p>4. Close other camera apps (Zoom, FaceTime)</p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-4xl mx-auto aspect-video bg-neutral-100 rounded-2xl flex items-center justify-center"
      >
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-neutral-600">Starting camera...</p>
          {retryCount > 0 && (
            <p className="text-sm text-neutral-500 mt-2">
              Attempt: {retryCount}
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full max-w-4xl mx-auto"
    >
      {/* Camera Preview */}
      <div className="relative aspect-video bg-neutral-900 rounded-2xl overflow-hidden camera-preview">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          playsInline
          muted
        />

        {/* Camera overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

        {/* Camera indicator */}
        <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-white text-sm font-medium">LIVE</span>
        </div>

        {/* Multi-shot progress indicator */}
        {isMultiShot && (
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2">
            <span className="text-white text-sm font-medium">
              {currentShot} / {totalShots}
            </span>
          </div>
        )}

        {/* Capture Button - Centered on screen */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onCapture}
            disabled={isCapturing}
            className={`
              relative w-20 h-20 rounded-full flex items-center justify-center text-white font-semibold
              transition-all duration-300 shadow-2xl backdrop-blur-sm
              ${
                isCapturing
                  ? "bg-neutral-400 cursor-not-allowed"
                  : "bg-gradient-to-br from-primary-500/90 to-accent-500/90 hover:from-primary-600/90 hover:to-accent-600/90 cursor-pointer"
              }
            `}
          >
            {isCapturing ? (
              <div className="spinner w-8 h-8"></div>
            ) : (
              <>
                <Camera className="w-8 h-8" />
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-full bg-white/20"
                />
              </>
            )}
          </motion.button>
        </div>

        {/* Capture Instructions */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <p className="text-white text-sm font-medium bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2">
              {isCapturing
                ? isMultiShot
                  ? `Photo ${currentShot} of ${totalShots}`
                  : "Get ready..."
                : isMultiShot
                ? "Click for 5 photos"
                : "Click to capture your moment"}
            </p>
          </motion.div>
        </div>

        {/* Decorative corner elements */}
        <div className="absolute top-4 right-4 w-8 h-8 border-2 border-white/30 rounded-lg"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 border-2 border-white/30 rounded-lg"></div>
      </div>

      {/* Hidden canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />
    </motion.div>
  );
}
