import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { Carousel } from 'react-responsive-carousel';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCheckIcon = () => (
  <motion.div
    className="relative h-20 w-20"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1, transition: { duration: 0.7, ease: [0.6, -0.05, 0.01, 0.99], type: 'spring', stiffness: 120, damping: 15 } }}
    exit={{ scale: 0, opacity: 0, transition: { duration: 0.4, ease: 'easeInOut' } }}
  >
    <motion.svg
      className="h-full w-full text-purple-500"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
      initial={{ pathLength: 0, rotate: -45 }}
      animate={{ pathLength: 1, rotate: 0, transition: { duration: 0.9, ease: [0.6, -0.05, 0.01, 0.99] } }}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </motion.svg>
  </motion.div>
);

const formatPrice = (price) => {
  return `${price}$`;
};

const Home = () => {
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', hotelName: '', roomNumber: '', bookingDate: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [isArabicNotification, setIsArabicNotification] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    setLoading(true);
    axios.get(`${process.env.REACT_APP_API_URL}/api/cars`, { timeout: 5000 })
      .then(res => {
        setCars(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch cars error:', err.response || err.message);
        setError(t('fetchError') + (err.response ? `: ${err.response.data.msg || err.response.statusText}` : ': خطأ في الشبكة'));
        setLoading(false);
      });
    console.log('Rendering floating buttons: WhatsApp and Facebook');
    const interval = setInterval(() => {
      setShowNotification(true);
      setIsArabicNotification(prev => !prev);
      setTimeout(() => setShowNotification(false), 3000);
    }, 10000);
    return () => clearInterval(interval);
  }, [t]);

  const handleBook = (car) => {
    setSelectedCar(car);
  };

  const handleImageClick = (image) => {
    setZoomedImage(image);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value) => {
    setFormData({ ...formData, phone: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/bookings`, { ...formData, carId: selectedCar._id }, { timeout: 5000 });
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSelectedCar(null);
        setFormData({ name: '', phone: '', address: '', hotelName: '', roomNumber: '', bookingDate: '' });
        window.open('https://wa.me/201553531373?text=مرحبا%20Go-Cars،%20لدي%20سؤال%20عن%20الحجز', '_blank', 'noopener,noreferrer');
      }, 1200);
      setLoading(false);
    } catch (err) {
      console.error('Booking error:', err.response || err.message);
      setError(t('bookingError') + (err.response ? `: ${err.response.data.msg || err.response.statusText}` : ': خطأ في الشبكة'));
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setSelectedCar(null);
    setFormData({ name: '', phone: '', address: '', hotelName: '', roomNumber: '', bookingDate: '' });
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-gray-800 to-gray-900 min-h-screen font-sans">
      <div className="flex items-center justify-center mb-6">
        <img
          src="/home/sayed/التنزيلات/sa.jpeg"
          alt="Go Cars Logo"
          className="h-12 w-12 mr-2"
        />
        <h1 className="text-3xl font-bold text-white">Go Cars</h1>
      </div>
      {loading && (
        <div className="text-center py-6">
          <svg className="animate-spin h-8 w-8 mx-auto text-indigo-600" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
          </svg>
          <p className="mt-2 text-gray-300">{t('loading')}</p>
        </div>
      )}
      {error && (
        <div className="text-center text-red-600 bg-red-100 p-4 rounded-lg shadow-lg mb-6">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map(car => (
          <div
            key={car._id}
            className="bg-gradient-to-b from-indigo-100 to-white rounded-xl shadow-xl overflow-hidden transform transition duration-500 hover:shadow-2xl hover:-translate-y-2 hover:bg-indigo-200"
          >
            {car.images && car.images.length > 0 ? (
              <Carousel
                showThumbs={false}
                showStatus={false}
                infiniteLoop
                autoPlay
                interval={3000}
                transitionTime={600}
                className="relative"
              >
                {car.images.map((image, index) => (
                  <div key={index} onClick={() => handleImageClick(`${process.env.REACT_APP_API_URL}${image}`)} className="cursor-pointer">
                    <img
                      src={`${process.env.REACT_APP_API_URL}${image}`}
                      alt={`${car.name}-${index}`}
                      className="w-full h-56 object-cover rounded-t-xl transition-all duration-600"
                    />
                  </div>
                ))}
              </Carousel>
            ) : (
              <img
                src={car.image ? `${process.env.REACT_APP_API_URL}${car.image}` : 'https://via.placeholder.com/400x200'}
                alt={car.name}
                className="w-full h-56 object-cover rounded-t-xl cursor-pointer"
                onClick={() => handleImageClick(car.image ? `${process.env.REACT_APP_API_URL}${car.image}` : 'https://via.placeholder.com/400x200')}
              />
            )}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-800">{car.name}</h2>
              <p className="text-gray-600 mt-2 line-clamp-2">{car.description}</p>
              <p className="text-gray-700 mt-1 font-medium">{t('priceOneWay')}: {formatPrice(car.priceOneWay)}</p>
              <p className="text-gray-700 font-medium">{t('priceRoundTrip')}: {formatPrice(car.priceRoundTrip)}</p>
              <button
                onClick={() => handleBook(car)}
                className="mt-4 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 font-semibold transform hover:scale-105"
              >
                {t('book')}
              </button>
            </div>
          </div>
        ))}
      </div>
      {selectedCar && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-100">
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-2xl w-full max-w-md sm:max-w-lg relative transform transition-all duration-500 animate-scale-up border-2 border-indigo-500">
            <button
              onClick={() => setSelectedCar(null)}
              className="absolute top-4 right-4 text-gray-600 hover:text-indigo-600 transition transform hover:scale-110"
            >
              <XMarkIcon className="h-8 w-8" />
            </button>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">{t('book')} {selectedCar.name}</h2>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('name')}</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('name')}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('phone')}</label>
                <PhoneInput
                  international
                  defaultCountry="EG"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('bookingDate')}</label>
                <input
                  type="date"
                  name="bookingDate"
                  value={formData.bookingDate}
                  onChange={handleChange}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('address')}</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder={t('address')}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('hotelName')}</label>
                <input
                  name="hotelName"
                  value={formData.hotelName}
                  onChange={handleChange}
                  placeholder={t('hotelName')}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">{t('roomNumber')}</label>
                <input
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  placeholder={t('roomNumber')}
                  className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 py-2 sm:py-3 rounded-lg text-white flex items-center justify-center bg-gradient-to-r ${
                    loading ? 'from-gray-400 to-gray-500 cursor-not-allowed' : 'from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700'
                  } transition-all duration-300 font-semibold transform hover:scale-105`}
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8 8 8 0 01-8-8z" />
                    </svg>
                  ) : (
                    <CheckCircleIcon className="h-5 w-5 mr-2" />
                  )}
                  {loading ? t('submitting') : t('submit')}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 py-2 sm:py-3 rounded-lg text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all duration-300 font-semibold transform hover:scale-105"
                >
                  {t('cancel')}
                </button>
              </div>
            </form>
            <div className="mt-4 text-center flex justify-center gap-4">
              <a
                href="https://wa.me/201553531373?text=مرحبا%20Go-Cars،%20لدي%20سؤال%20عن%20الحجز"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-[#25D366] text-white rounded-full hover:bg-[#128C7E] transition-all duration-300 transform hover:scale-105"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.33.26 2.59.73 3.77L2 21l5.44-.94c1.14.77 2.46 1.17 3.81 1.17 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.66 14.56c-.24.66-.88.88-1.44.49-1.22-.86-2.96-2.07-4.44-2.56-.66-.22-1.32-.09-1.77.33l-.66.66c-.22.22-.55.22-.77 0-.55-.55-1.44-1.44-1.77-2.1-.11-.22 0-.44.22-.55.55-.33 1.11-.88 1.44-1.44.22-.33.11-.77-.22-1.1-.66-.66-1.32-1.32-1.99-1.99-.33-.33-.77-.44-1.21-.22-.44.22-.88.66-1.1 1.1-.88 1.77.22 4.1 2.21 6.09 2.43 2.43 5.31 2.65 7.08 1.77.44-.22.88-.66 1.1-1.1.33-.66.11-1.44-.55-1.77z"/>
                </svg>
                {t('contactWhatsApp')}
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61580156513337&notif_id=1756513557483982&notif_t=fan_profile_v2&ref=notif"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-[#4267B2] text-white rounded-full hover:bg-[#365899] transition-all duration-300 transform hover:scale-105"
              >
                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15h-2v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.91 8-4.94 8-9.95z"/>
                </svg>
                {t('contactFacebook')}
              </a>
            </div>
          </div>
        </div>
      )}
      {zoomedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-100">
          <div className="relative transform transition-all duration-500 animate-scale-up">
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute top-4 right-4 bg-white text-red-600 rounded-full p-2 hover:bg-gray-200 transition transform hover:scale-110"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <img
              src={zoomedImage}
              alt="Zoomed car"
              className="max-w-[90vw] max-h-[90vh] object-contain rounded-lg"
            />
          </div>
        </div>
      )}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99], type: 'spring', stiffness: 120, damping: 15 } }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.4, ease: 'easeInOut' } }}
            className="fixed inset-0 flex items-center justify-center bg-black/50 z-100"
          >
            <div className="bg-white/90 backdrop-blur-lg p-8 rounded-full shadow-2xl border border-purple-200/30">
              <CustomCheckIcon />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="fixed bottom-6 right-6 z-[1000] flex flex-row items-center gap-4 overflow-visible">
        <a
          href="https://wa.me/201553531373?text=مرحبا%20Go-Cars،%20لدي%20سؤال%20عن%20الحجز"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.33.26 2.59.73 3.77L2 21l5.44-.94c1.14.77 2.46 1.17 3.81 1.17 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.66 14.56c-.24.66-.88.88-1.44.49-1.22-.86-2.96-2.07-4.44-2.56-.66-.22-1.32-.09-1.77.33l-.66.66c-.22.22-.55.22-.77 0-.55-.55-1.44-1.44-1.77-2.1-.11-.22 0-.44.22-.55.55-.33 1.11-.88 1.44-1.44.22-.33.11-.77-.22-1.1-.66-.66-1.32-1.32-1.99-1.99-.33-.33-.77-.44-1.21-.22-.44.22-.88.66-1.1 1.1-.88 1.77.22 4.1 2.21 6.09 2.43 2.43 5.31 2.65 7.08 1.77.44-.22.88-.66 1.1-1.1.33-.66.11-1.44-.55-1.77z"/>
          </svg>
        </a>
        <a
          href="https://www.facebook.com/profile.php?id=61580156513337&notif_id=1756513557483982&notif_t=fan_profile_v2&ref=notif"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#4267B2] text-white p-4 rounded-full shadow-lg hover:bg-[#365899] transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15h-2v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.91 8-4.94 8-9.95z"/>
          </svg>
        </a>
        {showNotification && (
          <div className="absolute bottom-16 right-0 bg-[#4267B2] text-white p-2 rounded-lg shadow-lg animate-bounce z-[1010]">
            <a
              href="https://www.facebook.com/profile.php?id=61580156513337&notif_id=1756513557483982&notif_t=fan_profile_v2&ref=notif"
              target="_blank"
              rel="noopener noreferrer"
            >
              {isArabicNotification ? 'تواصل معنا' : 'Contact us'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
