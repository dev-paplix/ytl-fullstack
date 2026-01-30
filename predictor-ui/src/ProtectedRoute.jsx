import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const token = localStorage.getItem('accessToken');

    // If there is no token, redirect to login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // If there is a token, render the child routes (Outlet)
    return <Outlet />;
};

export default ProtectedRoute;
