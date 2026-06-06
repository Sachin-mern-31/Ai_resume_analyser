function FeedbackCard({ data }) {
  if (!data) {
    return (
      <div className="glass-panel p-6">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-4">Analysis & Feedback</h2>
        <div className="p-4 bg-slate-100 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700/50 text-slate-600 dark:text-slate-300">
          <p>Upload a resume to receive a concise, actionable analysis and improvement suggestions.</p>
        </div>
      </div>
    );
  }

  const {
    strengths = [],
    weaknesses = [],
    missingKeywords = [],
    generalFeedback,
    formattingFeedback,
    actionableFeedback,
    actionItems = [],
    jobMatchScore,
    recommendedJobs = [],
    jobMatchFeedback,
  } = data;

  const mailBody = encodeURIComponent(`Hi,

I'd like to share my AI resume analysis summary:

${generalFeedback || ''}

Strengths:\n${strengths.join('\n')}

Areas to improve:\n${weaknesses.join('\n')}
`);

  return (
    <div className="glass-panel p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 flex items-center">
          <svg className="w-5 h-5 mr-2 text-indigo-500 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          AI Analysis Report
        </h2>

        <div className="flex items-center gap-3">
          <a href={`mailto:?subject=${encodeURIComponent('Resume Analysis')}&body=${mailBody}`} title="Share via email" className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-700 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m0 8V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2z" />
            </svg>
          </a>
        </div>
      </div>

      {generalFeedback && (
        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-500/20">
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{generalFeedback}</p>
        </div>
      )}

      {(jobMatchScore !== undefined || jobMatchFeedback || recommendedJobs.length > 0) && (
        <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200 dark:border-slate-700/50">
          <div className="flex items-center justify-between gap-4 mb-3">
            <div>
              <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">Job Match</h3>
              {jobMatchScore !== undefined && (
                <p className="text-xs text-slate-500 dark:text-slate-400">Match Score: {jobMatchScore}/100</p>
              )}
            </div>
          </div>

          {jobMatchFeedback && (
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">{jobMatchFeedback}</p>
          )}

          {recommendedJobs.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Recommended Roles</h4>
              <div className="flex flex-wrap gap-2">
                {recommendedJobs.map((job, i) => (
                  <span key={i} className="px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-700">
                    {job}
                  </span>
                ))}
              </div>
            </div>
          )}

          {actionableFeedback && (
            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
              <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">Actionable Feedback</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{actionableFeedback}</p>
            </div>
          )}

          {actionItems.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">Action Items</h4>
              <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
                {actionItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Strengths</h3>
          <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            {strengths.length > 0 ? strengths.map((s, i) => <li key={i}>{s}</li>) : <li>None identified.</li>}
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-rose-600 dark:text-rose-400">Areas for Improvement</h3>
          <ul className="list-disc pl-5 text-sm text-slate-600 dark:text-slate-300 space-y-1">
            {weaknesses.length > 0 ? weaknesses.map((w, i) => <li key={i}>{w}</li>) : <li>Looks good!</li>}
          </ul>
        </div>
      </div>

      {(missingKeywords.length > 0 || formattingFeedback) && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700/50 space-y-4">
          {missingKeywords.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-2">Missing Keywords to Consider</h3>
              <div className="flex flex-wrap gap-2">
                {missingKeywords.map((kw, i) => (
                  <span key={i} className="px-2 py-1 text-xs rounded-md bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200 border border-amber-200 dark:border-amber-800/50">{kw}</span>
                ))}
              </div>
            </div>
          )}
          
          {formattingFeedback && (
            <div>
              <h3 className="text-sm font-semibold text-blue-600 dark:text-blue-400">Formatting</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{formattingFeedback}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default FeedbackCard;
