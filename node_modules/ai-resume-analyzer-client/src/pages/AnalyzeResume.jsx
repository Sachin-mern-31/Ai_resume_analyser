import { useState, useRef } from 'react';
import ResumeUpload from '../components/ResumeUpload';
import ScoreCard from '../components/ScoreCard';
import FeedbackCard from '../components/FeedbackCard';
import Loader from '../components/Loader';
import { uploadResume } from '../services/resumeService';

function AnalyzeResume() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const uploadInputRef = useRef(null);

  const handleUpload = async (event) => {
    try {
      setError('');
      const selected = event?.target?.files && event.target.files[0];
      if (!selected) {
        setError('No file selected.');
        return;
      }

      // basic client-side validation
      const maxBytes = 5 * 1024 * 1024; // 5MB
      const allowed = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ];

      if (selected.size > maxBytes) {
        setError('File is too large. Max size is 5MB.');
        return;
      }

      if (!allowed.includes(selected.type)) {
        setError('Unsupported file type. Please upload PDF or Word documents.');
        return;
      }

      setFileName(selected.name);
      setFile(selected);
      setLoading(true);

      const data = await uploadResume(selected);

      setLoading(false);

      if (data && data.atsScore !== undefined) {
        setResult(data);
      } else {
        setResult(null);
        setError('Unable to analyze the resume. Please try again later.');
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
      setError('Upload failed. Check your network and try again.');
    }
  };

  const handleDownloadReport = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="glass-panel p-8 mb-8 text-center print:hidden">
        <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-3 tracking-tight">Analyze Your Resume</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-6 text-base md:text-lg font-light">Upload your resume file and receive an AI-powered evaluation with score, keyword guidance, and improvement recommendations.</p>
        <ResumeUpload onUpload={handleUpload} loading={loading} ref={uploadInputRef} />
        {fileName && (
          <p className="mt-4 text-slate-500 dark:text-slate-400 text-sm">Selected file: <span className="text-slate-800 dark:text-slate-200 font-medium">{fileName}</span> {loading && <span className="ml-2 text-indigo-500">(analyzing...)</span>}</p>
        )}
      </div>

      {error && (
        <div className="glass-panel p-5 bg-rose-100 dark:bg-rose-500/10 border-rose-300 dark:border-rose-500/30 text-rose-800 dark:text-rose-100 mb-6 print:hidden">
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="flex justify-center my-12 print:hidden">
          <Loader />
        </div>
      )}

      {!loading && result && (
        <div className="mt-8 space-y-6 print:mt-0">
          <div className="flex justify-between items-center print:hidden">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Analysis Results</h2>
            <button onClick={handleDownloadReport} className="btn-primary py-2 px-4 text-sm flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Download PDF
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <ScoreCard score={result.atsScore} />
            </div>
            <div className="lg:col-span-2">
              <FeedbackCard data={result} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AnalyzeResume;
