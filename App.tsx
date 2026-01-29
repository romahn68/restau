
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import AnalysisDisplay from './components/AnalysisDisplay';
import { AppState, ImageAnalysis } from './types';
import { analyzeImage, restoreImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [restoredImage, setRestoredImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [base64Data, setBase64Data] = useState<string | null>(null);

  const handleFileSelect = useCallback(async (file: File) => {
    setError(null);
    setState(AppState.ANALYZING);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = (e.target?.result as string).split(',')[1];
      const dataUrl = e.target?.result as string;
      setOriginalImage(dataUrl);
      setBase64Data(base64);

      try {
        // Step 1: Analyze
        const analysisResult = await analyzeImage(base64);
        setAnalysis(analysisResult);
        
        // Step 2: Auto-Restore immediately
        setState(AppState.RESTORING);
        const restoredUrl = await restoreImage(base64, analysisResult);
        
        setRestoredImage(restoredUrl);
        setState(AppState.COMPLETED);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "An unexpected error occurred.");
        setState(AppState.ERROR);
      }
    };
    reader.onerror = () => {
      setError("Failed to read file.");
      setState(AppState.ERROR);
    };
    reader.readAsDataURL(file);
  }, []);

  const reset = () => {
    setState(AppState.IDLE);
    setOriginalImage(null);
    setRestoredImage(null);
    setAnalysis(null);
    setError(null);
    setBase64Data(null);
  };

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-6xl mx-auto px-6 pt-12">
        {state === AppState.IDLE && (
          <div className="fade-in">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
                Full-Image Professional Restoration
              </span>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6">
                Holistic <br /> 
                <span className="text-slate-400 font-light">Photo Reconstruction.</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">
                Deep morphological analysis meets environmental restoration. We protect facial identity while professionally cleaning backgrounds, textures, and lighting.
              </p>
            </div>
            <UploadSection onFileSelect={handleFileSelect} isLoading={false} />
          </div>
        )}

        {(state === AppState.ANALYZING || state === AppState.RESTORING) && (
          <div className="flex flex-col items-center justify-center py-24 fade-in">
            <div className="relative mb-12">
              <div className="w-24 h-24 border-4 border-slate-100 border-t-slate-900 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-slate-50 rounded-full animate-pulse"></div>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {state === AppState.ANALYZING ? 'Analyzing Canvas & Morphology...' : 'Processing Professional Restoration...'}
            </h2>
            <p className="text-slate-500 font-medium text-center max-w-md">
              {state === AppState.ANALYZING 
                ? 'Mapping facial structures and environmental damage...' 
                : 'Applying internal mask technique to protect identity while restoring the background...'}
            </p>
          </div>
        )}

        {state === AppState.ERROR && (
          <div className="max-w-lg mx-auto py-24 text-center fade-in">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Processing Error</h2>
            <p className="text-slate-500 mb-8">{error}</p>
            <button 
              onClick={reset}
              className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold text-sm"
            >
              Try Again
            </button>
          </div>
        )}

        {state === AppState.COMPLETED && originalImage && restoredImage && analysis && (
          <div className="space-y-12 fade-in">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Holistic Recovery Complete</h2>
                <p className="text-slate-500 font-medium mt-1">Status: Face Identity Locked | Environment Optimized.</p>
              </div>
              <div className="flex space-x-4">
                <button onClick={reset} className="px-6 py-2.5 bg-slate-100 text-slate-700 rounded-full font-bold text-sm hover:bg-slate-200 transition-colors">
                  New Project
                </button>
                <a 
                  href={restoredImage} 
                  download="restored_full_image.png"
                  className="px-6 py-2.5 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-slate-800 transition-colors"
                >
                  Download HD
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="relative group">
                      <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold rounded-lg uppercase tracking-widest">Raw Source</div>
                      <img src={originalImage} className="w-full h-[500px] object-cover" alt="Original" />
                    </div>
                    <div className="relative group">
                      <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-lg uppercase tracking-widest">Restored Canvas</div>
                      <img src={restoredImage} className="w-full h-[500px] object-cover" alt="Restored" />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 text-white p-10 rounded-[40px]">
                  <h3 className="text-2xl font-bold mb-6">Restoration Diagnostics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest">Internal Masking</h4>
                      <p className="text-sm text-slate-300">Face identity preserved using constrained re-synthesis to prevent morphing.</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest">Env Cleanup</h4>
                      <p className="text-sm text-slate-300">Background and non-facial elements restored with AI chemical stain removal.</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest">Chroma Balance</h4>
                      <p className="text-sm text-slate-300">Global lighting unified across canvas to ensure professional finish.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <AnalysisDisplay analysis={analysis} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
