import React, { useState, useEffect } from 'react';
import { Target, Trophy, TrendingUp, PlusCircle } from 'lucide-react';
import { studyGoals } from '../db/mockData';
import { useOutletContext, useNavigate } from 'react-router-dom';

export default function Goals() {
  const { user, setUser } = useOutletContext();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [editSubject, setEditSubject] = useState("");
  const [editScore, setEditScore] = useState("");

  useEffect(() => {
    if (user) {
      setEditSubject(user.customGoal || "");
      setEditScore(user.customTargetScore ? user.customTargetScore.toString() : "90");
    }
  }, [user]);

  const handleSave = () => {
    const activeSubj = editSubject.trim();
    if (!activeSubj) return alert("Please enter a subject name to target!");
    
    const updatedUser = { 
      ...user, 
      customGoal: activeSubj, 
      customTargetScore: parseInt(editScore) || 90 
    };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    const usersStr = localStorage.getItem('appUsers');
    if (usersStr) {
      const users = JSON.parse(usersStr);
      const idx = users.findIndex(u => u.email === updatedUser.email);
      if (idx !== -1) {
        users[idx].customGoal = activeSubj;
        users[idx].customTargetScore = parseInt(editScore) || 90;
        localStorage.setItem('appUsers', JSON.stringify(users));
      }
    }
    setIsEditing(false);
  };

  if (!user?.hasData) {
    return (
      <div className="space-y-6 animate-slide-up">
        <div className="flex items-center justify-between">
           <h1 className="text-3xl font-display font-bold">Dream Goal</h1>
           <button className="btn-primary flex items-center gap-2"><PlusCircle className="w-5 h-5" /> Add Goal</button>
        </div>
        
        <div className="card text-center p-12 relative overflow-hidden flex flex-col items-center min-h-[300px] justify-center">
          <Target className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold font-display mb-2">No Goals Set</h2>
          <p className="text-textMuted max-w-sm mb-6">
            You haven't defined any master goals yet. Set a target score and exam date to track your pacing dynamically!
          </p>
          <button onClick={() => navigate('/test')} className="btn-primary">Take a Diagnostic Test to Set Goal</button>
        </div>
      </div>
    );
  }

  const mostRecentTest = user?.testHistory?.length > 0 ? user.testHistory[user.testHistory.length - 1] : null;

  const targetSubject = user?.customGoal || mostRecentTest?.subject || 'Concepts';
  const targetScoreLimit = user?.customTargetScore || 90;

  // Filter test history specifically for the targeted subject
  const subjectTests = (user?.testHistory || []).filter(t => t.subject.toLowerCase().includes(targetSubject.toLowerCase()) || targetSubject.toLowerCase().includes(t.subject.toLowerCase()));
  
  const avgTestScore = subjectTests.length > 0 
    ? Math.round(subjectTests.reduce((a,b) => a+b.score, 0) / subjectTests.length) 
    : (user?.testHistory?.length > 0 ? Math.round(user.testHistory.reduce((a,b)=>a+b.score,0)/user.testHistory.length) : 0);
  
  const goal = {
    targetExam: `Master ${targetSubject}`,
    targetScore: targetScoreLimit,
    currentScore: avgTestScore,
    targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-display font-bold">Dream Goal</h1>
         {!isEditing && <button onClick={() => setIsEditing(true)} className="btn-primary">Edit Goal</button>}
      </div>
      
      {isEditing ? (
        <div className="card p-8 animate-fade-in relative overflow-hidden">
          <h2 className="text-2xl font-bold font-display mb-6">Configure Your Goal</h2>
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">Subject to Master</label>
              <input 
                type="text" 
                value={editSubject}
                onChange={(e) => setEditSubject(e.target.value)}
                placeholder="e.g. Biology, Chemistry"
                className="w-full border border-border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">Target Accuracy Score (%)</label>
              <input 
                type="number" 
                value={editScore}
                onChange={(e) => setEditScore(e.target.value)}
                placeholder="e.g. 95"
                className="w-full border border-border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background"
              />
            </div>
            <div className="flex gap-4 pt-4">
              <button onClick={handleSave} className="btn-primary flex-1">Save Goal</button>
              <button onClick={() => setIsEditing(false)} className="px-6 py-3 font-medium text-gray-500 hover:text-gray-800 transition-colors bg-gray-100 rounded-xl">Cancel</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="card text-center p-12 relative overflow-hidden animate-fade-in">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 dark:bg-primary-900/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <Target className="w-16 h-16 text-primary-500 mx-auto mb-6" />
          <h2 className="text-4xl font-bold font-display mb-2">{goal.targetExam}</h2>
          <p className="text-xl text-textMuted mb-10">Target Score: <span className="font-bold text-textMain">{goal.targetScore}%</span> • By {new Date(goal.targetDate).toLocaleDateString()}</p>
          
          <div className="max-w-2xl mx-auto text-left">
            <div className="flex justify-between text-sm font-medium mb-3">
               <span className="text-textMuted">Average Performance for {targetSubject}</span>
               <span className="text-primary-600 font-bold">{goal.currentScore}%</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-6 border p-1 border-border shadow-inner">
               <div className="bg-gradient-to-r from-primary-400 to-primary-600 h-full rounded-full transition-all duration-1000" style={{ width: `${Math.min((goal.currentScore/(goal.targetScore || 1))*100, 100)}%` }}></div>
            </div>
            <p className="text-center mt-6 text-sm text-textMuted flex items-center justify-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" /> Track exams on "{targetSubject}" to push this bar up!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
