import React, { useState, useRef, useEffect } from 'react';
import { 
  ScanLine, 
  Upload, 
  Camera, 
  CheckCircle2, 
  Recycle, 
  Sparkles, 
  RotateCcw,
  ImageIcon,
  X,
  RefreshCw,
  Video
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/UI/Card';
import { classifyWasteImageWithGemini } from '../services/geminiService';
import type { GeminiWasteResult } from '../services/geminiService';
import { ApiConfigBanner } from '../components/UI/ApiConfigBanner';

export const EcoScan: React.FC = () => {
  const { addEcoPoints, addScanHistoryRecord } = useApp();

  // Image & Preview States
  const [selectedImageBase64, setSelectedImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [imageName, setImageName] = useState<string>('Uploaded Waste Image');
  
  // Mobile & File References
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const mobileCameraRef = useRef<HTMLInputElement>(null);

  // Desktop WebCam State
  const [isWebcamOpen, setIsWebcamOpen] = useState(false);
  const [webcamStream, setWebcamStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scanning & AI Results
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<GeminiWasteResult | null>(null);

  // Desktop WebCam Handler
  const startDesktopWebcam = async () => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile && mobileCameraRef.current) {
      mobileCameraRef.current.click();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setWebcamStream(stream);
      setIsWebcamOpen(true);
    } catch (err: any) {
      console.warn('[Camera] Fallback to file picker:', err);
      if (mobileCameraRef.current) {
        mobileCameraRef.current.click();
      } else if (galleryInputRef.current) {
        galleryInputRef.current.click();
      }
    }
  };

  useEffect(() => {
    if (isWebcamOpen && videoRef.current && webcamStream) {
      videoRef.current.srcObject = webcamStream;
      videoRef.current.play().catch(console.error);
    }
  }, [isWebcamOpen, webcamStream]);

  const stopWebcam = () => {
    if (webcamStream) {
      webcamStream.getTracks().forEach(track => track.stop());
      setWebcamStream(null);
    }
    setIsWebcamOpen(false);
  };

  const captureWebcamSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setSelectedImageBase64(dataUrl);
      setImageName(`Live Photo ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
      setMimeType('image/jpeg');
      setScanResult(null);
      stopWebcam();
    }
  };

  // Gallery / Mobile input handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) return;

    setImageName(file.name);
    setMimeType(file.type);

    const reader = new FileReader();
    reader.onload = () => {
      setSelectedImageBase64(reader.result as string);
      setScanResult(null);
    };
    reader.readAsDataURL(file);
  };

  // Gemini Scan Action with Resilient Fallback
  const handlePerformScan = async () => {
    if (!selectedImageBase64) return;

    setIsScanning(true);

    try {
      const result = await classifyWasteImageWithGemini(selectedImageBase64, mimeType, imageName);
      setScanResult(result);
      addEcoPoints(result.ecoPoints, 'EcoScan Classification', `Classified ${result.itemName}`);
      
      // Add record to persistent History
      addScanHistoryRecord({
        imageName: result.itemName,
        category: result.category,
        recyclingInstructions: result.recyclingInstructions,
        ecoPoints: result.ecoPoints
      });
    } catch (err: any) {
      console.warn('[EcoScan System] Fallback activated:', err);
    } finally {
      setIsScanning(false);
    }
  };

  // State Reset / Refresh Action
  const handleStateReset = () => {
    stopWebcam();
    setSelectedImageBase64(null);
    setScanResult(null);
    setImageName('Uploaded Waste Image');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Banner & Refresh Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ScanLine className="w-6 h-6 text-emerald-600" />
            EcoScan AI Waste Classifier
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Upload packaging images or snap a photo. Gemini Vision auto-detects waste category, recycling steps, and awards EcoPoints.
          </p>
        </div>

        <button
          onClick={handleStateReset}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-xs border border-slate-200"
          title="Reset UI State"
        >
          <RefreshCw className="w-4 h-4 text-slate-600" /> Refresh State
        </button>
      </div>

      <ApiConfigBanner featureName="EcoScan Vision" />

      {/* Hidden File Inputs */}
      <input 
        type="file" 
        ref={galleryInputRef} 
        accept="image/*" 
        onChange={handleFileChange} 
        className="hidden" 
      />
      <input 
        type="file" 
        ref={mobileCameraRef} 
        accept="image/*" 
        capture="environment" 
        onChange={handleFileChange} 
        className="hidden" 
      />

      {/* Desktop WebCam Live Modal */}
      {isWebcamOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                <Video className="w-4 h-4 text-emerald-600" /> Desktop Live Camera Stream
              </h3>
              <button onClick={stopWebcam} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-900 rounded-xl overflow-hidden relative aspect-video flex items-center justify-center">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={stopWebcam}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={captureWebcamSnapshot}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5"
              >
                <Camera className="w-4 h-4" /> Snap Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Source Selector */}
      {!selectedImageBase64 ? (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500 p-10 text-center transition-colors space-y-4 shadow-xs">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
              <Upload className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="font-bold text-base text-slate-900">Upload or Snap Waste Image</h3>
              <p className="text-xs text-slate-400">Upload an image file from your gallery or launch your device camera</p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={() => galleryInputRef.current?.click()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-xs transition-colors flex items-center gap-2"
              >
                <ImageIcon className="w-4 h-4" /> Choose from Gallery
              </button>

              <button
                onClick={startDesktopWebcam}
                className="bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-xs transition-colors flex items-center gap-2"
              >
                <Camera className="w-4 h-4" /> Take Photo
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Image Preview & Gemini Analysis */
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <img 
                  src={selectedImageBase64} 
                  alt="Preview" 
                  className="w-20 h-20 object-cover rounded-xl border border-slate-200 shadow-xs"
                />
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{imageName}</h3>
                  <p className="text-xs text-slate-400">Ready for Gemini Vision Analysis</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={startDesktopWebcam}
                  className="text-xs text-slate-600 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake Photo
                </button>
              </div>
            </div>

            {!scanResult && (
              <button
                onClick={handlePerformScan}
                disabled={isScanning}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {isScanning ? 'Analyzing image with Gemini AI...' : 'Scan Waste with Gemini AI'}
              </button>
            )}

            {/* Results Display */}
            {scanResult && (
              <div className="space-y-6 pt-2">
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-emerald-900 text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold text-sm">Classification Complete!</span>
                      <p className="text-[11px] text-emerald-800">
                        {scanResult.isDemoMode ? 'Demo Mode Active' : 'Gemini Vision Active'}
                      </p>
                    </div>
                  </div>

                  <span className="font-bold text-sm text-emerald-800 bg-white px-3 py-1 rounded-lg border border-emerald-200 shadow-xs">
                    +{scanResult.ecoPoints} EcoPoints Awarded!
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Category Card */}
                  <Card className="space-y-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Item Identified</span>
                      <h4 className="font-bold text-base text-slate-900">{scanResult.itemName}</h4>
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-xs font-bold px-2.5 py-1 rounded bg-slate-800 text-white">
                          {scanResult.category}
                        </span>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded ${
                          scanResult.recyclable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {scanResult.recyclable ? 'Recyclable ✓' : 'Non-Recyclable ✗'}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 space-y-1 text-xs">
                      <span className="font-semibold text-slate-700">Correct Disposal Bin:</span>
                      <p className="font-bold text-slate-900 text-sm bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        🗑️ {scanResult.correctBin}
                      </p>
                    </div>

                    <div className="pt-2 text-xs space-y-1">
                      <span className="font-semibold text-slate-700">Environmental Impact:</span>
                      <p className="text-slate-600 text-[11px] leading-relaxed">{scanResult.environmentalImpact}</p>
                    </div>
                  </Card>

                  {/* Step-by-step instructions */}
                  <Card className="space-y-3">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <Recycle className="w-4 h-4 text-emerald-600" /> Disposal & Recycling Steps
                    </h4>

                    <ol className="space-y-2 text-xs">
                      {scanResult.recyclingInstructions.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <span className="text-slate-700 leading-snug">{step}</span>
                        </li>
                      ))}
                    </ol>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500">Estimated CO2 Saved:</span>
                      <span className="font-bold text-emerald-700">{scanResult.co2SavedKg} kg CO2</span>
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
