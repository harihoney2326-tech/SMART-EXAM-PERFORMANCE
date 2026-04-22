import React from 'react';
import { FileText, Download, Target, AlertTriangle, FileQuestion } from 'lucide-react';
import { useOutletContext, useNavigate } from 'react-router-dom';

export default function Reports() {
  const { user } = useOutletContext();
  const navigate = useNavigate();

  if (!user?.hasData) {
    return (
      <div className="space-y-6 animate-slide-up">
        <h1 className="text-3xl font-display font-bold">Past Test Reports</h1>
        <div className="card flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
          <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 text-gray-400 rounded-full flex items-center justify-center mb-6">
            <FileQuestion className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold font-display mb-2">No Reports Generated</h2>
          <p className="text-textMuted max-w-md mb-8">
            Performance-based reports will appear here after you write an exam. They will analyze your strengths and AI recommendations.
          </p>
          <button onClick={() => navigate('/test')} className="btn-primary">Write an Exam Now</button>
        </div>
      </div>
    );
  }

  const testResults = (user.testHistory || []).map((test) => {
    return {
      ...test,
      strengths: test.score >= 80 
        ? [`High accuracy in ${test.subject} conceptual mechanics.`, `Optimal time flow maintained throughout the exam (${test.time} mins).`] 
        : test.score >= 50 
        ? [`Good foundational baseline in ${test.subject}.`, `Able to complete the test within bounds (${test.time} mins).`] 
        : [`Attempted the diagnostic successfully.`, `Identified primary weaknesses in ${test.subject}.`],
      recommendations: test.score < 50 
        ? [`Severe conceptual gaps detected in ${test.subject}. Review core notes.`, `Pacing might be rushed. Reread questions carefully.`] 
        : test.score < 80 
        ? [`Review advanced ${test.subject} components to push past the 80% mark.`, `Focus on eliminating isolated calculation/reading errors.`] 
        : [`Pacing is perfect. Maintain this consistency!`, `Move on to higher difficulty parameters.`]
    };
  }).reverse();

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold">Past Test Reports</h1>
      </div>

      <div className="space-y-6">
        {testResults.map(test => (
          <div key={test.id} className="card p-0 overflow-hidden">
            <div className="p-6 border-b border-border flex flex-wrap gap-4 items-center justify-between bg-gray-50 dark:bg-gray-800/30">
               <div>
                 <h2 className="text-xl font-bold">{test.subject} Analysis Report</h2>
                 <p className="text-textMuted text-sm mt-1">{new Date(test.date).toLocaleString()} • AI Generated</p>
               </div>
               <div className="flex items-center gap-4">
                 <div className="text-right">
                   <p className="text-xs text-textMuted uppercase tracking-wider font-bold">Score</p>
                   <p className={`text-2xl font-bold ${test.score >= 80 ? 'text-green-500' : 'text-yellow-500'}`}>{test.score}%</p>
                 </div>
                 <button className="p-3 border border-border rounded-xl hover:bg-surface text-textMuted hover:text-primary-600 transition-colors">
                   <Download className="w-5 h-5" />
                 </button>
               </div>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
               <div>
                  <h3 className="font-bold flex items-center gap-2 mb-4"><Target className="w-5 h-5 text-green-500"/> Strengths</h3>
                   <ul className="space-y-3">
                     {test.strengths.map((str, idx) => (
                       <li key={`s-${idx}`} className="flex items-start gap-2 text-sm">
                         <div className="mt-1 w-2 h-2 rounded-full bg-green-500 shrink-0"></div>
                         <span>{str}</span>
                       </li>
                     ))}
                  </ul>
               </div>
               <div>
                  <h3 className="font-bold flex items-center gap-2 mb-4"><AlertTriangle className="w-5 h-5 text-orange-500"/> AI Recommendations</h3>
                  <ul className="space-y-3">
                     {test.recommendations.map((rec, idx) => (
                       <li key={`r-${idx}`} className="flex items-start gap-2 text-sm">
                         <div className="mt-1 w-2 h-2 rounded-full bg-orange-500 shrink-0"></div>
                         <span>{rec}</span>
                       </li>
                     ))}
                  </ul>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
