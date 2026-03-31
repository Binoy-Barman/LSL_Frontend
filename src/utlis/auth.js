// src/utils/auth.js

// Get full student data
export const getStudent = () => {
  const student = localStorage.getItem("student");
  return student ? JSON.parse(student) : null;
};

// Get only student ID (fast access)
export const getStudentId = () => {
  return localStorage.getItem("studentId");
};

// Check if student is logged in
export const isStudentLoggedIn = () => {
  return !!localStorage.getItem("studentId");
};

// Logout student and redirect
export const logoutStudent = () => {
  localStorage.removeItem("student");
  localStorage.removeItem("studentId");
  window.location.href = "/student-login";   // Change if your login route is different
};