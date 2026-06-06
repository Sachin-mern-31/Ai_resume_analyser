function ScoreCard({ score }) {
  // Determine color based on score
  let scoreColor = 'from-indigo-400 to-purple-400';
  let ringColor = 'border-indigo-500/80 shadow-[0_0_15px_rgba(99,102,241,0.5)]';
  if (score >= 80) {
    scoreColor = 'from-green-400 to-emerald-500';
    ringColor = 'border-green-500/80 shadow-[0_0_15px_rgba(34,197,94,0.5)]';
  } else if (score < 50) {
    scoreColor = 'from-rose-400 to-red-500';
    ringColor = 'border-red-500/80 shadow-[0_0_15px_rgba(239,68,68,0.5)]';
  }

  return (
    <div className="glass-panel p-6 flex flex-col items-center justify-center text-center" aria-label="ATS Match Score">
      <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">ATS Match Score</h2>
      <div className={`relative flex items-center justify-center w-36 h-36 my-4 rounded-full bg-white/60 dark:bg-slate-900/50 border-[6px] ${ringColor}`}>
        <span className={`text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br ${scoreColor}`}> {score ?? 'N/A'} </span>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Score out of 100 based on keyword match, formatting, and impact.</p>
    </div>
  );
}

export default ScoreCard;
