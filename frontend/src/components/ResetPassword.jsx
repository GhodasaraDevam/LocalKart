import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

// 'Link' ni ahi jarur nathi etle kadhi nakhyu

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Aa badha hooks em j chhe
  const { token } = useParams();
  const navigate = useNavigate();

  // Functionality ma koi badlav nathi
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }

    try {
      const data = await authService.resetPassword({ token, password });

      setMessage(data.message);
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);

    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    // Aakha page ne center karva mate wrapper
    <div style={styles.pageWrapper}>

      {/* Main white box */}
      <div style={styles.authContainer}>
        
          <div className="flex justify-center items-center py-3 bg-white shadow-sm">
                    <span className="text-2xl font-bold text-gray-800 tracking-wider">
                        <span>L</span><span className="text-blue-600">O</span>CALKART
                    </span>
                </div>

        <h2 style={styles.authTitle}>Set New Password</h2>
        <p style={styles.authSubtitle}>
          Please enter your new password below.
        </p>

        {/* 3. Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* New Password Input */}
          <div style={styles.inputGroup}>
            <input
              type="password"
              id="password"
              style={styles.formInput}
              placeholder="New Password" // Label ne badle placeholder
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {/* Confirm Password Input */}
          <div style={styles.inputGroup}>
            <input
              type="password"
              id="confirmPassword"
              style={styles.formInput}
              placeholder="Confirm New Password" // Label ne badle placeholder
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* 4. Messages (Error athva Success) */}
          {message && <p style={styles.successMessage}>{message}</p>}
          {error && <p style={styles.errorMessage}>{error}</p>}

          {/* 5. Submit Button */}
          <button type="submit" style={styles.btnPrimary}>
            Reset Password
          </button>
        </form>

        {/* Ahi 'Back to Login' link ni jarur nathi karan ke user ne redirect kari daisu */}
        
      </div>
      
    </div>
  );
};

// --- Baddhi CSS Styles Ahi JavaScript Objects ma Chhe ---

const styles = {
  // Aakha page ne center karva mate
  pageWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },

  // Main white box
  authContainer: {
    backgroundColor: '#ffffff',
    padding: '2.5rem 3rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    maxWidth: '450px',
    width: '100%',
    boxSizing: 'border-box',
  },

  // Logo & Titles
  logoContainer: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  logoText: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#333',
    margin: 0,
    letterSpacing: '1px',
  },
  authTitle: {
    fontSize: '1.45rem',
    fontWeight: '600',
    textAlign: 'center',
    color: '#212529',
    marginBottom: '0.5rem',
  },
  authSubtitle: {
    textAlign: 'center',
    color: '#6c757d',
    marginBottom: '2rem',
    fontSize: '0.95rem',
  },

  // Form Elements
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  inputGroup: {
    width: '100%',
  },
  formInput: {
    width: '100%',
    padding: '12px 15px',
    fontSize: '1rem',
    border: '1px solid #ced4da',
    borderRadius: '8px',
    boxSizing: 'border-box',
  },

  // Blue Button
  btnPrimary: {
    backgroundColor: '#0d6efd',
    color: 'white',
    fontSize: '1rem',
    fontWeight: '600',
    padding: '12px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
  },

  // Links & Messages
  link: { // (Aa component ma nathi vaprati, pan rakhi chhe)
    color: '#0d6efd',
    textDecoration: 'none',
    fontWeight: '500',
  },
  successMessage: {
    color: '#155724',
    backgroundColor: '#d4edda',
    border: '1px solid #c3e6cb',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center',
    fontSize: '0.9rem',
  },
  errorMessage: {
    color: '#721c24',
    backgroundColor: '#f8d7da',
    border: '1px solid #f5c6cb',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center',
    fontSize: '0.9rem',
  },
};

export default ResetPassword;