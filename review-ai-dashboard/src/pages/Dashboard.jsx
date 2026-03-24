import React from 'react';
import { useGlobalState } from '../context/GlobalState';
import { 
  BarChart3, 
  MessageSquare, 
  AlertCircle, 
  CornerUpRight, 
  TrendingUp, 
  TrendingDown,
  ChevronRight,
  Filter,
  IndianRupee
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './styles/dashboard.css';

const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="card flex flex-col gap-4 relative overflow-hidden"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 bg-${color}-500`} />
    
    <div className="flex items-center justify-between relative z-10">
      <div className={`w-12 h-12 rounded-2xl flex-center text-white shadow-lg bg-${color}-500 shadow-${color}-100`}>
        <Icon size={24} />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-sm font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
          {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          {trendValue}%
        </div>
      )}
    </div>

    <div className="relative z-10">
      <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">{title}</p>
      <h3 className="text-3xl font-bold text-slate-900 mt-1">{value}</h3>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { 
    stats, 
    selectedCategory, 
    setSelectedCategory, 
    trendingCategories 
  } = useGlobalState();

  const categories = ['All', 'Mobile', 'Laptop', 'Watch', 'TV'];

  return (
    <div className="dashboard-page space-y-10">
      {/* Top Section - Trending & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex-1">
          <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-2">
            <TrendingUp size={14} /> Top Trending Categories
          </p>
          <div className="flex flex-wrap gap-2">
            {trendingCategories.map((cat, idx) => (
              <div key={cat.name} className="flex items-center bg-white px-4 py-2.5 rounded-2xl border border-slate-200 shadow-sm gap-3 group hover:border-indigo-200 transition-colors">
                <span className="w-6 h-6 rounded-full bg-slate-100 flex-center text-xs font-bold text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  {idx + 1}
                </span>
                <span className="font-bold text-slate-700">{cat.name}</span>
                <span className="text-xs text-slate-400 font-medium">({cat.count} reviews)</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="px-3 text-slate-400">
            <Filter size={18} />
          </div>
          <div className="flex gap-1 overflow-x-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="Total Reviews" 
          value={stats.total} 
          icon={MessageSquare} 
          color="indigo" 
          trend="up" 
          trendValue={12} 
        />
        <StatCard 
          title="Sentiment Score" 
          value={`${stats.sentimentScore}%`} 
          icon={BarChart3} 
          color="emerald" 
          trend="up" 
          trendValue={5} 
        />
        <StatCard 
          title="Pending Actions" 
          value={stats.pendingActions} 
          icon={AlertCircle} 
          color="amber" 
          trend="down" 
          trendValue={8} 
        />
        <StatCard 
          title="Auto Replies Sent" 
          value={stats.autoRepliesSent} 
          icon={CornerUpRight} 
          color="blue" 
          trend="up" 
          trendValue={100} 
        />
        <StatCard 
          title="Local Cost" 
          value={`₹${stats.localCost}`} 
          icon={IndianRupee} 
          color="slate" 
          trend="up" 
          trendValue={6} 
        />
      </div>

      {/* Bottom Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Complaint Clusters */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Complaint Clusters</h3>
              <p className="text-slate-500 text-sm">AI-grouped issues by product category.</p>
            </div>
            <button className="text-indigo-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All Insights <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {stats.clusters.length > 0 ? (
                stats.clusters.map((cluster) => (
                  <motion.div
                    layout
                    key={cluster.category}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="card flex items-center gap-4 p-5 border-l-4 border-l-rose-500"
                  >
                    <div className={`w-14 h-14 rounded-2xl flex-center category-${cluster.category.toLowerCase()}`}>
                       <AlertCircle size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900">{cluster.category} Issues</h4>
                      <p className="text-sm text-slate-500">{cluster.count} customers reported problems.</p>
                    </div>
                    <div className="text-rose-500 font-black text-2xl">
                      {Math.round((cluster.count / stats.categoryStats.negative) * 100)}%
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-2 p-12 flex flex-col items-center justify-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-white rounded-full flex-center text-slate-300 shadow-inner mb-4">
                    <MessageSquare size={32} />
                  </div>
                  <p className="text-slate-500 font-bold">No issues detected for this category.</p>
                  <p className="text-slate-400 text-xs mt-1">Great job! Everything looks smooth.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sentiment Overview */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Sentiment Overview</h3>
          <div className="card space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-emerald-600 uppercase tracking-tighter">Positive</span>
                <span className="text-2xl font-black text-slate-900">{stats.categoryStats.positive}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(stats.categoryStats.positive / stats.total) * 100 || 0}%` }}
                  className="h-full bg-emerald-500"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Neutral</span>
                <span className="text-2xl font-black text-slate-900">{stats.categoryStats.neutral}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${(stats.categoryStats.neutral / stats.total) * 100 || 0}%` }}
                   className="h-full bg-slate-300"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-sm font-bold text-rose-500 uppercase tracking-tighter">Negative</span>
                <span className="text-2xl font-black text-slate-900">{stats.categoryStats.negative}</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${(stats.categoryStats.negative / stats.total) * 100 || 0}%` }}
                   className="h-full bg-rose-500"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 bg-slate-50 -mx-6 -mb-6 p-6 rounded-b-2xl">
              <div className="bg-indigo-600 rounded-2xl p-4 text-white flex items-center justify-between shadow-xl shadow-indigo-100">
                <div>
                  <p className="text-[10px] font-bold uppercase opacity-80">AI Insight</p>
                  <p className="text-sm font-bold mt-0.5">Focus on {stats.clusters[0]?.category || 'all'} products</p>
                </div>
                <AlertCircle size={20} className="opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
