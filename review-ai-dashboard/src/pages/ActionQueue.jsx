import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalState';
import { 
  Check, 
  X, 
  Edit3, 
  Trash2, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  AlertTriangle,
  ChevronDown,
  Filter,
  Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/action-queue.css';

const ActionQueue = () => {
  const { reviews, updateReviewStatus, updateReviewReply, selectedCategory, setSelectedCategory } = useGlobalState();
  const [filterSentiment, setFilterSentiment] = useState('All');
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [draftReply, setDraftReply] = useState('');
  
  const filteredReviews = reviews.filter(r => {
    if (filterSentiment === 'All') return true;
    return r.sentiment === filterSentiment.toLowerCase();
  });

  const categories = ['All', 'Mobile', 'Laptop', 'Watch', 'TV', 'Accessories'];

  const startEditing = (review) => {
    setEditingReviewId(review.id);
    setDraftReply(review.aiReply);
  };

  const stopEditing = () => {
    setEditingReviewId(null);
    setDraftReply('');
  };

  const saveEditing = (id) => {
    if (!draftReply.trim()) return;
    updateReviewReply(id, draftReply.trim());
    stopEditing();
  };

  return (
    <div className="action-queue-page space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Action Queue</h1>
          <p className="text-slate-500 mt-1">Review AI-generated responses and take actions.</p>
        </div>

        <div className="flex items-center gap-4">
           {/* Sentiment Filter */}
           <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm flex items-center">
            {['All', 'Positive', 'Negative', 'Neutral'].map(s => (
              <button
                key={s}
                onClick={() => setFilterSentiment(s)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  filterSentiment === s 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="h-8 w-px bg-slate-200"></div>

          {/* Category Filter */}
          <div className="relative group">
            <button className="bg-white px-4 py-2.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2 text-sm font-bold text-slate-700 hover:border-indigo-500 transition-colors">
              <Filter size={16} />
              <span>{selectedCategory}</span>
              <ChevronDown size={14} />
            </button>
            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 py-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="w-full text-left px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((review) => (
              <motion.div
                layout
                key={review.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`card p-0 overflow-hidden border-l-4 ${
                  review.status === 'approved' ? 'border-l-emerald-500' : 
                  review.status === 'rejected' ? 'border-l-rose-500' : 'border-l-amber-500'
                }`}
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* User Info & Review */}
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex-center text-xs font-bold category-${review.category.toLowerCase()}`}>
                            {review.category[0]}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900">{review.productName}</h4>
                            <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                              <Clock size={12} /> {new Date(review.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`category-tag category-${review.category.toLowerCase()}`}>
                            {review.category}
                          </span>
                          <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                            review.sentiment === 'positive' ? 'bg-emerald-50 text-emerald-600' :
                            review.sentiment === 'negative' ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-600'
                          }`}>
                            {review.sentiment.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 italic text-slate-700 text-sm leading-relaxed">
                        "{review.text.length > 140 ? `${review.text.slice(0, 140)}...` : review.text}"
                      </div>
                    </div>

                    {/* AI Reply & Status */}
                    <div className="lg:w-1/3 bg-indigo-50/50 rounded-2xl p-5 border border-indigo-100 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-indigo-600 mb-2">
                          <ShieldCheck size={16} />
                          <span className="text-xs font-black uppercase tracking-widest">AI Suggested Reply</span>
                        </div>
                        {editingReviewId === review.id ? (
                          <textarea
                            rows={3}
                            value={draftReply}
                            onChange={(event) => setDraftReply(event.target.value)}
                            className="w-full mt-1 px-3 py-2 rounded-xl border border-indigo-200 bg-white text-sm text-slate-700 outline-none"
                          />
                        ) : (
                          <p className="text-sm text-slate-600 line-clamp-3">{review.aiReply}</p>
                        )}
                        <p className="mt-3 text-xs font-semibold text-slate-500">
                          Suggested Action: {review.suggestedAction}
                        </p>
                      </div>
                      
                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {review.status === 'pending' && <AlertTriangle size={14} className="text-amber-500" />}
                          <span className={`text-[10px] font-bold uppercase ${
                            review.status === 'approved' ? 'text-emerald-500' :
                            review.status === 'rejected' ? 'text-rose-500' : 'text-amber-500'
                          }`}>
                            Status: {review.status}
                          </span>
                        </div>
                        {editingReviewId === review.id ? (
                          <button onClick={() => saveEditing(review.id)} className="text-emerald-600 hover:text-emerald-800 transition-colors" title="Save">
                            <Save size={16} />
                          </button>
                        ) : (
                          <button onClick={() => startEditing(review)} className="text-indigo-600 hover:text-indigo-800 transition-colors" title="Edit">
                            <Edit3 size={16} />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex lg:flex-col gap-2 justify-center border-l border-slate-100 pl-6 h-full self-center">
                      <button 
                        onClick={() => updateReviewStatus(review.id, 'approved')}
                        className={`w-12 h-12 rounded-2xl flex-center transition-all ${
                          review.status === 'approved' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 'bg-slate-100 text-slate-400 hover:bg-emerald-50 hover:text-emerald-500'
                        }`}
                        title="Approve"
                      >
                        <Check size={20} />
                      </button>
                      <button 
                         onClick={() => updateReviewStatus(review.id, 'rejected')}
                        className={`w-12 h-12 rounded-2xl flex-center transition-all ${
                          review.status === 'rejected' ? 'bg-rose-500 text-white shadow-lg shadow-rose-100' : 'bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-500'
                        }`}
                        title="Reject"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 flex flex-col items-center justify-center bg-white rounded-3xl border border-slate-200">
               <div className="w-20 h-20 bg-slate-50 rounded-3xl flex-center text-slate-200 mb-6">
                <MessageSquare size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Queue is Clear!</h3>
              <p className="text-slate-500 mt-2">No reviews match the current filters.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ActionQueue;
