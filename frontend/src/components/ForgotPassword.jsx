import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/authService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const data = await authService.forgotPassword({ email });
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.authContainer}>
        
        <div className="flex justify-center items-center py-3 bg-white shadow-sm">
            <span className="text-2xl font-bold text-gray-800 tracking-wider">
                <span>L</span><span className="text-blue-600">O</span>CALKART
            </span>
        </div>

        <h2 style={styles.authTitle}>Forgot Password</h2>
        <p style={styles.authSubtitle}>
          Enter your email and we'll send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              type="email"
              id="email"
              style={styles.formInput}
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {message && <p style={styles.successMessage}>{message}</p>}
          {error && <p style={styles.errorMessage}>{error}</p>} 

          <button type="submit" style={styles.btnPrimary}>
            Send Reset Link
          </button>
        </form>

        <div style={styles.authLink}>
          <p>
            Remembered your password? <Link to="/login" style={styles.link}>Back to Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

// Styles (Jem hatu em j rakhyu che)
const styles = {
  pageWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  authContainer: {
    backgroundColor: '#ffffff',
    padding: '2.5rem 3rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
    maxWidth: '450px',
    width: '100%',
    boxSizing: 'border-box',
  },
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
    fontSize: '1.35rem',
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
  authLink: {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.9rem',
    color: '#495057',
  },
  link: {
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

export default ForgotPassword;