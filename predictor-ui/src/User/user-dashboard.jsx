import React from 'react';
import { useNavigate } from 'react-router-dom';
import PredictionForm from '../components/PredictionForm';

const UserDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userType');
        localStorage.removeItem('userId');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 relative pb-12">
            {/* Header / Nav */}
            <div className="bg-white shadow-sm px-8 py-4 flex justify-between items-center mb-8">
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
                    User Dashboard
                </h1>
                <button
                    onClick={handleLogout}
                    className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-medium transition-colors text-sm"
                >
                    Logout
                </button>
            </div>

            {/* Content */}
            <div className="px-4 md:px-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">Strength Predictor</h2>
                    <p className="mt-2 text-gray-500">Welcome. Use the form below to predict cement strength.</p>
                </div>

                <PredictionForm />
            </div>
        </div>
    );
};

export default UserDashboard;
