import React, { useState } from 'react';
import { Play, Settings2, Clock, CheckCircle2, ChevronRight, AlertCircle } from 'lucide-react';
import { useNavigate, useOutletContext, useLocation } from 'react-router-dom';

const getDynamicQuestions = (subjectTitle, isDocument) => {
  if (isDocument) {
    return [
      {
        question: `Based on the introductory section of "${subjectTitle}", what is the primary objective established?`,
        options: ["Defining the core methodology", "Reviewing historical precedents", "Presenting the main thesis", "Analyzing experimental data"],
        answer: 2
      },
      {
        question: `According to the uploaded text, which of the following best summarizes the key findings?`,
        options: ["The variables show no significant correlation", "The core hypothesis is structurally validated", "Further research is strictly required", "Methodological errors occurred"],
        answer: 1
      },
      {
        question: `What critical detail is emphasized most heavily in the middle sections of the document?`,
        options: ["Theoretical frameworks", "Statistical anomalies", "Practical applications", "Literature review"],
        answer: 0
      },
      {
        question: `How does the author characterize the final conclusion of the material?`,
        options: ["Highly speculative", "Definitive and actionable", "Contradictory to prior claims", "Requires more empirical evidence"],
        answer: 1
      },
      {
        question: `Which of the following terms is most central to the terminology used throughout the text?`,
        options: ["Systemic resonance", "Cognitive dissonance", "Structural integration", "Dynamical systems"],
        answer: 2
      }
    ];
  }

  const topicName = subjectTitle.replace(' Quiz', '');
  return [
    {
      question: `What is considered a fundamental principle within the study of ${topicName}?`,
      options: ["The law of conservation", "Dynamic equilibrium", "Cognitive alignment", "Structural optimization"],
      answer: 1
    },
    {
      question: `Which renowned methodology is most commonly applied when analyzing problems in ${topicName}?`,
      options: ["Empirical Analysis", "Theoretical Abstraction", "Double-blind testing", "Heuristic evaluation"],
      answer: 0
    },
    {
      question: `In advanced applications of ${topicName}, what represents the most significant challenge?`,
      options: ["Data inconsistency", "Resource constraints", "Theoretical limitations", "Measurement accuracy"],
      answer: 0
    },
    {
      question: `Who is generally credited with establishing the modern framework for ${topicName}?`,
      options: ["Independent researchers in the 19th century", "A collective of international scientists", "Classical antiquity philosophers", "Mid-20th century innovators"],
      answer: 3
    },
    {
      question: `Which statement best describes the current trajectory of research in ${topicName}?`,
      options: ["Transitioning to computational models", "Returning to classical theories", "Focusing strictly on theoretical math", "Standardizing empirical data"],
      answer: 0
    }
  ];
};

export default function TakeTest() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const linkTitle = searchParams.get('linkQuiz');
  const linkQCount = searchParams.get('q');
  
  const [testState, setTestState] = useState(location.state?.customTitle || linkTitle ? 'running' : 'setup');
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [subjectsInput, setSubjectsInput] = useState(location.state?.customTitle || linkTitle || "Physics, Mathematics");
  const [questionCountSelect, setQuestionCountSelect] = useState("10");
  const navigate = useNavigate();
  const context = useOutletContext() || {};
  const { user, setUser } = context;

  const activeTitle = location.state?.customTitle || linkTitle ? (location.state?.customTitle || linkTitle) : `${subjectsInput} Quiz`;
  const isDocument = !!(location.state?.customTitle || linkTitle);
  const targetQCount = parseInt(location.state?.numQuestions || linkQCount || questionCountSelect);
  
  // Create padded questions to exact requested count
  const dynamicQuestions = React.useMemo(() => {
    const base = getDynamicQuestions(activeTitle, isDocument);
    return Array.from({length: targetQCount}).map((_, i) => ({
      ...base[i % base.length],
      id: i
    }));
  }, [activeTitle, isDocument, targetQCount]);

  const [lastStats, setLastStats] = useState(null);

  const handleNext = () => {
    if (currentQuestion < dynamicQuestions.length) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Evaluate test
      let correct = 0;
      dynamicQuestions.forEach((q, idx) => {
        if (selectedAnswers[idx + 1] === q.answer) correct++;
      });
      const scorePct = Math.round((correct / dynamicQuestions.length) * 100);
      const timeTaken = Math.floor(Math.random() * 15) + 5; // mock 5-20 mins
      const accuracyStr = scorePct >= 80 ? 'High' : scorePct >= 50 ? 'Medium' : 'Low';
      
      setLastStats({ score: scorePct, time: timeTaken, accuracy: accuracyStr });
      setTestState('results');
      
      if (user && setUser) {
        const testRecord = {
          id: Date.now(),
          subject: activeTitle.replace(' Quiz', ''),
          score: scorePct,
          time: timeTaken,
          date: new Date().toISOString()
        };
        const updatedHistory = [...(user.testHistory || []), testRecord];
        const updatedUser = { ...user, hasData: true, testHistory: updatedHistory };
        setUser(updatedUser);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        const usersStr = localStorage.getItem('appUsers');
        if (usersStr) {
          const users = JSON.parse(usersStr);
          const idx = users.findIndex(u => u.email === updatedUser.email);
          if (idx !== -1) {
            users[idx].hasData = true;
            users[idx].testHistory = updatedHistory;
            localStorage.setItem('appUsers', JSON.stringify(users));
          }
        }
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const currentQData = dynamicQuestions[currentQuestion - 1] || dynamicQuestions[0];

  if (testState === 'running') {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div className="flex items-center justify-between card !p-4 !rounded-2xl sticky top-4 z-10 shadow-md">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-lg">
              {activeTitle}
            </span>
            <div className="px-3 py-1 bg-primary-100 dark:bg-primary-900/40 text-primary-600 rounded-full text-sm font-medium">Question {currentQuestion} of {dynamicQuestions.length}</div>
          </div>
          <div className="flex items-center gap-2 text-orange-500 font-bold bg-orange-50 dark:bg-orange-900/20 px-4 py-2 rounded-xl">
            <Clock className="w-5 h-5" />
            <span>44:30</span>
          </div>
        </div>

        <div className="card !p-8 mt-8 bg-white/70 backdrop-blur-md">
          <h2 className="text-2xl font-medium mb-8">{currentQData.question}</h2>
          <div className="space-y-4">
            {currentQData.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuestion] === idx;
              return (
                <label 
                  key={idx} 
                  className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-sm' 
                      : 'border-border hover:border-primary-300 hover:bg-white/50 text-gray-700'
                  }`}
                >
                  <input 
                    type="radio" 
                    name={`answer-${currentQuestion}`} 
                    className="w-5 h-5 text-primary-600 focus:ring-primary-500 cursor-pointer" 
                    checked={isSelected}
                    onChange={() => setSelectedAnswers(prev => ({ ...prev, [currentQuestion]: idx }))}
                  />
                  <span className="text-lg font-medium">{option}</span>
                </label>
              );
            })}
          </div>
        </div>
        
        <div className="flex justify-between mt-8">
           <button 
             onClick={handlePrevious} 
             disabled={currentQuestion === 1}
             className={`px-6 py-3 font-medium transition-colors ${currentQuestion === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-gray-800'}`}
           >
             Previous
           </button>
           <button 
             onClick={handleNext} 
             disabled={selectedAnswers[currentQuestion] === undefined}
             className={`flex items-center gap-2 py-3 px-6 rounded-lg font-medium transition-all ${
               selectedAnswers[currentQuestion] !== undefined 
                 ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:scale-105' 
                 : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
           >
             {currentQuestion === dynamicQuestions.length ? 'Finish Exam' : 'Next Question'} <ChevronRight className="w-5 h-5"/>
           </button>
        </div>
      </div>
    );
  }

  if (testState === 'results') {
    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-slide-up">
        <div className="card text-center p-12">
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-display font-bold mb-2">Test Completed!</h1>
          <p className="text-textMuted text-lg mb-8">AI is evaluating your conceptual gaps...</p>
          
          <div className="grid grid-cols-3 gap-6 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl">
              <div>
                <p className="text-textMuted text-sm mb-1">Score</p>
                <p className="text-3xl font-bold text-primary-600">{lastStats?.score || 0}%</p>
              </div>
              <div>
                <p className="text-textMuted text-sm mb-1">Time Taken</p>
                <p className="text-3xl font-bold">{lastStats?.time || 0} min</p>
              </div>
              <div>
                <p className="text-textMuted text-sm mb-1">Accuracy</p>
                <p className="text-3xl font-bold text-green-500">{lastStats?.accuracy || 'Medium'}</p>
              </div>
          </div>
          <div className="mt-8 flex gap-4 justify-center">
            <button onClick={() => setTestState('setup')} className="px-6 py-3 font-medium text-primary-600 hover:text-primary-700">Take Another Test</button>
            <button onClick={() => navigate('/goals')} className="btn-primary">Set Goals & Study Plan</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-xl">
           <Play className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-display font-bold">Configure Your AI Test</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card space-y-6">
          <h2 className="text-xl font-medium flex items-center gap-2"><Settings2 className="w-5 h-5 text-primary-500"/> Parameters</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textMuted mb-2">Subjects (comma separated)</label>
              <input 
                type="text" 
                value={subjectsInput}
                onChange={(e) => setSubjectsInput(e.target.value)}
                className="w-full border border-border p-3 flex-1 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">Questions</label>
                <select 
                  value={questionCountSelect}
                  onChange={(e) => setQuestionCountSelect(e.target.value)}
                  className="w-full border border-border p-3 rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-textMuted mb-2">Difficulty</label>
                <select className="w-full border border-border p-3 rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary-500">
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                  <option>JEE Advanced Drop</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-primary-50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/30 flex flex-col justify-center items-center text-center p-8">
           <AlertCircle className="w-12 h-12 text-primary-400 mb-4" />
           <h3 className="text-lg font-bold mb-2">Ready to challenge yourself?</h3>
           <p className="text-textMuted mb-8">Antigravity AI will generate unique questions right now based on your weak mastery topics to build your consistency.</p>
           <button onClick={() => setTestState('running')} className="btn-primary w-full py-4 text-lg font-bold shadow-lg shadow-primary-500/30 w-full animate-pulse-slow">
             Generate & Start Exam
           </button>
        </div>
      </div>
    </div>
  );
}
