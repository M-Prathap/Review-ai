import React, { createContext, useContext, useMemo, useState } from 'react';

const GlobalContext = createContext();

export const useGlobalState = () => useContext(GlobalContext);

const INITIAL_REVIEWS = [
  {
    id: 1,
    productName: 'iPhone 15 Pro',
    category: 'Mobile',
    rating: 5,
    text: 'Absolutely loving the new titanium design and the camera is mind-blowing!',
    sentiment: 'positive',
    suggestedAction: 'Send thank-you note',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    aiReply: "We're thrilled to hear you're enjoying the iPhone 15 Pro! The titanium finish really is a game-changer.",
    status: 'approved'
  },
  {
    id: 2,
    productName: 'MacBook Air M3',
    category: 'Laptop',
    rating: 2,
    text: 'The performance is great, but the screen seems to have a weird flickering issue.',
    sentiment: 'negative',
    suggestedAction: 'Escalate to support',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    aiReply: "We're sorry to hear about the flickering issue. A support specialist will contact you shortly to resolve this.",
    status: 'pending'
  },
  {
    id: 3,
    productName: 'Apple Watch Series 9',
    category: 'Watch',
    rating: 4,
    text: 'Good battery life and the double tap gesture is quite handy.',
    sentiment: 'positive',
    suggestedAction: 'Share positive review',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    aiReply: "Glad the double tap gesture is working well for you! Enjoy your new Series 9.",
    status: 'approved'
  },
  {
    id: 4,
    productName: 'Sony Bravia XR',
    category: 'TV',
    rating: 3,
    text: 'Picture quality is good but the UI feels a little slow sometimes.',
    sentiment: 'neutral',
    suggestedAction: 'Collect additional feedback',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    aiReply: 'Thanks for your feedback. We are improving TV software performance in upcoming updates.',
    status: 'pending'
  },
  {
    id: 5,
    productName: 'AirPods Max',
    category: 'Accessories',
    rating: 4,
    text: 'Great sound quality and comfort, but a bit pricey.',
    sentiment: 'positive',
    suggestedAction: 'Promote testimonial',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 16).toISOString(),
    aiReply: 'Happy to hear you are enjoying the audio quality. Thanks for the honest feedback on pricing.',
    status: 'approved'
  }
];

const PRODUCTS = [
  { id: 'm1', name: 'iPhone 15 Pro', bName: 'iPhone 15 Pro', category: 'Mobile', price: 999, image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800&auto=format&fit=crop&q=60' },
  { id: 'm2', name: 'Samsung S24 Ultra', bName: 'Samsung S24 Ultra', category: 'Mobile', price: 1199, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=60' },
  { id: 'm3', name: 'Google Pixel 9 Pro', bName: 'Google Pixel 9 Pro', category: 'Mobile', price: 1099, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=60' },
  { id: 'm4', name: 'OnePlus 12', bName: 'OnePlus 12', category: 'Mobile', price: 899, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=60' },
  { id: 'm5', name: 'Xiaomi 14 Pro', bName: 'Xiaomi 14 Pro', category: 'Mobile', price: 849, image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800&auto=format&fit=crop&q=60' },
  { id: 'm6', name: 'Nothing Phone 2', bName: 'Nothing Phone 2', category: 'Mobile', price: 699, image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop&q=60' },
  { id: 'm7', name: 'iPhone 14', bName: 'iPhone 14', category: 'Mobile', price: 799, image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&auto=format&fit=crop&q=60' },
  { id: 'm8', name: 'Realme GT 6', bName: 'Realme GT 6', category: 'Mobile', price: 649, image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&auto=format&fit=crop&q=60' },
  { id: 'm9', name: 'Vivo X100', bName: 'Vivo X100', category: 'Mobile', price: 899, image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&auto=format&fit=crop&q=60' },
  { id: 'm10', name: 'Oppo Find X7', bName: 'Oppo Find X7', category: 'Mobile', price: 949, image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&auto=format&fit=crop&q=60' },

  { id: 'l1', name: 'MacBook Pro 16', bName: 'MacBook Pro 16', category: 'Laptop', price: 2499, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=60' },
  { id: 'l2', name: 'Dell XPS 15', bName: 'Dell XPS 15', category: 'Laptop', price: 1899, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=60' },
  { id: 'l3', name: 'Lenovo ThinkPad X1', bName: 'Lenovo ThinkPad X1', category: 'Laptop', price: 1799, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=60' },
  { id: 'l4', name: 'HP Spectre x360', bName: 'HP Spectre x360', category: 'Laptop', price: 1699, image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=60' },
  { id: 'l5', name: 'ASUS ZenBook 14', bName: 'ASUS ZenBook 14', category: 'Laptop', price: 1499, image: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800&auto=format&fit=crop&q=60' },
  { id: 'l6', name: 'Acer Swift X', bName: 'Acer Swift X', category: 'Laptop', price: 1299, image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800&auto=format&fit=crop&q=60' },
  { id: 'l7', name: 'MSI Creator M16', bName: 'MSI Creator M16', category: 'Laptop', price: 1999, image: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&auto=format&fit=crop&q=60' },
  { id: 'l8', name: 'LG Gram 17', bName: 'LG Gram 17', category: 'Laptop', price: 1799, image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?w=800&auto=format&fit=crop&q=60' },
  { id: 'l9', name: 'Surface Laptop 6', bName: 'Surface Laptop 6', category: 'Laptop', price: 1599, image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=60' },
  { id: 'l10', name: 'Razer Blade 15', bName: 'Razer Blade 15', category: 'Laptop', price: 2299, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&auto=format&fit=crop&q=60' },

  { id: 'w1', name: 'Apple Watch Ultra 2', bName: 'Apple Watch Ultra 2', category: 'Watch', price: 799, image: 'https://images.unsplash.com/photo-1434494878577-86c23bddca6a?w=800&auto=format&fit=crop&q=60' },
  { id: 'w2', name: 'Galaxy Watch 7', bName: 'Galaxy Watch 7', category: 'Watch', price: 499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60' },
  { id: 'w3', name: 'Garmin Venu 3', bName: 'Garmin Venu 3', category: 'Watch', price: 449, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=60' },
  { id: 'w4', name: 'Fitbit Sense 2', bName: 'Fitbit Sense 2', category: 'Watch', price: 329, image: 'https://images.unsplash.com/photo-1617625802912-cde586faf331?w=800&auto=format&fit=crop&q=60' },

  { id: 't1', name: 'Sony Bravia XR', bName: 'Sony Bravia XR', category: 'TV', price: 1499, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop&q=60' },
  { id: 't2', name: 'Samsung Neo QLED', bName: 'Samsung Neo QLED', category: 'TV', price: 1699, image: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800&auto=format&fit=crop&q=60' },
  { id: 't3', name: 'LG OLED C4', bName: 'LG OLED C4', category: 'TV', price: 1599, image: 'https://images.unsplash.com/photo-1529429617124-aee711aadf9f?w=800&auto=format&fit=crop&q=60' },
  { id: 't4', name: 'TCL Q7 Mini LED', bName: 'TCL Q7 Mini LED', category: 'TV', price: 1099, image: 'https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=800&auto=format&fit=crop&q=60' },
  { id: 't5', name: 'Hisense U8K', bName: 'Hisense U8K', category: 'TV', price: 999, image: 'https://images.unsplash.com/photo-1512149673953-1e251807ecb5?w=800&auto=format&fit=crop&q=60' },
  { id: 't6', name: 'Panasonic Viera Pro', bName: 'Panasonic Viera Pro', category: 'TV', price: 1299, image: 'https://images.unsplash.com/photo-1601944179066-29786cb9d32a?w=800&auto=format&fit=crop&q=60' },
  { id: 't7', name: 'Philips Ambilight 65', bName: 'Philips Ambilight 65', category: 'TV', price: 1399, image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&auto=format&fit=crop&q=60' },
  { id: 't8', name: 'VU Masterpiece TV', bName: 'VU Masterpiece TV', category: 'TV', price: 899, image: 'https://images.unsplash.com/photo-1518880412855-8d8037d2c00b?w=800&auto=format&fit=crop&q=60' },
  { id: 't9', name: 'OnePlus Q2 Pro TV', bName: 'OnePlus Q2 Pro TV', category: 'TV', price: 1199, image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&auto=format&fit=crop&q=60' },
  { id: 't10', name: 'Mi X Pro 4K TV', bName: 'Mi X Pro 4K TV', category: 'TV', price: 799, image: 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800&auto=format&fit=crop&q=60' },

  { id: 'a1', name: 'AirPods Max', bName: 'AirPods Max', category: 'Accessories', price: 549, image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=800&auto=format&fit=crop&q=60' },
  { id: 'a2', name: 'Anker 65W Charger', bName: 'Anker 65W Charger', category: 'Accessories', price: 79, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=60' },
  { id: 'a3', name: 'Logitech MX Master 3S', bName: 'Logitech MX Master 3S', category: 'Accessories', price: 129, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=60' },
  { id: 'a4', name: 'USB-C Dock Pro', bName: 'USB-C Dock Pro', category: 'Accessories', price: 199, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=60' },
  { id: 'a5', name: 'Noise Cancelling Headset', bName: 'Noise Cancelling Headset', category: 'Accessories', price: 249, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60' },
];

export const GlobalProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(() => {
    try {
      const raw = window.sessionStorage.getItem('authUser');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [checkoutProduct, setCheckoutProductState] = useState(() => {
    try {
      const raw = window.sessionStorage.getItem('checkoutProduct');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const processingCostPerReview = 2;

  const login = ({ email, password, name }) => {
    if (!email || !password) {
      return { ok: false, message: 'Email and password are required.' };
    }

    const user = {
      name: name || 'Admin User',
      role: 'Admin Account',
      email
    };

    setAuthUser(user);
    try {
      window.sessionStorage.setItem('authUser', JSON.stringify(user));
    } catch {
      // Ignore storage failures and keep in-memory state.
    }
    return { ok: true };
  };

  const logout = () => {
    setAuthUser(null);
    try {
      window.sessionStorage.removeItem('authUser');
    } catch {
      // Ignore storage failures and keep in-memory state.
    }
  };

  const setCheckoutProduct = (product) => {
    setCheckoutProductState(product);
    try {
      if (product) {
        window.sessionStorage.setItem('checkoutProduct', JSON.stringify(product));
      } else {
        window.sessionStorage.removeItem('checkoutProduct');
      }
    } catch {
      // Ignore storage failures and keep in-memory state.
    }
  };

  const addReview = (reviewData) =>
    new Promise((resolve) => {
      setTimeout(() => {
        const sentiment = analyzeSentiment(reviewData.text, reviewData.rating);
        const aiReply = generateAIReply(sentiment, reviewData.category);
        const suggestedAction = getSuggestedAction(sentiment);

        const newReview = {
          id: Date.now(),
          ...reviewData,
          sentiment,
          suggestedAction,
          aiReply,
          timestamp: new Date().toISOString(),
          status: 'pending'
        };

        setReviews((prev) => [newReview, ...prev]);
        resolve(newReview);
      }, 1200);
    });

  const updateReviewStatus = (id, status) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const updateReviewReply = (id, aiReply) => {
    setReviews((prev) => prev.map((review) => (
      review.id === id ? { ...review, aiReply } : review
    )));
  };

  const analyzeSentiment = (text, rating) => {
    const positiveWords = ['good', 'great', 'awesome', 'amazing', 'love', 'perfect', 'excellent', 'fast', 'beautiful'];
    const negativeWords = ['bad', 'poor', 'issue', 'problem', 'flicker', 'slow', 'broken', 'waste', 'disappointed'];
    
    const lowerText = text.toLowerCase();
    let score = 0;
    
    positiveWords.forEach(w => { if (lowerText.includes(w)) score++; });
    negativeWords.forEach(w => { if (lowerText.includes(w)) score--; });
    
    if (rating >= 4 || score > 0) return 'positive';
    if (rating <= 2 || score < 0) return 'negative';
    return 'neutral';
  };

  const generateAIReply = (sentiment, category) => {
    const replies = {
      positive: `Thanks for the great feedback on our ${category} product! We're glad you're happy.`,
      negative: `We're sorry to hear about your experience with your ${category} device. Our team is looking into this.`,
      neutral: `Thank you for sharing your thoughts on the ${category} product. We appreciate the feedback.`
    };
    return replies[sentiment];
  };

  const getSuggestedAction = (sentiment) => {
    if (sentiment === 'positive') return 'Promote testimonial';
    if (sentiment === 'negative') return 'Escalate and resolve';
    return 'Collect additional feedback';
  };

  const filteredReviews = useMemo(() => {
    if (selectedCategory === 'All') return reviews;
    return reviews.filter(r => r.category === selectedCategory);
  }, [reviews, selectedCategory]);

  const stats = useMemo(() => {
    const activeReviews = filteredReviews;
    const total = activeReviews.length;
    const positive = activeReviews.filter(r => r.sentiment === 'positive').length;
    const negative = activeReviews.filter(r => r.sentiment === 'negative').length;
    const neutral = activeReviews.filter(r => r.sentiment === 'neutral').length;
    const sentimentScore = total > 0 ? Math.round(((positive - negative) / total) * 100 + 50) : 0;
    
    const complaintClusters = {};
    activeReviews.filter(r => r.sentiment === 'negative').forEach(r => {
      complaintClusters[r.category] = (complaintClusters[r.category] || 0) + 1;
    });

    const sortedClusters = Object.entries(complaintClusters)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);

    const processedCount = activeReviews.length;
    const localCost = processedCount * processingCostPerReview;

    return {
      total,
      sentimentScore,
      pendingActions: activeReviews.filter(r => r.status === 'pending').length,
      autoRepliesSent: activeReviews.length,
      localCost,
      processingCostPerReview,
      averageRating: total
        ? (activeReviews.reduce((sum, review) => sum + review.rating, 0) / total).toFixed(1)
        : '0.0',
      clusters: sortedClusters,
      categoryStats: { positive, negative, neutral }
    };
  }, [filteredReviews]);

  const trendingCategories = useMemo(() => {
    const counts = {};
    reviews.forEach(r => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [reviews]);

  return (
    <GlobalContext.Provider value={{
      authUser,
      isAuthenticated: Boolean(authUser),
      login,
      logout,
      reviews: filteredReviews,
      allReviews: reviews,
      products: PRODUCTS,
      selectedCategory,
      setSelectedCategory,
      checkoutProduct,
      setCheckoutProduct,
      addReview,
      updateReviewStatus,
      updateReviewReply,
      stats,
      trendingCategories
    }}>
      {children}
    </GlobalContext.Provider>
  );
};
