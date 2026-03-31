import React, { useState } from "react";
import axios from "axios";
import { GraduationCap, Mail, Lock, Loader2, ArrowRight } from "lucide-react";

const TeacherLogin = () => {
  const [formData, setFormData] = useState({
    gmail: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/teachers/login",
        formData
      );

      // Save token and teacher data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("teacher", JSON.stringify(res.data.data));

      alert("Teacher login successful ✅");

      // Navigate to Teacher Dashboard after successful login
      window.location.href = "/teacher-dashboard";

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
          
          {/* Top Decorative Header */}
          <div className="bg-teal-600 p-8 text-center text-white">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <GraduationCap size={32} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold">Teacher Portal</h2>
            <p className="text-teal-100 text-sm mt-1">Manage your classes and students</p>
          </div>

          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Institutional Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="email"
                    name="gmail"
                    placeholder="name@school.edu"
                    value={formData.gmail}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all"
                    required
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-teal-200 transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    <span>Login to Dashboard</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Signup Link */}
            <div className="mt-8 text-center border-t border-slate-100 pt-6">
              <p className="text-slate-500 text-sm">
                New to the platform?{" "}
                <a href="/teacher-signup" className="text-teal-600 font-bold hover:text-teal-700 underline-offset-4 hover:underline">
                  Join as a Teacher
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Optional Footer */}
        <p className="text-center text-slate-400 text-sm mt-6">
          Are you an admin?{" "}
          <a href="/admin-login" className="text-slate-600 hover:text-teal-600 font-medium">
            Click here
          </a>
        </p>
      </div>
    </div>
  );
};

export default TeacherLogin;