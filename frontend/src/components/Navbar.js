import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Bars3Icon, XMarkIcon, GlobeAltIcon } from '@heroicons/react/24/outline';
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

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem('token');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  const logout = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      localStorage.removeItem('token');
      navigate('/');
      setIsMenuOpen(false);
    }, 1200);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="relative">
      <nav className="bg-gradient-to-r from-white to-blue-100 text-gray-600 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-semibold tracking-tight text-gray-700 hover:text-purple-400 transition-all duration-700 ease-in-out hover:scale-102">
            Go Cars
          </Link>
          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-4">
            {isAdmin && (
              <>
                <Link
                  to="/"
                  className="px-4 py-2 rounded-full hover:bg-gray-50 hover:text-purple-500 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('dashboard')}
                </Link>
                <Link
                  to="/admin/cars"
                  className="px-4 py-2 rounded-full hover:bg-gray-50 hover:text-purple-500 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('carsManagement')}
                </Link>
                <Link
                  to="/admin/bookings"
                  className="px-4 py-2 rounded-full hover:bg-gray-50 hover:text-purple-500 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('bookings')}
                </Link>
                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-100 to-pink-200 hover:from-pink-200 hover:to-pink-300 text-pink-500 hover:text-pink-600 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('logout')}
                </button>
              </>
            )}
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center p-2 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full hover:from-purple-200 hover:to-purple-300 transition-all duration-700 ease-in-out"
              title={t('changeLanguage')}
            >
              <GlobeAltIcon className="h-5 w-5 mr-1 text-purple-400" />
              <span className="text-sm font-medium">{i18n.language === 'en' ? 'EN' : 'AR'}</span>
            </button>
          </div>
          {/* Mobile Menu Button and Language Toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleLanguage}
              className="flex items-center p-2 bg-gradient-to-r from-purple-100 to-purple-200 rounded-full hover:from-purple-200 hover:to-purple-300 transition-all duration-700 ease-in-out"
              title={t('changeLanguage')}
            >
              <GlobeAltIcon className="h-5 w-5 mr-1 text-purple-400" />
              <span className="text-sm font-medium">{i18n.language === 'en' ? 'EN' : 'AR'}</span>
            </button>
            <button onClick={toggleMenu} className="p-2 focus:outline-none">
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6 text-gray-500 transition-all duration-700 ease-in-out" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-gray-500 transition-all duration-700 ease-in-out" />
              )}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5, ease: 'easeInOut' } }}
            className="lg:hidden bg-gray-50 px-4 py-3 shadow-sm"
          >
            {isAdmin && (
              <div className="flex flex-col space-y-2">
                <Link
                  to="/"
                  onClick={toggleMenu}
                  className="px-4 py-2 rounded-full hover:bg-gray-100 hover:text-purple-500 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('dashboard')}
                </Link>
                <Link
                  to="/admin/cars"
                  onClick={toggleMenu}
                  className="px-4 py-2 rounded-full hover:bg-gray-100 hover:text-purple-500 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('carsManagement')}
                </Link>
                <Link
                  to="/admin/bookings"
                  onClick={toggleMenu}
                  className="px-4 py-2 rounded-full hover:bg-gray-100 hover:text-purple-500 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('bookings')}
                </Link>
                <button
                  onClick={() => {
                    logout();
                    toggleMenu();
                  }}
                  className="px-4 py-2 rounded-full text-left bg-gradient-to-r from-pink-100 to-pink-200 hover:from-pink-200 hover:to-pink-300 text-pink-500 hover:text-pink-600 transition-all duration-700 ease-in-out text-sm font-medium"
                >
                  {t('logout')}
                </button>
              </div>
            )}
          </motion.div>
        )}
      </nav>
      {/* Success Animation for Logout */}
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

export default Navbar;
