import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, LoaderCircle, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useGlobalState } from '../context/GlobalState';
import './styles/submit-review.css';

const SubmitReview = () => {
  const navigate = useNavigate();
  const { checkoutProduct, setCheckoutProduct, addReview, products } = useGlobalState();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');

  const activeProduct = useMemo(() => {
    if (checkoutProduct) return checkoutProduct;
    return products.find((product) => product.id === selectedProductId) || null;
  }, [checkoutProduct, products, selectedProductId]);

  const canSubmit = useMemo(() => Boolean(activeProduct && text.trim()), [activeProduct, text]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!activeProduct || !text.trim()) return;

    setProcessing(true);
    await addReview({
      productName: activeProduct.name,
      category: activeProduct.category,
      rating,
      text
    });

    setProcessing(false);
    setCheckoutProduct(null);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
    setTimeout(() => navigate('/'), 900);
  };

  return (
    <div className="submit-review-page max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Submit Review</h1>
        <p className="text-slate-500 mt-1">
          Share your experience. AI will process sentiment and queue actions.
        </p>
      </div>

      {!checkoutProduct && (
        <div className="card p-4 space-y-3 border-dashed">
          <p className="text-sm font-semibold text-slate-700">No recent purchase found. Select a product to continue.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <select
              value={selectedProductId}
              onChange={(event) => setSelectedProductId(event.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 outline-none"
            >
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setCheckoutProduct(activeProduct)}
              disabled={!activeProduct}
            >
              Use Selected Product
            </button>
          </div>
        </div>
      )}

      <form className="card space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Product Name</p>
            <input
              value={activeProduct?.name || ''}
              readOnly
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700"
            />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">Category</p>
            <input
              value={activeProduct?.category || ''}
              readOnly
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-700"
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-slate-700 mb-3">Rating</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`transition-all ${rating >= star ? 'text-amber-400' : 'text-slate-200 hover:text-amber-300'}`}
              >
                <Star size={30} fill={rating >= star ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-slate-700 mb-2">Review Text</p>
          <textarea
            required
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={5}
            placeholder="Tell us what went well or what needs improvement..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none bg-white resize-none"
          />
        </div>

        <div className="bg-slate-50 border border-dashed border-slate-200 rounded-xl p-4 text-sm text-slate-600">
          Processing pipeline: Sentiment detection -&gt; Category tagging -&gt; Reply generation -&gt; Action queue.
        </div>

        <button type="submit" disabled={!canSubmit || processing} className={`btn-primary w-full py-3 ${processing ? 'opacity-60 cursor-not-allowed' : ''}`}>
          {processing ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Processing Review...
            </>
          ) : (
            'Submit Review'
          )}
        </button>
      </form>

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
              <p className="font-bold">Review submitted</p>
              <p className="text-xs text-slate-400">Dashboard and queue have been updated in real-time.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SubmitReview;
