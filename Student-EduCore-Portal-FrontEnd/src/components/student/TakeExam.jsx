// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { toast } from 'react-hot-toast';
// import { FiClock, FiCheckCircle } from 'react-icons/fi';
// import api from '../../services/api';

// const TakeExam = () => {
//   const { examId } = useParams();
//   const navigate = useNavigate();
//   const [exam, setExam] = useState(null);
//   const [questions, setQuestions] = useState([]);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [timeLeft, setTimeLeft] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [studentExamId, setStudentExamId] = useState(null);

//   useEffect(() => {
//     // Get studentExamId from localStorage
//     const storedId = localStorage.getItem('currentStudentExamId');
//     if (storedId) {
//       setStudentExamId(parseInt(storedId));
//     }
//     fetchExamData();
//   }, [examId]);

//   useEffect(() => {
//     if (timeLeft > 0) {
//       const timer = setInterval(() => {
//         setTimeLeft(prev => {
//           if (prev <= 1) {
//             clearInterval(timer);
//             handleAutoSubmit();
//             return 0;
//           }
//           return prev - 1;
//         });
//       }, 1000);
//       return () => clearInterval(timer);
//     }
//   }, [timeLeft]);

//   const fetchExamData = async () => {
//     try {
//       setLoading(true);
      
//       const [examRes, questionsRes] = await Promise.all([
//         api.get(`/student/exams/${examId}`),
//         api.get(`/student/exams/${examId}/questions`)
//       ]);
      
//       console.log('Exam details:', examRes.data);
//       console.log('Questions:', questionsRes.data);
      
//       setExam(examRes.data);
      
//       // Ensure questions is an array
//       const questionsData = Array.isArray(questionsRes.data) ? questionsRes.data : [];
//       setQuestions(questionsData);
//       setTimeLeft(examRes.data.duration * 60);
      
//       // Initialize answers object
//       const initialAnswers = {};
//       questionsData.forEach(q => {
//         initialAnswers[q.id] = '';
//       });
//       setAnswers(initialAnswers);
      
//     } catch (error) {
//       console.error('Error fetching exam:', error);
//       toast.error('Failed to load exam');
//       navigate('/student/dashboard');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAnswerSelect = (questionId, answer) => {
//     if (!questionId) return;
    
//     setAnswers(prev => ({
//       ...prev,
//       [questionId]: answer
//     }));
//   };

//   const handleNext = () => {
//     if (currentQuestion < questions.length - 1) {
//       setCurrentQuestion(prev => prev + 1);
//     }
//   };

//   const handlePrevious = () => {
//     if (currentQuestion > 0) {
//       setCurrentQuestion(prev => prev - 1);
//     }
//   };

//   const handleAutoSubmit = () => {
//     toast.error('Time\'s up! Submitting your exam...');
//     handleSubmitExam();
//   };

//   const handleSubmitExam = async () => {
//     if (submitting) return;
    
//     if (!studentExamId) {
//       toast.error('Exam session not found');
//       navigate('/student/dashboard');
//       return;
//     }
    
//     const answeredCount = Object.values(answers).filter(v => v && v.trim() !== '').length;
//     const unansweredCount = questions.length - answeredCount;
    
//     if (unansweredCount > 0) {
//       const confirm = window.confirm(
//         `You have ${unansweredCount} unanswered question(s). Submit anyway?`
//       );
//       if (!confirm) return;
//     }

//     setSubmitting(true);
    
//     try {
//       // Format answers - ensure all keys are numbers
//       const formattedAnswers = {};
//       Object.entries(answers).forEach(([key, value]) => {
//         if (value && value.trim() !== '') {
//           const qId = parseInt(key, 10);
//           if (!isNaN(qId)) {
//             formattedAnswers[qId] = value;
//           }
//         }
//       });
      
//       console.log('Submitting answers:', formattedAnswers);
      
//       const response = await api.post('/student/submit-exam', {
//         studentExamId: studentExamId,
//         answers: formattedAnswers
//       });
      
//       console.log('Submit response:', response.data);
      
//       // Clear stored exam ID
//       localStorage.removeItem('currentStudentExamId');
      
//       toast.success('Exam submitted successfully!');
//       navigate(`/student/result/${response.data.id}`);
      
//     } catch (error) {
//       console.error('Error submitting exam:', error);
//       toast.error(error.response?.data?.message || 'Failed to submit exam');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const formatTime = (seconds) => {
//     if (seconds <= 0) return '00:00';
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent"></div>
//       </div>
//     );
//   }

//   if (!questions || questions.length === 0) {
//     return (
//       <div className="text-center py-12">
//         <p className="text-gray-500">No questions found for this exam.</p>
//       </div>
//     );
//   }

//   const currentQ = questions[currentQuestion];
//   const answeredCount = Object.values(answers).filter(v => v && v.trim() !== '').length;
//   const progress = ((currentQuestion + 1) / questions.length) * 100;

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       {/* Header */}
//       <div className="bg-white shadow-md rounded-lg p-4 mb-6 sticky top-0 z-10">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-800">{exam?.title}</h1>
//             <p className="text-gray-600">{exam?.description}</p>
//           </div>
          
//           <div className="flex items-center gap-4 mt-4 md:mt-0">
//             <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
//               timeLeft < 300 ? 'bg-red-50' : 'bg-primary-50'
//             }`}>
//               <FiClock className={timeLeft < 300 ? 'text-red-600' : 'text-primary-600'} />
//               <span className={`font-mono text-xl font-bold ${
//                 timeLeft < 300 ? 'text-red-600' : 'text-primary-600'
//               }`}>
//                 {formatTime(timeLeft)}
//               </span>
//             </div>
//             <div className="text-gray-600">
//               <span className="font-bold">{currentQuestion + 1}</span>/{questions.length}
//             </div>
//           </div>
//         </div>
        
//         {/* Progress Bar */}
//         <div className="mt-4">
//           <div className="flex justify-between text-sm text-gray-600 mb-1">
//             <span>Progress</span>
//             <span>{answeredCount}/{questions.length} answered</span>
//           </div>
//           <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//             <div 
//               className="h-full bg-primary-600 transition-all duration-300"
//               style={{ width: `${(answeredCount / questions.length) * 100}%` }}
//             ></div>
//           </div>
//         </div>
//       </div>

//       {/* Question Card */}
//       {currentQ && (
//         <div className="bg-white rounded-lg shadow-md p-6 mb-6">
//           <div className="mb-6">
//             <div className="flex justify-between items-start mb-4">
//               <h2 className="text-lg font-medium text-gray-800">
//                 Question {currentQuestion + 1}
//               </h2>
//               <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
//                 {currentQ.marks} {currentQ.marks === 1 ? 'mark' : 'marks'}
//               </span>
//             </div>
            
//             <p className="text-gray-700 text-lg mb-6">{currentQ.questionText}</p>

//             <div className="space-y-3">
//               {['A', 'B', 'C', 'D'].map((option) => {
//                 const optionText = currentQ[`option${option}`];
//                 if (!optionText) return null;
                
//                 const isSelected = answers[currentQ.id] === option;
                
//                 return (
//                   <label
//                     key={option}
//                     className={`block p-4 border-2 rounded-lg cursor-pointer transition ${
//                       isSelected
//                         ? 'border-primary-500 bg-primary-50'
//                         : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     <div className="flex items-center">
//                       <input
//                         type="radio"
//                         name={`question-${currentQ.id}`}
//                         value={option}
//                         checked={isSelected}
//                         onChange={() => handleAnswerSelect(currentQ.id, option)}
//                         className="w-4 h-4 text-primary-600"
//                       />
//                       <span className="ml-3 font-medium">
//                         <span className="font-bold mr-2">{option}.</span>
//                         {optionText}
//                       </span>
//                     </div>
//                   </label>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Navigation Buttons */}
//           <div className="flex justify-between">
//             <button
//               onClick={handlePrevious}
//               disabled={currentQuestion === 0}
//               className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition disabled:opacity-50"
//             >
//               Previous
//             </button>
            
//             {currentQuestion < questions.length - 1 ? (
//               <button
//                 onClick={handleNext}
//                 className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
//               >
//                 Next Question
//               </button>
//             ) : (
//               <button
//                 onClick={handleSubmitExam}
//                 disabled={submitting}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2 disabled:opacity-50"
//               >
//                 {submitting ? (
//                   <>
//                     <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     Submitting...
//                   </>
//                 ) : (
//                   <>
//                     <FiCheckCircle />
//                     Submit Exam
//                   </>
//                 )}
//               </button>
//             )}
//           </div>
//         </div>
//       )}

//       {/* Question Navigator */}
//       <div className="bg-white rounded-lg shadow-md p-4">
//         <h3 className="font-medium mb-3">Question Navigator</h3>
//         <div className="flex flex-wrap gap-2">
//           {questions.map((q, index) => {
//             const isAnswered = answers[q.id] && answers[q.id].trim() !== '';
            
//             return (
//               <button
//                 key={q.id}
//                 onClick={() => setCurrentQuestion(index)}
//                 className={`w-10 h-10 rounded-lg font-medium transition ${
//                   currentQuestion === index
//                     ? 'bg-primary-600 text-white ring-2 ring-primary-300'
//                     : isAnswered
//                     ? 'bg-green-100 text-green-800 border border-green-300'
//                     : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//                 }`}
//               >
//                 {index + 1}
//               </button>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TakeExam;
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiClock, FiCheckCircle } from 'react-icons/fi';
import api from '../../services/api';

const TakeExam = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [studentExamId, setStudentExamId] = useState(null);
  const [examStarted, setExamStarted] = useState(false);

  useEffect(() => {
    startExamAndFetchData();
  }, [examId]);

  useEffect(() => {
    if (timeLeft > 0 && examStarted) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft, examStarted]);

  const startExamAndFetchData = async () => {
    try {
      setLoading(true);
      
      // First, start the exam to get studentExamId
      const user = JSON.parse(localStorage.getItem('user'));
      const startResponse = await api.post('/student/start-exam', {
        studentId: user.id,
        examId: parseInt(examId)
      });
      
      console.log('Start exam response:', startResponse.data);
      const newStudentExamId = startResponse.data.id;
      setStudentExamId(newStudentExamId);
      
      // Store it for persistence
      localStorage.setItem('currentStudentExamId', newStudentExamId);
      
      // Then fetch exam details and questions
      const [examRes, questionsRes] = await Promise.all([
        api.get(`/student/exams/${examId}`),
        api.get(`/student/exams/${examId}/questions`)
      ]);
      
      console.log('Exam details:', examRes.data);
      console.log('Questions:', questionsRes.data);
      
      setExam(examRes.data);
      
      const questionsData = Array.isArray(questionsRes.data) ? questionsRes.data : [];
      setQuestions(questionsData);
      setTimeLeft(examRes.data.duration * 60);
      setExamStarted(true);
      
      // Initialize answers object
      const initialAnswers = {};
      questionsData.forEach(q => {
        initialAnswers[q.id] = '';
      });
      setAnswers(initialAnswers);
      
    } catch (error) {
      console.error('Error starting exam:', error);
      const errorMessage = error.response?.data?.message || 'Failed to start exam';
      toast.error(errorMessage);
      navigate('/student/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (questionId, answer) => {
    if (!questionId) return;
    
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleAutoSubmit = async () => {
    if (submitting) return;
    toast.error('Time\'s up! Submitting your exam...');
    await submitExam(true);
  };

  const submitExam = async (isAutoSubmit = false) => {
    if (submitting) return;
    
    if (!studentExamId) {
      toast.error('Exam session not found');
      navigate('/student/dashboard');
      return;
    }
    
    const answeredCount = Object.values(answers).filter(v => v && v.trim() !== '').length;
    const unansweredCount = questions.length - answeredCount;
    
    if (!isAutoSubmit && unansweredCount > 0) {
      const confirm = window.confirm(
        `You have ${unansweredCount} unanswered question(s). Submit anyway?`
      );
      if (!confirm) return;
    }

    setSubmitting(true);
    
    try {
      // Format answers - ensure all keys are numbers
      const formattedAnswers = {};
      Object.entries(answers).forEach(([key, value]) => {
        if (value && value.trim() !== '') {
          const qId = parseInt(key, 10);
          if (!isNaN(qId)) {
            formattedAnswers[qId] = value;
          }
        }
      });
      
      console.log('Submitting answers:', formattedAnswers);
      
      const response = await api.post('/student/submit-exam', {
        studentExamId: studentExamId,
        answers: formattedAnswers
      });
      
      console.log('Submit response:', response.data);
      
      // Clear stored exam ID
      localStorage.removeItem('currentStudentExamId');
      
      toast.success('Exam submitted successfully!');
      navigate('/student/dashboard');
      
    } catch (error) {
      console.error('Error submitting exam:', error);
      toast.error(error.response?.data?.message || 'Failed to submit exam');
      // Don't navigate on error, stay on exam page
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitExam = () => {
    submitExam(false);
  };

  const formatTime = (seconds) => {
    if (seconds <= 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No questions found for this exam.</p>
        <button 
          onClick={() => navigate('/student/dashboard')}
          className="mt-4 btn-primary"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const answeredCount = Object.values(answers).filter(v => v && v.trim() !== '').length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="bg-white shadow-md rounded-lg p-4 mb-6 sticky top-0 z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{exam?.title}</h1>
            <p className="text-gray-600">{exam?.description}</p>
          </div>
          
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
              timeLeft < 300 ? 'bg-red-50' : 'bg-blue-50'
            }`}>
              <FiClock className={timeLeft < 300 ? 'text-red-600' : 'text-blue-600'} />
              <span className={`font-mono text-xl font-bold ${
                timeLeft < 300 ? 'text-red-600' : 'text-blue-600'
              }`}>
                {formatTime(timeLeft)}
              </span>
            </div>
            <div className="text-gray-600">
              <span className="font-bold">{currentQuestion + 1}</span>/{questions.length}
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{answeredCount}/{questions.length} answered</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${(answeredCount / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Question Card */}
      {currentQ && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-lg font-medium text-gray-800">
                Question {currentQuestion + 1}
              </h2>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {currentQ.marks} {currentQ.marks === 1 ? 'mark' : 'marks'}
              </span>
            </div>
            
            <p className="text-gray-700 text-lg mb-6">{currentQ.questionText}</p>

            <div className="space-y-3">
              {['A', 'B', 'C', 'D'].map((option) => {
                const optionText = currentQ[`option${option}`];
                if (!optionText) return null;
                
                const isSelected = answers[currentQ.id] === option;
                
                return (
                  <label
                    key={option}
                    className={`block p-4 border-2 rounded-lg cursor-pointer transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name={`question-${currentQ.id}`}
                        value={option}
                        checked={isSelected}
                        onChange={() => handleAnswerSelect(currentQ.id, option)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="ml-3 font-medium">
                        <span className="font-bold mr-2">{option}.</span>
                        {optionText}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition disabled:opacity-50"
            >
              Previous
            </button>
            
            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                disabled={submitting}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2 disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <FiCheckCircle />
                    Submit Exam
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Question Navigator */}
      <div className="bg-white rounded-lg shadow-md p-4">
        <h3 className="font-medium mb-3">Question Navigator</h3>
        <div className="flex flex-wrap gap-2">
          {questions.map((q, index) => {
            const isAnswered = answers[q.id] && answers[q.id].trim() !== '';
            
            return (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-lg font-medium transition ${
                  currentQuestion === index
                    ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                    : isAnswered
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TakeExam;