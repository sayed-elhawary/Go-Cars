import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { UserIcon, LockClosedIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCheckIcon = () => (
  <motion.div
    className="relative h-16 w-16"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1, transition: { duration: 0.8, ease: [0.68, -0.55, 0.265, 1.55], type: 'spring', stiffness: 80, damping: 20 } }}
    exit={{ scale: 0, opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
  >
    <motion.svg
      className="h-full w-full text-purple-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      initial={{ pathLength: 0, rotate: -30 }}
      animate={{ pathLength: 1, rotate: 0, transition: { duration: 1, ease: [0.68, -0.55, 0.265, 1.55] } }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </motion.svg>
  </motion.div>
);

const AdminLogin = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, formData, { timeout: 5000 });
      localStorage.setItem('token', res.data.token);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setLoading(false);
        navigate('/admin/dashboard');
      }, 1200);
    } catch (err) {
      console.error('Login error:', err.response || err.message);
      setError(t('loginFailed') + (err.response ? `: ${err.response.data.msg || err.response.statusText}` : ': Network error'));
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-gray-800 to-gray-900 min-h-screen font-sans flex items-center justify-center">
      <div className="bg-gradient-to-b from-indigo-100 to-white p-8 rounded-xl shadow-2xl max-w-md w-full transform transition-all duration-700 ease-in-out animate-scale-up">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">{t('adminLogin')}</h2>
        {error && (
          <div className="text-center text-red-500 bg-red-50 p-4 rounded-lg shadow-md mb-6 transition-all duration-700 ease-in-out">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1 flex items-center">
              <UserIcon className="h-5 w-5 mr-2 text-gray-500" />
              {t('username')}
            </label>
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder={t('username')}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1 flex items-center">
              <LockClosedIcon className="h-5 w-5 mr-2 text-gray-500" />
              {t('password')}
            </label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={t('password')}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-full text-white flex items-center justify-center bg-gradient-to-r ${
              loading ? 'from-gray-400 to-gray-500 cursor-not-allowed' : 'from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
            } transition-all duration-700 ease-in-out font-medium transform hover:scale-102`}
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
              </svg>
            ) : (
              <CheckCircleIcon className="h-5 w-5 mr-2 text-white" />
            )}
            {loading ? t('loggingIn') : t('login')}
          </button>
        </form>
      </div>
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55], type: 'spring', stiffness: 80, damping: 20 } }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.4, ease: 'easeInOut' } }}
            className="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
          >
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-full shadow-lg border border-purple-100/50">
              <CustomCheckIcon />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminLogin;
