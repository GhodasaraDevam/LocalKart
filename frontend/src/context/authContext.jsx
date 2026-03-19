import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'user';
const TOKEN_STORAGE_KEY = 'token';
const REMEMBER_KEY = 'rememberMe';

const getStorage = (remember) => (remember ? localStorage : sessionStorage);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true); // Main fix: Authentication check mate loading state
    const navigate = useNavigate();

    useEffect(() => {
        // App start thay tyare ek j var aa effect chalse
        // E check karse ke user/token localStorage ma chhe ke nai
        try {
            const rememberMe = localStorage.getItem(REMEMBER_KEY) === 'true';
            const storage = getStorage(rememberMe);

            const storedToken = storage.getItem(TOKEN_STORAGE_KEY) || localStorage.getItem(TOKEN_STORAGE_KEY);
            const storedUser = storage.getItem(AUTH_STORAGE_KEY) || localStorage.getItem(AUTH_STORAGE_KEY);

            if (storedToken && storedUser && storedUser !== "undefined") {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error('Error parsing data from localStorage:', error);
            // Agar kai problem aave to storage clear kari do
            localStorage.clear();
        } finally {
            // Check karvanu kaam patyu, have loading ne false karo
            setLoading(false);
        }
    }, []); // Empty array matlab ke aa fakt mount par chalse

    useEffect(() => {
        const handleAuthExpired = () => {
            localStorage.removeItem(AUTH_STORAGE_KEY);
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            sessionStorage.removeItem(AUTH_STORAGE_KEY);
            sessionStorage.removeItem(TOKEN_STORAGE_KEY);
            localStorage.removeItem(REMEMBER_KEY);
            setUser(null);
            setToken(null);
            navigate('/login');
        };

        window.addEventListener('localkart:auth-expired', handleAuthExpired);
        return () => window.removeEventListener('localkart:auth-expired', handleAuthExpired);
    }, [navigate]);

   const persistAuth = (userToSave, tokenToSave, remember = true) => {
       localStorage.removeItem(AUTH_STORAGE_KEY);
       localStorage.removeItem(TOKEN_STORAGE_KEY);
       sessionStorage.removeItem(AUTH_STORAGE_KEY);
       sessionStorage.removeItem(TOKEN_STORAGE_KEY);

       const storage = getStorage(remember);
       storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userToSave));
       storage.setItem(TOKEN_STORAGE_KEY, tokenToSave);
       localStorage.setItem(REMEMBER_KEY, String(remember));
   };

   const login = (data, remember = true) => {
        // 'data' object mathi 'user' ane 'token' kadho
        const userToSave = data.user;
        const tokenToSave = data.token;

        if (!userToSave || !tokenToSave) {
            console.error("Login function ne user athva token nathi malyo!", data);
            return; // Jo data barabar na hoy to aagal na vadho
        }

        // local/session storage ane state ma data set karo
        persistAuth(userToSave, tokenToSave, remember);
        setUser(userToSave);
        setToken(tokenToSave);

        // Role pramane navigate karo
        if (userToSave.role === 'ADMIN') {
            navigate('/admin/dashboard');
        } else {
            navigate('/');
        }
    };

    const loginWithCredentials = async ({ email, phone, password, remember = true }) => {
        const data = await authService.login({ email, phone, password });
        login(data, remember);
        return data;
    };

    const registerWithCredentials = async ({ name, email, password, role = 'BUYER', shopName = '', phone = '' }) => {
        return authService.register({ name, email, password, role, shopName, phone });
    };


    const logout = () => {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
        sessionStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(REMEMBER_KEY);
        setUser(null);
        setToken(null);
        navigate('/login');
    };

    // Have context ma user, token, and loading state badhu j available chhe
    const value = {
        user,
        token,
        loading,
        login,
        loginWithCredentials,
        registerWithCredentials,
        logout,
       setAuthUser: setUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}