import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserGraduate, FaUserTie, FaChartLine, FaShieldAlt, FaRocket, FaUsers } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center text-white mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-bounce-slow">
            Welcome to Exam Portal
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
            A comprehensive platform for students and administrators to manage 
            and take exams online efficiently.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
          <div className="text-center text-white">
            <div className="text-3xl font-bold">5000+</div>
            <div className="text-primary-200">Students</div>
          </div>
          <div className="text-center text-white">
            <div className="text-3xl font-bold">100+</div>
            <div className="text-primary-200">Exams</div>
          </div>
          <div className="text-center text-white">
            <div className="text-3xl font-bold">50+</div>
            <div className="text-primary-200">Subjects</div>
          </div>
          <div className="text-center text-white">
            <div className="text-3xl font-bold">95%</div>
            <div className="text-primary-200">Satisfaction</div>
          </div>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Student Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition duration-300">
            <div className="bg-blue-500 p-6 text-center">
              <FaUserGraduate className="text-6xl text-white mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white">Student</h2>
            </div>
            <div className="p-8">
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-blue-500 mr-2" />
                  Take online exams
                </li>
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-blue-500 mr-2" />
                  View results instantly
                </li>
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-blue-500 mr-2" />
                  Track performance
                </li>
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-blue-500 mr-2" />
                  Access anywhere
                </li>
              </ul>
              <button
                onClick={() => navigate('/login', { state: { role: 'student' } })}
                className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition flex items-center justify-center gap-2"
              >
                Continue as Student
                <FiArrowRight />
              </button>
            </div>
          </div>

          {/* Admin Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transform hover:scale-105 transition duration-300">
            <div className="bg-purple-500 p-6 text-center">
              <FaUserTie className="text-6xl text-white mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white">Administrator</h2>
            </div>
            <div className="p-8">
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-purple-500 mr-2" />
                  Manage students
                </li>
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-purple-500 mr-2" />
                  Create exams
                </li>
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-purple-500 mr-2" />
                  View analytics
                </li>
                <li className="flex items-center text-gray-700">
                  <FiArrowRight className="text-purple-500 mr-2" />
                  Generate reports
                </li>
              </ul>
              <button
                onClick={() => navigate('/login', { state: { role: 'admin' } })}
                className="w-full bg-purple-500 text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition flex items-center justify-center gap-2"
              >
                Continue as Admin
                <FiArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid md:grid-cols-3 gap-8 text-white">
          <div className="text-center p-6 bg-white/10 rounded-xl backdrop-blur">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaChartLine className="text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Analytics</h3>
            <p className="text-primary-100">Track performance with detailed analytics and reports</p>
          </div>
          <div className="text-center p-6 bg-white/10 rounded-xl backdrop-blur">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaShieldAlt className="text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
            <p className="text-primary-100">Your data is safe with enterprise-grade security</p>
          </div>
          <div className="text-center p-6 bg-white/10 rounded-xl backdrop-blur">
            <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaRocket className="text-3xl" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Fast Performance</h3>
            <p className="text-primary-100">Lightning-fast loading and seamless experience</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;