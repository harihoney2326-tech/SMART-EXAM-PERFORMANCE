export const testResults = [
  {
    id: "1",
    date: "2026-03-20T10:30:00Z",
    score: 85,
    totalQuestions: 20,
    difficulty: "medium",
    subjects: ["Physics", "Math"],
    subjectBreakdown: {
      "Physics": { correct: 8, total: 10 },
      "Math": { correct: 9, total: 10 }
    },
    mistakeTypes: {
      "Calculation Error": 1,
      "Conceptual Gap": 2
    },
    questions: [
      {
        question_text: "What is the derivative of x^2?",
        options: ["x", "2x", "x^2", "2"],
        correct_answer: 1,
        user_answer: 1,
        subject: "Math"
      }
    ]
  },
  {
    id: "2",
    date: "2026-04-01T14:15:00Z",
    score: 65,
    totalQuestions: 20,
    difficulty: "hard",
    subjects: ["Chemistry", "Physics"],
    subjectBreakdown: {
      "Chemistry": { correct: 5, total: 10 },
      "Physics": { correct: 8, total: 10 }
    },
    mistakeTypes: {
      "Memory": 4,
      "Conceptual Gap": 3
    },
    questions: []
  }
];

export const studyGoals = [
  {
    id: "g1",
    targetExam: "JEE Advanced 2026",
    targetScore: 90,
    targetDate: "2026-06-01",
    status: "active",
    currentScore: 75
  }
];

export const studyPlans = [
  {
    id: "p1",
    date: "2026-04-06",
    tasks: [
      { id: "t1", title: "Review Chemistry Concepts", subject: "Chemistry", duration: 60, priority: "high", completed: false },
      { id: "t2", title: "Practice Physics Numericals", subject: "Physics", duration: 90, priority: "medium", completed: true }
    ]
  }
];

export const reminders = [
  {
    id: "r1",
    title: "Daily Mock Test",
    type: "mock_test", // 'study' | 'revision' | 'mock_test'
    time: "18:00",
    repeat: "daily",
    active: true
  }
];

export const userBadges = [
  { id: "b1", title: "First Test", icon: "Medal", dateEarned: "2026-03-20" },
  { id: "b2", title: "Streak Master", icon: "Flame", dateEarned: "2026-03-25" }
];
