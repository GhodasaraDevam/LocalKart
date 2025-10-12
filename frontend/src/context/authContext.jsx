import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true); // Main fix: Authentication check mate loading state
    const navigate = useNavigate();

    useEffect(() => {
        // App start thay tyare ek j var aa effect chalse
        // E check karse ke user/token localStorage ma chhe ke nai
        try {
            const storedToken = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');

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

   const login = (data) => {
        // 'data' object mathi 'user' ane 'token' kadho
        const userToSave = data.user;
        const tokenToSave = data.token;

        if (!userToSave || !tokenToSave) {
            console.error("Login function ne user athva token nathi malyo!", data);
            return; // Jo data barabar na hoy to aagal na vadho
        }

        // localStorage ane state ma data set karo
        localStorage.setItem('user', JSON.stringify(userToSave));
        localStorage.setItem('token', tokenToSave);
        setUser(userToSave);
        setToken(tokenToSave);

        // Role pramane navigate karo
        if (userToSave.role === 'ADMIN') {
            navigate('/admin/dashboard');
        } else {
            navigate('/');
        }
    };


    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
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