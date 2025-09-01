import React from 'react';
import { useTranslation } from 'react-i18next';

const AdminDashboard = () => {
  const { t } = useTranslation();
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold">{t('adminDashboard')}</h1>
      <p>{t('welcomeAdmin')}</p>
    </div>
  );
};

export default AdminDashboard;
