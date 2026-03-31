import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Video,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  Edit2,
  Globe,
  Tag,
  PlayCircle,
  BookOpen,
  ListChecks,
  X
} from "lucide-react";

const API_BASE = "http://localhost:8000/api";


const AddQuiz = () => {
  
  // ===== VIDEO SELECTION STATE =====
  const [topics, setTopics] = useState([]);
  const [subtopics, setSubtopics] = useState([]);
  const [videos, setVideos] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState("");
  const [selectedSubtopicId, setSelectedSubtopicId] = useState("");
  const [selectedVideo, setSelectedVideo] = useState(null);

  // ===== QUIZ STATE =====
  const [quizTitle, setQuizTitle] = useState("");
  const [createdQuiz, setCreatedQuiz] = useState(null);

  // ===== QUESTION STATE =====
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState({
    questionText: "",
    options: [
      { key: "A", text: "" },
      { key: "B", text: "" },
      { key: "C", text: "" },
      { key: "D", text: "" },
    ],
    correctAnswer: "",
    explanation: "",
    difficulty: "medium",
  });

  // ===== UI STATE =====
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [editingQuestionIndex, setEditingQuestionIndex] = useState(null);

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
    }
  }, [selectedTopicId]);

  useEffect(() => {
    if (selectedSubtopicId) {
      fetchVideos(selectedSubtopicId);
      setSelectedVideo(null);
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

  const showStatus = (type, message) => {
    setStatus({ type, message });
    setTimeout(() => setStatus({ type: "", message: "" }), 5000);
  };

  // ===== VIDEO PREVIEW =====
  const getYouTubeEmbedUrl = (url) => {
    if (!url) return "";
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)?.[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
  };

  // ===== QUIZ CREATION =====
  const handleCreateQuiz = async () => {
    if (!selectedVideo) {
      showStatus("error", "Please select a video first.");
      return;
    }
    if (!quizTitle.trim()) {
      showStatus("error", "Please enter a quiz title.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await axios.post(`${API_BASE}/quizzes`, {
        videoId: selectedVideo._id,
        title: quizTitle.trim(),
        totalQuestions: 0,
      });

      setCreatedQuiz(res.data.data);
      showStatus("success", "Quiz created! Now add questions below.");
    } catch (err) {
      console.error("Error creating quiz:", err);
      showStatus("error", "Failed to create quiz.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== QUESTION MANAGEMENT =====
  const handleOptionChange = (index, value) => {
    const updatedOptions = [...currentQuestion.options];
    updatedOptions[index].text = value;
    setCurrentQuestion({ ...currentQuestion, options: updatedOptions });
  };

  const handleAddQuestion = () => {
    if (!currentQuestion.questionText.trim()) {
      showStatus("error", "Please enter a question.");
      return;
    }
    if (currentQuestion.options.some((opt) => !opt.text.trim())) {
      showStatus("error", "All options must be filled.");
      return;
    }
    if (!currentQuestion.correctAnswer) {
      showStatus("error", "Please select the correct answer.");
      return;
    }
    if (!currentQuestion.explanation.trim()) {
      showStatus("error", "Please provide an explanation.");
      return;
    }

    if (editingQuestionIndex !== null) {
      // Update existing question
      const updatedQuestions = [...questions];
      updatedQuestions[editingQuestionIndex] = currentQuestion;
      setQuestions(updatedQuestions);
      setEditingQuestionIndex(null);
      showStatus("success", "Question updated!");
    } else {
      // Add new question
      setQuestions([...questions, currentQuestion]);
      showStatus("success", "Question added!");
    }

    // Reset form
    setCurrentQuestion({
      questionText: "",
      options: [
        { key: "A", text: "" },
        { key: "B", text: "" },
        { key: "C", text: "" },
        { key: "D", text: "" },
      ],
      correctAnswer: "",
      explanation: "",
      difficulty: "medium",
    });
  };

  const handleEditQuestion = (index) => {
    setCurrentQuestion(questions[index]);
    setEditingQuestionIndex(index);
    window.scrollTo({ top: document.getElementById('question-form').offsetTop - 100, behavior: 'smooth' });
  };

  const handleDeleteQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
    showStatus("success", "Question removed.");
  };

  const handleCancelEdit = () => {
    setCurrentQuestion({
      questionText: "",
      options: [
        { key: "A", text: "" },
        { key: "B", text: "" },
        { key: "C", text: "" },
        { key: "D", text: "" },
      ],
      correctAnswer: "",
      explanation: "",
      difficulty: "medium",
    });
    setEditingQuestionIndex(null);
  };

  // ===== FINAL SUBMISSION =====
  const handleSubmitQuiz = async () => {
    if (!createdQuiz) {
      showStatus("error", "Please create a quiz first.");
      return;
    }
    if (questions.length === 0) {
      showStatus("error", "Please add at least one question.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Submit all questions
      for (const question of questions) {
        await axios.post(`${API_BASE}/questions/add`, {
          quizId: createdQuiz._id,
          questionText: question.questionText,
          options: question.options,
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          difficulty: question.difficulty,
        });
      }

      // Update quiz total questions
      await axios.put(`${API_BASE}/quizzes/${createdQuiz._id}`, {
        totalQuestions: questions.length,
      });

      showStatus("success", `🎉 Quiz with ${questions.length} questions saved successfully!`);

      // Reset everything
      setTimeout(() => {
        setCreatedQuiz(null);
        setQuestions([]);
        setQuizTitle("");
        setSelectedVideo(null);
        setSelectedSubtopicId("");
        setSelectedTopicId("");
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2000);
    } catch (err) {
      console.error("Error submitting quiz:", err);
      showStatus("error", "Failed to save questions.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
 <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header with Add Video Button */}
        <div className="flex justify-between items-center mb-10">
          <div className="text-center flex-1">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl mb-4 shadow-lg">
              <BookOpen className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">
              Create Quiz & Questions
            </h1>
            <p className="text-lg text-slate-600">
              Select a video, create a quiz, and add questions
            </p>
          </div>

          {/* Add Video Button - Upper Right Corner */}
          <button
            onClick={() => navigate("/add-video")}
            className="flex items-center gap-2 bg-white hover:bg-indigo-50 border border-indigo-200 text-indigo-600 font-semibold px-5 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Add Video
          </button>
        </div>

        
        {/* Status Message */}
        {status.message && (
          <div
            className={`mb-6 flex items-center gap-3 p-4 rounded-2xl ${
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

        {/* STEP 1: Video Selection */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-slate-200">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Video className="w-6 h-6 text-indigo-600" />
            Step 1: Select Video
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
                <PlayCircle className="w-4 h-4 text-rose-500" />
                Video
              </label>
              <select
                value={selectedVideo?._id || ""}
                onChange={(e) => {
                  const video = videos.find((v) => v._id === e.target.value);
                  setSelectedVideo(video);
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
            <div className="mt-6 p-6 bg-slate-50 rounded-2xl border border-slate-200">
              <h3 className="font-bold text-lg text-slate-800 mb-3">
                Selected Video: {selectedVideo.title}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                {selectedVideo.description}
              </p>
              <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src={getYouTubeEmbedUrl(selectedVideo.youtubeUrl)}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>

        {/* STEP 2: Create Quiz */}
        {selectedVideo && !createdQuiz && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <ListChecks className="w-6 h-6 text-indigo-600" />
              Step 2: Create Quiz
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Quiz Title
                </label>
                <input
                  type="text"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  placeholder="e.g., JavaScript Fundamentals Quiz"
                  className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none"
                />
              </div>

              <button
                onClick={handleCreateQuiz}
                disabled={isSubmitting}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold rounded-xl shadow-lg transition-all"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating...
                  </span>
                ) : (
                  "Create Quiz"
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Add Questions */}
        {createdQuiz && (
          <>
            <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-slate-200" id="question-form">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Plus className="w-6 h-6 text-indigo-600" />
                Step 3: {editingQuestionIndex !== null ? "Edit" : "Add"} Question
              </h2>

              <div className="space-y-6">
                {/* Question Text */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Question
                  </label>
                  <textarea
                    value={currentQuestion.questionText}
                    onChange={(e) =>
                      setCurrentQuestion({
                        ...currentQuestion,
                        questionText: e.target.value,
                      })
                    }
                    rows={3}
                    placeholder="Enter your question here..."
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none resize-none"
                  />
                </div>

                {/* Options */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3">
                    Options
                  </label>
                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <div key={option.key} className="flex items-center gap-3">
                        <span className="w-8 h-8 flex items-center justify-center bg-indigo-100 text-indigo-600 font-bold rounded-lg">
                          {option.key}
                        </span>
                        <input
                          type="text"
                          value={option.text}
                          onChange={(e) => handleOptionChange(index, e.target.value)}
                          placeholder={`Option ${option.key}`}
                          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Correct Answer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Correct Answer
                    </label>
                    <select
                      value={currentQuestion.correctAnswer}
                      onChange={(e) =>
                        setCurrentQuestion({
                          ...currentQuestion,
                          correctAnswer: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none"
                    >
                      <option value="">Select Correct Answer</option>
                      {currentQuestion.options.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.key}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Difficulty
                    </label>
                    <select
                      value={currentQuestion.difficulty}
                      onChange={(e) =>
                        setCurrentQuestion({
                          ...currentQuestion,
                          difficulty: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none"
                    >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>
                </div>

                {/* Explanation */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Explanation
                  </label>
                  <textarea
                    value={currentQuestion.explanation}
                    onChange={(e) =>
                      setCurrentQuestion({
                        ...currentQuestion,
                        explanation: e.target.value,
                      })
                    }
                    rows={3}
                    placeholder="Explain why this is the correct answer..."
                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none resize-none"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={handleAddQuestion}
                    className="flex-1 py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" />
                    {editingQuestionIndex !== null ? "Update Question" : "Add Question"}
                  </button>
                  
                  {editingQuestionIndex !== null && (
                    <button
                      onClick={handleCancelEdit}
                      className="px-6 py-4 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <X className="w-5 h-5" />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Questions List */}
            {questions.length > 0 && (
              <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Eye className="w-6 h-6 text-indigo-600" />
                  Questions Added ({questions.length})
                </h2>

                <div className="space-y-4">
                  {questions.map((q, index) => (
                    <div
                      key={index}
                      className="p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-indigo-300 transition-all"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-bold text-lg text-slate-800">
                          Q{index + 1}: {q.questionText}
                        </h3>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditQuestion(index)}
                            className="p-2 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg transition-all"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteQuestion(index)}
                            className="p-2 bg-rose-100 hover:bg-rose-200 text-rose-600 rounded-lg transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        {q.options.map((opt) => (
                          <div
                            key={opt.key}
                            className={`flex items-center gap-2 p-2 rounded-lg ${
                              opt.key === q.correctAnswer
                                ? "bg-green-100 text-green-700 font-semibold"
                                : "bg-white"
                            }`}
                          >
                            <span className="font-bold">{opt.key}.</span>
                            <span>{opt.text}</span>
                            {opt.key === q.correctAnswer && (
                              <CheckCircle2 className="w-4 h-4 ml-auto" />
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <span className={`px-3 py-1 rounded-full font-semibold ${
                          q.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                          q.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {q.difficulty.toUpperCase()}
                        </span>
                        <span className="text-slate-600">
                          <strong>Explanation:</strong> {q.explanation}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Final Submit Button */}
            {questions.length > 0 && (
              <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-3xl shadow-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Ready to Save Quiz?
                </h3>
                <p className="text-indigo-100 mb-6">
                  You have {questions.length} question{questions.length > 1 ? "s" : ""} ready to submit
                </p>
                <button
                  onClick={handleSubmitQuiz}
                  disabled={isSubmitting}
                  className="px-12 py-5 bg-white hover:bg-slate-100 disabled:bg-slate-300 text-indigo-600 font-extrabold text-lg rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:transform-none flex items-center justify-center gap-3 mx-auto"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Saving Quiz...
                    </>
                  ) : (
                    <>
                      <Save className="w-6 h-6" />
                      Save Complete Quiz
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AddQuiz;