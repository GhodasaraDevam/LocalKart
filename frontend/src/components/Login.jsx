import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { motion } from 'framer-motion';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginWithCredentials } = useAuth();

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!form.password.trim()) {
      setError('Password is required');
      return;
    }

    try {
      setLoading(true);
      await loginWithCredentials({
        email: form.email.trim(),
        password: form.password,
        remember: form.remember,
      });
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4f3f8]">
      <div className="absolute inset-0 bg-gradient-to-r from-[#ebe8ff]/45 via-transparent to-[#ffeedd]/45" />

      <div className="absolute top-14 left-14 w-20 h-20 rounded-[24px] bg-[#b7a9f8] rotate-12 grid place-items-center shadow-sm">
        <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>shopping_bag</span>
      </div>

      <div className="absolute left-8 top-[52%] w-12 h-12 rounded-full bg-white/70 grid place-items-center shadow-sm border border-white">
        <span className="material-symbols-outlined text-[#b9adf7]" style={{ fontSize: '20px' }}>location_on</span>
      </div>

      <div className="absolute left-5 bottom-6 w-8 h-8 rounded-full bg-white/80 border border-slate-200 grid place-items-center shadow-sm">
        <span className="material-symbols-outlined text-slate-600" style={{ fontSize: '18px' }}>dark_mode</span>
      </div>

      <div className="absolute right-14 bottom-16 w-16 h-16 rounded-[18px] bg-[#f2bf90] -rotate-12 grid place-items-center shadow-sm">
        <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>nutrition</span>
      </div>

      <div className="relative z-10 min-h-screen grid place-items-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-[360px] bg-white/78 backdrop-blur-sm border border-white rounded-[24px] shadow-[0_16px_45px_rgba(21,25,40,0.06)] px-9 py-10"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6b4cf6] to-[#ff8b4a] grid place-items-center shadow-md shadow-[#6b4cf6]/25">
              <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>home</span>
            </div>

            <h1 className="mt-5 text-[44px] leading-none font-bold text-[#101828]">LocalKart</h1>
            <p className="mt-2 text-slate-500">Hyperlocal. Fresh. Fast.</p>

            <div className="mt-8 w-full grid grid-cols-2 gap-3">
              <button type="button" className="h-11 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold flex items-center justify-center gap-2">
                <span className="text-[#ea4335] font-bold">G</span>
                Google
              </button>
              <button type="button" className="h-11 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold flex items-center justify-center gap-2">
                <span className="text-black text-base leading-none"></span>
                Apple
              </button>
            </div>

            <div className="mt-7 w-full flex items-center gap-3">
              <div className="h-px bg-slate-200 flex-1" />
              <p className="text-[11px] tracking-[0.18em] font-semibold text-slate-500">OR CONTINUE WITH</p>
              <div className="h-px bg-slate-200 flex-1" />
            </div>

            <form className="mt-7 w-full" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full h-12 rounded-xl border border-slate-200 bg-[#fdfdff] px-4 text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#6b4cf6]/20"
              />

              <div className="mt-3 relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className="w-full h-12 rounded-xl border border-slate-200 bg-[#fdfdff] px-4 pr-11 text-slate-700 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#6b4cf6]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input
                    type="checkbox"
                    checked={form.remember}
                    onChange={(e) => handleChange('remember', e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#6b4cf6] focus:ring-[#6b4cf6]"
                  />
                  Remember me
                </label>
                <Link to="/forgot-password" className="text-[#6b4cf6] font-semibold hover:underline">
                  Forgot Password?
                </Link>
              </div>

              {error && <p className="mt-3 text-left text-sm text-red-500">{error}</p>}

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                disabled={loading}
                className="mt-4 w-full h-12 rounded-xl bg-gradient-to-r from-[#6b4cf6] to-[#6947f0] text-white font-bold shadow-[0_10px_20px_rgba(107,76,246,0.28)]"
              >
                {loading ? 'Signing in...' : 'Login to account →'}
              </motion.button>
            </form>

            <p className="mt-7 text-sm text-slate-500">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#ff7a18] font-semibold hover:underline">
                Sign up for free
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
