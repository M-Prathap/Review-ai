import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalState';
import { 
  Search, 
  Send, 
  RefreshCcw, 
  MessageCircle, 
  Zap, 
  Filter,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/analyze.css';

const Analyze = () => {
  const { allReviews } = useGlobalState();
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const simulateAnalysis = (text) => {
    setIsAnalyzing(true);
    setResult(null);

    // Simulate AI processing delay
    setTimeout(() => {
      const positiveWords = ['good', 'great', 'awesome', 'amazing', 'love', 'perfect', 'excellent', 'fast', 'beautiful'];
      const negativeWords = ['bad', 'poor', 'issue', 'problem', 'flicker', 'slow', 'broken', 'waste', 'disappointed'];
      const categories = {
          'Mobile': ['phone', 'mobile', 'iphone', 'samsung', 'pixel', 'android'],
          'Laptop': ['laptop', 'macbook', 'dell', 'xps', 'computer', 'screen'],
          'Watch': ['watch', 'apple watch', 'galaxy watch', 'wrist', 'band'],
          'TV': ['tv', 'television', 'sony', 'lg', 'display', 'screen'],
          'Accessories': ['airpods', 'case', 'charger', 'cable', 'headphone']
      };

      const lowerText = text.toLowerCase();
      let sentimentScore = 0;
      positiveWords.forEach(w => { if (lowerText.includes(w)) sentimentScore++; });
      negativeWords.forEach(w => { if (lowerText.includes(w)) sentimentScore--; });

      let detectedCategory = 'Unknown';
      for (const [cat, keywords] of Object.entries(categories)) {
        if (keywords.some(k => lowerText.includes(k))) {
          detectedCategory = cat;
          break;
        }
      }

      const sentiment = sentimentScore > 0 ? 'positive' : sentimentScore < 0 ? 'negative' : 'neutral';
      
      setResult({
        sentiment,
        category: detectedCategory,
        confidence: 0.85 + Math.random() * 0.1,
        suggestedAction: sentiment === 'positive' ? 'Send Thank You Note' : sentiment === 'negative' ? 'Escalate to Support' : 'Acknowledge Feedback',
        summary: `The reviewer is expressing a ${sentiment} sentiment regarding a ${detectedCategory} product. The AI suggests ${sentiment === 'negative' ? 'immediate' : 'standard'} processing.`
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleManualAnalyze = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      simulateAnalysis(inputText);
    }
  };

  const handleSelectReview = (review) => {
    setInputText(review.text);
    simulateAnalysis(review.text);
  };

  return (
    <div className="analyze-page grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Left Column - Input */}
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Review Investigator</h1>
          <p className="text-slate-500 mt-1">Paste a custom review or select from recent submissions.</p>
        </div>

        <form onSubmit={handleManualAnalyze} className="card p-6 space-y-4 shadow-lg shadow-indigo-100/50">
          <div className="flex items-center gap-2 text-indigo-600 mb-2">
            <Zap size={18} fill="currentColor" />
            <span className="text-sm font-bold uppercase tracking-widest">AI Analysis Engine</span>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="e.g., The screen on my new iPhone is incredible but the battery life is a bit disappointing..."
            className="w-full h-48 px-4 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all outline-none text-slate-700 resize-none"
          />

          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">Analysis results will appear on the right.</p>
            <button 
              type="submit" 
              disabled={isAnalyzing || !inputText.trim()}
              className={`btn-primary px-8 py-3 ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isAnalyzing ? <RefreshCcw className="animate-spin" size={20} /> : <Send size={20} />}
              <span>{isAnalyzing ? 'Analyzing...' : 'Investigate'}</span>
            </button>
          </div>
        </form>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MessageCircle size={18} /> Select from Recent
          </h3>
          <div className="space-y-3 overflow-y-auto max-h-[400px] pr-2 no-scrollbar">
            {allReviews.map((review) => (
              <button
                key={review.id}
                onClick={() => handleSelectReview(review)}
                className="w-full text-left card p-4 hover:border-indigo-400 hover:shadow-md transition-all group flex items-start gap-4"
              >
                <div className={`w-10 h-10 rounded-xl flex-center category-${review.category.toLowerCase()} group-hover:bg-indigo-600 group-hover:text-white transition-colors`}>
                  {review.category[0]}
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 truncate">{review.productName}</p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{review.text}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column - Results */}
      <div className="space-y-8">
        <h3 className="text-xl font-bold text-slate-900">Analysis Result</h3>

        <div className="card h-full min-h-[500px] flex flex-col items-center justify-center text-center relative overflow-hidden bg-slate-900">
           {/* Background Decoration */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 opacity-10 blur-3xl -mr-32 -mt-32 rounded-full" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 opacity-10 blur-3xl -mb-32 -ml-32 rounded-full" />

           <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 relative z-10"
              >
                <div className="flex-center">
                   <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                </div>
                <p className="text-slate-400 font-medium animate-pulse">Running Neural Networks...</p>
              </motion.div>
            ) : result ? (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-full p-2 space-y-6 relative z-10 text-left"
              >
                {/* Result Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Sentiment</p>
                    <div className="flex items-center gap-2">
                       {result.sentiment === 'positive' ? <TrendingUp className="text-emerald-400" /> : <TrendingDown className="text-rose-400" />}
                       <h4 className={`text-2xl font-black ${result.sentiment === 'positive' ? 'text-emerald-400' : result.sentiment === 'negative' ? 'text-rose-400' : 'text-slate-400'}`}>
                         {result.sentiment.toUpperCase()}
                       </h4>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Product Category</p>
                    <h4 className="text-2xl font-black text-white">{result.category}</h4>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                   <div className="flex items-center justify-between mb-2">
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Confidence Score</p>
                      <span className="text-indigo-400 font-bold">{(result.confidence * 100).toFixed(1)}%</span>
                   </div>
                   <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence * 100}%` }}
                        className="h-full bg-indigo-500"
                      />
                   </div>
                </div>

                <div className="bg-indigo-600 rounded-3xl p-8 space-y-4 shadow-xl">
                   <h4 className="text-lg font-bold text-white flex items-center gap-2">
                     <CheckCircle2 size={24} /> Suggested Action
                   </h4>
                   <p className="text-indigo-100 text-2xl font-medium">{result.suggestedAction}</p>
                   <p className="text-indigo-200/60 text-sm leading-relaxed pt-4 border-t border-indigo-500/50">
                     {result.summary}
                   </p>
                </div>
                
                <button 
                  onClick={() => setResult(null)} 
                  className="w-full py-4 text-slate-400 hover:text-white transition-colors text-sm font-bold flex-center gap-2"
                >
                  <RefreshCcw size={16} /> New Analysis
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6 max-w-xs relative z-10"
              >
                <div className="w-24 h-24 bg-white/5 rounded-full flex-center mx-auto text-slate-700">
                  <Search size={48} />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white mb-2">Ready to Scan</h4>
                  <p className="text-slate-500">Provide a review text to start extraction process.</p>
                </div>
                <div className="flex gap-2 justify-center">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0s' }} />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </motion.div>
            )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Analyze;
