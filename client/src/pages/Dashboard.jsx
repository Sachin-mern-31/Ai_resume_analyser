import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { getResumeHistory } from '../services/resumeService';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      const data = await getResumeHistory();
      setHistory(data || []);
      setLoading(false);
    }
    fetchHistory();
  }, []);

  const avgScore = history.length > 0 
    ? Math.round(history.reduce((acc, curr) => acc + (curr.atsScore || 0), 0) / history.length) 
    : 0;

  const latestAnalysis = history.length > 0 ? history[0] : null;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader />
      </div>
    );
  }

  const avgJobMatch = history.length > 0
    ? Math.round(history.reduce((acc, curr) => acc + (curr.jobMatchScore || 0), 0) / history.length)
    : 0;
  const latestStatus = latestAnalysis
    ? latestAnalysis.atsScore >= 80
      ? 'Strong Resume'
      : latestAnalysis.atsScore >= 60
      ? 'Needs refinement'
      : 'Requires update'
    : 'No analysis yet';

  return (
    <div className="grid gap-8 lg:grid-cols-[1.8fr_0.95fr] overflow-hidden">
      <main className="space-y-8 min-w-0">
        <section className="rounded-3xl border border-slate-200/70 dark:border-slate-800/70 bg-white/90 dark:bg-slate-950/95 shadow-2xl shadow-slate-900/5 dark:shadow-none p-8 backdrop-blur-sm overflow-hidden">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Dashboard overview</p>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">Welcome back, {user?.name || 'User'}.</h1>
              <p className="max-w-2xl text-slate-600 dark:text-slate-400">See your latest resume insights, track your ATS readiness, and take targeted actions to improve your job match rate.</p>
            </div>
            <Link to="/analyze" className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700">
              Analyze New Resume
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
              <p className="text-sm text-slate-500 dark:text-slate-400">Total Resumes</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{history.length}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Total uploads in your account</p>
            </div>
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
              <p className="text-sm text-slate-500 dark:text-slate-400">Average ATS score</p>
              <p className="mt-3 text-3xl font-semibold text-indigo-600 dark:text-indigo-300">{avgScore > 0 ? avgScore : 'N/A'}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Your average resume quality</p>
            </div>
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
              <p className="text-sm text-slate-500 dark:text-slate-400">Average job match</p>
              <p className="mt-3 text-3xl font-semibold text-teal-600 dark:text-teal-300">{avgJobMatch > 0 ? `${avgJobMatch}%` : 'N/A'}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">How well your resumes align to jobs</p>
            </div>
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
              <p className="text-sm text-slate-500 dark:text-slate-400">Latest status</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{latestStatus}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Based on your most recent analysis</p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200/70 dark:border-slate-800/70 bg-white/90 dark:bg-slate-950/95 shadow-2xl shadow-slate-900/5 dark:shadow-none p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Latest analysis</p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">Resume highlights</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
              <span className={`h-2.5 w-2.5 rounded-full ${latestAnalysis?.atsScore >= 80 ? 'bg-emerald-500' : latestAnalysis?.atsScore >= 60 ? 'bg-amber-400' : 'bg-rose-500'}`} />
              {latestAnalysis ? latestStatus : 'No analysis yet'}
            </div>
          </div>

          {latestAnalysis ? (
            <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6 min-w-0">
                <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 min-w-0">
                    <div className="min-w-0">
                      <p className="text-sm text-slate-500 dark:text-slate-400">File analyzed</p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white truncate max-w-full break-words">{latestAnalysis.fileName || 'Resume Document'}</h3>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 min-w-0">
                      <div className="rounded-3xl bg-white dark:bg-slate-950 p-4 text-center border border-slate-200 dark:border-slate-800">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">ATS</p>
                        <p className="mt-3 text-3xl font-semibold text-indigo-600 dark:text-indigo-300">{latestAnalysis.atsScore}</p>
                      </div>
                      <div className="rounded-3xl bg-white dark:bg-slate-950 p-4 text-center border border-slate-200 dark:border-slate-800">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Job match</p>
                        <p className="mt-3 text-3xl font-semibold text-teal-600 dark:text-teal-300">{latestAnalysis.jobMatchScore ?? 'N/A'}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 overflow-hidden">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Actionable feedback</p>
                    <p className="mt-3 text-base text-slate-900 dark:text-slate-100 break-words">{latestAnalysis.actionableFeedback || 'No specific feedback available yet.'}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 overflow-hidden">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Recommended jobs</p>
                    <p className="mt-3 text-base text-slate-900 dark:text-slate-100 break-words">{latestAnalysis.recommendedJobs?.join(', ') || 'No role recommendations yet.'}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 overflow-hidden">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Next step</p>
                    <p className="mt-3 text-base text-slate-900 dark:text-slate-100 break-words">{latestAnalysis.jobMatchFeedback || 'Review the summary and update your resume.'}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Top action items</p>
                <div className="mt-5 space-y-4">
                  {latestAnalysis.actionItems?.length > 0 ? latestAnalysis.actionItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-600"></span>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{item}</p>
                    </div>
                  )) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400">No action items assigned yet.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-8 text-slate-600 dark:text-slate-300">
              No recent analysis found. Upload a resume to get your first report.
            </div>
          )}
        </section>

        <section id="history" className="rounded-3xl border border-slate-200/70 dark:border-slate-800/70 bg-white/90 dark:bg-slate-950/95 shadow-2xl shadow-slate-900/5 dark:shadow-none p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">History</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Recent resume reports</h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Hover over a report for a quick quality snapshot.</p>
          </div>
          {history.length > 0 ? (
            <div className="space-y-4">
              {history.map((resume) => (
                <div key={resume._id} className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 dark:hover:border-indigo-500/40 overflow-hidden">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between min-w-0">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white truncate max-w-full break-words">{resume.fileName || 'Resume Document'}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Analyzed on {new Date(resume.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 justify-end min-w-0">
                      <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-3 text-center min-w-0">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Score</p>
                        <p className={`mt-2 text-xl font-semibold ${resume.atsScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : resume.atsScore < 50 ? 'text-rose-600 dark:text-rose-400' : 'text-indigo-600 dark:text-indigo-300'}`}>{resume.atsScore}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-3 text-center min-w-0">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Job Match</p>
                        <p className={`mt-2 text-xl font-semibold ${resume.jobMatchScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : resume.jobMatchScore < 50 ? 'text-rose-600 dark:text-rose-400' : 'text-teal-600 dark:text-teal-300'}`}>{resume.jobMatchScore ?? 'N/A'}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-8 text-center text-slate-500 dark:text-slate-400">
              No resumes analyzed yet. Get started by uploading one.
            </div>
          )}
        </section>
      </main>

      <aside className="space-y-6">
        <Sidebar />
        <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-white shadow-2xl shadow-indigo-500/20">
          <p className="text-sm uppercase tracking-[0.28em] text-indigo-200">Pro tip</p>
          <h3 className="mt-4 text-2xl font-semibold">Use feedback to stand out</h3>
          <p className="mt-3 text-sm text-indigo-100 leading-7">Improve your resume by focusing on performance metrics, role impact, and skills that match the jobs you want.</p>
          <Link to="/analyze" className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-slate-100 transition">Analyze another resume</Link>
        </div>
      </aside>
    </div>
  );
}

export default Dashboard;
