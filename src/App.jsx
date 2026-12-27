import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CustomServiceForm from './components/CustomServiceForm';
import CartDrawer from './components/CartDrawer';
import AboutServices from './components/AboutServices';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import AccessibilityStatement from './components/AccessibilityStatement';
import { PRODUCTS as INITIAL_PRODUCTS } from './data/products';
import { translations } from './i18n/translations';
import { ShoppingBag } from 'lucide-react';

export default function App() {
  // Language state ('he' | 'en')
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('revit_store_lang') || 'he';
    } catch (e) {
      return 'he';
    }
  });

  // Sync document text direction (RTL for Hebrew, LTR for English)
  useEffect(() => {
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('revit_store_lang', lang);
    } catch (e) {
      console.error('Failed to save language preference', e);
    }
  }, [lang]);

  // Theme state ('dark' | 'light')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('revit_store_theme') || 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  // Sync theme class on HTML element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('revit_store_theme', theme);
    } catch (e) {
      console.error('Failed to save theme preference', e);
    }
  }, [theme]);

  // Translation lookup helper
  const t = (key, params = {}) => {
    let text = translations[lang]?.[key] || translations.he?.[key] || key;
    Object.keys(params).forEach((paramKey) => {
      text = text.replace(`{{${paramKey}}}`, params[paramKey]);
    });
    return text;
  };

  // Products always come from src/data/products.js, so every visitor sees the current catalog.
  // Admin panel edits apply only to the current page session and are not saved.
  const [products, setProducts] = useState(INITIAL_PRODUCTS);

  // Clear catalog copies that older versions of the site saved in visitors' browsers
  useEffect(() => {
    try {
      ['revit_store_products', 'revit_store_products_v3', 'revit_store_products_v4', 'revit_store_products_v5']
        .forEach((key) => localStorage.removeItem(key));
    } catch (e) {
      // localStorage may be unavailable; nothing to clear
    }
  }, []);

  // Load settings from localStorage or default
  const [settings, setSettings] = useState(() => {
    const DEFAULT_SETTINGS = {
      whatsappNumber: '972528698705', 
      contactEmail: 'rbell.t@gmail.com', 
      emailjsServiceId: 'service_pvwlgn6',
      emailjsTemplateId: 'template_3ra3tt5',
      emailjsPublicKey: '8dWz_eu7BFxbEJobV'
    };
    try {
      const saved = localStorage.getItem('revit_store_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch (e) {
      return DEFAULT_SETTINGS;
    }
  });

  // Simple hash route: #accessibility shows the accessibility statement, anything else shows the store
  const getRoute = () =>
    typeof window !== 'undefined' && window.location.hash === '#accessibility' ? 'accessibility' : 'store';
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHashChange = () => {
      const next = getRoute();
      setRoute((prev) => {
        if (prev !== next) window.scrollTo(0, 0);
        return next;
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductModal, setSelectedProductModal] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Save settings to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('revit_store_settings', JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to localStorage', e);
    }
  }, [settings]);

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;

      const q = searchQuery.toLowerCase().trim();
      const titleText = (lang === 'en' && product.titleEn ? product.titleEn : product.title).toLowerCase();
      const descText = (lang === 'en' && product.shortDescriptionEn ? product.shortDescriptionEn : product.shortDescription).toLowerCase();
      const categoryText = (lang === 'en' && product.categoryNameEn ? product.categoryNameEn : product.categoryName).toLowerCase();

      const matchesSearch =
        !q ||
        titleText.includes(q) ||
        descText.includes(q) ||
        categoryText.includes(q) ||
        (product.tags && product.tags.some((tKey) => tKey.toLowerCase().includes(q)));

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery, lang]);

  // Cart helper actions
  const handleAddToCart = (product, quantity = 1) => {
    const existingIndex = cartItems.findIndex((item) => item.id === product.id);
    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity = (updated[existingIndex].quantity || 1) + quantity;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { ...product, quantity: quantity || 1 }]);
    }
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(
      cartItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Product Admin actions
  const handleAddProduct = (newProduct) => {
    setProducts([newProduct, ...products]);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
    setCartItems(cartItems.filter(p => p.id !== productId));
  };

  const handleResetProducts = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  const handleImportProducts = (importedProducts) => {
    if (Array.isArray(importedProducts) && importedProducts.length > 0) {
      setProducts(importedProducts);
    }
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCustomForm = () => {
    const el = document.getElementById('custom-service');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartItemCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const skipLink = (
    <a
      href="#main-content"
      onClick={(e) => {
        e.preventDefault();
        const el = document.getElementById('main-content');
        if (el) {
          el.focus();
          el.scrollIntoView();
        }
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:px-4 focus:py-3 focus:rounded-xl focus:bg-white focus:text-slate-950 focus:font-bold focus:shadow-xl"
    >
      {t('skipToContent')}
    </a>
  );

  if (route === 'accessibility') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300 overflow-x-hidden w-full max-w-full relative">
        {skipLink}
        <header className="w-full border-b border-slate-200 dark:border-cyan-500/15 bg-white/90 dark:bg-slate-950/85">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
            <a href="#" className="flex items-center gap-2 sm:gap-3 rounded-lg" aria-label={t('backToStore')}>
              <img src="/logo.png" alt="" className="h-8 sm:h-10 w-auto object-contain" />
              <span aria-hidden="true" className="font-heading font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-wide">
                REVIT<span className="text-cyan-500">TOOLS</span>
              </span>
            </a>
            <button
              type="button"
              onClick={() => setLang(lang === 'he' ? 'en' : 'he')}
              aria-label={t('switchLanguage')}
              lang={lang === 'he' ? 'en' : 'he'}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-mono font-extrabold"
            >
              <span aria-hidden="true">{lang === 'he' ? 'עב' : 'EN'}</span>
            </button>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <AccessibilityStatement lang={lang} t={t} />
        </main>
        <Footer lang={lang} t={t} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 transition-colors duration-300 overflow-x-hidden w-full max-w-full relative">
      
      {skipLink}

      {/* Top Header */}
      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        t={t}
        cartCount={totalCartItemCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          scrollToCatalog();
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Banner */}
      <Hero
        lang={lang}
        t={t}
        onExploreClick={scrollToCatalog}
        onRequestCustomClick={scrollToCustomForm}
      />

      {/* Category Filter & Catalog Grid */}
      <main id="main-content" tabIndex={-1} className="flex-1 pb-20 focus:outline-none">
        <CategoryFilter
          lang={lang}
          t={t}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          totalResults={filteredProducts.length}
        />

        {/* Product Cards Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800">
              <p className="text-slate-600 dark:text-slate-300 text-base font-medium">{t('noResults')}</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline"
              >
                {t('resetFilters')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  lang={lang}
                  t={t}
                  product={product}
                  onQuickView={(p) => setSelectedProductModal(p)}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  isInCart={cartItems.some((item) => item.id === product.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Custom Service Request Form */}
        <CustomServiceForm lang={lang} t={t} settings={settings} />

        {/* About & Testimonials */}
        <AboutServices lang={lang} t={t} />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        t={t}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          scrollToCatalog();
        }}
      />

      {/* Interactive Detail Modal */}
      <ProductModal
        lang={lang}
        t={t}
        product={selectedProductModal}
        onClose={() => setSelectedProductModal(null)}
        onAddToCart={handleAddToCart}
        isInCart={cartItems.some((item) => item?.id === selectedProductModal?.id)}
      />

      {/* Floating cart button, bottom-right, only when the cart has items */}
      {!isCartOpen && totalCartItemCount > 0 && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={t('cartWithCount', { count: totalCartItemCount })}
          title={t('cart')}
          className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 shadow-xl shadow-cyan-500/30 hover:scale-105 active:scale-95 transition"
        >
          <ShoppingBag aria-hidden="true" className="h-6 w-6" />
          {totalCartItemCount > 0 && (
            <span aria-hidden="true" className="absolute -top-1 -left-1 min-w-[1.375rem] h-[1.375rem] px-1 rounded-full bg-white text-slate-950 text-xs font-black flex items-center justify-center shadow-md">
              {totalCartItemCount}
            </span>
          )}
        </button>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        lang={lang}
        t={t}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        settings={settings}
      />

      {/* Admin Management Panel */}
      <AdminPanel
        lang={lang}
        t={t}
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetProducts={handleResetProducts}
        onImportProducts={handleImportProducts}
        settings={settings}
        onUpdateSettings={setSettings}
      />

    </div>
  );
}
