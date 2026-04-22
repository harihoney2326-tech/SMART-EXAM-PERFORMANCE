import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Circle, Sparkles, Clock, Edit3, Save, X } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function StudyPlanner() {
  const { user, setUser } = useOutletContext();
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [weeklySchedule, setWeeklySchedule] = useState({
    Monday: 'Physics',
    Tuesday: 'Chemistry',
    Wednesday: 'Mathematics',
    Thursday: 'Biology',
    Friday: 'Revision',
    Saturday: 'Mock Exam'
  });

  // Sync with user data
  useEffect(() => {
    if (user?.weeklySchedule) {
      setWeeklySchedule(user.weeklySchedule);
    }
  }, [user]);

  // Generate mock tasks based on today's scheduled subject
  useEffect(() => {
    const todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const activeSubject = weeklySchedule[todayStr] || 'General Review';
    setTasks([
      { id: 1, title: `Complete chapter review for ${activeSubject}`, subject: activeSubject, duration: 45, priority: 'high', completed: false },
      { id: 2, title: `Solve 20 practice questions in ${activeSubject}`, subject: activeSubject, duration: 60, priority: 'medium', completed: false },
    ]);
  }, [weeklySchedule]);

  const handleSaveSchedule = () => {
    const updatedUser = { ...user, weeklySchedule };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    const usersStr = localStorage.getItem('appUsers');
    if (usersStr) {
      const users = JSON.parse(usersStr);
      const idx = users.findIndex(u => u.email === updatedUser.email);
      if (idx !== -1) {
        users[idx].weeklySchedule = weeklySchedule;
        localStorage.setItem('appUsers', JSON.stringify(users));
      }
    }
    setIsEditing(false);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Day-wise Study Planner</h1>
          <p className="text-textMuted mt-1">Configure your weekly schedule and get prioritized daily tasks.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit">
          <Sparkles className="w-5 h-5" /> Auto-Optimize
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-display flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary-500" /> Weekly Master Schedule
              </h2>
              {!isEditing ? (
                <button onClick={() => setIsEditing(true)} className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700">
                  <Edit3 className="w-4 h-4" /> Edit Planner
                </button>
              ) : (
                <button onClick={handleSaveSchedule} className="flex items-center gap-1 text-sm font-bold text-green-600 hover:text-green-700 bg-green-50 px-3 py-1 rounded-lg">
                  <Save className="w-4 h-4" /> Save
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
                {DAYS_OF_WEEK.map(day => (
                  <div key={day} className="flex flex-col">
                    <label className="text-sm font-bold text-textMuted mb-1">{day}</label>
                    <input 
                      type="text" 
                      value={weeklySchedule[day]} 
                      onChange={(e) => setWeeklySchedule({...weeklySchedule, [day]: e.target.value})}
                      className="border border-border p-2 rounded-lg focus:ring-2 focus:ring-primary-500 bg-background"
                      placeholder={`Subject for ${day}`}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {DAYS_OF_WEEK.map(day => (
                  <div key={day} className={`p-3 rounded-xl border ${new Date().toLocaleDateString('en-US', { weekday: 'long' }) === day ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-sm' : 'border-border bg-gray-50 dark:bg-gray-800/30'}`}>
                    <p className="text-xs font-bold text-textMuted uppercase tracking-wide mb-1">{day}</p>
                    <p className="font-medium text-textMain truncate">{weeklySchedule[day]}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <h2 className="text-xl font-bold font-display mt-8 mb-4">
            Today's Target: {weeklySchedule[new Date().toLocaleDateString('en-US', { weekday: 'long' })] || 'Rest Day'}
          </h2>
          
          {tasks.map(task => (
            <div key={task.id} className={`card flex items-center gap-4 transition-all hover:border-primary-300 ${task.completed ? 'opacity-60 bg-gray-50 dark:bg-gray-800/20' : ''}`}>
              <button onClick={() => toggleTask(task.id)} className="text-primary-500 hover:scale-110 transition-transform">
                {task.completed ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
              </button>
              
              <div className="flex-1">
                <h3 className={`font-medium text-lg leading-tight ${task.completed ? 'line-through text-textMuted' : 'text-textMain'}`}>{task.title}</h3>
                <div className="flex items-center gap-3 mt-2 text-sm text-textMuted font-medium">
                  <span className="bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300 px-2 py-0.5 rounded-full">
                    {task.subject}
                  </span>
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {task.duration} min</span>
                  <span className={`uppercase text-xs tracking-wider ${task.priority === 'high' ? 'text-orange-500' : 'text-green-500'}`}>{task.priority} Priority</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card bg-gradient-to-br from-primary-600 to-indigo-700 text-white border-none mt-10 lg:mt-0 lg:sticky top-4 h-fit">
           <h3 className="text-xl font-bold mb-4 font-display">Why this plan?</h3>
           <p className="text-primary-100 mb-6 leading-relaxed">
             According to your <span className="font-bold">Monday-Saturday</span> configuration framework, today's focus tracks specifically with the curriculum mapped in your settings. Stick exactly to this pacing to optimize exam velocity.
           </p>
           <div className="bg-black/20 p-4 rounded-xl mb-4">
             <div className="flex justify-between items-center text-sm mb-2 font-medium">
               <span>Pacing Progress</span>
               <span className="text-accent-300">50%</span>
             </div>
             <div className="w-full bg-black/30 rounded-full h-2">
                <div className="bg-accent-400 h-2 rounded-full" style={{ width: '50%' }}></div>
             </div>
           </div>
           <p className="text-sm font-medium text-center text-primary-200">1 of 2 structured tasks completed</p>
        </div>
      </div>
    </div>
  );
}
