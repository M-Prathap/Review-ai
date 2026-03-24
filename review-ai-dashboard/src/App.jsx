import React from 'react';
import { BrowserRouter as Router, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { GlobalProvider, useGlobalState } from './context/GlobalState';
import { Layout } from './components/layout/Layout';

// Pages - To be implemented
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import SubmitReview from './pages/SubmitReview';
import ActionQueue from './pages/ActionQueue';
import Analyze from './pages/Analyze';
import Insights from './pages/Insights';
import Login from './pages/Login';

const AppContent = () => {
  const location = useLocation();
  const { isAuthenticated, logout, authUser } = useGlobalState();
  
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Analytics Dashboard';
      case '/products': return 'Product Management';
      case '/submit-review': return 'Submit Review';
      case '/queue': return 'Action Queue';
      case '/analyze': return 'Analyze Review';
      case '/insights': return 'Performance Insights';
      default: return 'ReviewAI';
    }
  };

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout title={getPageTitle()} onLogout={logout} authUser={authUser}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/submit-review" element={<SubmitReview />} />
        <Route path="/queue" element={<ActionQueue />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

const App = () => {
  return (
    <GlobalProvider>
      <Router>
        <AppContent />
      </Router>
    </GlobalProvider>
  );
};

export default App;
