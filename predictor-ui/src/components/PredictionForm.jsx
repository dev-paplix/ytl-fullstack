import React, { useState } from 'react';
import axios from 'axios';

const FEATURES = [
    'CaO', 'SiO2', 'Al2O3', 'Fe2O3', 'MgO', 'SO3', 'K2O', 'Na2O', 'P2O5', 'TiO2', 'Total', 'LSF', 'SM', 'IM', 'C3A', 'LOI', 'Total Alkali', 'R_wp (%)', 'Alite_M3 (%)', 'Alite_M1 (%)', 'Alite_Sum (%)', 'Fraction_M1 (%)', 'Alite_CS (nm)', 'Belite_alpha (%)', 'Belite_beta (%)', 'Belite_Sum (%)', 'Alum_cubic (%)', 'Alum_ortho (%)', 'Alum_Sum (%)', 'Ferrite (%)', 'Lime (%)', 'Portlandite (%)', 'Periclase (%)', 'Quartz (%)', 'Arcanite (%)', 'Langbeinite (%)', 'Aphthitalite (%)', 'Gypsum (%)', 'Hemi-hydrate (%)', 'Anhydrite (%)', 'Calcite (%)', 'Dolomite(%)', 'SO3_XRD (%)', 'CO2_XRD (%)', 'Syngenite(%)', 'Ettringite(%)', 'Illite(%)', 'SSA', 'Res 45 um'
];

const PredictionForm = () => {
    const [formData, setFormData] = useState(
        FEATURES.reduce((acc, feature) => ({ ...acc, [feature]: '' }), {})
    );
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePopulateDemo = () => {
        const demoData = {
            "CaO": 64.5, "SiO2": 21.3, "Al2O3": 5.2, "Fe2O3": 3.1, "MgO": 2.1, "SO3": 2.8, "K2O": 0.6, "Na2O": 0.2, "P2O5": 0.1, "TiO2": 0.3, "Total": 99.8, "LSF": 95.0, "SM": 2.5, "IM": 1.6, "C3A": 8.5, "LOI": 1.2, "Total Alkali": 0.8, "R_wp (%)": 8.5, "Alite_M3 (%)": 45.0, "Alite_M1 (%)": 10.0, "Alite_Sum (%)": 55.0, "Fraction_M1 (%)": 18.2, "Alite_CS (nm)": 35.0, "Belite_alpha (%)": 2.0, "Belite_beta (%)": 15.0, "Belite_Sum (%)": 17.0, "Alum_cubic (%)": 4.0, "Alum_ortho (%)": 3.0, "Alum_Sum (%)": 7.0, "Ferrite (%)": 8.0, "Lime (%)": 1.5, "Portlandite (%)": 0.5, "Periclase (%)": 0.8, "Quartz (%)": 0.2, "Arcanite (%)": 0.0, "Langbeinite (%)": 0.0, "Aphthitalite (%)": 0.1, "Gypsum (%)": 3.5, "Hemi-hydrate (%)": 0.5, "Anhydrite (%)": 0.2, "Calcite (%)": 1.0, "Dolomite(%)": 0.5, "SO3_XRD (%)": 2.8, "CO2_XRD (%)": 0.5, "Syngenite(%)": 0.0, "Ettringite(%)": 0.0, "Illite(%)": 0.0, "SSA": 350.0, "Res 45 um": 5.0
        };
        setFormData(demoData);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setPrediction(null);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
            const token = localStorage.getItem('accessToken');

            // Convert values to numbers
            const payload = {};
            for (const key in formData) {
                payload[key] = parseFloat(formData[key]) || 0;
            }

            const response = await axios.post(
                `${apiUrl}/api/predictor/predict/`,
                payload,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            if (response.data && response.data['EN 28D']) {
                setPrediction(response.data['EN 28D']);
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to get prediction. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mx-auto my-8 w-full">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">New Prediction</h2>
                    <p className="text-gray-500 text-sm">Enter cement composition parameters below</p>
                </div>
                <button
                    type="button"
                    onClick={handlePopulateDemo}
                    className="text-sm text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors font-medium border border-blue-200"
                >
                    Auto-fill Demo Data
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12 gap-x-3 gap-y-4">
                    {FEATURES.map((feature) => (
                        <div key={feature} className="space-y-1">
                            <label className="block text-xs font-medium text-gray-500 truncate" title={feature}>
                                {feature}
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                name={feature}
                                value={formData[feature]}
                                onChange={handleChange}
                                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
                                placeholder="0.00"
                            />
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex items-center justify-end gap-4 border-t pt-6 border-gray-100">
                    {prediction !== null && (
                        <div className="mr-auto flex items-center gap-3 bg-green-50 px-4 py-2 rounded-xl border border-green-100">
                            <div className="p-1.5 bg-green-500 rounded-full text-white">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs text-green-600 font-semibold uppercase tracking-wider">Predicted EN 28D Strength</p>
                                <p className="text-xl font-bold text-green-700">{typeof prediction === 'number' ? prediction.toFixed(2) : prediction} <span className="text-sm font-normal opacity-75">MPa</span></p>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="mr-auto text-red-600 text-sm font-medium bg-red-50 px-4 py-2 rounded-lg border border-red-100">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:shadow-blue-600/40 transform active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </>
                        ) : (
                            'Run Prediction'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PredictionForm;
