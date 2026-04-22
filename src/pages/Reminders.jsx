import React, { useState } from 'react';
import { Bell, Plus, Calendar, Clock, RotateCcw } from 'lucide-react';
import { reminders } from '../db/mockData';

export default function Reminders() {
  const [activeReminders, setActiveReminders] = useState(reminders);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleReminder = (id) => {
    setActiveReminders(activeReminders.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  return (
    <div className="space-y-6 animate-slide-up relative">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold">Smart Reminders</h1>
        <button onClick={() => setIsModalOpen(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> New Reminder
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeReminders.map(reminder => (
          <div key={reminder.id} className={`card border-2 transition-all ${reminder.active ? 'border-primary-400 shadow-md' : 'border-transparent opacity-60'}`}>
            <div className="flex items-start justify-between mb-6">
              <div className={`p-3 rounded-xl ${reminder.active ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 flex items-center justify-center' : 'bg-gray-100 text-gray-400 dark:bg-gray-800'}`}>
                <Bell className="w-6 h-6" />
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={reminder.active} onChange={() => toggleReminder(reminder.id)} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
            <h3 className="text-lg font-bold mb-2">{reminder.title}</h3>
            <div className="flex items-center gap-4 text-sm text-textMuted">
               <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {reminder.time}</span>
               <span className="flex items-center gap-1 capitalize"><RotateCcw className="w-4 h-4" /> {reminder.repeat}</span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="absolute inset-0 bg-black/50 z-50 rounded-2xl flex items-center justify-center p-4">
          <div className="bg-surface w-full max-w-md rounded-2xl p-6 shadow-2xl animate-slide-up">
            <h2 className="text-2xl font-bold mb-6">Add Reminder</h2>
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">Title</label>
                <input type="text" className="w-full bg-background border border-border p-3 rounded-xl" placeholder="e.g. Physics Mock Test" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-2">Time</label>
                  <input type="time" className="w-full bg-background border border-border p-3 rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMuted mb-2">Repeat</label>
                  <select className="w-full bg-background border border-border p-3 rounded-xl">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Once</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 font-medium text-textMuted hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">Cancel</button>
              <button onClick={() => setIsModalOpen(false)} className="btn-primary">Save Reminder</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
