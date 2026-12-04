import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role') || 'user';
        const username = localStorage.getItem('username') || (role === 'admin' ? 'Administrator' : 'Public User');

        if (token) {
            setUser({ token, role, username });
        }
        setLoading(false);
    }, []);

    // Login for Administrator — strict verification & validation
    const loginAdmin = async (username, password) => {
        const params = new URLSearchParams();
        params.append('username', username);
        params.append('password', password);

        const response = await api.post('auth/login', params, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        });

        const { access_token, role = 'admin' } = response.data;
        localStorage.setItem('token', access_token);
        localStorage.setItem('role', role);
        localStorage.setItem('username', username);

        setUser({ token: access_token, role, username });
        navigate('/dashboard');
        return response.data;
    };

    // Login for Public User — instant access, NO verification/password required
    const loginUser = async (displayName = 'Public User') => {
        const response = await api.post('auth/user-login', {
            name: displayName || 'Public User'
        });

        const { access_token, role = 'user' } = response.data;
        const resolvedName = displayName || 'Public User';
        localStorage.setItem('token', access_token);
        localStorage.setItem('role', role);
        localStorage.setItem('username', resolvedName);

        setUser({ token: access_token, role, username: resolvedName });
        navigate('/search');
        return response.data;
    };

    // Generic login method for compatibility
    const login = async (username, password, selectedRole = 'admin') => {
        if (selectedRole === 'admin') {
            return await loginAdmin(username, password);
        } else {
            return await loginUser(username);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('username');
        setUser(null);
        navigate('/login');
    };

    const isAdmin = user?.role === 'admin';
    const isUser = user?.role === 'user';

    return (
        <AuthContext.Provider value={{
            user,
            isAdmin,
            isUser,
            loginAdmin,
            loginUser,
            login,
            logout,
            loading
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
