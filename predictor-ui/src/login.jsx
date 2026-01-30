import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
            const response = await axios.post(`${apiUrl}/api/users/login/`, {
                email,
                password
            });

            const { access, refresh, userType, user_id } = response.data;

            // Store tokens
            localStorage.setItem('accessToken', access);
            localStorage.setItem('refreshToken', refresh);
            localStorage.setItem('userType', userType);
            localStorage.setItem('userId', user_id);

            // Redirect based on userType
            switch (userType) {
                case 'Admin':
                    navigate('/admin/dashboard');
                    break;
                case 'User':
                    navigate('/user/dashboard');
                    break;
                case 'Data_Analyst':
                    navigate('/data-analyst/dashboard');
                    break;
                default:
                    navigate('/user/dashboard');
                    break;
            }

        } catch (err) {
            console.error("Login Error:", err);
            if (err.response && err.response.data && err.response.data.error) {
                setError(err.response.data.error);
            } else {
                setError('Unable to sign in. Please check your credentials.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col justify-center px-6 lg:px-24 py-12">
            <div className="max-w-md w-full mx-auto md:mx-0">
                {/* Brand / Logo */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-blue-600">StrengthPredictor</h2>
                </div>

                {/* Headline */}
                <div className="mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-600 leading-tight mb-4">
                        Artificial Intelligence Driving <br />
                        Results For The <br />
                        Construction Industry
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Welcome back! Please login to your account.
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm">
                        <p>{error}</p>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        {/* Email Input */}
                        <div className="relative group">
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="peer w-full h-14 px-4 border border-gray-300 text-gray-900 focus:outline-none focus:border-blue-600 focus:border-l-4 transition-all placeholder-transparent"
                                placeholder="Email Address"
                                disabled={isLoading}
                            />
                            <label
                                htmlFor="email"
                                className="absolute left-4 -top-2.5 bg-white px-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                            >
                                Email Address
                            </label>
                            {/* Pre-fill simulation text from image if empty? No, sticking to functionality */}
                        </div>

                        {/* Password Input */}
                        <div className="relative group">
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="peer w-full h-14 px-4 border border-gray-300 text-gray-900 focus:outline-none focus:border-blue-600 focus:border-l-4 transition-all placeholder-transparent"
                                placeholder="Password"
                                disabled={isLoading}
                            />
                            <label
                                htmlFor="password"
                                className="absolute left-4 -top-2.5 bg-white px-1 text-xs text-gray-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-blue-600"
                            >
                                Password
                            </label>
                        </div>
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between pt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-500">Remember Me</span>
                        </label>
                        <a href="#" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                            Forgot Password?
                        </a>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 bg-blue-600 text-white font-medium h-12 rounded shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Loading...' : 'Login'}
                        </button>
                        <button
                            type="button"
                            className="flex-1 bg-white text-blue-600 font-medium h-12 rounded border border-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                            onClick={() => alert("Please contact Administrator to create an account.")}
                        >
                            Sign Up
                        </button>
                    </div>
                </form>

                {/* Social Login */}
                <div className="mt-12">
                    <p className="text-gray-400 text-sm mb-6">Or login with</p>
                    <div className="flex gap-8 text-sm font-semibold text-blue-600">
                        <a href="#" className="hover:text-blue-800">Facebook</a>
                        <a href="#" className="hover:text-blue-800">LinkedIn</a>
                        <a href="#" className="hover:text-blue-800">Google</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
