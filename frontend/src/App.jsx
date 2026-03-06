import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import History from './pages/History';
import Emergency from './pages/Emergency';
import XrayUpload from './pages/XrayUpload';
import ProtectedRoute from './components/ProtectedRoute';

// Axios Interceptor for injecting JWT
axios.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('medinsight_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

function App() {
    console.log("App component is rendering...");
    return (
        <Router>
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-grow flex flex-col">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/emergency/:id" element={<Emergency />} />

                        {/* Protected Routes */}
                        <Route path="/upload" element={
                            <ProtectedRoute><Upload /></ProtectedRoute>
                        } />
                        <Route path="/xray-analysis" element={
                            <ProtectedRoute><XrayUpload /></ProtectedRoute>
                        } />
                        <Route path="/dashboard" element={
                            <ProtectedRoute><Dashboard /></ProtectedRoute>
                        } />
                        <Route path="/profile" element={
                            <ProtectedRoute><Profile /></ProtectedRoute>
                        } />
                        <Route path="/history" element={
                            <ProtectedRoute><History /></ProtectedRoute>
                        } />

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
