import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Video,
  PlayCircle,
  CheckCircle2,
  XCircle,
  Award,
  Clock,
  Target,
  BookOpen,
  ChevronRight,
  RotateCcw,
  Globe,
  Tag,
  AlertCircle,
  Trophy,
  Loader2
} from "lucide-react";

const API_BASE = "http://localhost:8000/api";

const TakeQuiz = () => {
  // ===== SELECTION STATE =====
  const [topics, setTopics] = useState([]);
  const [subtopics, setSubtopics] = useState([]);
  const [videos, setVideos] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState("");
  const [selectedSubtopicId, setSelectedSubtopicId] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);

  // ===== QUIZ STATE =====
  const [availableQuizzes, setAvailableQuizzes] = useState([]);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  // ===== UI STATE =====
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // ===== FETCH DATA =====
  useEffect(() => {
    fetchTopics();
  }, []);

  useEffect(() => {
    if (selectedTopicId) {
      fetchSubtopics(selectedTopicId);
      setSelectedSubtopicId("");
      setVideos([]);
      setSelectedVideo(null);
      resetQuiz();
    }
  }, [selectedTopicId]);

  useEffect(() => {
    if (selectedSubtopicId) {
      fetchVideos(selectedSubtopicId);
      setSelectedVideo(null);
      resetQuiz();
    }
  }, [selectedSubtopicId]);

  const fetchTopics = async () => {
    try {
      const res = await axios.get(`${API_BASE}/topics`);
      setTopics(res.data || []);
    } catch (err) {
      console.error("Error fetching topics:", err);
      showStatus("error", "Failed to load topics.");
    }
  };

  const fetchSubtopics = async (topicId) => {
    try {
      const res = await axios.get(`${API_BASE}/topics/${topicId}/subtopics`);
      setSubtopics(res.data || []);
    } catch (err) {
      console.error("Error fetching subtopics:", err);
      showStatus("error", "Failed to load subtopics.");
    }
  };

  const fetchVideos = async (subtopicId) => {
    try {
      const res = await axios.get(`${API_BASE}/videos/subtopic/${subtopicId}`);
      setVideos(res.data || []);
    } catch (err) {
      console.error("Error fetching videos:", err);
      showStatus("error", "Failed to load videos.");
    }
  };

  const fetchQuizzesForVideo = async (videoId) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/quizzes/video/${videoId}`);
      setAvailableQuizzes(res.data || []);
      
      if (res.data && res.data.length > 0) {
        showStatus("success", `Found ${res.data.length} quiz(zes) for this video!`);
      } else {
        showStatus("error", "No quizzes available for this video yet.");
      }
    } catch (err) {
      console.error("Error fetching quizzes:", err);
      setAvailableQuizzes([]);
      showStatus("error", "No quizzes available for this video.");
    } finally {
      setLoading(false);
    }
  };

  const fetchQuestions = async (quizId) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/questions/quiz/${quizId}`);
      
      if (res.data && res.data.questions && res.data.questions.length > 0) {
        setQuestions(res.data.questions);
        setQuizStarted(true);
        showStatus("success", "Quiz loaded! Good luck! 🍀");
      } else {
        showStatus("error", "No questions found for this quiz.");
      }
    } catch (err) {
      console.error("Error fetching questions:", err);
      showStatus("error", "Failed to load quiz questions.");
    } finally {
      setLoading(false);
    }
  };

  const showStatus = (type, message) => {
    setStatus({ type, message });
    setTimeout(() => setStatus({ type: "", message: "" }), 5000);
  };

  // ===== QUIZ HANDLERS =====
  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    fetchQuizzesForVideo(video._id);
    resetQuiz();
  };

  const handleQuizSelect = (quiz) => {
    setSelectedQuiz(quiz);
    fetchQuestions(quiz._id);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setUserAnswers({
      ...userAnswers,
      [questionId]: answer,
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    // Check if all questions are answered
    const unansweredQuestions = questions.filter(
      (q) => !userAnswers[q._id]
    );

    if (unansweredQuestions.length > 0) {
      showStatus(
        "error",
        `Please answer all questions. ${unansweredQuestions.length} question(s) remaining.`
      );
      return;
    }

    setShowResults(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const calculateResults = () => {
    let correctCount = 0;
    let wrongCount = 0;

    questions.forEach((question) => {
      if (userAnswers[question._id] === question.correctAnswer) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const totalQuestions = questions.length;
    const score = correctCount;
    const percentage = ((correctCount / totalQuestions) * 100).toFixed(1);

    return { correctCount, wrongCount, totalQuestions, score, percentage };
  };

  const resetQuiz = () => {
    setAvailableQuizzes([]);
    setSelectedQuiz(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);
    setQuizStarted(false);
  };

  const handleRetakeQuiz = () => {
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ===== UTILITY FUNCTIONS =====
  const getYouTubeEmbedUrl = (url) => {
    if (!url) return "";
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

 
  // ===== RENDER FUNCTIONS =====
  const currentQuestion = questions[currentQuestionIndex];
  const results = showResults ? calculateResults() : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl mb-4 shadow-lg">
            <Target className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">
            Take Quiz
          </h1>
          <p className="text-lg text-slate-600">
            Select a video, watch it, and test your knowledge!
          </p>
        </div>

        {/* Status Message */}
        {status.message && (
          <div
            className={`mb-6 flex items-center gap-3 p-4 rounded-2xl animate-in fade-in ${
              status.type === "success"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-rose-50 text-rose-700 border border-rose-200"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <p className="font-medium text-sm">{status.message}</p>
          </div>
        )}

        {/* Video Selection */}
        {!quizStarted && !showResults && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <PlayCircle className="w-6 h-6 text-indigo-600" />
              Select Video
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* Topic */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-500" />
                  Topic
                </label>
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none"
                >
                  <option value="">Select Topic</option>
                  {topics.map((t) => (
                    <option key={t._id} value={t._id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subtopic */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-pink-500" />
                  Subtopic
                </label>
                <select
                  value={selectedSubtopicId}
                  onChange={(e) => setSelectedSubtopicId(e.target.value)}
                  disabled={!selectedTopicId}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none disabled:bg-slate-100"
                >
                  <option value="">Select Subtopic</option>
                  {subtopics.map((s) => (
                    <option key={s._id} value={s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Video */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <Video className="w-4 h-4 text-rose-500" />
                  Video
                </label>
                <select
                  value={selectedVideo?._id || ""}
                  onChange={(e) => {
                    const video = videos.find((v) => v._id === e.target.value);
                    handleVideoSelect(video);
                  }}
                  disabled={!selectedSubtopicId}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none disabled:bg-slate-100"
                >
                  <option value="">Select Video</option>
                  {videos.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Video Preview */}
            {selectedVideo && (
              <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
                <h3 className="font-bold text-xl text-slate-800 mb-3">
                  {selectedVideo.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  {selectedVideo.description}
                </p>
                <div className="aspect-video rounded-xl overflow-hidden shadow-lg mb-6">
                  <iframe
                    src={getYouTubeEmbedUrl(selectedVideo.youtubeUrl)}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Available Quizzes */}
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                    <span className="ml-3 text-slate-600">Loading quizzes...</span>
                  </div>
                ) : availableQuizzes.length > 0 ? (
                  <div>
                    <h4 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-indigo-600" />
                      Available Quizzes
                    </h4>
                    <div className="grid gap-4">
                      {availableQuizzes.map((quiz) => (
                        <button
                          key={quiz._id}
                          onClick={() => handleQuizSelect(quiz)}
                          className="p-4 bg-white hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-300 rounded-xl text-left transition-all group"
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h5 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                                {quiz.title}
                              </h5>
                              <p className="text-sm text-slate-600 mt-1">
                                {quiz.totalQuestions} Questions
                              </p>
                            </div>
                            <ChevronRight className="w-6 h-6 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  selectedVideo && (
                    <div className="text-center py-8">
                      <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                      <p className="text-slate-600">
                        No quizzes available for this video yet.
                      </p>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}

        {/* Quiz Taking Interface */}
        {quizStarted && !showResults && currentQuestion && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-slate-200">
            {/* Quiz Header */}
            <div className="mb-8 pb-6 border-b border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-slate-800">
                  {selectedQuiz?.title}
                </h2>
                <div className="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full font-bold">
                  <Clock className="w-4 h-4" />
                  Question {currentQuestionIndex + 1} of {questions.length}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-800 flex-1">
                  {currentQuestion.questionText}
                </h3>
                <span
                  className={`ml-4 px-3 py-1 rounded-full text-xs font-bold ${getDifficultyColor(
                    currentQuestion.difficulty
                  )}`}
                >
                  {currentQuestion.difficulty.toUpperCase()}
                </span>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = userAnswers[currentQuestion._id] === option.key;
                  
                  return (
                    <button
                      key={option.key}
                      onClick={() => handleAnswerSelect(currentQuestion._id, option.key)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-slate-200 hover:border-indigo-300 bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold ${
                            isSelected
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {option.key}
                        </span>
                        <span className="flex-1 font-medium text-slate-800">
                          {option.text}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6 border-t border-slate-200">
              <button
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                className="px-6 py-3 bg-slate-200 hover:bg-slate-300 disabled:bg-slate-100 disabled:text-slate-400 text-slate-700 font-bold rounded-xl transition-all disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {currentQuestionIndex === questions.length - 1 ? (
                <button
                  onClick={handleSubmitQuiz}
                  className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all flex items-center gap-2"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Results */}
        {showResults && results && (
          <div className="space-y-8">
            {/* Score Card */}
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl shadow-2xl p-8 text-white">
              <div className="text-center mb-8">
                <Trophy className="w-16 h-16 mx-auto mb-4 animate-bounce" />
                <h2 className="text-3xl font-extrabold mb-2">Quiz Completed! 🎉</h2>
                <p className="text-indigo-100">Here are your results</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Score */}
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <Award className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm text-indigo-100 mb-1">Your Score</p>
                  <p className="text-3xl font-extrabold">
                    {results.score}/{results.totalQuestions}
                  </p>
                </div>

                {/* Percentage */}
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <Target className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm text-indigo-100 mb-1">Percentage</p>
                  <p className="text-3xl font-extrabold">{results.percentage}%</p>
                </div>

                {/* Correct */}
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <CheckCircle2 className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm text-indigo-100 mb-1">Correct</p>
                  <p className="text-3xl font-extrabold text-green-300">
                    {results.correctCount}
                  </p>
                </div>

                {/* Wrong */}
                <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">
                  <XCircle className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm text-indigo-100 mb-1">Wrong</p>
                  <p className="text-3xl font-extrabold text-rose-300">
                    {results.wrongCount}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex gap-4 justify-center">
                <button
                  onClick={handleRetakeQuiz}
                  className="px-8 py-4 bg-white hover:bg-slate-100 text-indigo-600 font-bold rounded-xl shadow-lg transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  Retake Quiz
                </button>
                <button
                  onClick={() => {
                    resetQuiz();
                    setSelectedVideo(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur text-white font-bold rounded-xl transition-all"
                >
                  Try Another Quiz
                </button>
              </div>
            </div>

            {/* Answer Review */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Answer Review
              </h2>

              <div className="space-y-6">
                {questions.map((question, index) => {
                  const userAnswer = userAnswers[question._id];
                  const isCorrect = userAnswer === question.correctAnswer;

                  return (
                    <div
                      key={question._id}
                      className={`p-6 rounded-2xl border-2 ${
                        isCorrect
                          ? "bg-green-50 border-green-200"
                          : "bg-rose-50 border-rose-200"
                      }`}
                    >
                      {/* Question Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            {isCorrect ? (
                              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
                            ) : (
                              <XCircle className="w-6 h-6 text-rose-600 flex-shrink-0" />
                            )}
                            <h3 className="font-bold text-lg text-slate-800">
                              Question {index + 1}
                            </h3>
                          </div>
                          <p className="text-slate-700 ml-9">
                            {question.questionText}
                          </p>
                        </div>
                        <span
                          className={`ml-4 px-3 py-1 rounded-full text-xs font-bold ${getDifficultyColor(
                            question.difficulty
                          )}`}
                        >
                          {question.difficulty.toUpperCase()}
                        </span>
                      </div>

                      {/* Options */}
                      <div className="space-y-2 ml-9 mb-4">
                        {question.options.map((option) => {
                          const isUserAnswer = userAnswer === option.key;
                          const isCorrectAnswer = question.correctAnswer === option.key;

                          return (
                            <div
                              key={option.key}
                              className={`p-3 rounded-lg flex items-center gap-3 ${
                                isCorrectAnswer
                                  ? "bg-green-100 border-2 border-green-300"
                                  : isUserAnswer
                                  ? "bg-rose-100 border-2 border-rose-300"
                                  : "bg-white border border-slate-200"
                              }`}
                            >
                              <span
                                className={`w-7 h-7 flex items-center justify-center rounded font-bold text-sm ${
                                  isCorrectAnswer
                                    ? "bg-green-600 text-white"
                                    : isUserAnswer
                                    ? "bg-rose-600 text-white"
                                    : "bg-slate-200 text-slate-700"
                                }`}
                              >
                                {option.key}
                              </span>
                              <span className="flex-1 text-slate-800">
                                {option.text}
                              </span>
                              {isCorrectAnswer && (
                                <span className="text-xs font-bold text-green-700 bg-green-200 px-2 py-1 rounded">
                                  Correct Answer
                                </span>
                              )}
                              {isUserAnswer && !isCorrectAnswer && (
                                <span className="text-xs font-bold text-rose-700 bg-rose-200 px-2 py-1 rounded">
                                  Your Answer
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Explanation */}
                      <div className="ml-9 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                        <p className="text-sm font-bold text-blue-900 mb-1">
                          💡 Explanation:
                        </p>
                        <p className="text-sm text-blue-800">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TakeQuiz;