import React from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Teacher Dashboard</h1>
        <p style={styles.subtitle}>Manage your course content and assessments</p>
      </header>

      <div style={styles.buttonContainer}>
        {/* Button 1: Add Video */}
        <button 
          style={{ ...styles.button, ...styles.videoBtn }} 
          onClick={() => navigate('/add-video')} // Assuming /add-video exists
        >
          <span style={styles.icon}>🎥</span>
          Add Video
        </button>

        {/* Button 2: Add Quiz */}
        <button 
          style={{ ...styles.button, ...styles.quizBtn }} 
          onClick={() => navigate('/add-quiz')}
        >
          <span style={styles.icon}>📝</span>
          Add Quiz
        </button>

        {/* Optional: Take Quiz Button */}
        <button 
          style={{ ...styles.button, ...styles.takeQuizBtn }} 
          onClick={() => navigate('/take-quiz')}
        >
          <span style={styles.icon}>✍️</span>
          Take Quiz
        </button>
      </div>

      <main style={styles.contentArea}>
        <div style={styles.placeholder}>
          <p>Welcome back! Use the buttons above to navigate through your portal.</p>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    padding: '40px',
    backgroundColor: '#f4f7f6',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  title: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    margin: '0',
  },
  subtitle: {
    color: '#7f8c8d',
    fontSize: '1.1rem',
  },
  buttonContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '40px',
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '15px 30px',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  videoBtn: {
    backgroundColor: '#e74c3c', 
  },
  quizBtn: {
    backgroundColor: '#3498db', 
  },
  takeQuizBtn: {
    backgroundColor: '#2ecc71', // Green for taking action
  },
  icon: {
    fontSize: '1.2rem',
  },
  contentArea: {
    width: '100%',
    maxWidth: '800px',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    textAlign: 'center',
  },
  placeholder: {
    color: '#bdc3c7',
    fontStyle: 'italic',
  }
};

export default TeacherDashboard;