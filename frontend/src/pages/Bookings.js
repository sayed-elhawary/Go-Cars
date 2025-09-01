import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { ChatBubbleLeftIcon, PencilIcon, TrashIcon, XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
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

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editBooking, setEditBooking] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    phone: '',
    address: '',
    hotelName: '',
    roomNumber: '',
    bookingDate: ''
  });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    setLoading(true);
    const token = localStorage.getItem('token');
    axios.get(`${process.env.REACT_APP_API_URL}/api/bookings`, { headers: { 'x-auth-token': token } })
      .then(res => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch bookings error:', err.response || err.message);
        setError(t('fetchError') + (err.response ? `: ${err.response.data.msg || err.response.statusText}` : ': Network error'));
        setLoading(false);
      });
  }, [t]);

  const handleEdit = (booking) => {
    setEditBooking(booking);
    setEditFormData({
      name: booking.name,
      phone: booking.phone,
      address: booking.address,
      hotelName: booking.hotelName,
      roomNumber: booking.roomNumber,
      bookingDate: booking.bookingDate ? new Date(booking.bookingDate).toISOString().split('T')[0] : ''
    });
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleEditPhoneChange = (value) => {
    setEditFormData({ ...editFormData, phone: value });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    axios.put(`${process.env.REACT_APP_API_URL}/api/bookings/${editBooking._id}`, editFormData, {
      headers: { 'x-auth-token': token }
    })
      .then(res => {
        setBookings(bookings.map(b => (b._id === res.data._id ? res.data : b)));
        setEditBooking(null);
        setLoading(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 1200);
      })
      .catch(err => {
        console.error('Edit booking error:', err.response || err.message);
        setError(t('editError') + (err.response ? `: ${err.response.data.msg || err.response.statusText}` : ': Network error'));
        setLoading(false);
      });
  };

  const handleDelete = (bookingId) => {
    setDeleteConfirm(bookingId);
  };

  const confirmDelete = () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    axios.delete(`${process.env.REACT_APP_API_URL}/api/bookings/${deleteConfirm}`, {
      headers: { 'x-auth-token': token }
    })
      .then(() => {
        setBookings(bookings.filter(b => b._id !== deleteConfirm));
        setDeleteConfirm(null);
        setLoading(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 1200);
      })
      .catch(err => {
        console.error('Delete booking error:', err.response || err.message);
        setError(t('deleteError') + (err.response ? `: ${err.response.data.msg || err.response.statusText}` : ': Network error'));
        setLoading(false);
      });
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-gray-800 to-gray-900 min-h-screen font-sans">
      <h1 className="text-3xl font-semibold text-gray-100 mb-6 text-center">{t('bookings')}</h1>
      {loading && (
        <div className="text-center py-6">
          <svg className="animate-spin h-8 w-8 mx-auto text-indigo-400" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
          </svg>
          <p className="mt-2 text-gray-300">{t('loading')}</p>
        </div>
      )}
      {error && (
        <div className="text-center text-red-500 bg-red-50 p-4 rounded-lg shadow-md mb-6 transition-all duration-700 ease-in-out">
          {error}
        </div>
      )}
      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full bg-gradient-to-b from-indigo-100 to-white rounded-xl shadow-xl">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-gray-100">
                <th className="p-3 text-left font-medium">{t('carName')}</th>
                <th className="p-3 text-left font-medium">{t('name')}</th>
                <th className="p-3 text-left font-medium">{t('phone')}</th>
                <th className="p-3 text-left font-medium">{t('address')}</th>
                <th className="p-3 text-left font-medium">{t('hotelName')}</th>
                <th className="p-3 text-left font-medium">{t('roomNumber')}</th>
                <th className="p-3 text-left font-medium">{t('bookingDate')}</th>
                <th className="p-3 text-left font-medium">{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length > 0 ? (
                bookings.map(booking => (
                  <tr
                    key={booking._id}
                    className="border-t border-gray-200 hover:bg-gray-50 transition-all duration-700 ease-in-out"
                  >
                    <td className="p-3 text-gray-800">{booking.carId?.name || 'N/A'}</td>
                    <td className="p-3 text-gray-800">{booking.name}</td>
                    <td className="p-3 text-gray-800">{booking.phone}</td>
                    <td className="p-3 text-gray-800">{booking.address}</td>
                    <td className="p-3 text-gray-800">{booking.hotelName}</td>
                    <td className="p-3 text-gray-800">{booking.roomNumber}</td>
                    <td className="p-3 text-gray-800">
                      {booking.bookingDate
                        ? new Date(booking.bookingDate).toLocaleDateString()
                        : 'N/A'}
                    </td>
                    <td className="p-3 flex space-x-2">
                      <button
                        onClick={() => handleEdit(booking)}
                        className="p-2 bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-600 rounded-full hover:from-yellow-200 hover:to-yellow-300 transition-all duration-700 ease-in-out transform hover:scale-102"
                        title={t('edit')}
                      >
                        <PencilIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(booking._id)}
                        className="p-2 bg-gradient-to-r from-red-100 to-red-200 text-red-600 rounded-full hover:from-red-200 hover:to-red-300 transition-all duration-700 ease-in-out transform hover:scale-102"
                        title={t('delete')}
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-4 text-center text-gray-600">
                    {t('noBookings')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      {editBooking && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.68, -0.55, 0.265, 1.55], type: 'spring', stiffness: 80, damping: 20 } }}
            exit={{ scale: 0.5, opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
            className="bg-gradient-to-b from-indigo-100 to-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-lg relative"
          >
            <button
              onClick={() => setEditBooking(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-all duration-700 ease-in-out"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">{t('editBooking')}</h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('name')}</label>
                <input
                  name="name"
                  value={editFormData.name}
                  onChange={handleEditChange}
                  placeholder={t('name')}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('phone')}</label>
                <PhoneInput
                  international
                  defaultCountry="EG"
                  value={editFormData.phone}
                  onChange={handleEditPhoneChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('bookingDate')}</label>
                <input
                  type="date"
                  name="bookingDate"
                  value={editFormData.bookingDate}
                  onChange={handleEditChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('address')}</label>
                <input
                  name="address"
                  value={editFormData.address}
                  onChange={handleEditChange}
                  placeholder={t('address')}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('hotelName')}</label>
                <input
                  name="hotelName"
                  value={editFormData.hotelName}
                  onChange={handleEditChange}
                  placeholder={t('hotelName')}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('roomNumber')}</label>
                <input
                  name="roomNumber"
                  value={editFormData.roomNumber}
                  onChange={handleEditChange}
                  placeholder={t('roomNumber')}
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
                {loading ? t('submitting') : t('save')}
              </button>
            </form>
          </motion.div>
        </div>
      )}
      {deleteConfirm && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.68, -0.55, 0.265, 1.55], type: 'spring', stiffness: 80, damping: 20 } }}
          exit={{ scale: 0.5, opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
        >
          <div className="bg-gradient-to-b from-indigo-100 to-white p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md relative">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('confirmDelete')}</h2>
            <p className="text-gray-600 mb-6">{t('deleteBookingPrompt')}</p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-600 rounded-full hover:from-gray-200 hover:to-gray-300 transition-all duration-700 ease-in-out transform hover:scale-102"
              >
                {t('cancel')}
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-gradient-to-r from-red-100 to-red-200 text-red-600 rounded-full hover:from-red-200 hover:to-red-300 transition-all duration-700 ease-in-out transform hover:scale-102"
              >
                {t('delete')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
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
      <a
        href="https://wa.me/201553531373?text=Hello%20Go-Cars,%20I%20have%20a%20question%20about%20a%20booking"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-full shadow-lg hover:from-green-600 hover:to-green-700 transition-all duration-700 ease-in-out z-50 transform hover:scale-102"
      >
        <ChatBubbleLeftIcon className="h-6 w-6 text-green-400" />
      </a>
    </div>
  );
};

export default Bookings;
