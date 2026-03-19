import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { motion } from 'framer-motion';

const countryCodes = [
  { code: '+1', flag: '🇺🇸', name: 'United States' },
  { code: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+7', flag: '🇷🇺', name: 'Russia' },
  { code: '+52', flag: '🇲🇽', name: 'Mexico' },
  { code: '+55', flag: '🇧🇷', name: 'Brazil' },
];

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    shopName: '',
    location: '',
    role: 'BUYER',
    termsAccepted: false,
  });

  const { registerWithCredentials } = useAuth();
  const navigate = useNavigate();

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return 'Full Name is required';
    if (!form.email.trim()) return 'Email is required';
    if (!form.password.trim()) return 'Password is required';
    if (form.password.length < 6) return 'Password must be at least 6 characters';
    if (form.password !== form.confirmPassword) return 'Passwords do not match';
    if (form.role === 'SELLER' && !form.shopName.trim()) return 'Shop name is required for sellers';
    if (!form.termsAccepted) return 'Please accept Terms and Privacy Policy';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      await registerWithCredentials({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim(),
        role: form.role,
        shopName: form.shopName.trim(),
      });
      setSuccess('Account created successfully. Please login.');
      setTimeout(() => navigate('/login'), 900);
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4fb] text-[#111827] px-4 sm:px-8">
      <div className="mx-auto w-full max-w-[820px] pt-6 sm:pt-7">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="signup-logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7B5CFF" />
                  <stop offset="100%" stopColor="#FF7E40" />
                </linearGradient>
              </defs>
              <path d="M20 2L5 14H35L20 2Z" fill="url(#signup-logo-grad)" />
              <path d="M8 16H32V30C32 32.2091 30.2091 34 28 34H12C9.79086 34 8 32.2091 8 30V16Z" fill="url(#signup-logo-grad)" fillOpacity="0.9" />
              <path d="M20 38L17 34H23L20 38Z" fill="url(#signup-logo-grad)" />
              <path d="M14 16V13C14 9.68629 16.6863 7 20 7C23.3137 7 26 9.68629 26 13V16" opacity="0.5" stroke="white" strokeLinecap="round" strokeWidth="2" />
            </svg>
            <span className="text-sm font-semibold tracking-[-0.01em] text-[#0f172a]">LocalKart</span>
          </Link>

          <p className="text-[15px] text-[#64748b]">
            Already have an account?
            <Link to="/login" className="ml-2 font-semibold text-[#4f46e5] hover:text-[#4338ca]">Log In</Link>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto mt-14 w-full max-w-[470px] rounded-[18px] bg-[#f9fafc] border border-[#e7eaf1] shadow-[0_18px_48px_rgba(15,23,42,0.12)] px-9 sm:px-10 py-10"
        >
          <h1 className="text-center text-[46px] leading-none font-bold text-[#0f172a]">Create an account</h1>
          <p className="mt-3 text-center text-[20px] text-[#64748b]">Join the largest community of local sellers and buyers</p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <button type="button" className="h-12 rounded-xl border border-[#dbe1ea] bg-white text-[16px] font-medium text-[#1f2937] flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[#94a3b8]" style={{ fontSize: '17px' }}>mail</span>
              Google
            </button>
            <button type="button" className="h-12 rounded-xl border border-[#dbe1ea] bg-white text-[16px] font-medium text-[#1f2937] flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[#94a3b8]" style={{ fontSize: '17px' }}>apple</span>
              Apple
            </button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#d8dfeb]" />
            <span className="text-[12px] tracking-[0.2em] font-semibold text-[#94a3b8]">OR USE EMAIL</span>
            <span className="h-px flex-1 bg-[#d8dfeb]" />
          </div>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Full Name</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>person</span>
                <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} type="text" placeholder="John Doe" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-3 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>mail</span>
                <input value={form.email} onChange={(e) => handleChange('email', e.target.value)} type="email" placeholder="name@company.com" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-3 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Phone (optional)</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>call</span>
                <input value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} type="text" placeholder="9876543210" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-3 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>lock</span>
                  <input value={form.password} onChange={(e) => handleChange('password', e.target.value)} type={showPassword ? 'text' : 'password'} placeholder="••••••••" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-10 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Confirm Password</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>lock</span>
                  <input value={form.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} type={showConfirmPassword ? 'text' : 'password'} placeholder="••••••••" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-10 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
                  <button type="button" onClick={() => setShowConfirmPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{showConfirmPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Location</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>location_on</span>
                <input value={form.location} onChange={(e) => handleChange('location', e.target.value)} type="text" placeholder="City, Country" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-3 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Account Type</label>
              <select value={form.role} onChange={(e) => handleChange('role', e.target.value)} className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white px-3 text-[16px] text-[#334155] outline-none focus:ring-2 focus:ring-[#6d5df6]/20">
                <option value="BUYER">Buyer</option>
                <option value="SELLER">Seller</option>
              </select>
            </div>

            {form.role === 'SELLER' && (
              <div>
                <label className="mb-2 block text-[14px] font-semibold text-[#1e293b]">Shop Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" style={{ fontSize: '18px' }}>storefront</span>
                  <input value={form.shopName} onChange={(e) => handleChange('shopName', e.target.value)} type="text" placeholder="Your shop name" className="h-12 w-full rounded-xl border border-[#dbe1ea] bg-white pl-10 pr-3 text-[16px] text-[#334155] placeholder:text-[#94a3b8] outline-none focus:ring-2 focus:ring-[#6d5df6]/20" />
                </div>
              </div>
            )}

            <label className="flex items-start gap-2.5 pt-1 text-[13px] text-[#64748b]">
              <input checked={form.termsAccepted} onChange={(e) => handleChange('termsAccepted', e.target.checked)} type="checkbox" className="mt-0.5 h-4 w-4 rounded border-[#dbe1ea]" />
              <span>
                By creating an account, I agree to the <button type="button" className="text-[#4f46e5] font-medium">Terms of Service</button> and <button type="button" className="text-[#4f46e5] font-medium">Privacy Policy</button>.
              </span>
            </label>

            {error && <p className="text-[13px] text-red-500">{error}</p>}
            {success && <p className="text-[13px] text-green-600">{success}</p>}

            <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.99 }} disabled={loading} type="submit" className="mt-1 h-12 w-full rounded-xl bg-gradient-to-r from-[#5f49f3] to-[#6f55f8] text-white text-[22px] font-semibold shadow-[0_8px_20px_rgba(99,73,243,0.35)]">
              {loading ? 'Creating...' : 'Create Account →'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}