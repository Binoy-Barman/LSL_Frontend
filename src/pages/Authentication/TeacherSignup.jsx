import React, { useState } from "react";
import axios from "axios";

const TeacherSignup = () => {
  const [formData, setFormData] = useState({
    name: "",
    degree: "",
    expertise: "",
    interested_subject: "",
    gmail: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8000/api/teachers/register", // ✅ UPDATED
        formData
      );

      alert("Teacher registered successfully ✅");
      console.log(res.data);

      // Optional: clear form after success
      setFormData({
        name: "",
        degree: "",
        expertise: "",
        interested_subject: "",
        gmail: "",
        password: ""
      });

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating teacher");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Teacher Signup
        </h2>

        {Object.keys(formData).map((key) => (
          <input
            key={key}
            type={key === "password" ? "password" : "text"}
            name={key}
            placeholder={key.replace("_", " ")}
            value={formData[key]}
            onChange={handleChange}
            className="w-full mb-4 p-2 border rounded-lg"
            required
          />
        ))}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default TeacherSignup;