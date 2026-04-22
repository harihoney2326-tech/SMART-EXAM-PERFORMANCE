import React, { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, PenTool, BrainCircuit, BarChart3, Target, CalendarDays, Bell, Trophy, FileText, Menu, X, Moon, Sun, LogOut } from 'lucide-react';

export default function MainLayout({ onLogout, user, setUser }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [themeColor, setThemeColor] = useState('default');

  const themeOptions = [
    { name: 'Default', value: 'default', color: '#8b5cf6' }, // Acts as a reset
    { name: 'Soft Purple', value: '#f3e8ff', isDark: false },
    { name: 'Pastel Blue', value: '#e0f2fe', isDark: false },
    { name: 'Mint Green', value: '#d1fae5', isDark: false },
    { name: 'Midnight Space', value: '#060b26', isDark: true },
    { name: 'Deep Forest', value: '#021f17', isDark: true },
    { name: 'Obsidian', value: '#0a0a0a', isDark: true },
  ];

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Take a Test', path: '/test', icon: PenTool },
    { name: 'Quiz Generator', path: '/quiz-generator', icon: BrainCircuit },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Goals', path: '/goals', icon: Target },
    { name: 'Study Planner', path: '/planner', icon: CalendarDays },
    { name: 'Reminders', path: '/reminders', icon: Bell },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  const getInitial = (name) => name ? name.charAt(0).toUpperCase() : 'U';

  return (
    <div 
      className="min-h-screen flex bg-background text-textMain transition-colors duration-200"
      style={themeColor !== 'default' ? { backgroundColor: themeColor } : {}}
    >
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 w-64 bg-surface border-r border-border z-30
        transform transition-transform duration-300 ease-in-out flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-primary-600 font-display font-bold text-xl">
            <BrainCircuit className="w-8 h-8 shrink-0" />
            <span className="leading-tight">Smart Quiz Performance Analyzer</span>
          </div>
          <button className="md:hidden text-textMuted" onClick={() => setIsSidebarOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="mt-2 px-4 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors
                ${isActive 
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                  : 'text-textMuted hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-textMain'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-border mt-auto shrink-0">
          <button 
            onClick={onLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-4 sm:px-6 z-10 shrink-0">
          <button 
            className="md:hidden text-textMuted hover:text-textMain"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-4 ml-auto">
            <div className="relative">
              <button 
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-textMuted transition-colors flex items-center gap-2"
                aria-label="Theme Color"
              >
                <div className="w-5 h-5 rounded-full border border-border" style={{ background: themeColor === 'default' ? 'conic-gradient(red, yellow, green, blue, magenta, red)' : themeColor }} />
              </button>
              
              {showThemeMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowThemeMenu(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-surface border border-border rounded-xl shadow-lg py-3 z-20 animate-fade-in origin-top-right">
                    <p className="px-4 text-xs font-bold text-textMuted uppercase tracking-wider mb-2">Theme Background</p>
                    <div className="px-3 grid grid-cols-4 gap-2">
                      {themeOptions.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setThemeColor(opt.value);
                            if (opt.value !== 'default') {
                               setIsDark(opt.isDark);
                            }
                          }}
                          className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${themeColor === opt.value ? 'border-primary-500 scale-110' : 'border-border'}`}
                          style={{ background: opt.value === 'default' ? 'conic-gradient(red, yellow, green, blue, magenta, red)' : opt.value }}
                          title={opt.name}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-textMuted transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-600 to-accent-400 flex items-center justify-center text-white font-bold border-2 border-white dark:border-slate-800 shadow-sm hover:opacity-90 transition-opacity"
              >
                {getInitial(user?.name)}
              </button>
              
              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-surface border border-border rounded-xl shadow-lg py-1 z-20 animate-fade-in origin-top-right">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="text-sm font-medium text-textMain">{user?.name || "User"}</p>
                      <p className="text-xs text-textMuted truncate">{user?.email}</p>
                    </div>
                    <button 
                      onClick={() => { setShowProfileMenu(false); onLogout(); }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 dark:hover:bg-gray-800/50 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
          <Outlet context={{ user, setUser }} />
        </div>
      </main>
    </div>
  );
}
