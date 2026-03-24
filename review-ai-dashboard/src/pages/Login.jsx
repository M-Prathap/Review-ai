import React, { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import { useGlobalState } from '../context/GlobalState';

const Login = () => {
  const { login } = useGlobalState();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('admin@reviewai.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ email, password, name: name.trim() });
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md card">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">ReviewAI Login</h1>
          <p className="text-slate-500 mt-1">Sign in to access the dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
            <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-xl bg-white shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
              <User size={16} className="text-slate-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full outline-none text-slate-700 text-sm"
                placeholder="Enter your name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
            <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-xl bg-white shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
              <Mail size={16} className="text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full outline-none text-slate-700 text-sm"
                placeholder="admin@reviewai.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
            <div className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-xl bg-white shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all">
              <Lock size={16} className="text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full outline-none text-slate-700 text-sm"
                placeholder="Enter password"
              />
            </div>
          </div>

          {error ? <p className="text-sm text-rose-600 font-medium">{error}</p> : null}

          <button type="submit" className="btn-primary w-full py-3 mt-4">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
