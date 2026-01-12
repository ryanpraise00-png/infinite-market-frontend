import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';

export const BuyerDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-medium p-6 border border-slate-200 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
          {t('nav.dashboard')}
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Welcome back, {user?.name}! This is your buyer dashboard.
        </p>
      </div>
    </div>
  );
};
