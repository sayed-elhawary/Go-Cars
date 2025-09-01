import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import CarsManagement from './pages/CarsManagement';
import Bookings from './pages/Bookings';
import Navbar from './components/Navbar';

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/cars" element={<CarsManagement />} />
          <Route path="/admin/bookings" element={<Bookings />} />
        </Routes>
      </Router>
    </I18nextProvider>
  );
}

export default App;
