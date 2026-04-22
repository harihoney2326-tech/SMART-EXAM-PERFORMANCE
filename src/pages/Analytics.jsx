import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { useOutletContext, useNavigate } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

const timeVsAccuracyTemplate = [
  { subject: 'Physics', accuracy: 85, time: 45 },
  { subject: 'Math', accuracy: 65, time: 60 },
  { subject: 'Chemistry', accuracy: 90, time: 30 },
  { subject: 'Biology', accuracy: 80, time: 40 },
];

const masteryDataTemplate = [
  { subject: 'Physics', score: 120, fullMark: 150 },
  { subject: 'Math', score: 98, fullMark: 150 },
  { subject: 'Chemistry', score: 86, fullMark: 150 },
  { subject: 'Biology', score: 99, fullMark: 150 },
  { subject: 'English', score: 85, fullMark: 150 },
  { subject: 'History', score: 65, fullMark: 150 },
];

export default function Analytics() {
  const { user } = useOutletContext();
  const navigate = useNavigate();

  if (!user?.hasData) {
    return (
      <div className="space-y-6 animate-slide-up">
        <h1 className="text-3xl font-display font-bold">Deep Analytics</h1>
        <div className="card flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
          <div className="w-20 h-20 bg-primary-50 dark:bg-primary-900/20 text-primary-500 rounded-full flex items-center justify-center mb-6">
            <BrainCircuit className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-display mb-2">No Data Available Yet</h2>
          <p className="text-textMuted max-w-md mb-8">
            Write your first quiz exam to unlock advanced performance analytics, time-vs-accuracy mapping, and subject mastery radar.
          </p>
          <button onClick={() => navigate('/test')} className="btn-primary">Take a Test</button>
        </div>
      </div>
    );
  }

  let timeVsAccuracy = [];
  let masteryData = [];

  if (user?.testHistory && user.testHistory.length > 0) {
    const subjectMap = {};
    
    // Aggregate data by subject
    user.testHistory.forEach(test => {
      const sub = test.subject;
      if (!subjectMap[sub]) {
        subjectMap[sub] = { subject: sub, totalScore: 0, totalTime: 0, count: 0 };
      }
      subjectMap[sub].totalScore += test.score;
      subjectMap[sub].totalTime += test.time;
      subjectMap[sub].count += 1;
    });

    Object.values(subjectMap).forEach(data => {
      const avgAccuracy = Math.round(data.totalScore / data.count);
      const avgTime = Math.round(data.totalTime / data.count);
      timeVsAccuracy.push({ subject: data.subject, accuracy: avgAccuracy, time: avgTime });
      masteryData.push({ subject: data.subject, score: avgAccuracy * 1.5, fullMark: 150 });
    });
  } else {
    timeVsAccuracy = timeVsAccuracyTemplate;
    masteryData = masteryDataTemplate;
  }

  return (
    <div className="space-y-6 animate-slide-up">
      <h1 className="text-3xl font-display font-bold">Deep Analytics</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold mb-6 font-display">Time vs Accuracy</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeVsAccuracy}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="subject" stroke="var(--color-text-muted)" />
                <YAxis yAxisId="left" orientation="left" stroke="var(--color-text-muted)" />
                <YAxis yAxisId="right" orientation="right" stroke="var(--color-text-muted)" />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
                  itemStyle={{ color: 'var(--color-text-main)' }}
                />
                <Bar yAxisId="left" dataKey="accuracy" fill="var(--color-primary-500)" radius={[4, 4, 0, 0]} name="Accuracy (%)" />
                <Bar yAxisId="right" dataKey="time" fill="var(--color-accent-500)" radius={[4, 4, 0, 0]} name="Time (mins)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card flex flex-col items-center">
          <h2 className="text-xl font-bold mb-2 font-display self-start">Subject Mastery Radar</h2>
          <p className="text-textMuted text-sm self-start mb-6">Visual representation of your multidimensional strengths.</p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={masteryData}>
                <PolarGrid stroke="var(--color-border)" />
                <PolarAngleAxis dataKey="subject" stroke="var(--color-text-main)" fontSize={12} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="var(--color-text-muted)" />
                <Radar name="Mastery" dataKey="score" stroke="var(--color-primary-500)" fill="var(--color-primary-500)" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
