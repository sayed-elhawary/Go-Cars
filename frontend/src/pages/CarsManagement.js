import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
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

const formatPrice = (price) => {
  return `$${parseFloat(price).toFixed(2)}`;
};

const CarsManagement = () => {
  const [cars, setCars] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', priceOneWay: '', priceRoundTrip: '', images: [] });
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoading(true);
    axios.get(`${process.env.REACT_APP_API_URL}/api/cars`, { headers: { 'x-auth-token': token } })
      .then(res => {
        setCars(res.data);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Fetch cars error:', err.response || err.message);
        setIsLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    if (e.target.name === 'images') {
      setFormData({ ...formData, images: Array.from(e.target.files) });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const token = localStorage.getItem('token');
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('priceOneWay', formData.priceOneWay);
    data.append('priceRoundTrip', formData.priceRoundTrip);
    formData.images.forEach((image) => data.append('images', image));
    const url = editingId ? `${process.env.REACT_APP_API_URL}/api/cars/${editingId}` : `${process.env.REACT_APP_API_URL}/api/cars`;
    const method = editingId ? axios.put : axios.post;
    method(url, data, { headers: { 'x-auth-token': token, 'Content-Type': 'multipart/form-data' } })
      .then(res => {
        setCars(editingId ? cars.map(car => car._id === editingId ? res.data : car) : [...cars, res.data]);
        setFormData({ name: '', description: '', priceOneWay: '', priceRoundTrip: '', images: [] });
        setEditingId(null);
        setIsLoading(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 1200);
      })
      .catch(err => {
        console.error('Submit error:', err.response || err.message);
        setIsLoading(false);
      });
  };

  const handleEdit = (car) => {
    setFormData({ name: car.name, description: car.description, priceOneWay: car.priceOneWay, priceRoundTrip: car.priceRoundTrip, images: [] });
    setEditingId(car._id);
  };

  const handleDelete = (id) => {
    setIsLoading(true);
    const token = localStorage.getItem('token');
    axios.delete(`${process.env.REACT_APP_API_URL}/api/cars/${id}`, { headers: { 'x-auth-token': token } })
      .then(() => {
        setCars(cars.filter(car => car._id !== id));
        setIsLoading(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 1200);
      })
      .catch(err => {
        console.error('Delete error:', err.response || err.message);
        setIsLoading(false);
      });
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-gray-800 to-gray-900 min-h-screen font-sans">
      <h1 className="text-4xl font-semibold mb-8 text-gray-100 drop-shadow-lg text-center">{t('carsManagement')}</h1>
      {isLoading && (
        <div className="text-center py-6">
          <svg className="animate-spin h-8 w-8 mx-auto text-indigo-400" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
          </svg>
          <p className="mt-2 text-gray-300">{t('loading')}</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-gradient-to-b from-indigo-100 to-white p-6 rounded-xl shadow-2xl mb-8 w-full max-w-lg transform transition-all duration-700 ease-in-out hover:scale-102 mx-auto">
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">{t('carName')}</label>
            <input
              name="name"
              placeholder={t('carName')}
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">{t('description')}</label>
            <textarea
              name="description"
              placeholder={t('description')}
              value={formData.description}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">{t('priceOneWay')}</label>
            <input
              name="priceOneWay"
              type="number"
              placeholder={t('priceOneWay')}
              value={formData.priceOneWay}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">{t('priceRoundTrip')}</label>
            <input
              name="priceRoundTrip"
              type="number"
              placeholder={t('priceRoundTrip')}
              value={formData.priceRoundTrip}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-700 ease-in-out"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">{t('images')}</label>
            <input
              name="images"
              type="file"
              multiple
              onChange={handleChange}
              className="w-full p-3 text-gray-600"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-full text-white flex items-center justify-center bg-gradient-to-r ${
              isLoading ? 'from-gray-400 to-gray-500 cursor-not-allowed' : 'from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
            } transition-all duration-700 ease-in-out font-medium transform hover:scale-102`}
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
              </svg>
            ) : (
              <CheckCircleIcon className="h-5 w-5 mr-2 text-white" />
            )}
            {isLoading ? t('submitting') : editingId ? t('update') : t('add')}
          </button>
        </div>
      </form>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {cars.map(car => (
          <div
            key={car._id}
            className="bg-gradient-to-b from-indigo-100 to-white rounded-xl shadow-xl overflow-hidden transform transition-all duration-700 ease-in-out hover:scale-102 hover:shadow-2xl"
          >
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">{car.name}</h2>
              <p className="text-gray-600 mb-4 line-clamp-2">{car.description}</p>
              <p className="text-gray-700 mb-2 font-medium">{t('priceOneWay')}: {formatPrice(car.priceOneWay)}</p>
              <p className="text-gray-700 mb-4 font-medium">{t('priceRoundTrip')}: {formatPrice(car.priceRoundTrip)}</p>
              {car.images && car.images.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {car.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={`${process.env.REACT_APP_API_URL}${img}`}
                      alt={`${car.name} image ${idx + 1}`}
                      className="w-24 h-24 object-cover rounded-lg shadow-md transition duration-700 ease-in-out hover:scale-110"
                    />
                  ))}
                </div>
              )}
              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(car)}
                  className="flex-1 py-2 rounded-full bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-600 hover:from-yellow-200 hover:to-yellow-300 transition-all duration-700 ease-in-out font-medium transform hover:scale-102"
                >
                  {t('edit')}
                </button>
                <button
                  onClick={() => handleDelete(car._id)}
                  className="flex-1 py-2 rounded-full bg-gradient-to-r from-red-100 to-red-200 text-red-600 hover:from-red-200 hover:to-red-300 transition-all duration-700 ease-in-out font-medium transform hover:scale-102"
                >
                  {t('delete')}
                </button>
              </div>
            </div>
          </div>
        ))}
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

export default CarsManagement;
