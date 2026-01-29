
import React, { useRef } from 'react';

interface UploadSectionProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onFileSelect, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        onFileSelect(file);
      } else {
        alert("Please upload a JPG or PNG image.");
      }
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-6">
      <div 
        onClick={triggerUpload}
        className={`
          group relative border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer
          ${isLoading ? 'border-slate-200 bg-slate-50 pointer-events-none' : 'border-slate-300 hover:border-slate-900 hover:bg-white'}
        `}
      >
        <input 
          type="file" 
          className="hidden" 
          ref={fileInputRef} 
          accept="image/jpeg,image/png"
          onChange={handleFileChange}
        />
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 mb-6 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-slate-900 transition-colors">
            <svg className="w-8 h-8 text-slate-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Upload Portrait</h2>
          <p className="text-slate-500 text-sm max-w-xs mx-auto mb-8">
            Select a high-resolution JPG or PNG for the best restoration results.
          </p>
          <button 
            disabled={isLoading}
            className="px-8 py-3 bg-slate-900 text-white rounded-full font-bold text-sm tracking-wide hover:bg-slate-800 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isLoading ? 'Processing...' : 'Browse Files'}
          </button>
        </div>
      </div>
      <div className="mt-8 flex justify-center space-x-8">
        <div className="flex items-center space-x-2 text-xs text-slate-400 font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span>Identity Preservation</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-slate-400 font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span>Damage Removal</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-slate-400 font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span>Professional Grade</span>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;
