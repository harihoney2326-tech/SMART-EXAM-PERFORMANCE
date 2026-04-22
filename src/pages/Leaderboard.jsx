import React from 'react';
import { Trophy, Medal, Star, Flame, Users } from 'lucide-react';
import { userBadges } from '../db/mockData';
import { useOutletContext, useNavigate } from 'react-router-dom';

export default function Leaderboard() {
  const { user } = useOutletContext();
  const navigate = useNavigate();

  // Dynamic ranking logic
  let leaderboardData = [];
  let userRank = null;
  const usersStr = localStorage.getItem('appUsers');
  if (usersStr) {
    const allUsers = JSON.parse(usersStr);
    leaderboardData = allUsers.map(u => {
      const history = u.testHistory || [];
      const totalScore = history.reduce((acc, t) => acc + t.score, 0);
      return { 
        name: u.email === user?.email ? "You" : u.name, 
        score: totalScore * 10 || 150, // 10 pts per % score, base 150
        email: u.email 
      };
    }).sort((a, b) => b.score - a.score).map((u, i) => {
      const rankObj = {
        ...u,
        rank: i + 1,
        color: i === 0 ? "text-yellow-500" : i === 1 ? "text-gray-400" : i === 2 ? "text-orange-400" : "text-primary-500"
      };
      if (u.name === 'You') userRank = rankObj;
      return rankObj;
    });
  }

  if (!user?.hasData) {
    return (
      <div className="space-y-8 animate-slide-up">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Trophy className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <h1 className="text-4xl font-display font-bold mb-2">Global Rank: Unranked</h1>
          <p className="text-xl text-textMuted">Complete an exam to establish your baseline accuracy and join the leaderboard.</p>
        </div>
        
        <div className="card flex flex-col items-center justify-center p-12 text-center min-h-[300px]">
          <div className="w-20 h-20 bg-primary-50 dark:bg-primary-900/20 text-primary-500 rounded-full flex items-center justify-center mb-6">
            <Users className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-display mb-2">Join the Competition</h2>
          <p className="text-textMuted max-w-md mb-8">
            Compare your accuracy on different exams against thousands of other users. Write an exam now to get your first rank and unlock badges!
          </p>
          <button onClick={() => navigate('/test')} className="btn-primary">Write an Exam</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h1 className="text-4xl font-display font-bold mb-2">Global Rank: #{userRank?.rank || '...'}</h1>
        <p className="text-xl text-textMuted">Top <span className="font-bold text-accent-500">{userRank?.rank === 1 ? '1%' : '12%'}</span> of all candidates preparing.</p>
      </div>

      <h2 className="text-2xl font-bold font-display">Your Badges</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="card text-center flex flex-col items-center justify-center border-yellow-200 bg-yellow-50 dark:bg-yellow-900/10 dark:border-yellow-900/30">
          <Medal className="w-12 h-12 text-yellow-500 mb-4" />
          <h3 className="font-bold">First Test</h3>
          <p className="text-xs text-textMuted mt-1">Mar 20, 2026</p>
        </div>
        <div className="card text-center flex flex-col items-center justify-center border-orange-200 bg-orange-50 dark:bg-orange-900/10 dark:border-orange-900/30">
          <Flame className="w-12 h-12 text-orange-500 mb-4" />
          <h3 className="font-bold">Streak Master</h3>
          <p className="text-xs text-textMuted mt-1">Mar 25, 2026</p>
        </div>
        <div className="card text-center flex flex-col items-center justify-center border-dashed border-border opacity-50 grayscale">
          <Star className="w-12 h-12 text-gray-400 mb-4" />
          <h3 className="font-bold border-b border-dashed pb-1">100% Scorer</h3>
          <p className="text-xs mt-2">Locked</p>
        </div>
        <div className="card text-center flex flex-col items-center justify-center border-dashed border-border opacity-50 grayscale">
          <Trophy className="w-12 h-12 text-gray-400 mb-4" />
          <h3 className="font-bold border-b border-dashed pb-1">Top 1%</h3>
          <p className="text-xs mt-2">Locked</p>
        </div>
      </div>
      
      <div className="card">
        <h2 className="text-xl font-bold font-display mb-6">Global Leaderboard</h2>
        <div className="space-y-4">
          {leaderboardData.map((user, idx) => (
            <div key={idx} className={`flex items-center justify-between p-4 rounded-xl ${user.name === 'You' ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800 border' : 'border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
              <div className="flex items-center gap-4">
                 <span className={`font-bold text-lg w-8 ${user.color}`}>#{user.rank}</span>
                 <div className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center font-bold">{user.name.charAt(0)}</div>
                 <span className="font-medium text-lg">{user.name}</span>
              </div>
              <span className="font-bold">{user.score} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
