import React, { useEffect, useRef } from 'react';

const ResumeUpload = React.forwardRef(({ onUpload, loading = false }, ref) => {
  const inputRef = useRef(null);

  useEffect(() => {
    // allow global quick-action trigger to open file picker
    const handler = () => inputRef.current?.click();
    window.addEventListener('ai:resume-upload', handler);
    return () => window.removeEventListener('ai:resume-upload', handler);
  }, []);

  useEffect(() => {
    if (!ref) return;
    if (typeof ref === 'function') ref(inputRef.current);
    else ref.current = inputRef.current;
  }, [ref]);

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) onUpload({ target: { files: [file] } });
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="w-full">
      <label onDrop={handleDrop} onDragOver={handleDragOver} className="flex flex-col items-center justify-center w-full h-64 border-2 border-slate-600 border-dashed rounded-2xl cursor-pointer bg-slate-800/30 hover:bg-slate-800/50 hover:border-indigo-500 transition-all duration-300 group relative">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg className="w-12 h-12 mb-4 text-slate-400 group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
          <p className="mb-2 text-sm text-slate-300"><span className="font-semibold text-indigo-400">Click to upload</span> or drag and drop</p>
          <p className="text-xs text-slate-500">PDF, DOC, DOCX (Max 5MB)</p>
        </div>

        {loading && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-2xl">
            <div className="w-10 h-10 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin" aria-hidden="true"></div>
            <span className="sr-only">Analyzing resume</span>
          </div>
        )}

        <input ref={inputRef} type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={onUpload} />
      </label>
    </div>
  );
});

export default ResumeUpload;
