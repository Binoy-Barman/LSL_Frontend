import React, { useEffect, useState } from "react";
import axios from "axios";

// ─── Difficulty Select Screen ───────────────────────────────────────────────
const DifficultySelect = ({ onSelect }) => {
  const difficulties = [
    { level: "easy",   color: "#16a34a", hover: "#15803d" },
    { level: "medium", color: "#d97706", hover: "#b45309" },
    { level: "hard",   color: "#dc2626", hover: "#b91c1c" },
  ];

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50">
      <h1 className="text-4xl font-bold text-indigo-600 mb-2">📝 Exam Portal</h1>
      <p className="text-gray-500 mb-10 text-lg">Select your difficulty level to begin</p>
      <div className="flex gap-6">
        {difficulties.map(({ level, color, hover }) => (
          <button
            key={level}
            onClick={() => onSelect(level)}
            style={{ backgroundColor: color }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = hover)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = color)}
            className="px-10 py-6 rounded-2xl text-xl font-bold capitalize shadow-md transition-transform hover:scale-105 text-white"
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  );
};

// ─── Results Screen ──────────────────────────────────────────────────────────
const Results = ({ questions, answers, difficulty, onRestart, onRetry, saving }) => {
  const total = questions.length;

  // FIXED: Use correctAnswer instead of correctKey
  const correct = questions.filter((q) => {
    const qId = q._id.toString();
    return answers[qId] === q.correctAnswer;   // ← Main fix
  }).length;

  const wrong = questions.filter((q) => {
    const qId = q._id.toString();
    const userAns = answers[qId];
    return userAns && userAns !== q.correctAnswer;
  }).length;

  const skipped = total - correct - wrong;
  const percentage = Math.round((correct / total) * 100);

  const getGrade = () => {
    if (percentage >= 80) return { label: "Excellent! 🎉", color: "text-green-600" };
    if (percentage >= 60) return { label: "Good Job! 👍",  color: "text-yellow-600" };
    if (percentage >= 40) return { label: "Keep Practicing 📚", color: "text-orange-500" };
    return { label: "Needs Improvement 💪", color: "text-red-600" };
  };

  const grade = getGrade();

  return (
    <div className="max-w-3xl mx-auto p-6 mt-6">
      {/* Score Summary - same as before */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 text-center">
        <h2 className="text-3xl font-bold text-indigo-600 mb-1">Exam Results</h2>
        <p className="text-gray-400 capitalize mb-4">{difficulty} level</p>

        {saving ? (
          <p className="text-sm text-indigo-400 mb-3 animate-pulse">💾 Saving result...</p>
        ) : (
          <p className="text-sm text-green-500 mb-3">✅ Result saved</p>
        )}

        <div className="text-7xl font-bold text-indigo-600 mb-2">{percentage}%</div>
        <div className={`text-2xl font-semibold mb-6 ${grade.color}`}>{grade.label}</div>

        <div className="flex justify-center gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">{correct}</div>
            <div className="text-sm text-gray-500 mt-1">Correct ✅</div>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500">{wrong}</div>
            <div className="text-sm text-gray-500 mt-1">Wrong ❌</div>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400">{skipped}</div>
            <div className="text-sm text-gray-500 mt-1">Skipped ⏭️</div>
          </div>
          <div className="w-px bg-gray-200" />
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-700">{total}</div>
            <div className="text-sm text-gray-500 mt-1">Total</div>
          </div>
        </div>
      </div>

      {/* Answer Review - FIXED comparison */}
      <h3 className="text-xl font-bold text-gray-700 mb-4">Answer Review</h3>
      <div className="flex flex-col gap-4 mb-8">
        {questions.map((q, index) => {
          const qId = q._id.toString();
          const userKey = answers[qId];
          const isCorrect = userKey === q.correctAnswer;   // ← Fixed here too
          const unanswered = !userKey;

          return (
            <div
              key={qId}
              className={`bg-white rounded-xl shadow p-5 border-l-4 ${
                isCorrect ? "border-green-500" : unanswered ? "border-gray-400" : "border-red-500"
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <p className="font-semibold text-gray-800">
                  <span className="text-indigo-400 mr-2">Q{index + 1}.</span>
                  {q.questionText}
                </p>
                <span className={`text-xs font-bold px-2 py-1 rounded-full whitespace-nowrap ${
                  isCorrect ? "bg-green-100 text-green-700" :
                  unanswered ? "bg-gray-100 text-gray-600" : "bg-red-100 text-red-700"
                }`}>
                  {isCorrect ? "✓ Correct" : unanswered ? "— Skipped" : "✗ Wrong"}
                </span>
              </div>

              <div className="grid gap-2">
                {q.options.map((opt) => {
                  const isCorrectOpt = opt.key === q.correctAnswer;   // ← Fixed
                  const isUserOpt = opt.key === userKey;

                  let optClass = "px-4 py-2 rounded-lg text-sm border flex items-center gap-2 ";
                  if (isCorrectOpt) optClass += "bg-green-50 border-green-400 text-green-800 font-semibold";
                  else if (isUserOpt && !isCorrectOpt) optClass += "bg-red-50 border-red-400 text-red-800 font-semibold";
                  else optClass += "bg-gray-50 border-gray-200 text-gray-500";

                  return (
                    <div key={opt.key} className={optClass}>
                      <span className="font-bold min-w-[20px]">{opt.key}.</span>
                      <span className="flex-1">{opt.text}</span>
                      {isCorrectOpt && (
                        <span className="ml-auto text-green-600 text-xs font-bold">✓ Correct Answer</span>
                      )}
                      {isUserOpt && !isCorrectOpt && (
                        <span className="ml-auto text-red-500 text-xs font-bold">✗ Your Answer</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <div className="mt-3 px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-700">
                  💡 <span className="font-semibold">Explanation:</span> {q.explanation}
                </div>
              )}

              {unanswered && <p className="text-xs text-gray-400 mt-2">You did not answer this question.</p>}
            </div>
          );
        })}
      </div>

      <div className="flex gap-4 justify-center">
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-indigo-500 text-white rounded-xl font-semibold hover:bg-indigo-600 transition"
        >
          🔄 Retry Same Level
        </button>
        <button
          onClick={onRestart}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
        >
          ← Change Difficulty
        </button>
      </div>
    </div>
  );
};

// ─── Exam Screen (small improvements for consistency) ───────────────────────
const Exam = ({ difficulty, onRestart }) => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});   // { "questionIdString": "A" }
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/questions/difficulty/${difficulty}`);
        let allQuestions = res.data.questions || [];

        // Fisher-Yates shuffle
        for (let i = allQuestions.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
        }

        setQuestions(allQuestions.slice(0, 10));
        setCurrentIndex(0);
        setAnswers({});
        setSubmitted(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    };

    fetchQuestions();
  }, [difficulty]);

  const saveResult = async (qs, ans) => {
    const correctCount = qs.filter((q) => ans[q._id.toString()] === q.correctAnswer).length;
    const percentage = Math.round((correctCount / qs.length) * 100);

    // Local storage
    const existing = JSON.parse(localStorage.getItem("examResults") || "[]");
    const updated = [
      { difficulty, percentage, savedAt: new Date().toISOString() },
      ...existing,
    ].slice(0, 20);
    localStorage.setItem("examResults", JSON.stringify(updated));

    // Backend
    try {
      setSaving(true);
      await axios.post(
        "http://localhost:8000/api/results/save",
        { difficulty, percentage },
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Failed to save result:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleAnswer = (questionId, key) => {
    setAnswers((prev) => ({ ...prev, [questionId.toString()]: key }));
  };

  const nextQuestion = () => currentIndex < questions.length - 1 && setCurrentIndex((prev) => prev + 1);
  const prevQuestion = () => currentIndex > 0 && setCurrentIndex((prev) => prev - 1);

  const handleSubmit = async () => {
    setSubmitted(true);
    await saveResult(questions, answers);
  };

  const handleRetry = () => {
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setQuestions(shuffled);
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
  };

  if (questions.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl font-semibold text-gray-700">Loading Questions...</h2>
      </div>
    );
  }

  if (submitted) {
    return (
      <Results
        questions={questions}
        answers={answers}
        difficulty={difficulty}
        onRestart={onRestart}
        onRetry={handleRetry}
        saving={saving}
      />
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentQId = currentQuestion._id.toString();
  const totalAnswered = Object.keys(answers).length;
  const progressPct = Math.round((totalAnswered / questions.length) * 100);
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="max-w-3xl mx-auto p-6 mt-10">
      {/* Header, Progress, Navigator - unchanged (already good) */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold text-indigo-600">
          Exam: <span className="capitalize">{difficulty}</span>
        </h2>
        <button
          onClick={onRestart}
          className="text-sm px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition"
        >
          ← Change Difficulty
        </button>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>{totalAnswered} answered</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {questions.map((q, i) => (
          <button
            key={q._id.toString()}
            onClick={() => setCurrentIndex(i)}
            className={`w-8 h-8 rounded-full text-xs font-bold transition border ${
              i === currentIndex
                ? "bg-indigo-500 text-white border-indigo-500"
                : answers[q._id.toString()]
                ? "bg-green-400 text-white border-green-400"
                : "bg-white text-gray-500 border-gray-300 hover:bg-indigo-50"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <p className="text-xl font-semibold text-gray-800 mb-6">{currentQuestion.questionText}</p>

        <div className="grid gap-3">
          {currentQuestion.options.map((opt) => {
            const isSelected = answers[currentQId] === opt.key;
            return (
              <button
                key={opt.key}
                onClick={() => handleAnswer(currentQId, opt.key)}
                className={`w-full text-left px-4 py-3 border-2 rounded-lg transition-all font-medium flex items-center gap-3 ${
                  isSelected
                    ? "border-indigo-500 bg-indigo-50 text-indigo-800"
                    : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700"
                }`}
              >
                <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                  isSelected ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-500"
                }`}>
                  {opt.key}
                </span>
                {opt.text}
                {isSelected && <span className="ml-auto text-indigo-500 text-lg">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className={`px-6 py-2 rounded-lg font-medium transition ${
            currentIndex === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-indigo-500 text-white hover:bg-indigo-600"
          }`}
        >
          ← Previous
        </button>

        {isLastQuestion ? (
          <button
            onClick={handleSubmit}
            className="px-8 py-2 rounded-lg font-bold bg-green-500 text-white hover:bg-green-600 transition shadow"
          >
            Submit Exam ✓
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="px-6 py-2 rounded-lg font-medium bg-green-500 text-white hover:bg-green-600 transition"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

// ─── App Root ─────────────────────────────────────────────────────────────────
const App = () => {
  const [difficulty, setDifficulty] = useState(null);

  if (!difficulty) {
    return <DifficultySelect onSelect={setDifficulty} />;
  }

  return <Exam difficulty={difficulty} onRestart={() => setDifficulty(null)} />;
};

export default App;