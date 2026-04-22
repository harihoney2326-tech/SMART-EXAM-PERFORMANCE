import React, { useState } from 'react';
import { Mail, Lock, User, BrainCircuit, AlertCircle, ArrowRight } from 'lucide-react';
import { testResults } from '../db/mockData';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email) {
      setError('Please enter a valid email address.');
      return;
    }
    
    // Check if valid gmail for signup
    if (!isLogin && !formData.email.toLowerCase().endsWith('@gmail.com')) {
      setError('Please use a valid @gmail.com address.');
      return;
    }

    if (!formData.password) {
      setError('Password cannot be empty.');
      return;
    }

    const usersStr = localStorage.getItem('appUsers');
    const users = usersStr ? JSON.parse(usersStr) : [
      { id: 'demo1', name: 'Demo User', email: 'demo@gmail.com', password: 'password', hasData: true }
    ];

    if (isLogin) {
      // Login Logic
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Define if this user has previous mock data 
        const hasPreviousData = user.hasData || false;
        onLogin(user, hasPreviousData);
      } else {
        setError('Incorrect email or password.');
      }
    } else {
      // Signup Logic
      if (!formData.name) {
        setError('Please enter your name.');
        return;
      }
      
      const userExists = users.some(u => u.email === formData.email);
      if (userExists) {
        setError('An account with this email already exists.');
        return;
      }

      const newUser = { id: Date.now().toString(), name: formData.name, email: formData.email, password: formData.password, hasData: false };
      users.push(newUser);
      localStorage.setItem('appUsers', JSON.stringify(users));
      
      // Immediately authenticate newly signed-up user to jump straight into their exam
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      onLogin(newUser, false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background text-textMain transition-colors duration-200">

      <div className="w-full max-w-md p-8 z-10 flex flex-col card shadow-xl border-t-4 border-t-primary-500">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center mb-4 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
            <BrainCircuit className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <h1 className="text-3xl font-display font-bold text-textMain tracking-wide text-center">
            {isLogin ? 'Welcome Smart Quiz Performance Analyzer' : 'Create Account'}
          </h1>
          <p className="text-textMuted mt-2 text-center text-sm font-medium">
            {isLogin ? 'Ready to ace your next test?' : 'Join the AI-powered prep platform.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 w-full p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 rounded-xl flex items-start gap-3 text-red-600 dark:text-red-400 text-sm font-medium">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="leading-snug">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-5">
          {!isLogin && (
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-textMain placeholder-gray-400"
              />
            </div>
          )}

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-textMain placeholder-gray-400"
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
            <input
              type="password"
              name="password"
              placeholder={isLogin ? 'Password' : 'Create a password'}
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3 bg-surface border border-border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-textMain placeholder-gray-400"
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full mt-8 py-3.5 px-4 font-bold flex items-center justify-center gap-2 group text-[16px] rounded-xl hover:scale-[1.02] active:scale-[0.98]"
          >
            {isLogin ? 'Log In' : 'Sign Up'}
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-textMuted font-medium">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({ name: '', email: '', password: '' });
            }}
            className="ml-2 text-primary-600 font-bold hover:underline transition-colors focus:outline-none"
          >
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </div>
      </div>
    </div>
  );
}
