import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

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
  const [signupMethod, setSignupMethod] = useState('email');
  const [name, setName] = useState(''); // Added name state
  const [nameError, setNameError] = useState(''); // Added nameError state
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState('buyer');
  const [signupEmailError, setSignupEmailError] = useState('');
  const [signupPasswordError, setSignupPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [currentPage, setCurrentPage] = useState('signup');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [showCountryCodeDropdown, setShowCountryCodeDropdown] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState({ code: '+91', flag: '🇮🇳', name: 'India' });
  const [verificationTarget, setVerificationTarget] = useState('');
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [error, setError] = useState('');
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const { login } = useAuth();

  const validateName = (name) => {
    if (!name) return 'Name is required.';
    return '';
  };

  const validateEmail = (email) => {
    if (!email) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) return 'Invalid email format.';
    return '';
  };

  const validatePassword = (password) => {
    if (!password) return 'Password is required.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    return '';
  };

  const validateConfirmPassword = (password, confirm) => {
    if (!confirm) return 'Please confirm your password.';
    if (password !== confirm) return 'Passwords do not match.';
    return '';
  };

  const validatePhoneNumber = (number) => {
    if (!number) return 'Phone number is required.';
    if (!/^\d{7,15}$/.test(number)) return 'Phone number must be 7–15 digits.';
    return '';
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryCodeDropdown(false);
  };

  const handlePhoneNumberChange = (e) => {
    setPhoneNumber(e.target.value);
    if (phoneNumberError) setPhoneNumberError('');
  };

  const handleSignup = async () => {
    let hasError = false;
    setError('');
    
    const nameErr = validateName(name);
    if (nameErr) {
        setNameError(nameErr);
        hasError = true;
    }

    if (signupMethod === 'email') {
      const emailErr = validateEmail(signupEmail);
      if (emailErr) {
        setSignupEmailError(emailErr);
        hasError = true;
      }
    } else {
      const phoneErr = validatePhoneNumber(phoneNumber);
      if (phoneErr) {
        setPhoneNumberError(phoneErr);
        hasError = true;
      }
    }

    const passErr = validatePassword(signupPassword);
    if (passErr) {
      setSignupPasswordError(passErr);
      hasError = true;
    }

    const confirmErr = validateConfirmPassword(signupPassword, confirmPassword);
    if (confirmErr) {
      setConfirmPasswordError(confirmErr);
      hasError = true;
    }

    if (hasError) return;

    const identifier = signupMethod === 'email' 
      ? signupEmail 
      : `${selectedCountry.code}${phoneNumber}`;

    try {
      const res = await fetch('http://localhost:5000/request-signup-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, // Sending name to backend
          email: signupMethod === 'email' ? signupEmail : null,
          phone: signupMethod === 'phone' ? identifier : null,
          password: signupPassword,
          role: userType.toUpperCase()
        })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setVerificationTarget(identifier);
        setCurrentPage('verification');
      } else {
        setError(data.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      console.error('Signup error:', err);
    }
  };

  // FIX: Centralized useEffect for handling Google OAuth popup message
  useEffect(() => {
    const handleMessage = (event) => {
      // Security: check the message origin
      if (event.origin !== "http://localhost:5000") return;

      const { user, token, error } = event.data;
      
      if (error) {
        console.error("Google Login Error:", error);
        setError("Google signup failed. Please try again.");
        return;
      }

      if (user && token) {
        console.log("✅ Google Auth Success. Token Received:", token);
        login(user, token); // This saves the user and token to your context
        navigate('/');      // Redirect to home
      }
    };

    window.addEventListener("message", handleMessage);

    // Cleanup: remove the listener when the component unmounts
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [login, navigate]); // Dependencies for the hook

  // FIX: Simplified function to only open the popup
  const handleGoogleLogin = () => {
    window.open(
      'http://localhost:5000/auth/google',
      'GoogleLoginPopup',
      'width=500,height=600'
    );
  };

  const handleCodeChange = (e, index) => {
    const { value } = e.target;
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);
      setOtpError('');
      if (value && index < 5) inputRefs.current[index + 1]?.focus();
    }
  };

  const handleCodeKeyDown = (e, index) => {
    if (e.key === 'Backspace' && verificationCode[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const otpEntered = verificationCode.join('');
    if (otpEntered.length !== 6) {
      setOtpError('Please enter all 6 digits');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/verify-signup-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: verificationTarget,
          otp: otpEntered
        })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        // If the response includes token and user data, login automatically
        if (data.token && data.user) {
          login(data.user, data.token);
        } else {
          navigate('/login'); // Otherwise, redirect to login page
        }
      } else {
        setOtpError(data.message || 'OTP verification failed');
      }
    } catch (err) {
      setOtpError('Network error. Please try again.');
      console.error('OTP verification error:', err);
    }
  };

  useEffect(() => {
    if (currentPage === 'verification') inputRefs.current[0]?.focus();
  }, [currentPage]);

  // The UI (JSX) remains unchanged
  return (
    <div className="min-h-screen bg-white flex flex-col items-center pt-0 font-sans">
      <style>{`html, body { margin: 0; padding: 0; overflow-x: hidden; }`}</style>

      {currentPage === 'signup' && (
        <div className="bg-white p-4 rounded-lg w-full max-w-md px-4 sm:px-8">
          <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">Signup</h1>

          {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-sm">{error}</div>}

          <div className="flex rounded-full mb-3 gap-x-2">
            <button
              className={`flex-1 py-2 px-4 rounded-full ${signupMethod === 'email' ? 'border border-blue-600 text-blue-600 shadow' : 'border border-gray-300 text-gray-500'}`}
              onClick={() => setSignupMethod('email')}
            >
              📧 Email
            </button>
            <button
              className={`flex-1 py-2 px-4 rounded-full ${signupMethod === 'phone' ? 'border border-blue-600 text-blue-600 shadow' : 'border border-gray-300 text-gray-500'}`}
              onClick={() => setSignupMethod('phone')}
            >
              📱 Phone
            </button>
          </div>

          <div className="space-y-3 mb-3 relative">
             <input 
                type="text" 
                placeholder="Full Name" 
                className={`w-full px-3 py-2 border rounded-md ${nameError ? 'border-red-500' : 'border-gray-300'}`} 
                value={name} 
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) setNameError('');
                }} 
                onBlur={() => setNameError(validateName(name))}
            />
            {nameError && <p className="text-red-500 text-xs">{nameError}</p>}
            
            {signupMethod === 'email' ? (
              <>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className={`w-full px-3 py-2 border rounded-md ${signupEmailError ? 'border-red-500' : 'border-gray-300'}`} 
                  value={signupEmail} 
                  onChange={(e) => {
                    setSignupEmail(e.target.value);
                    if (signupEmailError) setSignupEmailError('');
                  }} 
                  onBlur={(e) => setSignupEmailError(validateEmail(e.target.value))} 
                />
                {signupEmailError && <p className="text-red-500 text-xs">{signupEmailError}</p>}
              </>
            ) : (
              <>
                <div className={`flex items-center w-full border rounded-md ${phoneNumberError ? 'border-red-500' : 'border-gray-300'}`}>
                  <div className="flex items-center px-3 py-2 cursor-pointer" onClick={() => setShowCountryCodeDropdown(!showCountryCodeDropdown)}>
                    <span className="mr-2">{selectedCountry.flag}</span>
                    <span>{selectedCountry.code}</span>
                  </div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="flex-1 px-3 py-2 border-l" 
                    value={phoneNumber} 
                    onChange={handlePhoneNumberChange} 
                    onBlur={() => setPhoneNumberError(validatePhoneNumber(phoneNumber))}
                  />
                </div>
                {phoneNumberError && <p className="text-red-500 text-xs">{phoneNumberError}</p>}
                {showCountryCodeDropdown && (
                  <div className="absolute z-10 w-full bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto mt-1">
                    {countryCodes.map((country) => (
                      <div 
                        key={country.code} 
                        className="px-3 py-2 cursor-pointer hover:bg-gray-100 flex items-center" 
                        onClick={() => handleCountrySelect(country)}
                      >
                        <span className="mr-2">{country.flag}</span>
                        <span className="font-medium">{country.code}</span>
                        <span className="ml-2 text-gray-600 text-sm">{country.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            <input 
              type="password" 
              placeholder="Create Password" 
              className={`w-full px-3 py-2 border rounded-md ${signupPasswordError ? 'border-red-500' : 'border-gray-300'}`} 
              value={signupPassword} 
              onChange={(e) => {
                setSignupPassword(e.target.value);
                if (signupPasswordError) setSignupPasswordError('');
              }} 
              onBlur={() => setSignupPasswordError(validatePassword(signupPassword))} 
            />
            {signupPasswordError && <p className="text-red-500 text-xs">{signupPasswordError}</p>}

            <input 
              type="password" 
              placeholder="Confirm Password" 
              className={`w-full px-3 py-2 border rounded-md ${confirmPasswordError ? 'border-red-500' : 'border-gray-300'}`} 
              value={confirmPassword} 
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (confirmPasswordError) setConfirmPasswordError('');
              }} 
              onBlur={() => setConfirmPasswordError(validateConfirmPassword(signupPassword, confirmPassword))} 
            />
            {confirmPasswordError && <p className="text-red-500 text-xs">{confirmPasswordError}</p>}
          </div>

          <div className="flex items-center justify-center mb-3 space-x-6">
            <span className="text-gray-700 font-medium">I am a:</span>
            <label className="inline-flex items-center">
              <input 
                type="radio" 
                name="userType" 
                value="buyer" 
                checked={userType === 'buyer'} 
                onChange={() => setUserType('buyer')} 
                className="form-radio text-blue-600" 
              />
              <span className="ml-2 text-gray-700">Buyer</span>
            </label>
            <label className="inline-flex items-center">
              <input 
                type="radio" 
                name="userType" 
                value="seller" 
                checked={userType === 'seller'} 
                onChange={() => setUserType('seller')} 
                className="form-radio text-blue-600" 
              />
              <span className="ml-2 text-gray-700">Seller</span>
            </label>
          </div>

          <button 
            onClick={handleSignup} 
            className="w-full bg-blue-600 text-white py-2 rounded-full font-semibold text-sm hover:bg-blue-700 transition-colors"
          >
            Signup
          </button>

          <p className="text-center text-xs mt-2">
            Already have an account?{' '}
            <button onClick={() => navigate('/login')} className="text-blue-600 hover:underline cursor-pointer">
              Login
            </button>
          </p>

          <div className="flex items-center my-3">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="mx-3 text-gray-500 text-xs">Or</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <div className="space-y-3">
            <button 
              className="w-full bg-gray-50 text-black py-2 font-medium rounded-full hover:bg-gray-100 flex items-center justify-center border border-gray-300"
              onClick={handleGoogleLogin}
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google logo"
                className="w-5 h-5"
              />
              <span className="ml-2 font-bold">Signup with Google</span>
            </button>
          </div>
        </div>
      )}

      {currentPage === 'verification' && (
        <div className="bg-white p-5 rounded-lg w-full max-w-md px-4 sm:px-8 text-center shadow-md">
          <h1 className="text-2xl font-bold mb-4 text-gray-800">Enter verification code</h1>
          <p className="text-gray-600 mb-2">We sent a 6-digit code to</p>
          <p className="text-gray-800 font-semibold text-lg mb-6">{verificationTarget}</p>

          <div className="flex justify-center gap-x-2 mb-6">
            {verificationCode.map((digit, index) => (
              <input 
                key={index} 
                type="text" 
                maxLength="1" 
                className="w-12 bg-white h-14 text-center text-2xl font-bold border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500" 
                value={digit} 
                onChange={(e) => handleCodeChange(e, index)} 
                onKeyDown={(e) => handleCodeKeyDown(e, index)} 
                ref={(el) => (inputRefs.current[index] = el)} 
              />
            ))}
          </div>

          {otpError && <p className="text-red-500 text-xs mb-4">{otpError}</p>}

          <button 
            onClick={handleVerifyOtp} 
            className="w-full bg-blue-600 text-white py-2 rounded-full font-semibold text-sm hover:bg-blue-700 transition-colors mb-4"
          >
            Verify
          </button>

          <button 
            onClick={() => setCurrentPage('signup')} 
            className="text-blue-600 hover:underline text-sm"
          >
            Back to signup
          </button>
        </div>
      )}
    </div>
  );
}
