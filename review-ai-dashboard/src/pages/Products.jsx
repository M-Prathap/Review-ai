import React, { useEffect, useState } from 'react';
import { useGlobalState } from '../context/GlobalState';
import { ShoppingCart, X, CheckCircle2, PackageSearch } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './styles/products.css';
import fallbackProductImage from '../assets/hero.png';

const Products = () => {
  const { products, setCheckoutProduct } = useGlobalState();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(true);

  const categories = ['All', 'Mobile', 'Laptop', 'Watch', 'TV', 'Accessories'];
  const [activeTab, setActiveTab] = useState('All');

  const filteredProducts = activeTab === 'All' 
    ? products 
    : products.filter(p => p.category === activeTab);

  useEffect(() => {
    const timeoutId = setTimeout(() => setLoadingProducts(false), 800);
    return () => clearTimeout(timeoutId);
  }, []);

  const handlePurchase = (product) => {
    setSelectedProduct(product);
  };

  const handleCheckout = async () => {
    if (!selectedProduct) return;
    setIsCheckingOut(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setCheckoutProduct(selectedProduct);
    setSelectedProduct(null);
    setIsCheckingOut(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    navigate('/submit-review');
  };

  return (
    <div className="products-page space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Our Products</h1>
          <p className="text-slate-500 mt-1">Select a product to purchase and share your experience.</p>
        </div>

        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === cat 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loadingProducts ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="card animate-pulse">
              <div className="h-48 bg-slate-100 rounded-2xl mb-4" />
              <div className="h-5 bg-slate-100 rounded mb-2" />
              <div className="h-4 bg-slate-100 rounded w-2/3 mb-4" />
              <div className="h-10 bg-slate-100 rounded" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="card p-12 text-center space-y-3">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl mx-auto flex-center text-slate-400">
            <PackageSearch size={28} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No products in this category</h3>
          <p className="text-sm text-slate-500">Try a different filter to see available items.</p>
        </div>
      ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card group overflow-hidden flex flex-col"
            >
              <div className="relative h-48 -mx-6 -mt-6 mb-4 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = fallbackProductImage;
                  }}
                  className="w-full h-full object-contain bg-slate-50 p-4 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className={`category-tag category-${product.category.toLowerCase()}`}>
                    {product.category}
                  </span>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-1">{product.name}</h3>
              <p className="text-slate-500 text-sm mb-4">Premium {product.category} with AI features.</p>
              
              <div className="mt-auto flex items-center justify-between">
                <span className="text-2xl font-bold text-slate-900">${product.price}</span>
                <button 
                  onClick={() => handlePurchase(product)}
                  className="btn-primary"
                >
                  <ShoppingCart size={18} />
                  <span>Buy Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      )}

      {/* Checkout Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 relative z-[101]"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex-center text-indigo-600">
                  <ShoppingCart size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Checkout Confirmation</h2>
                  <p className="text-slate-500">Confirm order for {selectedProduct.name}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50">
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Product</p>
                  <p className="text-lg font-bold text-slate-900">{selectedProduct.name}</p>
                  <p className="text-sm text-slate-500">{selectedProduct.category}</p>
                </div>

                <div className="flex items-center justify-between p-4 rounded-2xl border border-dashed border-slate-300">
                  <span className="text-slate-500">Total Amount</span>
                  <span className="text-2xl font-bold text-slate-900">${selectedProduct.price}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-dashed border-slate-200">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2">AI Preview</p>
                  <p className="text-sm text-slate-600 italic">
                    "After purchase, you'll be redirected to submit your review."
                  </p>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className={`btn-primary w-full py-4 text-lg ${isCheckingOut ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  {isCheckingOut ? 'Processing Payment...' : 'Confirm & Continue'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[110] bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 min-w-[320px]"
          >
            <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex-center text-emerald-400">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="font-bold">Checkout confirmed!</p>
              <p className="text-xs text-slate-400">Redirecting to review form...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
