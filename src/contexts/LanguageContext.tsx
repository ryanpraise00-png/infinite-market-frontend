import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.products': 'Products',
    'nav.cart': 'Cart',
    'nav.orders': 'Orders',
    'nav.profile': 'Profile',
    'nav.dashboard': 'Dashboard',
    'nav.wallet': 'Wallet',
    'nav.settings': 'Settings',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.logout': 'Logout',
    'nav.search': 'Search products...',
    
    // General
    'loading': 'Loading',
    'error': 'Error',
    'success': 'Success',
    'cancel': 'Cancel',
    'save': 'Save',
    'edit': 'Edit',
    'delete': 'Delete',
    'add': 'Add',
    'remove': 'Remove',
    'close': 'Close',
    'back': 'Back',
    'next': 'Next',
    'previous': 'Previous',
    'submit': 'Submit',
    'confirm': 'Confirm',
    
    // Auth
    'auth.welcome': 'Welcome Back',
    'auth.welcomeDesc': 'Sign in to continue to Infinite Market',
    'auth.join': 'Join Infinite Market',
    'auth.joinDesc': 'Create your account and start shopping or selling',
    'auth.email': 'Email Address',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm Password',
    'auth.fullName': 'Full Name',
    'auth.rememberMe': 'Remember me',
    'auth.forgotPassword': 'Forgot your password?',
    'auth.signIn': 'Sign in',
    'auth.signUp': 'Sign up',
    'auth.createAccount': 'Create Account',
    'auth.alreadyHaveAccount': 'Already have an account?',
    'auth.dontHaveAccount': "Don't have an account?",
    'auth.signUpFree': 'Sign up for free',
    'auth.signingIn': 'Signing in...',
    'auth.creatingAccount': 'Creating account...',
    'auth.passwordMismatch': 'Passwords do not match',
    'auth.passwordTooShort': 'Password must be at least 6 characters',
    'auth.loginFailed': 'Login failed. Please check your credentials.',
    'auth.registrationFailed': 'Registration failed. Please try again.',
    
    // User Roles
    'role.buyer': 'Buyer',
    'role.seller': 'Seller',
    'role.admin': 'Admin',
    'role.buyProducts': 'Buy Products',
    'role.sellProducts': 'Sell Products',
    'role.shopFromSellers': 'Shop from thousands of sellers',
    'role.startOnlineStore': 'Start your online store',
    
    // Product
    'product.outOfStock': 'Out of Stock',
    'product.inStock': 'In Stock',
    'product.onlyLeft': 'Only {count} left',
    'product.addToCart': 'Add to Cart',
    'product.adding': 'Adding...',
    'product.trending': 'Trending',
    'product.verified': 'Verified',
    'product.rating': 'Rating',
    'product.reviews': 'reviews',
    
    // Settings
    'settings.title': 'Settings',
    'settings.account': 'Account',
    'settings.appearance': 'Appearance',
    'settings.privacy': 'Privacy & Security',
    'settings.preferences': 'Preferences',
    'settings.help': 'Help & Support',
    'settings.profile': 'Profile',
    'settings.notifications': 'Notifications',
    'settings.emailNotifications': 'Email Notifications',
    'settings.pushNotifications': 'Push Notifications',
    'settings.twoFactorAuth': 'Two-Factor Authentication',
    'settings.language': 'Language',
    'settings.theme': 'Theme',
    'settings.lightTheme': 'Light',
    'settings.darkTheme': 'Dark',
    'settings.english': 'English',
    'settings.french': 'French',
    'settings.paymentMethods': 'Payment Methods',
    'settings.about': 'About',
    'settings.logout': 'Logout',
    'settings.manageAccount': 'Manage your account information',
    'settings.customizeAppearance': 'Customize your app experience',
    'settings.protectAccount': 'Protect your account and data',
    'settings.managePreferences': 'Manage your app preferences',
    'settings.receiveUpdates': 'Receive updates about your activity',
    'settings.receiveEmails': 'Receive email notifications',
    'settings.receivePush': 'Receive push notifications',
    'settings.extraSecurity': 'Add an extra layer of security',
    'settings.selectLanguage': 'Choose your preferred language',
    'settings.selectTheme': 'Choose your preferred theme',
    'settings.managePayments': 'Manage your payment methods',
    'settings.getHelp': 'Get help and support',
    'settings.learnMore': 'Learn more about Infinite Market',
    
    // Home
    'home.hero.title': 'Welcome to Infinite Market',
    'home.hero.subtitle': 'Your premium shopping destination',
    'home.featured': 'Featured Products',
    'home.trending': 'Trending Now',
    'home.recommended': 'Recommended For You',
    'home.bestSellers': 'Best Sellers',
  },
  fr: {
    // Navigation
    'nav.products': 'Produits',
    'nav.cart': 'Panier',
    'nav.orders': 'Commandes',
    'nav.profile': 'Profil',
    'nav.dashboard': 'Tableau de bord',
    'nav.wallet': 'Portefeuille',
    'nav.settings': 'Paramètres',
    'nav.login': 'Connexion',
    'nav.signup': 'Inscription',
    'nav.logout': 'Déconnexion',
    'nav.search': 'Rechercher des produits...',
    
    // General
    'loading': 'Chargement',
    'error': 'Erreur',
    'success': 'Succès',
    'cancel': 'Annuler',
    'save': 'Enregistrer',
    'edit': 'Modifier',
    'delete': 'Supprimer',
    'add': 'Ajouter',
    'remove': 'Retirer',
    'close': 'Fermer',
    'back': 'Retour',
    'next': 'Suivant',
    'previous': 'Précédent',
    'submit': 'Soumettre',
    'confirm': 'Confirmer',
    
    // Auth
    'auth.welcome': 'Bon Retour',
    'auth.welcomeDesc': 'Connectez-vous pour continuer sur Infinite Market',
    'auth.join': 'Rejoignez Infinite Market',
    'auth.joinDesc': 'Créez votre compte et commencez à acheter ou vendre',
    'auth.email': 'Adresse Email',
    'auth.password': 'Mot de Passe',
    'auth.confirmPassword': 'Confirmer le Mot de Passe',
    'auth.fullName': 'Nom Complet',
    'auth.rememberMe': 'Se souvenir de moi',
    'auth.forgotPassword': 'Mot de passe oublié?',
    'auth.signIn': 'Se Connecter',
    'auth.signUp': 'S\'inscrire',
    'auth.createAccount': 'Créer un Compte',
    'auth.alreadyHaveAccount': 'Vous avez déjà un compte?',
    'auth.dontHaveAccount': 'Vous n\'avez pas de compte?',
    'auth.signUpFree': 'S\'inscrire gratuitement',
    'auth.signingIn': 'Connexion en cours...',
    'auth.creatingAccount': 'Création du compte...',
    'auth.passwordMismatch': 'Les mots de passe ne correspondent pas',
    'auth.passwordTooShort': 'Le mot de passe doit contenir au moins 6 caractères',
    'auth.loginFailed': 'Connexion échouée. Vérifiez vos identifiants.',
    'auth.registrationFailed': 'Inscription échouée. Veuillez réessayer.',
    
    // User Roles
    'role.buyer': 'Acheteur',
    'role.seller': 'Vendeur',
    'role.admin': 'Administrateur',
    'role.buyProducts': 'Acheter des Produits',
    'role.sellProducts': 'Vendre des Produits',
    'role.shopFromSellers': 'Achetez auprès de milliers de vendeurs',
    'role.startOnlineStore': 'Commencez votre boutique en ligne',
    
    // Product
    'product.outOfStock': 'Rupture de Stock',
    'product.inStock': 'En Stock',
    'product.onlyLeft': 'Seulement {count} restants',
    'product.addToCart': 'Ajouter au Panier',
    'product.adding': 'Ajout...',
    'product.trending': 'Tendance',
    'product.verified': 'Vérifié',
    'product.rating': 'Note',
    'product.reviews': 'avis',
    
    // Settings
    'settings.title': 'Paramètres',
    'settings.account': 'Compte',
    'settings.appearance': 'Apparence',
    'settings.privacy': 'Confidentialité et Sécurité',
    'settings.preferences': 'Préférences',
    'settings.help': 'Aide et Support',
    'settings.profile': 'Profil',
    'settings.notifications': 'Notifications',
    'settings.emailNotifications': 'Notifications Email',
    'settings.pushNotifications': 'Notifications Push',
    'settings.twoFactorAuth': 'Authentification à Deux Facteurs',
    'settings.language': 'Langue',
    'settings.theme': 'Thème',
    'settings.lightTheme': 'Clair',
    'settings.darkTheme': 'Sombre',
    'settings.english': 'Anglais',
    'settings.french': 'Français',
    'settings.paymentMethods': 'Méthodes de Paiement',
    'settings.about': 'À Propos',
    'settings.logout': 'Déconnexion',
    'settings.manageAccount': 'Gérez vos informations de compte',
    'settings.customizeAppearance': 'Personnalisez votre expérience',
    'settings.protectAccount': 'Protégez votre compte et vos données',
    'settings.managePreferences': 'Gérez vos préférences',
    'settings.receiveUpdates': 'Recevez des mises à jour sur votre activité',
    'settings.receiveEmails': 'Recevez des notifications par email',
    'settings.receivePush': 'Recevez des notifications push',
    'settings.extraSecurity': 'Ajoutez une couche de sécurité supplémentaire',
    'settings.selectLanguage': 'Choisissez votre langue préférée',
    'settings.selectTheme': 'Choisissez votre thème préféré',
    'settings.managePayments': 'Gérez vos méthodes de paiement',
    'settings.getHelp': 'Obtenez de l\'aide et du support',
    'settings.learnMore': 'En savoir plus sur Infinite Market',
    
    // Home
    'home.hero.title': 'Bienvenue sur Infinite Market',
    'home.hero.subtitle': 'Votre destination shopping premium',
    'home.featured': 'Produits Vedettes',
    'home.trending': 'Tendance Actuelle',
    'home.recommended': 'Recommandé Pour Vous',
    'home.bestSellers': 'Meilleures Ventes',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language;
    return saved || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    
    // Apply theme class to html
    const html = document.documentElement;
    html.lang = lang;
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  useEffect(() => {
    // Apply initial language
    document.documentElement.lang = language;
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
