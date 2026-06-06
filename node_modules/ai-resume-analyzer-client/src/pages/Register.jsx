import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register, sendOtp } from '../services/authService';
import { useAuth } from '../context/AuthContext';

function Register() {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', otp: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendOtp = async (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await sendOtp(form.email);
      setSuccessMsg(`OTP sent to ${form.email}. It expires in 5 minutes.`);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    if (!form.otp) {
      setError('Please enter the OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        otp: form.otp
      });
      if (data && data.user) {
        setUser(data.user);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP or registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <section className="glass-panel w-full max-w-md p-8 md:p-10">
        <h1 className="text-3xl font-bold mb-2 text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-400 dark:to-purple-400 tracking-tight">Create an Account</h1>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-8 text-sm">Join to analyze your resume with AI.</p>
        
        {error && <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm rounded-lg">{error}</div>}
        {successMsg && <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm rounded-lg">{successMsg}</div>}

        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required className="glass-input w-full" placeholder="John Doe" />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
              <div className="relative flex items-center">
                <svg className="absolute left-3 w-5 h-5 text-slate-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M3 8a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                </svg>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className="glass-input w-full pl-10" placeholder="you@example.com" />
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required className="glass-input w-full" placeholder="••••••••" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-4 flex justify-center items-center">
              {loading ? 'Sending OTP...' : 'Continue with Email'}
            </button>
            <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-4">
              Already have an account? <Link to="/login" className="text-indigo-600 dark:text-indigo-400 hover:underline">Log in</Link>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Enter 6-digit OTP</label>
              <input type="text" name="otp" value={form.otp} onChange={handleChange} required className="glass-input w-full text-center tracking-widest text-lg" placeholder="123456" maxLength={6} />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-4 flex justify-center items-center">
              {loading ? 'Verifying...' : 'Verify & Register'}
            </button>
            <button type="button" onClick={() => setStep(1)} className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-center w-full mt-2">
              Back to edit details
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export default Register;
