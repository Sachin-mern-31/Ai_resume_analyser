import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-4 sm:px-6">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-b from-indigo-300/30 to-transparent blur-3xl rounded-full animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-t from-purple-300/30 to-transparent blur-3xl rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
          
          {/* Left Column (Text & CTA) */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full text-sm font-semibold tracking-wide shadow-sm border border-indigo-200 dark:border-indigo-700/50 mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 3.062v6.218c0 1.126-.694 2.102-1.694 2.684a3.066 3.066 0 01-1.028 3.526 3.066 3.066 0 01-3.722 0 3.066 3.066 0 01-1.028-3.526 3.066 3.066 0 01-1.694-2.684v-6.218a3.066 3.066 0 012.812-3.062zM9 6.5a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" /></svg>
              <span>Trusted by 10,000+ job seekers</span>
            </div>
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                Your Resume,
              </h1>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-400 leading-[1.1] animate-fade-in-up opacity-0" style={{ animationDelay: '0.25s' }}>
                AI Optimized
              </h2>
            </div>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
              Get real-time feedback on your resume's ATS score, job matching, missing skills, and interview readiness. Upload once, improve forever.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 pt-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
              <Link to="/analyze" className="bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold px-8 py-4 rounded-lg shadow-lg shadow-indigo-500/30 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                <span>Get Started Free</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </Link>
              <Link to="/register" className="border-2 border-slate-300 dark:border-slate-600 hover:border-indigo-600 dark:hover:border-indigo-400 text-slate-900 dark:text-white text-base font-semibold px-8 py-3.5 rounded-lg transition-all duration-300">
                Create Account
              </Link>
            </div>
            <div className="flex items-center justify-center lg:justify-start space-x-6 pt-4 text-sm text-slate-600 dark:text-slate-400 animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Free forever plan</span>
              </div>
            </div>
          </div>

          {/* Right Column (Visual Mockup) */}
          <div className="flex-1 w-full relative animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s' }}>
            <div className="relative w-full max-w-2xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 blur-3xl rounded-3xl"></div>
              <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                  <h3 className="text-lg font-bold mb-1">Resume Analysis Report</h3>
                  <p className="text-indigo-100 text-sm">Your personal career companion</p>
                </div>
                
                {/* Content */}
                <div className="p-8 space-y-8">
                  {/* ATS Score */}
                  <div>
                    <div className="flex justify-between items-end mb-3">
                      <h4 className="font-semibold text-slate-900 dark:text-white">ATS Compatibility Score</h4>
                      <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">92</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Excellent - Your resume will likely pass ATS screening</p>
                  </div>

                  {/* Job Match */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold mb-2">Job Match</p>
                      <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">88%</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold mb-2">Skills Gap</p>
                      <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">12%</p>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-900/20 p-4 rounded">
                    <p className="text-xs font-semibold text-orange-900 dark:text-orange-200 mb-1">Top Recommendation</p>
                    <p className="text-sm text-orange-800 dark:text-orange-300">Add project impact metrics and quantifiable achievements to strengthen bullet points</p>
                  </div>

                  {/* Action Items */}
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm mb-3">Action Items</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        <span className="text-slate-700 dark:text-slate-300">Add LinkedIn profile URL</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
                        <span className="text-slate-700 dark:text-slate-300">Expand experience descriptions</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                        <span className="text-slate-700 dark:text-slate-300">Remove dates older than 10 years</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 bg-white dark:bg-slate-950 border-y border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
              <div className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">10K+</div>
              <p className="text-slate-600 dark:text-slate-400 font-medium">Resumes Analyzed</p>
            </div>
            <div className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl md:text-5xl font-bold text-purple-600 dark:text-purple-400 mb-2">94%</div>
              <p className="text-slate-600 dark:text-slate-400 font-medium">ATS Pass Rate</p>
            </div>
            <div className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">2.5x</div>
              <p className="text-slate-600 dark:text-slate-400 font-medium">Better Interview Calls</p>
            </div>
            <div className="text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
              <div className="text-4xl md:text-5xl font-bold text-teal-600 dark:text-teal-400 mb-2">4.9★</div>
              <p className="text-slate-600 dark:text-slate-400 font-medium">User Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200/50 dark:border-slate-800/50 px-4 sm:px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">Everything you need to land your dream job</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Advanced AI-powered tools to optimize every aspect of your resume</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-indigo-50 dark:from-indigo-900/50 dark:to-indigo-800/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-indigo-200 transition-all duration-300">
                <svg className="w-7 h-7 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">ATS Score Analysis</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">Get instant feedback on how well your resume will pass through Applicant Tracking Systems used by recruiters.</p>
            </div>
            
            <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900/50 dark:to-purple-800/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-purple-200 transition-all duration-300">
                <svg className="w-7 h-7 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Smart Job Matching</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">Match your skills against job descriptions to identify gaps and opportunities in your career trajectory.</p>
            </div>
            
            <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/50 dark:to-blue-800/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-blue-200 transition-all duration-300">
                <svg className="w-7 h-7 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Actionable Insights</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">Receive specific, line-by-line recommendations to improve your resume's impact and get more interviews.</p>
            </div>

            <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-600 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300 animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-teal-100 to-teal-50 dark:from-teal-900/50 dark:to-teal-800/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-teal-200 transition-all duration-300">
                <svg className="w-7 h-7 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Keyword Optimization</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">Discover high-impact keywords for your industry and integrate them naturally into your resume.</p>
            </div>

            <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-600 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300 animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-orange-50 dark:from-orange-900/50 dark:to-orange-800/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-orange-200 transition-all duration-300">
                <svg className="w-7 h-7 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Interview Readiness</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">Prepare for interviews with insights about what interviewers will notice in your resume.</p>
            </div>

            <div className="group bg-white dark:bg-slate-800/50 p-8 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-600 hover:shadow-lg hover:shadow-rose-500/10 transition-all duration-300 animate-fade-in-up opacity-0" style={{ animationDelay: '0.7s' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-rose-100 to-rose-50 dark:from-rose-900/50 dark:to-rose-800/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-rose-200 transition-all duration-300">
                <svg className="w-7 h-7 text-rose-600 dark:text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Format Recommendations</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">Get guidance on structure, layout, and formatting best practices to make your resume stand out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 scroll-mt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">How it works</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Get results in three simple steps</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-indigo-200 via-purple-200 to-indigo-200 dark:from-indigo-800 dark:via-purple-800 dark:to-indigo-800 -translate-y-1/2 z-0 animate-pulse-slow"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-xl shadow-indigo-500/30 border-4 border-white dark:border-slate-900 animate-float" style={{ animationDelay: '0s' }}>1</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Upload Resume</h3>
              <p className="text-slate-600 dark:text-slate-400">Securely upload your current resume in PDF format.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 rounded-full bg-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-xl shadow-purple-500/30 border-4 border-white dark:border-slate-900 animate-float" style={{ animationDelay: '1s' }}>2</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">AI Analysis</h3>
              <p className="text-slate-600 dark:text-slate-400">Our models analyze structure, impact, and keywords instantly.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mb-6 shadow-xl shadow-blue-500/30 border-4 border-white dark:border-slate-900 animate-float" style={{ animationDelay: '2s' }}>3</div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Get Results</h3>
              <p className="text-slate-600 dark:text-slate-400">Review your score and apply the targeted feedback.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-12 md:p-20 text-center shadow-2xl shadow-indigo-600/30 border border-indigo-400/30 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3 blur-2xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">Ready to transform your resume?</h2>
              <p className="text-lg text-indigo-100 mb-10 max-w-2xl mx-auto leading-relaxed">Get instant AI-powered feedback and join thousands of professionals who've landed better jobs with optimized resumes.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/analyze" className="bg-white hover:bg-slate-100 text-indigo-600 font-bold text-base px-10 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-xl">
                  Try Free Analysis
                </Link>
                <Link to="/register" className="border-2 border-white hover:bg-white/10 text-white font-bold text-base px-10 py-3.5 rounded-lg transition-all duration-300">
                  Create Account
                </Link>
              </div>
              
              <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-indigo-100">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <span>Takes 2 minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <span>100% secure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200/50 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Features</Link></li>
                <li><Link to="/#how-it-works" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">How It Works</Link></li>
                <li><Link to="/analyze" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Analyze Resume</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Contact</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Blog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Follow</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20v-7.21H5.93v-2.94h2.36V7.46c0-2.18 1.8-3.63 3.88-3.63 1.04 0 1.88.1 2.33.14v2.34h-1.65c-1.59 0-1.9.75-1.9 1.86v2.34h3.79l-.48 2.94h-3.31V20M24 12.55c0-6.63-5.37-12-12-12s-12 5.37-12 12c0 5.99 4.39 10.93 10.13 11.85v-8.38h-3.05V12.41h3.05V9.73c0-3.02 1.8-4.69 4.56-4.69 1.32 0 2.7.1 2.7.1v2.97h-1.52c-1.52 0-1.82.94-1.82 1.9v2.29h3.1l-.5 3.02h-2.6v8.38c5.73-.92 10.13-5.87 10.13-11.85z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 11-3.14 1.53 4.48 4.48 0 00.33-1.54M1 1h4.61v14H1V1zm3.02 20c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-600 hover:text-white transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600 dark:text-slate-400 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <p>© {new Date().getFullYear()} ResuMind. All rights reserved.</p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                <span>Built with ❤️ for job seekers</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
