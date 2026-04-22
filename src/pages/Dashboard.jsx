import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Target, Award, BrainCircuit, Activity, Clock, Flame } from 'lucide-react';
import { testResults as mockTestResults, studyGoals as mockStudyGoals } from '../db/mockData';
import { useOutletContext } from 'react-router-dom';

const progressDataTemplate = [];

const mistakeDataTemplate = [
  { name: 'Calculation', value: 30 },
  { name: 'Memory', value: 40 },
  { name: 'Conceptual', value: 30 },
];
const COLORS = ['#8b5cf6', '#34d399', '#f43f5e'];

export default function Dashboard() {
  const { user } = useOutletContext();
  const hasData = user?.hasData;

  const testResults = hasData && user.testHistory ? user.testHistory.slice(-5).reverse() : [];
  
  let avgScore = 0;
  let totalTime = 0;
  let dynamicProgress = [];
  let weakSubjects = [];

  if (hasData && user.testHistory && user.testHistory.length > 0) {
    const totalScore = user.testHistory.reduce((acc, curr) => acc + curr.score, 0);
    avgScore = Math.round(totalScore / user.testHistory.length);
    totalTime = user.testHistory.reduce((acc, curr) => acc + curr.time, 0);
    
    dynamicProgress = user.testHistory.map((t, i) => ({
      name: `Test ${i + 1}`,
      score: t.score
    }));

    // Calculate weak subjects
    const subjectMap = {};
    user.testHistory.forEach(test => {
      if (!subjectMap[test.subject]) subjectMap[test.subject] = { total: 0, count: 0 };
      subjectMap[test.subject].total += test.score;
      subjectMap[test.subject].count += 1;
    });
    
    weakSubjects = Object.keys(subjectMap).map(subj => ({
      name: subj,
      mastery: Math.round(subjectMap[subj].total / subjectMap[subj].count)
    })).sort((a, b) => a.mastery - b.mastery).slice(0, 3);
  }

  const progressData = hasData && dynamicProgress.length > 0 ? dynamicProgress : [];
  const mistakeData = hasData ? mistakeDataTemplate : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-textMain animate-fade-in">Dashboard</h1>
        {hasData && <button className="btn-primary animate-fade-in">AI Study Suggestions</button>}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up">
        {/* Stat 1 */}
        <div className="card flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center text-primary-600">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-textMuted text-sm font-medium">Avg Score</p>
            <p className="text-2xl font-bold text-textMain">{hasData ? `${avgScore}%` : '0%'}</p>
          </div>
        </div>
        {/* Stat 2 */}
        <div className="card flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-accent-100 dark:bg-accent-900/50 flex items-center justify-center text-accent-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-textMuted text-sm font-medium">Tests Taken</p>
            <p className="text-2xl font-bold text-textMain">{hasData ? user?.testHistory?.length || 0 : '0'}</p>
          </div>
        </div>
        {/* Stat 3 */}
        <div className="card flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <p className="text-textMuted text-sm font-medium">Streak</p>
            <p className="text-2xl font-bold text-textMain">{hasData ? `${user?.testHistory?.length || 0} Days` : '0 Days'}</p>
          </div>
        </div>
        {/* Stat 4 */}
        <div className="card flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-textMuted text-sm font-medium">Study Hours</p>
            <p className="text-2xl font-bold text-textMain">{hasData ? `${(totalTime / 60).toFixed(1)}h` : '0h'}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        {/* Score Progress Chart */}
        <div className="card lg:col-span-2">
          <h2 className="text-xl font-bold mb-4 font-display">Score Progress</h2>
          <div className="h-72 flex items-center justify-center">
            {hasData ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary-500)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-primary-500)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="var(--color-text-muted)" />
                  <YAxis stroke="var(--color-text-muted)" />
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '0.5rem' }}
                    itemStyle={{ color: 'var(--color-text-main)' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="var(--color-primary-500)" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
               <p className="text-textMuted">No tests taken yet. Start a test to see your progress!</p>
            )}
          </div>
        </div>

        {/* Mistake Breakdown */ }
        <div className="card flex flex-col">
          <h2 className="text-xl font-bold mb-4 font-display">Mistake Breakdown</h2>
          <div className="flex-1 min-h-[200px] flex items-center justify-center relative">
            {hasData ? (
               <>
                 <ResponsiveContainer width="100%" height={250}>
                   <PieChart>
                     <Pie
                       data={mistakeData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={80}
                       paddingAngle={5}
                       dataKey="value"
                       stroke="none"
                     >
                       {mistakeData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                       ))}
                     </Pie>
                     <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)', borderRadius: '0.5rem' }}
                        itemStyle={{ color: 'var(--color-text-main)' }}
                     />
                   </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                   <BrainCircuit className="w-8 h-8 text-textMuted mb-1" />
                   <span className="text-sm font-medium text-textMuted">Insights</span>
                 </div>
               </>
            ) : (
                <p className="text-textMuted text-sm">No analysis available yet.</p>
            )}
          </div>
          {hasData && (
            <div className="mt-4 space-y-2">
              {mistakeData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                    <span className="text-textMuted">{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        {/* Weak Topics Card */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-display">Weak Subjects to Review</h2>
            {hasData && <button className="text-primary-600 text-sm font-medium hover:underline">View All</button>}
          </div>
          {hasData && weakSubjects.length > 0 ? (
             <div className="space-y-4">
               {weakSubjects.map((subject, idx) => (
                 <div key={idx} className="flex flex-col gap-1">
                   <div className="flex justify-between text-sm">
                     <span className="font-medium">{subject.name}</span>
                     <span className={`font-medium ${subject.mastery < 50 ? 'text-red-500' : 'text-orange-500'}`}>{subject.mastery}% Mastery</span>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                     <div className={`${subject.mastery < 50 ? 'bg-red-500' : 'bg-orange-500'} h-2 rounded-full`} style={{ width: `${subject.mastery}%` }}></div>
                   </div>
                 </div>
               ))}
             </div>
          ) : (
            <div className="flex justify-center items-center py-6">
              <p className="text-textMuted text-sm">Take a test to identify your weak subjects.</p>
            </div>
          )}
        </div>

        {/* Recent Tests List */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-display">Recent Tests</h2>
            {hasData && <button className="text-primary-600 text-sm font-medium hover:underline">History</button>}
          </div>
          {hasData ? (
            <div className="space-y-3">
              {testResults.map((test) => (
                <div key={test.id} className="flex items-center p-3 rounded-lg border border-border hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 ${test.score >= 80 ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : test.score >= 60 ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30' : 'bg-red-100 text-red-600 dark:bg-red-900/30'}`}>
                    {test.score}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{test.subject}</h4>
                    <p className="text-xs text-textMuted">{new Date(test.date).toLocaleDateString()} • {test.time} mins</p>
                  </div>
                  <button className="text-sm font-medium text-textMuted hover:text-primary-600">Review</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center py-6">
               <p className="text-textMuted text-sm">No recent tests yet. Start learning!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
