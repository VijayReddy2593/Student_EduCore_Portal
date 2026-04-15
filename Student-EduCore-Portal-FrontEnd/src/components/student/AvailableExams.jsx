import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock, FiCalendar, FiAward } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import api from '../../services/api';

const AvailableExams = () => {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      console.log('Fetching exams...');
      const response = await api.get('/student/exams');
      console.log('Exams received:', response.data);
      
      // Ensure response.data is an array
      if (Array.isArray(response.data)) {
        setExams(response.data);
      } else if (response.data && typeof response.data === 'object') {
        // If it's an object with a data property
        if (response.data.data && Array.isArray(response.data.data)) {
          setExams(response.data.data);
        } else {
          setExams([]);
        }
      } else {
        setExams([]);
      }
    } catch (error) {
      console.error('Error fetching exams:', error);
      toast.error('Failed to load exams');
      setExams([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStartExam = async (examId) => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) {
        toast.error('Please login again');
        navigate('/login');
        return;
      }
      
      const user = JSON.parse(userStr);
      const studentId = user.id;
      
      if (!studentId) {
        toast.error('User ID not found');
        return;
      }
      
      console.log('Starting exam:', { studentId, examId });
      
      const response = await api.post('/student/start-exam', {
        studentId: studentId,
        examId: parseInt(examId)
      });
      
      console.log('Start exam response:', response.data);
      
      if (response.data && response.data.id) {
        // Store the studentExamId in localStorage
        localStorage.setItem('currentStudentExamId', response.data.id);
        toast.success('Exam started! Good luck!');
        navigate(`/student/exams/${examId}/take`);
      } else {
        toast.error('Failed to start exam - invalid response');
      }
      
    } catch (error) {
      console.error('Failed to start exam:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to start exam';
      toast.error(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Available Exams</h1>

      {exams.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">No exams available at the moment</p>
          <p className="text-gray-400 mt-2">Check back later or contact your administrator</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <div key={exam.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{exam.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{exam.description || 'No description'}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <FiClock className="mr-2" />
                  <span>Duration: {exam.duration} minutes</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <FiAward className="mr-2" />
                  <span>Total Marks: {exam.totalMarks}</span>
                </div>
              </div>

              <button
                onClick={() => handleStartExam(exam.id)}
                className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition font-medium"
              >
                Start Exam
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AvailableExams;