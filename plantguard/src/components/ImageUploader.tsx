import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, X, ImagePlus, RotateCcw, SwitchCamera, Zap, Images, Check } from 'lucide-react';
import { Language } from '../types';
import { t } from '../data/translations';

interface Props {
  language: Language;
  onImageSelected: (file: File, previewUrl: string) => void;
  onBatchSelected?: (files: { file: File; previewUrl: string }[]) => void;
  isAnalyzing: boolean;
}

export default function ImageUploader({ language, onImageSelected, onBatchSelected, isAnalyzing }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [flash, setFlash] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [batchMode, setBatchMode] = useState(false);
  const [batchImages, setBatchImages] = useState<{ url: string; file: File }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const batchInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      setPreview(url);
      onImageSelected(file, url);
    };
    reader.readAsDataURL(file);
  }, [onImageSelected]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleBatchInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageFiles = files.filter(f => f.type.startsWith('image/'));
    if (imageFiles.length === 0) return;

    const results: { file: File; previewUrl: string }[] = [];
    let loaded = 0;

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const url = ev.target?.result as string;
        results.push({ file, previewUrl: url });
        loaded++;
        if (loaded === imageFiles.length) {
          setBatchImages(results.map(r => ({ url: r.previewUrl, file: r.file })));
          if (onBatchSelected) onBatchSelected(results);
          // Also process the first one immediately
          setPreview(results[0].previewUrl);
          onImageSelected(results[0].file, results[0].previewUrl);
        }
      };
      reader.readAsDataURL(file);
    });
  }, [onImageSelected, onBatchSelected]);

  const startCamera = async () => {
    try {
      // Stop any existing stream
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }

      setCameraReady(false);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1440 },
        }
      });
      streamRef.current = stream;
      setShowCamera(true);

      // Wait for video element to mount, then attach stream
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
            videoRef.current?.play();
            setCameraReady(true);
          };
        }
      });
    } catch (err) {
      console.error('Camera access denied:', err);
      setShowCamera(false);
    }
  };

  const flipCamera = async () => {
    const newFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(newFacing);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraReady(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: newFacing,
          width: { ideal: 1920 },
          height: { ideal: 1440 },
        }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setCameraReady(true);
        };
      }
    } catch (err) {
      console.error('Camera flip failed:', err);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !cameraReady) return;

    // Flash effect
    setFlash(true);
    setTimeout(() => setFlash(false), 300);

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Mirror if front camera
    if (facingMode === 'user') {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(videoRef.current, 0, 0);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    setPreview(dataUrl);
    setCaptured(true);

    // Convert to File
    fetch(dataUrl)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], `capture_${Date.now()}.jpg`, { type: 'image/jpeg' });
        onImageSelected(file, dataUrl);
      });

    // Auto-close camera after a brief "captured" state
    setTimeout(() => {
      stopCamera();
      setCaptured(false);
    }, 600);
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
    setCameraReady(false);
  };

  const clearPreview = () => {
    setPreview(null);
    setBatchImages([]);
    setBatchMode(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {/* ==================== CAMERA VIEW ==================== */}
        {showCamera ? (
          <motion.div
            key="camera"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/30 bg-black"
          >
            {/* Video feed */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full aspect-[4/3] object-cover ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`}
            />

            {/* Flash overlay */}
            <AnimatePresence>
              {flash && (
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-white z-30"
                />
              )}
            </AnimatePresence>

            {/* Captured checkmark overlay */}
            <AnimatePresence>
              {captured && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center z-30"
                >
                  <div className="w-24 h-24 rounded-full bg-emerald-500/80 backdrop-blur-sm flex items-center justify-center">
                    <Check className="w-12 h-12 text-white" strokeWidth={3} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Viewfinder overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Corner brackets */}
              <div className="absolute top-6 left-6 w-16 h-16">
                <div className="absolute top-0 left-0 w-8 h-0.5 bg-emerald-400/70 rounded-full" />
                <div className="absolute top-0 left-0 w-0.5 h-8 bg-emerald-400/70 rounded-full" />
              </div>
              <div className="absolute top-6 right-6 w-16 h-16">
                <div className="absolute top-0 right-0 w-8 h-0.5 bg-emerald-400/70 rounded-full" />
                <div className="absolute top-0 right-0 w-0.5 h-8 bg-emerald-400/70 rounded-full" />
              </div>
              <div className="absolute bottom-6 left-6 w-16 h-16">
                <div className="absolute bottom-0 left-0 w-8 h-0.5 bg-emerald-400/70 rounded-full" />
                <div className="absolute bottom-0 left-0 w-0.5 h-8 bg-emerald-400/70 rounded-full" />
              </div>
              <div className="absolute bottom-6 right-6 w-16 h-16">
                <div className="absolute bottom-0 right-0 w-8 h-0.5 bg-emerald-400/70 rounded-full" />
                <div className="absolute bottom-0 right-0 w-0.5 h-8 bg-emerald-400/70 rounded-full" />
              </div>

              {/* Center crosshair */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-emerald-400/40 rounded-full" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-emerald-400/40 rounded-full" />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-emerald-400/40 rounded-full" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-emerald-400/40 rounded-full" />
                </div>
              </div>

              {/* Animated scan line */}
              {cameraReady && (
                <motion.div
                  animate={{ top: ['10%', '90%', '10%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent shadow-lg shadow-emerald-400/30"
                />
              )}

              {/* Top gradient overlay with status */}
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/60 to-transparent">
                <div className="flex items-center justify-between px-5 pt-4">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2.5 h-2.5 rounded-full bg-red-500"
                    />
                    <span className="text-xs text-white/80 font-medium tracking-wider uppercase">LIVE</span>
                  </div>
                  <span className="text-xs text-white/60">Position leaf in frame</span>
                </div>
              </div>
            </div>

            {/* Bottom controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <div className="flex items-center justify-center gap-8 px-6 pb-8 pt-16">
                {/* Gallery button */}
                <button
                  onClick={() => {
                    stopCamera();
                    batchInputRef.current?.click();
                  }}
                  className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/80 hover:bg-white/20 transition-all"
                  title="Upload from gallery"
                >
                  <Images className="w-5 h-5" />
                </button>

                {/* Capture button */}
                <button
                  onClick={capturePhoto}
                  disabled={!cameraReady}
                  className="relative group"
                >
                  <div className="w-20 h-20 rounded-full border-4 border-white/80 flex items-center justify-center transition-all group-hover:scale-105 group-active:scale-95">
                    <div className="w-14 h-14 rounded-full bg-white transition-all group-hover:bg-emerald-100" />
                  </div>
                  {/* Pulse ring */}
                  {cameraReady && (
                    <motion.div
                      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border-2 border-emerald-400/50"
                    />
                  )}
                </button>

                {/* Flip camera button */}
                <button
                  onClick={flipCamera}
                  className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/80 hover:bg-white/20 transition-all"
                  title="Flip camera"
                >
                  <SwitchCamera className="w-5 h-5" />
                </button>
              </div>

              {/* Cancel link */}
              <div className="flex justify-center pb-4">
                <button
                  onClick={stopCamera}
                  className="text-sm text-white/50 hover:text-white/80 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>

            {/* Loading state */}
            {!cameraReady && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 z-20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="w-12 h-12 rounded-full border-3 border-emerald-500/20 border-t-emerald-400 mb-3"
                />
                <p className="text-sm text-emerald-300/80">Starting camera...</p>
              </div>
            )}
          </motion.div>
        ) : preview ? (
          /* ==================== PREVIEW VIEW ==================== */
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/30 bg-slate-800/50"
          >
            <img
              src={preview}
              alt="Preview"
              className="w-full aspect-[4/3] object-cover"
            />

            {/* Batch thumbnails */}
            {batchImages.length > 1 && (
              <div className="absolute top-4 left-4 flex gap-2">
                {batchImages.slice(0, 5).map((img, i) => (
                  <div key={i} className={`w-12 h-12 rounded-lg overflow-hidden border-2 ${i === 0 ? 'border-emerald-400' : 'border-white/30'}`}>
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
                {batchImages.length > 5 && (
                  <div className="w-12 h-12 rounded-lg bg-black/60 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white text-xs font-bold">
                    +{batchImages.length - 5}
                  </div>
                )}
              </div>
            )}

            {isAnalyzing && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-20 h-20 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 mb-4"
                />
                <p className="text-emerald-300 font-semibold text-lg">{t('analyzing', language)}</p>
                <p className="text-emerald-400/60 text-sm mt-1">CNN Model Processing...</p>
                <div className="mt-4 w-56 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2.5, ease: 'easeInOut' }}
                    className="h-full bg-gradient-to-r from-emerald-400 to-green-400 rounded-full"
                  />
                </div>
                <div className="mt-3 flex gap-6 text-xs text-slate-500">
                  <span>Preprocessing</span>
                  <span>Feature Extraction</span>
                  <span>Classification</span>
                </div>
              </div>
            )}

            {!isAnalyzing && (
              <button
                onClick={clearPreview}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-500/80 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {/* Scan animation overlay */}
            {isAnalyzing && (
              <motion.div
                initial={{ top: 0 }}
                animate={{ top: '100%' }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-lg shadow-emerald-400/50"
              />
            )}
          </motion.div>
        ) : (
          /* ==================== UPLOAD VIEW ==================== */
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            {/* Main upload zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer overflow-hidden ${
                isDragging
                  ? 'border-emerald-400 bg-emerald-500/10 scale-[1.02]'
                  : 'border-slate-600/50 bg-slate-800/30 hover:border-emerald-500/50 hover:bg-slate-800/50'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="aspect-[4/3] flex flex-col items-center justify-center p-8">
                <motion.div
                  animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                  className="w-20 h-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6"
                >
                  <ImagePlus className="w-10 h-10 text-emerald-400" />
                </motion.div>
                <p className="text-lg font-semibold text-white mb-2">{t('dragDrop', language)}</p>
                <p className="text-slate-500 mb-6">{t('or', language)}</p>
                <div className="flex items-center gap-3">
                  <span className="px-5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-medium text-sm hover:bg-emerald-500/30 transition-all">
                    <Upload className="w-4 h-4 inline mr-2" />
                    {t('browseFiles', language)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-4">Supports JPG, PNG, WebP • Max 10MB</p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
            <input
              ref={batchInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleBatchInput}
              className="hidden"
            />

            {/* Action buttons row */}
            <div className="flex items-center justify-center gap-3 mt-5">
              {/* Camera button - PRIMARY */}
              <button
                onClick={(e) => { e.stopPropagation(); startCamera(); }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all"
              >
                <Camera className="w-5 h-5" />
                {t('cameraCapture', language)}
              </button>

              {/* Batch upload button */}
              <button
                onClick={(e) => { e.stopPropagation(); batchInputRef.current?.click(); }}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800/70 border border-slate-700/50 text-slate-300 font-medium hover:bg-slate-800 hover:border-emerald-500/30 hover:text-emerald-300 transition-all"
              >
                <Images className="w-5 h-5" />
                <span className="hidden sm:inline">Batch Upload</span>
              </button>
            </div>

            {/* Camera feature highlights */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800/30 border border-slate-700/20">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Camera className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-[11px] text-slate-500 text-center">Live Camera Capture</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800/30 border border-slate-700/20">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <SwitchCamera className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-[11px] text-slate-500 text-center">Front / Back Camera</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800/30 border border-slate-700/20">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <Images className="w-4 h-4 text-amber-400" />
                </div>
                <span className="text-[11px] text-slate-500 text-center">Batch Multi-Image</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
