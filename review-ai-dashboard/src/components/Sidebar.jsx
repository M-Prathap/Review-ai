import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Search, BarChart3, Settings, Sparkles } from 'lucide-react';
import './components.css';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Action Queue', icon: <MessageSquare size={20} />, path: '/queue' },
    { name: 'Analyze Review', icon: <Sparkles size={20} />, path: '/analyze' },
    { name: 'Insights', icon: <BarChart3 size={20} />, path: '/insights' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <Sparkles size={28} />
        <span>ReviewAI</span>
      </div>
      <nav className="nav-links">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
