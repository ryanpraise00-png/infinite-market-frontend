import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  HelpCircle,
  LogOut,
  Moon,
  Sun,
  Check,
  ChevronRight,
} from 'lucide-react';

type Theme = 'light' | 'dark';
type Language = 'en' | 'fr';

interface SettingsSection {
  title: string;
  icon: React.ElementType;
  items: SettingsItem[];
}

interface SettingsItem {
  label: string;
  description?: string;
  type: 'toggle' | 'select' | 'link' | 'action';
  value?: any;
  options?: { label: string; value: any }[];
  onClick?: () => void;
  onChange?: (value: any) => void;
  to?: string;
}

export const Settings: React.FC = () => {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('en');
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Translations
  const translations = {
    en: {
      settings: 'Settings',
      account: 'Account',
      appearance: 'Appearance',
      privacy: 'Privacy & Security',
      preferences: 'Preferences',
      profile: 'Profile',
      notifications: 'Notifications',
      emailNotifications: 'Email Notifications',
      pushNotifications: 'Push Notifications',
      twoFactorAuth: 'Two-Factor Authentication',
      language: 'Language',
      theme: 'Theme',
      lightTheme: 'Light',
      darkTheme: 'Dark',
      english: 'English',
      french: 'French',
      paymentMethods: 'Payment Methods',
      help: 'Help & Support',
      about: 'About',
      logout: 'Logout',
      manageAccount: 'Manage your account information',
      customizeAppearance: 'Customize your app experience',
      protectAccount: 'Protect your account and data',
      managePreferences: 'Manage your app preferences',
      receiveUpdates: 'Receive updates about your activity',
      receiveEmails: 'Receive email notifications',
      receivePush: 'Receive push notifications',
      extraSecurity: 'Add an extra layer of security',
      selectLanguage: 'Choose your preferred language',
      selectTheme: 'Choose your preferred theme',
      managePayments: 'Manage your payment methods',
      getHelp: 'Get help and support',
      learnMore: 'Learn more about Infinite Market',
    },
    fr: {
      settings: 'Paramètres',
      account: 'Compte',
      appearance: 'Apparence',
      privacy: 'Confidentialité et Sécurité',
      preferences: 'Préférences',
      profile: 'Profil',
      notifications: 'Notifications',
      emailNotifications: 'Notifications Email',
      pushNotifications: 'Notifications Push',
      twoFactorAuth: 'Authentification à Deux Facteurs',
      language: 'Langue',
      theme: 'Thème',
      lightTheme: 'Clair',
      darkTheme: 'Sombre',
      english: 'Anglais',
      french: 'Français',
      paymentMethods: 'Méthodes de Paiement',
      help: 'Aide et Support',
      about: 'À Propos',
      logout: 'Déconnexion',
      manageAccount: 'Gérez vos informations de compte',
      customizeAppearance: 'Personnalisez votre expérience',
      protectAccount: 'Protégez votre compte et vos données',
      managePreferences: 'Gérez vos préférences',
      receiveUpdates: 'Recevez des mises à jour sur votre activité',
      receiveEmails: 'Recevez des notifications par email',
      receivePush: 'Recevez des notifications push',
      extraSecurity: 'Ajoutez une couche de sécurité supplémentaire',
      selectLanguage: 'Choisissez votre langue préférée',
      selectTheme: 'Choisissez votre thème préféré',
      managePayments: 'Gérez vos méthodes de paiement',
      getHelp: 'Obtenez de l\'aide et du support',
      learnMore: 'En savoir plus sur Infinite Market',
    },
  };

  const t = translations[language];

  useEffect(() => {
    // Load saved preferences
    const savedTheme = localStorage.getItem('theme') as Theme;
    const savedLanguage = localStorage.getItem('language') as Language;
    const savedNotifications = localStorage.getItem('notifications') === 'true';
    const savedEmailNotifications = localStorage.getItem('emailNotifications') === 'true';
    const savedTwoFactor = localStorage.getItem('twoFactor') === 'true';

    if (savedTheme) setTheme(savedTheme);
    if (savedLanguage) setLanguage(savedLanguage);
    setNotifications(savedNotifications !== false);
    setEmailNotifications(savedEmailNotifications !== false);
    setTwoFactor(savedTwoFactor === true);

    // Apply theme
    applyTheme(savedTheme || 'light');
  }, []);

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    if (newTheme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    localStorage.setItem('theme', newTheme);
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  const settingsSections: SettingsSection[] = [
    {
      title: t.account,
      icon: User,
      items: [
        {
          label: t.profile,
          description: t.manageAccount,
          type: 'link',
          to: '/profile',
        },
        {
          label: t.paymentMethods,
          description: t.managePayments,
          type: 'link',
          to: '/payment-methods',
        },
      ],
    },
    {
      title: t.appearance,
      icon: Palette,
      items: [
        {
          label: t.theme,
          description: t.selectTheme,
          type: 'select',
          value: theme,
          options: [
            { label: t.lightTheme, value: 'light' },
            { label: t.darkTheme, value: 'dark' },
          ],
          onChange: handleThemeChange,
        },
        {
          label: t.language,
          description: t.selectLanguage,
          type: 'select',
          value: language,
          options: [
            { label: t.english, value: 'en' },
            { label: t.french, value: 'fr' },
          ],
          onChange: handleLanguageChange,
        },
      ],
    },
    {
      title: t.privacy,
      icon: Shield,
      items: [
        {
          label: t.twoFactorAuth,
          description: t.extraSecurity,
          type: 'toggle',
          value: twoFactor,
          onChange: setTwoFactor,
        },
        {
          label: 'Show Password',
          description: 'Show password characters by default',
          type: 'toggle',
          value: showPassword,
          onChange: setShowPassword,
        },
      ],
    },
    {
      title: t.preferences,
      icon: Bell,
      items: [
        {
          label: t.notifications,
          description: t.receiveUpdates,
          type: 'toggle',
          value: notifications,
          onChange: setNotifications,
        },
        {
          label: t.emailNotifications,
          description: t.receiveEmails,
          type: 'toggle',
          value: emailNotifications,
          onChange: setEmailNotifications,
        },
      ],
    },
    {
      title: t.help,
      icon: HelpCircle,
      items: [
        {
          label: t.help,
          description: t.getHelp,
          type: 'link',
          to: '/help',
        },
        {
          label: t.about,
          description: t.learnMore,
          type: 'link',
          to: '/about',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {t.settings}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage your account settings and preferences
          </p>
        </div>

        {/* User Info Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-medium p-6 mb-8 border border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-medium">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                {user?.name}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">{user?.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User'}
                </span>
                {user?.role === 'seller' && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                    Verified
                  </span>
                )}
              </div>
            </div>
            <Link
              to="/profile"
              className="btn-secondary"
            >
              Edit Profile
            </Link>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section, index) => (
            <div
              key={section.title}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-medium border border-slate-200 dark:border-slate-700 overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
                    <section.icon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {section.title}
                  </h3>
                </div>

                <div className="space-y-1">
                  {section.items.map((item) => (
                    <div
                      key={item.label}
                      className="py-4 border-b border-slate-100 dark:border-slate-700 last:border-b-0"
                    >
                      {item.type === 'link' ? (
                        <Link
                          to={item.to!}
                          className="flex items-center justify-between group"
                        >
                          <div>
                            <h4 className="font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {item.label}
                            </h4>
                            {item.description && (
                              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                        </Link>
                      ) : item.type === 'toggle' ? (
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-slate-900 dark:text-white">
                              {item.label}
                            </h4>
                            {item.description && (
                              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => item.onChange?.(!item.value)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                              item.value
                                ? 'bg-blue-600'
                                : 'bg-slate-200 dark:bg-slate-600'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                item.value ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                      ) : item.type === 'select' ? (
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-slate-900 dark:text-white mb-1">
                              {item.label}
                            </h4>
                            {item.description && (
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            {item.options?.map((option) => (
                              <button
                                key={option.value}
                                onClick={() => item.onChange?.(option.value)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all ${
                                  item.value === option.value
                                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                                    : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {item.label === t.theme && (
                                  <>
                                    {option.value === 'light' ? (
                                      <Sun className="w-4 h-4" />
                                    ) : (
                                      <Moon className="w-4 h-4" />
                                    )}
                                  </>
                                )}
                                {item.label === t.language && (
                                  <Globe className="w-4 h-4" />
                                )}
                                <span className="font-medium">{option.label}</span>
                                {item.value === option.value && (
                                  <Check className="w-4 h-4 ml-1" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={item.onClick}
                          className="flex items-center justify-between w-full group"
                        >
                          <div className="text-left">
                            <h4 className="font-medium text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {item.label}
                            </h4>
                            {item.description && (
                              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <div className="mt-8">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-colors shadow-medium hover:shadow-lg"
          >
            <LogOut className="w-5 h-5" />
            {t.logout}
          </button>
        </div>
      </div>
    </div>
  );
};
