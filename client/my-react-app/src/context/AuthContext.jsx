import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    const API_URL = 'https://my-internship-api.onrender.com/api';

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common['x-auth-token'] = token;
            setIsAuthenticated(true);
            // In a real app, you might want to fetch user data here
        } else {
            delete axios.defaults.headers.common['x-auth-token'];
            setIsAuthenticated(false);
        }
        setLoading(false);
    }, [token]);

    const login = async (email, password) => {
        const config = { headers: { 'Content-Type': 'application/json' } };
        const body = JSON.stringify({ email, password });
        try {
            const res = await axios.post(`${API_URL}/auth/login`, body, config);
            localStorage.setItem('token', res.data.token);
            setToken(res.data.token);
            setIsAuthenticated(true);
        } catch (err) {
            console.error(err.response.data.msg);
            // You should handle and display this error to the user
            alert(err.response.data.msg);
        }
    };

    const signup = async (name, email, password) => {
        const config = { headers: { 'Content-Type': 'application/json' } };
        const body = JSON.stringify({ name, email, password });
        try {
            const res = await axios.post(`${API_URL}/auth/register`, body, config);
            localStorage.setItem('token', res.data.token);
            setToken(res.data.token);
            setIsAuthenticated(true);
        } catch (err) {
            console.error(err.response.data.msg);
            alert(err.response.data.msg);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setIsAuthenticated(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ token, isAuthenticated, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;