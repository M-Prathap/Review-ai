import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import './components.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Navbar />
        <div style={{ padding: '2rem' }}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
