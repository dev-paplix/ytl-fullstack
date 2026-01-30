import React from 'react';
import { useNavigate } from 'react-router-dom';

const DataAnalystDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userType');
        localStorage.removeItem('userId');
        navigate('/login');
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-900 text-white relative">
            <button
                onClick={handleLogout}
                className="absolute top-6 right-6 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-medium transition-colors shadow-lg"
            >
                Logout
            </button>
            <div className="text-center">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-red-500">
                    Data Analyst Dashboard
                </h1>
                <p className="mt-4 text-gray-400">Welcome to the Data Analytics Panel.</p>
            </div>
        </div>
    );
};

export default DataAnalystDashboard;
