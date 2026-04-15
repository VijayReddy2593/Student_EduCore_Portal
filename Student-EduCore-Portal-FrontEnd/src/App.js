import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Landing from './pages/Landing';
import Login from './pages/Login';
import AdminDashboard from './components/admin/AdminDashboard';
import StudentDashboard from './components/student/StudentDashboard';
import StudentManagement from './components/admin/StudentManagement';
import ExamManagement from './components/admin/ExamManagement';
import QuestionManagement from './components/admin/QuestionManagement';
import Analytics from './components/admin/Analytics';
import AvailableExams from './components/student/AvailableExams';
import TakeExam from './components/student/TakeExam';
import MyResults from './components/student/MyResults';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';

function App() {
  const userType = localStorage.getItem('userType');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          
          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute userType="admin">
                <div className="flex">
                  <Sidebar />
                  <div className="flex-1">
                    <Navbar />
                    <div className="p-6">
                      <Routes>
                        <Route path="dashboard" element={<AdminDashboard />} />
                        <Route path="students" element={<StudentManagement />} />
                        <Route path="exams" element={<ExamManagement />} />
                        <Route path="exams/:examId/questions" element={<QuestionManagement />} />
                        <Route path="analytics" element={<Analytics />} />
                        <Route path="*" element={<Navigate to="/admin/dashboard" />} />
                      </Routes>
                    </div>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
          
          {/* Student Routes */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute userType="student">
                <div className="flex">
                  <Sidebar />
                  <div className="flex-1">
                    <Navbar />
                    <div className="p-6">
                      <Routes>
                        <Route path="dashboard" element={<StudentDashboard />} />
                        <Route path="exams" element={<AvailableExams />} />
                        <Route path="exams/:examId/take" element={<TakeExam />} />
                        <Route path="results" element={<MyResults />} />
                        <Route path="*" element={<Navigate to="/student/dashboard" />} />
                      </Routes>
                    </div>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;