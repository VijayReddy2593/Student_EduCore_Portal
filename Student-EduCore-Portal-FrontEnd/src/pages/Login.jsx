import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiUser, FiLock, FiLogIn, FiUserCheck, FiUserPlus } from 'react-icons/fi';
import { FaUserGraduate, FaUserTie } from 'react-icons/fa';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('role'); // 'role' or 'login'
  const [userType, setUserType] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (role) => {
    setUserType(role);
    setStep('login');
  };

  const handleBackToRoles = () => {
    setStep('role');
    setUserType('');
    setFormData({ username: '', password: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = userType === 'admin' ? '/admin/login' : '/student/login';
      const response = await api.post(endpoint, formData);
      
      localStorage.setItem('token', 'dummy-token'); // In real app, get from response
      localStorage.setItem('userType', userType);
      localStorage.setItem('user', JSON.stringify(response.data));
      
      toast.success(`Welcome back, ${response.data.name || response.data.username}!`);
      
      navigate(userType === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Role Selection Screen
  if (step === 'role') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
          <div className="bg-primary-600 p-6 text-center">
            <h2 className="text-3xl font-bold text-white">Exam Portal</h2>
            <p className="text-primary-100 mt-2">Select your role to continue</p>
          </div>
          
          <div className="p-8">
            <div className="space-y-4">
              {/* Student Role Card */}
              <button
                onClick={() => handleRoleSelect('student')}
                className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-100 p-4 rounded-full group-hover:bg-primary-200 transition">
                    <FaUserGraduate className="text-3xl text-primary-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-bold text-gray-800">Student</h3>
                    <p className="text-gray-600">Take exams and view results</p>
                  </div>
                  <div className="text-primary-600">
                    <FiLogIn className="text-2xl" />
                  </div>
                </div>
              </button>

              {/* Admin Role Card */}
              <button
                onClick={() => handleRoleSelect('admin')}
                className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all group"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-100 p-4 rounded-full group-hover:bg-primary-200 transition">
                    <FaUserTie className="text-3xl text-primary-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-bold text-gray-800">Administrator</h3>
                    <p className="text-gray-600">Manage exams, students, and results</p>
                  </div>
                  <div className="text-primary-600">
                    <FiLogIn className="text-2xl" />
                  </div>
                </div>
              </button>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-gray-600">
              <p>Choose your role to access the portal</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Login Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-primary-600 p-6 text-center relative">
          {/* Back Button */}
          <button
            onClick={handleBackToRoles}
            className="absolute left-4 top-6 text-white hover:text-primary-100 transition"
          >
            ← Back
          </button>
          
          <h2 className="text-3xl font-bold text-white">
            {userType === 'admin' ? 'Admin Login' : 'Student Login'}
          </h2>
          <p className="text-primary-100 mt-2">
            {userType === 'admin' 
              ? 'Access the administration panel' 
              : 'Login to take your exams'}
          </p>
        </div>
        
        <div className="p-8">
          {/* Role Indicator */}
          <div className="flex items-center justify-center mb-6">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              userType === 'admin' ? 'bg-purple-100' : 'bg-blue-100'
            }`}>
              {userType === 'admin' ? (
                <>
                  <FaUserTie className="text-purple-600" />
                  <span className="font-medium text-purple-700">Administrator</span>
                </>
              ) : (
                <>
                  <FaUserGraduate className="text-blue-600" />
                  <span className="font-medium text-blue-700">Student</span>
                </>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                <FiUser className="inline mr-2" />
                Username
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="input-field"
                placeholder={`Enter your ${userType} username`}
                required
                autoFocus
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                <FiLock className="inline mr-2" />
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <FiLogIn />
                  Login as {userType === 'admin' ? 'Admin' : 'Student'}
                </>
              )}
            </button>
          </form>

          {/* Additional Options */}
          {userType === 'student' && (
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                New student?{' '}
                <button 
                  onClick={() => navigate('/register')}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Create an account
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;