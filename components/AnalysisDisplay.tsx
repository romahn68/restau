
import React from 'react';
import { ImageAnalysis } from '../types';

interface AnalysisDisplayProps {
  analysis: ImageAnalysis;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-8 h-full shadow-sm fade-in overflow-y-auto max-h-[800px]">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-900">AI Strategy Core</h3>
      </div>

      <div className="space-y-6">
        {/* Strategy Badge */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Focus Mode</span>
            {analysis.strategy.applyMasking && (
              <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[9px] font-bold rounded uppercase">Mask Active</span>
            )}
          </div>
          <p className="text-sm font-bold text-slate-900">
            {analysis.strategy.focusMode === 'FACE_PRIORITY' && 'Identity Reconstruction'}
            {analysis.strategy.focusMode === 'BACKGROUND_PRIORITY' && 'Environmental Repair'}
            {analysis.strategy.focusMode === 'BALANCED' && 'Holistic Restoration'}
          </p>
        </div>

        <div>
          <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block mb-2">Execution Plan</label>
          <ul className="space-y-2">
            {analysis.strategy.actionPlan.map((action, idx) => (
              <li key={idx} className="text-xs text-slate-600 flex items-start">
                <span className="mr-2 text-slate-300">•</span>
                {action}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-50">
          <label className="text-[10px] uppercase tracking-widest font-bold text-blue-500 block mb-1">Morphology (Protected)</label>
          <p className="text-xs text-slate-600 mb-1"><span className="font-semibold">Shape:</span> {analysis.morphology.faceShape}</p>
          <p className="text-xs text-slate-600"><span className="font-semibold">Eyes:</span> {analysis.morphology.eyeCharacteristics}</p>
        </div>

        <div className="pt-4 border-t border-slate-50">
          <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block mb-4">Damage Scan</label>
          <div className="grid grid-cols-2 gap-2">
            <StatusBadge label="Cracks" active={analysis.damageAssessment.cracks} />
            <StatusBadge label="Scratches" active={analysis.damageAssessment.scratches} />
            <StatusBadge label="Noise" active={analysis.damageAssessment.noise} />
            <StatusBadge label="Blur" active={analysis.damageAssessment.blur} />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ label: string, active: boolean }> = ({ label, active }) => (
  <div className={`flex items-center justify-between px-3 py-2 rounded-lg text-[10px] font-bold border ${active ? 'bg-orange-50 border-orange-100 text-orange-600' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
    <span>{label}</span>
    <div className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-orange-500' : 'bg-slate-300'}`}></div>
  </div>
);

export default AnalysisDisplay;
