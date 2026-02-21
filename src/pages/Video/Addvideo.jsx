import React, { useState, useEffect } from "react";
import axios from "axios";
import { 
  Plus, 
  Video, 
  FileText, 
  Link as LinkIcon, 
  Layers, 
  Tag, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  ChevronRight,
  Globe
} from "lucide-react";

const API_BASE = "http://localhost:8000/api";

const Addvideo = () => {
  // --- Form State ---
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    youtubeUrl: "",
    topicId: "",
    subtopicId: "",
  });

  // --- Persistent Data State (from Backend) ---
  const [topics, setTopics] = useState([]);
  const [subtopics, setSubtopics] = useState([]);
  
  // --- Local UI State ---
  const [newTopicName, setNewTopicName] = useState("");
  const [newSubtopicName, setNewSubtopicName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // 1. Initial Load: Fetch all Topics from DB
  useEffect(() => {
    fetchTopics();
  }, []);

  // 2. Whenever topicId changes, fetch specific Subtopics for that Topic
  useEffect(() => {
    if (formData.topicId) {
      fetchSubtopics(formData.topicId);
    } else {
      setSubtopics([]);
      setFormData(prev => ({ ...prev, subtopicId: "" }));
    }
  }, [formData.topicId]);

  const fetchTopics = async () => {
    try {
      const res = await axios.get(`${API_BASE}/topics`);
      console.log('Topics fetched:', res.data);
      setTopics(res.data || []);
    } catch (err) {
      console.error("Error fetching topics:", err);
      showStatus("error", "Failed to load topics from server.");
    }
  };

  const fetchSubtopics = async (topicId) => {
    try {
      console.log('Fetching subtopics for topicId:', topicId);
      const res = await axios.get(`${API_BASE}/topics/${topicId}/subtopics`);
      console.log('Subtopics fetched:', res.data);
      setSubtopics(res.data || []);
    } catch (err) {
      console.error("Error fetching subtopics:", err);
      showStatus("error", "Failed to load subtopics.");
    }
  };

  const showStatus = (type, message) => {
    setStatus({ type, message });
    setTimeout(() => setStatus({ type: "", message: "" }), 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // If user changes topic, reset the subtopic selection
      ...(name === "topicId" ? { subtopicId: "" } : {})
    }));
  };

  // --- Topic/Subtopic Creation Handlers ---
  
  const handleAddTopic = async () => {
    const trimmedName = newTopicName.trim();
    if (!trimmedName) {
      showStatus("error", "Topic name cannot be empty.");
      return;
    }
    
    try {
      const res = await axios.post(`${API_BASE}/topics`, { name: trimmedName });
      console.log('Topic created:', res.data);
      
      // Refetch all topics to get the updated list
      await fetchTopics();
      
      // Auto-select the newly created topic
      setFormData(prev => ({ ...prev, topicId: res.data._id, subtopicId: "" }));
      
      setNewTopicName("");
      showStatus("success", `New topic "${res.data.name}" added and selected!`);
    } catch (err) {
      console.error("Error creating topic:", err);
      const errorMsg = err.response?.data?.message || "Failed to create topic. It might already exist.";
      showStatus("error", errorMsg);
    }
  };

  const handleAddSubtopic = async () => {
    const trimmedName = newSubtopicName.trim();
    
    if (!trimmedName) {
      showStatus("error", "Subtopic name cannot be empty.");
      return;
    }
    
    if (!formData.topicId) {
      showStatus("error", "Please select a topic first.");
      return;
    }
    
    try {
      console.log('Creating subtopic with:', { 
        name: trimmedName, 
        topicId: formData.topicId 
      });
      
      const res = await axios.post(`${API_BASE}/topics/subtopics`, { 
        name: trimmedName, 
        topicId: formData.topicId 
      });
      
      console.log('Subtopic created:', res.data);
      
      // Refetch subtopics for the current topic
      await fetchSubtopics(formData.topicId);
      
      // Auto-select the newly created subtopic
      setFormData(prev => ({ ...prev, subtopicId: res.data._id }));
      
      setNewSubtopicName("");
      showStatus("success", `New subtopic "${res.data.name}" added and selected!`);
      
    } catch (err) {
      console.error('Error creating subtopic:', err);
      console.error('Error response:', err.response?.data);
      const errorMsg = err.response?.data?.message || "Failed to create subtopic.";
      showStatus("error", errorMsg);
    }
  };

  // --- Final Submit Handler ---
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.topicId || !formData.subtopicId) {
      showStatus("error", "Please select both a topic and a subtopic.");
      return;
    }

    // Validate YouTube URL format
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
    if (!youtubeRegex.test(formData.youtubeUrl)) {
      showStatus("error", "Please enter a valid YouTube URL.");
      return;
    }

    setIsSubmitting(true);
    try {
      await axios.post(`${API_BASE}/videos/add`, {
        title: formData.title.trim(),
        description: formData.description.trim(),
        youtubeUrl: formData.youtubeUrl.trim(),
        topic: formData.topicId,
        subtopic: formData.subtopicId,
      });

      showStatus("success", "🚀 Video successfully added to the library!");
      
      // Reset main form
      setFormData({
        title: "",
        description: "",
        youtubeUrl: "",
        topicId: "",
        subtopicId: "",
      });
      
      // Optionally scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } catch (error) {
      console.error("Error saving video:", error);
      const errorMsg = error.response?.data?.message || "Failed to save video. Please try again.";
      showStatus("error", errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl mb-4 shadow-sm">
            <Video className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Publish Learning Content
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            Upload educational videos and categorize them for students.
          </p>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 sm:p-12 space-y-8">
            
            {/* Status Feedback */}
            {status.message && (
              <div className={`flex items-center gap-3 p-4 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-500 ${
                status.type === 'success' 
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                  : 'bg-rose-50 text-rose-700 border border-rose-100'
              }`}>
                {status.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                <p className="font-medium text-sm">{status.message}</p>
              </div>
            )}

            {/* Video Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Metadata */}
              <div className="space-y-6">
                <div className="group space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                    <FileText className="w-4 h-4 text-slate-400" /> Video Title
                  </label>
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Advanced Trigonometry Part 1"
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                </div>

                <div className="group space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                    <LinkIcon className="w-4 h-4 text-slate-400" /> YouTube URL
                  </label>
                  <input
                    name="youtubeUrl"
                    type="url"
                    value={formData.youtubeUrl}
                    onChange={handleInputChange}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              {/* Right Column: Description */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                  <Layers className="w-4 h-4 text-slate-400" /> Short Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="What will students learn in this video? Briefly summarize the key concepts..."
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none placeholder:text-slate-400"
                  required
                />
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Categorization Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              
              {/* Topic Logic */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                    <Globe className="w-4 h-4 text-indigo-500" /> 1. Select Main Topic
                  </label>
                  <select
                    name="topicId"
                    value={formData.topicId}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all appearance-none"
                    required
                  >
                    <option value="">Choose a Category...</option>
                    {topics.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                  </select>
                </div>

                <div className="flex items-center gap-2 group">
                  <input
                    value={newTopicName}
                    onChange={(e) => setNewTopicName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTopic())}
                    placeholder="New Topic Name..."
                    className="flex-1 px-4 py-2 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 outline-none bg-slate-50 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={handleAddTopic}
                    disabled={!newTopicName.trim()}
                    className="p-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl shadow-md transition-all active:scale-90 disabled:active:scale-100"
                    title="Add Topic"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Subtopic Logic */}
              <div className={`space-y-4 transition-all duration-500 ${!formData.topicId ? 'opacity-40 grayscale pointer-events-none' : 'opacity-100 grayscale-0'}`}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
                    <Tag className="w-4 h-4 text-pink-500" /> 2. Select Subtopic
                    {subtopics.length > 0 && (
                      <span className="text-xs text-slate-400">({subtopics.length} available)</span>
                    )}
                  </label>
                  <select
                    name="subtopicId"
                    value={formData.subtopicId}
                    onChange={handleInputChange}
                    disabled={!formData.topicId}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all appearance-none disabled:bg-slate-100 disabled:cursor-not-allowed"
                    required
                  >
                    <option value="">Choose Sub-category...</option>
                    {subtopics.map(s => (
                      <option key={s._id} value={s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  
                  {/* Helper message */}
                  {formData.topicId && subtopics.length === 0 && (
                    <p className="text-xs text-amber-600 px-1">
                      No subtopics found. Create one below to continue.
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 group">
                  <input
                    value={newSubtopicName}
                    onChange={(e) => setNewSubtopicName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubtopic())}
                    placeholder="New Subtopic Name..."
                    disabled={!formData.topicId}
                    className="flex-1 px-4 py-2 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 outline-none bg-slate-50 transition-colors disabled:bg-slate-100 disabled:cursor-not-allowed"
                  />
                  <button
                    type="button"
                    onClick={handleAddSubtopic}
                    disabled={!formData.topicId || !newSubtopicName.trim()}
                    className="p-2 bg-pink-500 hover:bg-pink-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl shadow-md transition-all active:scale-90 disabled:active:scale-100"
                    title="Add Subtopic"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Submission Area */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full py-5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-extrabold text-lg rounded-3xl shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:transform-none disabled:shadow-none flex items-center justify-center gap-3 overflow-hidden"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin text-white/80" />
                    <span>Saving to Database...</span>
                  </>
                ) : (
                  <>
                    <span>Upload Learning Video</span>
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
                
                {/* Visual Glow Effect */}
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              <p className="text-center text-xs text-slate-400 mt-6 font-medium uppercase tracking-widest">
                Data will be instantly available to all students
              </p>
            </div>
          

          </form>
        </div>
      </div>
    </div>
  );
};

export default Addvideo;