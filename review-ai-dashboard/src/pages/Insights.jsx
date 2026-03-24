import React, { useMemo } from 'react';
import { useGlobalState } from '../context/GlobalState';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart as RePieChart,
  Pie,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  AlertCircle, 
  Trophy, 
  Target, 
  Calendar,
  ChevronRight,
  TrendingDown,
  Lightbulb
} from 'lucide-react';
import { motion } from 'framer-motion';
import './styles/insights.css';

const Insights = () => {
  const { allReviews, stats } = useGlobalState();

  const categoryData = useMemo(() => {
    const cats = ['Mobile', 'Laptop', 'Watch', 'TV', 'Accessories'];
    return cats.map(cat => {
      const catReviews = allReviews.filter(r => r.category === cat);
      const pos = catReviews.filter(r => r.sentiment === 'positive').length;
      const neg = catReviews.filter(r => r.sentiment === 'negative').length;
      return {
        name: cat,
        positive: pos,
        negative: neg,
        total: catReviews.length
      };
    }).sort((a, b) => b.total - a.total);
  }, [allReviews]);

  const pieData = [
    { name: 'Positive', value: stats.categoryStats.positive, color: '#10b981' },
    { name: 'Neutral', value: stats.categoryStats.neutral, color: '#94a3b8' },
    { name: 'Negative', value: stats.categoryStats.negative, color: '#ef4444' },
  ];

  const trendData = useMemo(() => {
    const labels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const days = Array.from({ length: 7 }, (_, index) => {
      const day = new Date();
      day.setDate(day.getDate() - (6 - index));
      day.setHours(0, 0, 0, 0);
      return day;
    });

    return days.map((day) => {
      const nextDay = new Date(day);
      nextDay.setDate(day.getDate() + 1);

      const dayReviews = allReviews.filter((review) => {
        const timestamp = new Date(review.timestamp);
        return timestamp >= day && timestamp < nextDay;
      });

      const positiveCount = dayReviews.filter((review) => review.sentiment === 'positive').length;
      const negativeCount = dayReviews.filter((review) => review.sentiment === 'negative').length;
      const neutralCount = dayReviews.filter((review) => review.sentiment === 'neutral').length;
      const total = dayReviews.length;
      const sentiment = total
        ? Math.max(0, Math.round(((positiveCount - negativeCount) / total) * 50 + 50))
        : 50;

      return {
        name: labels[day.getDay()],
        sentiment,
        reviews: total,
        neutralCount
      };
    });
  }, [allReviews]);

  const topProblemArea = useMemo(() => {
    if (stats.clusters.length === 0) return 'None';
    return stats.clusters[0].category;
  }, [stats]);

  const mostReviewedCategory = useMemo(() => {
    if (categoryData.length === 0) return 'None';
    return categoryData[0].name;
  }, [categoryData]);

  const weeklyRecommendation = useMemo(() => {
    if (!categoryData.length) return 'Collect more reviews to generate recommendations.';
    const problemCategory = categoryData.reduce((currentWorst, category) => {
      const currentRatio = currentWorst.total ? currentWorst.negative / currentWorst.total : 0;
      const candidateRatio = category.total ? category.negative / category.total : 0;
      return candidateRatio > currentRatio ? category : currentWorst;
    }, categoryData[0]);

    if (!problemCategory.total || problemCategory.negative === 0) {
      return 'Performance is stable across categories. Continue promoting positive testimonials this week.';
    }

    return `Prioritize ${problemCategory.name} support follow-ups and publish a quality-improvement update to reduce negative sentiment.`;
  }, [categoryData]);

  return (
    <div className="insights-page space-y-10 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Performance Insights</h1>
          <p className="text-slate-500 mt-1">Comprehensive data-driven analysis of your product ecosystem.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm text-sm font-bold text-slate-600">
          <Calendar size={16} />
          <span>Last 30 Days</span>
          <ChevronRight size={14} className="rotate-90" />
        </div>
      </div>

      {/* Insight Highlighters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-indigo-600 text-white border-0 shadow-xl shadow-indigo-100 p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex-center">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest">Most Reviewed</p>
            <h4 className="text-xl font-black">{mostReviewedCategory}</h4>
          </div>
        </div>

        <div className="card bg-rose-500 text-white border-0 shadow-xl shadow-rose-100 p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex-center">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-rose-100 text-xs font-bold uppercase tracking-widest">Top Problem Area</p>
            <h4 className="text-xl font-black">{topProblemArea}</h4>
          </div>
        </div>

        <div className="card bg-emerald-500 text-white border-0 shadow-xl shadow-emerald-100 p-6 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex-center">
            <Target size={24} />
          </div>
          <div>
            <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest">Customer Satisfaction</p>
            <h4 className="text-xl font-black">{stats.sentimentScore}%</h4>
          </div>
        </div>

        <div className="card bg-white p-6 flex items-center gap-4 border-slate-200">
          <div className="w-12 h-12 bg-slate-100 rounded-2xl flex-center text-slate-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Growth Rate</p>
            <h4 className="text-xl font-black text-slate-900">+24.5%</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category Performance Chart */}
        <div className="lg:col-span-2 card space-y-6">
          <div className="flex items-center justify-between">
             <h3 className="text-xl font-bold text-slate-900">Category Sentiment Distribution</h3>
             <div className="flex items-center gap-4 text-xs font-bold">
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-500" /> Positive</div>
                <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-500" /> Negative</div>
             </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '12px' 
                  }}
                />
                <Bar dataKey="positive" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} barSize={40} />
                <Bar dataKey="negative" stackId="a" fill="#ef4444" radius={[10, 10, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Overall Sentiment Pie */}
        <div className="card space-y-6 flex flex-col items-center">
          <h3 className="text-xl font-bold text-slate-900 w-full">Overall Sentiment</h3>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </RePieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex-center flex-col pointer-events-none">
              <span className="text-3xl font-black text-slate-900">{stats.sentimentScore}%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Satisfaction</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 w-full pt-4">
             {pieData.map(item => (
               <div key={item.name} className="text-center space-y-1">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{item.name}</p>
                 <p className="text-lg font-black" style={{ color: item.color }}>{item.value}</p>
               </div>
             ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Sentiment Trend Area Chart */}
         <div className="card space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Sentiment Trend</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="sentiment" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorSentiment)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         {/* Review Volume Line Chart */}
         <div className="card space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Review Volume</h3>
            <div className="h-72">
               <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                     contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="stepAfter" dataKey="reviews" stroke="#f59e0b" strokeWidth={4} dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
         </div>
      </div>

      <div className="card bg-indigo-600 text-white border-0">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex-center">
            <Lightbulb size={20} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-100">Weekly Recommendation</p>
            <p className="text-lg font-semibold mt-1">{weeklyRecommendation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
