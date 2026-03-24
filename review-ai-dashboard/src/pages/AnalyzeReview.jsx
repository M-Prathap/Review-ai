import React, { useState } from 'react';
import { Card, Badge } from '../components/UI';
import { Sparkles, Send, Globe, Smartphone, MousePointer, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AnalyzeReview = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [review, setReview] = useState("");

  const handleAnalyze = () => {
    if (!review.trim()) return;
    setLoading(true);
    setResult(null);
    
    // Simulate AI Analysis
    setTimeout(() => {
      setLoading(false);
      setResult({
        sentiment: 'negative',
        issue: 'Delivery Delay',
        reply: "We apologize for the delay. We are currently experiencing high volume, but we've expedited your order status.",
        action: 'Alert Delivery Team',
        confidence: '94%'
      });
    }, 1500);
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>Analyze Review</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}> Paste any customer review below and let ReviewAI detect sentiment, issues, and suggest the best course of action. </p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Card style={{ padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600', fontSize: '0.875rem' }}>Review Text</label>
            <textarea 
              rows="5" 
              placeholder="Paste customer review here..." 
              value={review}
              onChange={(e) => setReview(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: 'var(--radius)',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-main)',
                color: 'var(--text-main)',
                fontFamily: 'inherit',
                fontSize: '1rem',
                resize: 'none',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          <div className="grid-2" style={{ marginBottom: '2rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600', fontSize: '0.875rem' }}>Review Source</label>
              <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'var(--bg-main)', color: 'var(--text-main)' }}>
                 <option>Google Reviews</option>
                 <option>App Store</option>
                 <option>Play Store</option>
                 <option>Direct Website</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '600', fontSize: '0.875rem' }}>Category</label>
              <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)', backgroundColor: 'var(--bg-main)', color: 'var(--text-main)' }}>
                 <option>Delivery</option>
                 <option>Support</option>
                 <option>Payment</option>
                 <option>Product Quality</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleAnalyze}
            disabled={loading || !review.trim()}
            style={{
              width: '100%',
              padding: '1rem',
              borderRadius: 'var(--radius)',
              backgroundColor: 'var(--primary)',
              color: 'white',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              opacity: (loading || !review.trim()) ? 0.6 : 1,
              transition: 'transform 0.2s, background 0.2s'
            }}
            onMouseOver={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--primary-hover)')}
            onMouseOut={(e) => !loading && (e.currentTarget.style.backgroundColor = 'var(--primary)')}
          >
            {loading ? <div className="spinner" /> : <Sparkles size={20} />}
            {loading ? 'Analyzing...' : 'Analyze Review'}
          </button>
        </Card>

        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: 30 }}
              style={{ marginTop: '2rem' }}
            >
              <Card title="Analysis Result" headerAction={<Badge variant="positive">AI Confidence: {result.confidence}</Badge>}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                  <div>
                    <div style={{ marginBottom: '1.5rem' }}>
                       <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Sentiment</div>
                       <Badge variant={result.sentiment}>{result.sentiment.toUpperCase()}</Badge>
                    </div>
                    <div>
                       <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Detected Issue</div>
                       <div style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                         <Info size={16} color="var(--error)" /> {result.issue}
                       </div>
                    </div>
                  </div>
                  <div>
                    <div style={{ marginBottom: '1.5rem' }}>
                       <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Suggested Action</div>
                       <div style={{ fontWeight: '600', color: 'var(--primary)' }}>{result.action}</div>
                    </div>
                    <div>
                       <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Generated Reply</div>
                       <div style={{ padding: '0.75rem', borderRadius: '8px', border: '1px dashed var(--border)', fontSize: '0.875rem', backgroundColor: 'var(--bg-main)' }}>
                         "{result.reply}"
                       </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </motion.div>
  );
};

export default AnalyzeReview;
