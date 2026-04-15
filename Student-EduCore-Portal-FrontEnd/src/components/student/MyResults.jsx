
import React, { useState, useEffect } from 'react';
import { FiEye, FiDownload, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import api from '../../services/api';

const MyResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResult, setSelectedResult] = useState(null);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const studentId = user.id;
      
      console.log('Fetching results for student:', studentId);
      const response = await api.get(`/student/results/${studentId}`);
      console.log('Raw response data:', response.data);
      
      // Process the results to ensure proper data structure
      let processedResults = [];
      
      if (Array.isArray(response.data)) {
        processedResults = response.data.map(result => ({
          id: result.id || result.studentExamId,
          examTitle: result.examTitle || result.exam?.title || 'Unknown Exam',
          totalMarks: result.totalMarks || result.exam?.totalMarks || 0,
          obtainedMarks: result.obtainedMarks || result.score || 0,
          percentage: result.percentage || ((result.obtainedMarks || result.score || 0) / (result.totalMarks || result.exam?.totalMarks || 1) * 100).toFixed(2),
          completionDate: result.completionDate || result.endTime || new Date().toISOString(),
          answers: result.answers || []
        }));
      } else if (response.data && typeof response.data === 'object') {
        // If it's a single object or wrapped response
        if (response.data.results && Array.isArray(response.data.results)) {
          processedResults = response.data.results.map(result => ({
            id: result.id,
            examTitle: result.examTitle,
            totalMarks: result.totalMarks,
            obtainedMarks: result.obtainedMarks,
            percentage: result.percentage,
            completionDate: result.completionDate,
            answers: result.answers || []
          }));
        } else if (response.data.id) {
          processedResults = [{
            id: response.data.id,
            examTitle: response.data.examTitle,
            totalMarks: response.data.totalMarks,
            obtainedMarks: response.data.obtainedMarks,
            percentage: response.data.percentage,
            completionDate: response.data.completionDate,
            answers: response.data.answers || []
          }];
        }
      }
      
      console.log('Processed results:', processedResults);
      setResults(processedResults);
      
    } catch (error) {
      console.error('Error fetching results:', error);
      toast.error('Failed to load results');
    } finally {
      setLoading(false);
    }
  };

  const calculateGrade = (percentage) => {
    const numPercentage = parseFloat(percentage);
    if (isNaN(numPercentage)) return { grade: 'F', color: 'text-red-600' };
    if (numPercentage >= 90) return { grade: 'A+', color: 'text-green-600' };
    if (numPercentage >= 80) return { grade: 'A', color: 'text-green-600' };
    if (numPercentage >= 70) return { grade: 'B+', color: 'text-blue-600' };
    if (numPercentage >= 60) return { grade: 'B', color: 'text-blue-600' };
    if (numPercentage >= 50) return { grade: 'C', color: 'text-yellow-600' };
    if (numPercentage >= 40) return { grade: 'D', color: 'text-yellow-600' };
    return { grade: 'F', color: 'text-red-600' };
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not available';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Date not available';
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Date not available';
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
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Results</h1>

      {results.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">No results available yet</p>
          <p className="text-gray-400 mt-2">Complete an exam to see your results here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((result, index) => {
            const { grade, color } = calculateGrade(result.percentage);
            const percentage = parseFloat(result.percentage).toFixed(2);
            const obtainedMarks = parseInt(result.obtainedMarks) || 0;
            const totalMarks = parseInt(result.totalMarks) || 100;
            
            return (
              <div key={result.id || index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="mb-4 md:mb-0">
                    <h3 className="text-lg font-semibold text-gray-800">{result.examTitle}</h3>
                    <p className="text-sm text-gray-600">Completed on: {formatDate(result.completionDate)}</p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="text-center min-w-[80px]">
                      <p className="text-sm text-gray-600">Score</p>
                      <p className="text-xl font-bold">{obtainedMarks}/{totalMarks}</p>
                    </div>
                    
                    <div className="text-center min-w-[80px]">
                      <p className="text-sm text-gray-600">Percentage</p>
                      <p className="text-xl font-bold">{percentage}%</p>
                    </div>
                    
                    <div className="text-center min-w-[60px]">
                      <p className="text-sm text-gray-600">Grade</p>
                      <p className={`text-xl font-bold ${color}`}>{grade}</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {percentage >= 40 ? (
                        <>
                          <FiTrendingUp className="text-green-600 text-xl" />
                          <span className="text-green-600 font-semibold">PASS</span>
                        </>
                      ) : (
                        <>
                          <FiTrendingDown className="text-red-600 text-xl" />
                          <span className="text-red-600 font-semibold">FAIL</span>
                        </>
                      )}
                    </div>
                    
                    <button
                      onClick={() => setSelectedResult(result)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                    >
                      <FiEye />
                      View Details
                    </button>
                  </div>
                </div>

                {/* Performance Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Performance</span>
                    <span>{percentage}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${percentage >= 40 ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Result Details Modal */}
      {selectedResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Result Details</h2>
              <button 
                onClick={() => setSelectedResult(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-3">Exam Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Exam Title</p>
                    <p className="font-medium">{selectedResult.examTitle}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Completion Date</p>
                    <p className="font-medium">{formatDate(selectedResult.completionDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Marks</p>
                    <p className="font-medium">{selectedResult.totalMarks}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Obtained Marks</p>
                    <p className="font-medium">{selectedResult.obtainedMarks}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Percentage</p>
                    <p className="font-medium">{selectedResult.percentage}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Grade</p>
                    <p className={`font-medium ${calculateGrade(selectedResult.percentage).color}`}>
                      {calculateGrade(selectedResult.percentage).grade}
                    </p>
                  </div>
                </div>
              </div>

              {selectedResult.answers && selectedResult.answers.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-700 mb-3">Question-wise Analysis</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {selectedResult.answers.map((answer, index) => (
                      <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
                        answer.correct ? 'bg-green-50' : 'bg-red-50'
                      }`}>
                        <div className="flex items-center gap-3">
                          <span className="font-medium">Q{index + 1}</span>
                          <span className={answer.correct ? 'text-green-600' : 'text-red-600'}>
                            {answer.correct ? '✓ Correct' : '✗ Incorrect'}
                          </span>
                        </div>
                        <span className="font-medium">
                          {answer.marks} marks
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-700 mb-3">Summary</h3>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Performance</p>
                    <p className="text-2xl font-bold">{selectedResult.percentage}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Result</p>
                    <p className={`text-xl font-bold ${selectedResult.percentage >= 40 ? 'text-green-600' : 'text-red-600'}`}>
                      {selectedResult.percentage >= 40 ? 'PASS' : 'FAIL'}
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${selectedResult.percentage >= 40 ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${selectedResult.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setSelectedResult(null)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition flex items-center gap-2">
                <FiDownload />
                Download Certificate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyResults;
