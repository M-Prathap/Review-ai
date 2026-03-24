import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  ShoppingBag, 
  PenSquare,
  CheckSquare, 
  Search, 
  PieChart, 
  LayoutDashboard,
  Bell,
  User,
  LogOut,
  Sun
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Sidebar = ({ onNavigate, onLogout, authUser }) => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Products', icon: ShoppingBag, path: '/products' },
    { name: 'Submit Review', icon: PenSquare, path: '/submit-review' },
    { name: 'Action Queue', icon: CheckSquare, path: '/queue' },
    { name: 'Analyze Review', icon: Search, path: '/analyze' },
    { name: 'Insights', icon: PieChart, path: '/insights' },
  ];

  return (
    <aside className="sidebar h-full bg-white border-r border-slate-200 overflow-y-auto z-50 flex flex-col" style={{ width: 'var(--sidebar-width)' }}>
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-indigo-200 shadow-lg">
          <BarChart3 size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">ReviewAI</h1>
          <p className="text-xs text-slate-500 font-medium">Powering Insights</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                onClick={onNavigate}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-3 group cursor-pointer hover:bg-slate-100 transition-colors">
          <div className="w-10 h-10 bg-slate-200 rounded-full flex-center text-slate-600 overflow-hidden">
            <User size={20} />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-slate-900 truncate">{authUser?.name || 'Admin User'}</p>
            <p className="text-xs text-slate-500 truncate">{authUser?.role || 'Admin Account'}</p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="text-slate-400 group-hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export const Layout = ({ children, title, onLogout, authUser }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="fixed left-0 top-0 h-screen">
        <Sidebar onLogout={onLogout} authUser={authUser} />
      </div>

      <div className="flex-1 flex flex-col transition-all duration-300 ml-[var(--sidebar-width)] min-w-0">
        <header className="fixed top-0 right-0 left-[var(--sidebar-width)] bg-white/85 backdrop-blur-md border-b border-slate-100 z-40 transition-all duration-300" style={{ height: 'var(--navbar-height)' }}>
          <div className="h-full px-4 md:px-6 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <h2 className="text-lg md:text-xl font-bold text-slate-900 truncate">{title}</h2>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <div className="relative group">
                <button className="w-10 h-10 rounded-full flex-center text-slate-500 hover:bg-slate-50 transition-colors">
                  <Bell size={20} />
                </button>
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </div>
              <button className="w-10 h-10 rounded-full flex-center text-slate-500 hover:bg-slate-50 transition-colors">
                <Search size={20} />
              </button>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors border border-slate-100">
                <Sun size={18} />
                <span className="text-xs font-semibold">Light Mode</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 pt-24 px-4 md:px-6 lg:px-8 pb-12 w-full max-w-7xl mx-auto min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={window.location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
