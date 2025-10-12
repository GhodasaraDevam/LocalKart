import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';

// --- Data Separation ---
// Constant data ne component ni bahar muki didhu.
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

// --- Validation Helpers ---
// Validation logic ne alag functions ma राखी chhe for clarity.
const validateEmail = (email) => {
    if (!email) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) return 'Invalid email format.';
    return '';
};

const validatePhoneNumber = (number) => {
    if (!number) return 'Phone number is required.';
    if (!/^\d+$/.test(number)) return 'Only digits allowed.';
    if (number.length < 7 || number.length > 15) return 'Phone number must be 7–15 digits.';
    return '';
};

const validatePassword = (password) => {
    if (!password) return 'Password is required.';
    if (password.length < 6) return 'Password must be at least 6 characters.';
    return '';
};


// --- Child Component: LoginForm ---
// Aa component khali Login form ni j chinta karse.
const LoginForm = ({ onGoogleLogin }) => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [loginMethod, setLoginMethod] = useState('email');
    const [showCountryCodeDropdown, setShowCountryCodeDropdown] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(countryCodes[2]); // Default to India
    
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    
    const [phoneNumber, setPhoneNumber] = useState('');
    const [phoneNumberError, setPhoneNumberError] = useState('');
    
    const [password, setPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');

    const [error, setError] = useState('');
    
    const handleLogin = async (e) => {
        e.preventDefault();
        // Clear previous errors
        setEmailError('');
        setPhoneNumberError('');
        setPasswordError('');
        setError('');

        // Validate inputs
        const emailErr = loginMethod === 'email' ? validateEmail(email) : '';
        const phoneErr = loginMethod === 'phone' ? validatePhoneNumber(phoneNumber) : '';
        const passwordErr = validatePassword(password);

        if (emailErr || phoneErr || passwordErr) {
            setEmailError(emailErr);
            setPhoneNumberError(phoneErr);
            setPasswordError(passwordErr);
            return;
        }

        const payload = loginMethod === 'email' 
            ? { email, password } 
            : { phone: `${phoneNumber}`, password };

        try {
            const res = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                credentials: 'include', // <-- SUDHARO AHI KARYO
            });

            const data = await res.json();

               if (!res.ok) {
            // Jo server mathi error aave (e.g., 401, 404) to ahi handle karo
            throw new Error(data.message || 'Invalid credentials');
        }
        
        
           login(data);

            // 2. <<--- MAIN LOGIC AHIYA CHHE: ROLE PRAMANE REDIRECT KARO --->>
            

        } catch (err) {
            console.error(err);
            setError('Server error. Please try again later.');
        }
    };
    
    return (
        <div className="bg-white p-5 rounded-lg w-full max-w-md px-4 sm:px-8">
            <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">Login</h1>
            {error && <div className="mb-4 p-2 bg-red-100 text-red-700 rounded text-sm">{error}</div>}

            <div className="flex rounded-full mb-6 gap-x-2">
                <button 
                    className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                        loginMethod === 'email' 
                        ? 'text-blue-600 border-blue-600 shadow-md border' 
                        : 'text-gray-500 border-gray-300 border hover:bg-gray-50'
                    }`} 
                    onClick={() => setLoginMethod('email')}
                >
                    📧 Email
                </button>
                <button 
                    className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                        loginMethod === 'phone' 
                        ? 'text-blue-600 border-blue-600 shadow-md border' 
                        : 'text-gray-500 border-gray-300 border hover:bg-gray-50'
                    }`} 
                    onClick={() => setLoginMethod('phone')}
                >
                    📱 Phone
                </button>
            </div>

            <div className="space-y-3 mb-3 relative">
                {loginMethod === 'email' ? (
                    <>
                        <input 
                            type="email" 
                            placeholder="Email" 
                            className={`w-full px-3 py-2 border rounded-md ${emailError ? 'border-red-500' : 'border-gray-300'}`} 
                            value={email} 
                            onChange={(e) => {
                                setEmail(e.target.value);
                                if (emailError) setEmailError('');
                            }} 
                            onBlur={() => setEmailError(validateEmail(email))} 
                        />
                        {emailError && <p className="text-red-500 text-xs">{emailError}</p>}
                    </>
                ) : (
                    <>
                        <div className={`flex items-center w-full border rounded-md ${phoneNumberError ? 'border-red-500' : 'border-gray-300'}`}>
                            <div 
                                className="flex items-center px-3 py-2 cursor-pointer border-r" 
                                onClick={() => setShowCountryCodeDropdown(!showCountryCodeDropdown)}
                            >
                                <span className="mr-2">{selectedCountry.flag}</span>
                                <span>{selectedCountry.code}</span>
                            </div>
                            <input 
                                type="tel" 
                                placeholder="Phone Number" 
                                className="flex-1 px-3 py-2 bg-transparent" 
                                value={phoneNumber} 
                                onChange={(e) => {
                                    setPhoneNumber(e.target.value);
                                    if (phoneNumberError) setPhoneNumberError('');
                                }} 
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
                                        onClick={() => {
                                            setSelectedCountry(country);
                                            setShowCountryCodeDropdown(false);
                                        }}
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
                    placeholder="Password" 
                    className={`w-full px-3 py-2 border rounded-md ${passwordError ? 'border-red-500' : 'border-gray-300'}`} 
                    value={password} 
                    onChange={(e) => {
                        setPassword(e.target.value);
                        if (passwordError) setPasswordError('');
                    }} 
                    onBlur={() => setPasswordError(validatePassword(password))} 
                />
                {passwordError && <p className="text-red-500 text-xs">{passwordError}</p>}
            </div>

            <div className="text-right mb-3">
                <button onClick={() => navigate('/forgot-password')} className="text-xs text-blue-600 hover:underline">
                    Forgot Password?
                </button>
            </div>

            <button onClick={handleLogin} className="w-full bg-blue-600 text-white py-2 rounded-full font-semibold text-sm hover:bg-blue-700 transition-colors">
                Login
            </button>

            <p className="text-center text-xs mt-3">
                <span className="font-bold">Don't have an Account?</span>{' '}
                <button onClick={() => navigate('/signup')} className="text-blue-600 font-semibold cursor-pointer hover:underline">
                    Signup
                </button>
            </p>

            <div className="flex items-center my-3">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="mx-3 text-gray-500 text-xs">Or</span>
                <div className="flex-grow border-t border-gray-200"></div>
            </div>

            <button className="w-full bg-gray-50 text-black py-2 font-medium rounded-full hover:bg-gray-100 flex items-center justify-center border border-gray-300 transition-colors" onClick={onGoogleLogin}>
                <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google logo" className="w-5 h-5" />
                <span className="ml-2 font-bold">Continue with Google</span>
            </button>
        </div>
    );
};


// --- Child Component: VerificationForm ---
// Aa component khali OTP verification ni j chinta karse.
const VerificationForm = ({ target, onBack }) => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
    const [otpError, setOtpError] = useState('');
    const inputRefs = useRef([]);

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    const handleCodeChange = (e, index) => {
        const { value } = e.target;
        if (/^\d*$/.test(value) && value.length <= 1) {
            const newCode = [...verificationCode];
            newCode[index] = value;
            setVerificationCode(newCode);
            setOtpError('');
            if (value && index < inputRefs.current.length - 1) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleCodeKeyDown = (e, index) => {
        if (e.key === 'Backspace' && verificationCode[index] === '' && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerifyOtp = async () => {
        const enteredOtp = verificationCode.join('');
        if (enteredOtp.length !== 6) {
            setOtpError('Please enter all 6 digits');
            return;
        }

        try {
            const res = await fetch('http://localhost:5000/verify-login-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    identifier: target,
                    otp: enteredOtp
                }),
                credentials: 'include', // <-- SUDHARO AHI KARYO
            });
            
            const data = await res.json();
            
            if (res.ok) {
                login(data.user); // Have token cookie mathi manage thashe
                navigate('/');
            } else {
                setOtpError(data.message || 'Invalid OTP');
            }
        } catch (err) {
            console.error('OTP verification error:', err);
            setOtpError('Network error. Please try again.');
        }
    };
    
    return (
        <div className="bg-white p-5 rounded-lg w-full max-w-md px-4 sm:px-8 text-center shadow-md">
            <h1 className="text-2xl font-bold mb-4 text-gray-800">Enter verification code</h1>
            <p className="text-gray-600 mb-2">We sent a 6-digit code to</p>
            <p className="text-gray-800 font-semibold text-lg mb-6">{target}</p>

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

            {otpError && <p className="text-red-500 text-xs mt-1 mb-4">{otpError}</p>}

            <button 
                onClick={handleVerifyOtp} 
                className="w-full bg-blue-600 text-white py-2 font-semibold text-sm hover:bg-blue-700 rounded-full transition-colors mb-4"
            >
                Verify
            </button>

            <button 
                onClick={onBack} 
                className="text-blue-600 hover:underline text-sm"
            >
                Back to login
            </button>
        </div>
    );
};


// --- Main Parent Component: Login ---
// Have aa main component khali page switch karvanu and Google login jevi global vastu handle karse.
export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [currentPage, setCurrentPage] = useState('login'); // 'login' or 'verification'
    const [verificationTarget, setVerificationTarget] = useState('');
    const [error, setError] = useState('');

    // Google Auth logic remains here as it's a top-level concern
   useEffect(() => {
        const handleMessage = (event) => {
            // Origin check karvu security mate jaruri chhe
            // Tamaro backend 5000 port parthi message mokle chhe
            if (event.origin !== "http://localhost:5000") return;

            // Step 1: Backend mathi aavela 'user' ane 'token' banne ne catch karo
            const { user, token, error } = event.data;

            if (error) {
                console.error("Google Login Error:", error);
                setError("Google login failed. Please try again.");
                return;
            }

            // Step 2: Check karo ke user ane token banne malya chhe
            if (user && token) {
                // Step 3: login function ne user ane token banne valo object aapo
                login({ user, token }); 
                navigate('/');
            }
        };

        window.addEventListener("message", handleMessage);
        
        // Cleanup function
        return () => window.removeEventListener("message", handleMessage);
    }, [login, navigate]);

    const handleGoogleLogin = () => {
        window.open('http://localhost:5000/auth/google', 'GoogleLoginPopup', 'width=500,height=600');
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-0 font-sans">
            <style>{`html, body { margin: 0; padding: 0; overflow-x: hidden; }`}</style>
            <header className="w-full mb-4 relative">
                <div className="flex justify-center items-center py-3 bg-white shadow-sm">
                    <span className="text-2xl font-bold text-gray-800 tracking-wider">
                        <span>L</span><span className="text-blue-600">O</span>CALKART
                    </span>
                </div>
            </header>

            {currentPage === 'login' ? (
                <LoginForm 
                    onGoogleLogin={handleGoogleLogin} 
                />
            ) : (
                <VerificationForm 
                    target={verificationTarget} 
                    onBack={() => setCurrentPage('login')} 
                />
            )}
        </div>
    );
}