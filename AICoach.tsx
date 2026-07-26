import React from 'react';
import { Key, ExternalLink, Info, Sparkles } from 'lucide-react';
import { isGeminiConfigured } from '../../services/geminiService';

interface ApiConfigBannerProps {
  featureName: string;
}

export const ApiConfigBanner: React.FC<ApiConfigBannerProps> = ({ featureName }) => {
  const configured = isGeminiConfigured();

  if (configured) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-xs text-emerald-900 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
          <span className="font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> AI Mode Active:
          </span>
          <span>{featureName} is powered by Google Gemini SDK (gemini-2.0-flash).</span>
        </div>
        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-mono font-bold px-2.5 py-0.5 rounded-md shrink-0">
          AI Mode Active
        </span>
      </div>
    );
  }

  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs text-amber-900">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
          <Key className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Gemini API Key Setup for {featureName}</span>
        </div>

        <a 
          href="https://aistudio.google.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[11px] font-bold text-amber-800 hover:text-amber-950 underline flex items-center gap-1 shrink-0"
        >
          Get Free Key <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <p className="text-[11px] text-amber-800 leading-relaxed">
        To enable real-time Gemini API calls, paste your key in <code className="bg-amber-100 px-1 py-0.5 rounded font-mono font-bold text-amber-900">.env</code>:
      </p>

      <div className="bg-slate-900 text-slate-100 p-2.5 rounded-lg font-mono text-[11px] flex items-center justify-between overflow-x-auto">
        <span>VITE_GEMINI_API_KEY=AIzaSyYourActualKeyHere</span>
        <span className="text-[10px] text-amber-400 font-normal">Edit .env file</span>
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-amber-800 pt-1 font-medium">
        <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span>AI Simulation Mode active automatically if key is missing or quota is reached.</span>
      </div>
    </div>
  );
};
