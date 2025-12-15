// src/pages/AdminLogin.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext'; 
import axios from 'axios';
import { BASE_URL } from '../components/helper'; // <-- Import path check karjo (Jo helper file src folder ma hoy to '../helper')

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            // FIX: Localhost hatavi ne BASE_URL use karyu
            const res = await axios.post(`${BASE_URL}/login`, { email, password });
            
            if (res.data.user && res.data.user.role === 'ADMIN') {
                // Jo user ADMIN hoy to j login karavo
                login(res.data.user, res.data.token);
                navigate('/admin/dashboard');
            } else {
                // Jo ADMIN na hoy to error aapo
                setError('Access Denied. Only admins are allowed.');
            }
        } catch (err) {
            setError('Invalid credentials or server error.');
            console.error(err);
        }
    };

    return (
        <div style={{ padding: '50px', maxWidth: '400px', margin: 'auto' }}>
            <h1>Admin Login</h1>
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Email</label><br />
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Password</label><br />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px' }}
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit" style={{ padding: '10px 20px' }}>Login</button>
            </form>
        </div>
    );
};

export default AdminLogin;