
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiPlus, FiTrash2, FiEdit2, FiCheckCircle } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import api from '../../services/api';

const QuestionManagement = () => {
  const { examId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    questionText: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: '',
    marks: 1
  });

  useEffect(() => {
    console.log('Component mounted, examId:', examId);
    fetchExamAndQuestions();
  }, [examId]);

 const fetchExamAndQuestions = async () => {
  try {
    setLoading(true);
    console.log('1. Starting to fetch data for examId:', examId);
    
    // First, try to fetch just questions to isolate the issue
    console.log('2. Fetching questions from:', `/admin/exams/${examId}/questions`);
    const questionsRes = await api.get(`/admin/exams/${examId}/questions`);
    console.log('3. Questions API Response Status:', questionsRes.status);
    console.log('4. Questions API Response Data:', questionsRes.data);
    console.log('5. Is questions data an array?', Array.isArray(questionsRes.data));
    
    if (Array.isArray(questionsRes.data)) {
      console.log('6. Questions array length:', questionsRes.data.length);
      setQuestions(questionsRes.data);
    } else {
      console.log('6. Questions data is not an array, setting empty array');
      setQuestions([]);
      // Only show error if it's not an array AND we expected an array
      if (questionsRes.data) {
        toast.error('Received invalid data format from server');
      }
    }
    
    // Then fetch exam details
    console.log('7. Fetching exam details from:', `/admin/exams/${examId}`);
    const examRes = await api.get(`/admin/exams/${examId}`);
    console.log('8. Exam API Response:', examRes.data);
    setExam(examRes.data);
    
  } catch (error) {
    console.error('❌ ERROR in fetchExamAndQuestions:');
    console.error('Error object:', error);
    console.error('Error response:', error.response);
    console.error('Error status:', error.response?.status);
    console.error('Error data:', error.response?.data);
    console.error('Error message:', error.message);
    
    // Only show toast if there's an actual error
    if (error.response?.status === 404) {
      toast.error('Exam not found');
    } else if (error.response?.status === 500) {
      toast.error('Server error. Please try again later.');
    } else if (error.message === 'Network Error') {
      toast.error('Network error. Please check your connection.');
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      // Don't show error for successful responses
      console.log('No error toast shown - this was a successful load');
    }
  } finally {
    setLoading(false);
    console.log('9. Fetch completed, loading set to false');
  }
};

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Submitting question:', formData);
      
      if (editingQuestion) {
        await api.put(`/admin/questions/${editingQuestion.id}`, formData);
        toast.success('Question updated successfully');
      } else {
        await api.post(`/admin/exams/${examId}/questions`, formData);
        toast.success('Question added successfully');
      }
      
      setShowModal(false);
      resetForm();
      fetchExamAndQuestions(); // Refresh the list
      
    } catch (error) {
      console.error('Submit error:', error);
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await api.delete(`/admin/questions/${id}`);
        toast.success('Question deleted successfully');
        fetchExamAndQuestions();
      } catch (error) {
        console.error('Delete error:', error);
        toast.error(error.response?.data?.message || 'Delete failed');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      questionText: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      marks: 1
    });
    setEditingQuestion(null);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Manage Questions</h1>
        {exam && (
          <p className="text-gray-600">
            Exam: {exam.title} | Total Marks: {exam.totalMarks}
          </p>
        )}
        {/* Debug info */}
        <div className="mt-2 p-2 bg-blue-50 rounded">
          <p className="text-sm text-blue-700">
            Questions loaded: {questions.length}
          </p>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-500 text-lg">No questions added yet</p>
            <p className="text-gray-400 mt-2">Click "Add New Question" to create one</p>
          </div>
        ) : (
          questions.map((question, index) => (
            <div key={question.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-sm font-medium">
                    Q{index + 1}
                  </span>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                    {question.marks} marks
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingQuestion(question);
                      setFormData(question);
                      setShowModal(true);
                    }}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => handleDelete(question.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>

              <p className="text-gray-800 font-medium mb-3">{question.questionText}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                {['A', 'B', 'C', 'D'].map((opt) => {
                  const optionText = question[`option${opt}`];
                  return (
                    <div
                      key={opt}
                      className={`p-3 rounded-lg border ${
                        question.correctAnswer === opt
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{opt}:</span>
                        <span>{optionText}</span>
                        {question.correctAnswer === opt && (
                          <FiCheckCircle className="text-green-500 ml-auto" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}

        {/* Add Question Button */}
        <button
          onClick={() => setShowModal(true)}
          className="w-full py-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-500 hover:text-primary-600 transition flex items-center justify-center gap-2"
        >
          <FiPlus />
          Add New Question
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <h2 className="text-xl font-bold mb-4">
              {editingQuestion ? 'Edit Question' : 'Add New Question'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Question Text
                  </label>
                  <textarea
                    name="questionText"
                    value={formData.questionText}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['A', 'B', 'C', 'D'].map((opt) => (
                    <div key={opt}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Option {opt}
                      </label>
                      <input
                        type="text"
                        name={`option${opt}`}
                        value={formData[`option${opt}`]}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        required
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Correct Answer
                    </label>
                    <select
                      name="correctAnswer"
                      value={formData.correctAnswer}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    >
                      <option value="">Select</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="D">D</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Marks
                    </label>
                    <input
                      type="number"
                      name="marks"
                      value={formData.marks}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      min="1"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition">
                  {editingQuestion ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionManagement;



