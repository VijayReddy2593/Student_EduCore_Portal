// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiBookOpen, FiCheckCircle, FiClock, FiTrendingUp } from 'react-icons/fi';
// import api from '../../services/api';

// const StudentDashboard = () => {
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({
//     totalExams: 0,
//     completedExams: 0,
//     pendingExams: 0,
//     averageScore: 0
//   });
//   const [recentResults, setRecentResults] = useState([]);
//   const [upcomingExams, setUpcomingExams] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchDashboardData();
//   }, []);

//   const fetchDashboardData = async () => {
//     try {
//       const studentId = JSON.parse(localStorage.getItem('user')).id;
      
//       const [examsRes, resultsRes] = await Promise.all([
//         api.get('/student/exams'),
//         api.get(`/student/results/${studentId}`)
//       ]);

//       const totalExams = examsRes.data.length;
//       const completedExams = resultsRes.data.length;
//       const pendingExams = totalExams - completedExams;
      
//       let totalScore = 0;
//       resultsRes.data.forEach(result => {
//         totalScore += result.percentage || 0;
//       });
//       const averageScore = completedExams > 0 ? (totalScore / completedExams).toFixed(2) : 0;

//       setStats({
//         totalExams,
//         completedExams,
//         pendingExams,
//         averageScore
//       });

//       setRecentResults(resultsRes.data.slice(0, 5));
//       setUpcomingExams(examsRes.data.slice(0, 3));

//     } catch (error) {
//       console.error('Error fetching dashboard data:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const statsCards = [
//     {
//       title: 'Total Exams',
//       value: stats.totalExams,
//       icon: FiBookOpen,
//       color: 'bg-blue-500'
//     },
//     {
//       title: 'Completed',
//       value: stats.completedExams,
//       icon: FiCheckCircle,
//       color: 'bg-green-500'
//     },
//     {
//       title: 'Pending',
//       value: stats.pendingExams,
//       icon: FiClock,
//       color: 'bg-yellow-500'
//     },
//     {
//       title: 'Avg. Score',
//       value: `${stats.averageScore}%`,
//       icon: FiTrendingUp,
//       color: 'bg-purple-500'
//     }
//   ];

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
//         <p className="text-gray-600">Welcome back! Ready for your next exam?</p>
//       </div>

//       {/* Stats Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         {statsCards.map((stat, index) => (
//           <div key={index} className="card">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-gray-600 text-sm">{stat.title}</p>
//                 <p className="text-3xl font-bold mt-2">{stat.value}</p>
//               </div>
//               <div className={`${stat.color} p-4 rounded-xl`}>
//                 <stat.icon className="text-white text-2xl" />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Upcoming Exams */}
//         <div className="card">
//           <h3 className="text-lg font-semibold mb-4">Upcoming Exams</h3>
//           {upcomingExams.length > 0 ? (
//             <div className="space-y-3">
//               {upcomingExams.map((exam) => (
//                 <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                   <div>
//                     <h4 className="font-medium">{exam.title}</h4>
//                     <p className="text-sm text-gray-600">Duration: {exam.duration} mins</p>
//                   </div>
//                   <button
//                     onClick={() => navigate(`/student/exams/${exam.id}/take`)}
//                     className="btn-primary text-sm"
//                   >
//                     Start Exam
//                   </button>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p className="text-gray-500 text-center py-4">No upcoming exams</p>
//           )}
//         </div>

//         {/* Recent Results */}
       
//         {/* <div className="card">
//           <h3 className="text-lg font-semibold mb-4">Recent Results</h3>
//           {recentResults.length > 0 ? (
//             <div className="space-y-3">
//               {recentResults.map((result) => (
//                 <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                   <div>
//                     <h4 className="font-medium">{result.examTitle}</h4>
//                     <p className="text-sm text-gray-600">Score: {result.obtainedMarks}/{result.totalMarks}</p>
//                   </div>
//                   <span className={`px-3 py-1 rounded-full text-sm ${
//                     result.percentage >= 40 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
//                   }`}>
//                     {result.percentage}%
//                   </span>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p className="text-gray-500 text-center py-4">No results yet</p>
//           )}
//         </div> */}

//       </div>
//     </div>
//   );
// };

// export default StudentDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBookOpen, FiCheckCircle, FiClock, FiTrendingUp } from 'react-icons/fi';
import api from '../../services/api';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalExams: 0,
    completedExams: 0,
    pendingExams: 0,
    averageScore: 0
  });
  const [recentResults, setRecentResults] = useState([]);
  const [upcomingExams, setUpcomingExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const studentId = user.id;
      
      console.log('Fetching dashboard data for student:', studentId);
      
      // Fetch all exams and student's results
      const [examsRes, resultsRes] = await Promise.all([
        api.get('/student/exams'),
        api.get(`/student/results/${studentId}`)
      ]);

      console.log('All exams:', examsRes.data);
      console.log('Student results:', resultsRes.data);

      const allExams = Array.isArray(examsRes.data) ? examsRes.data : [];
      const completedExams = Array.isArray(resultsRes.data) ? resultsRes.data : [];
      
      // Get IDs of completed exams
      const completedExamIds = completedExams.map(result => {
        // Handle different response structures
        if (result.exam && result.exam.id) return result.exam.id;
        if (result.examId) return result.examId;
        if (result.studentExam && result.studentExam.exam && result.studentExam.exam.id) {
          return result.studentExam.exam.id;
        }
        return null;
      }).filter(id => id !== null);

      console.log('Completed exam IDs:', completedExamIds);

      // Filter out exams that are already completed
      const pendingExams = allExams.filter(exam => !completedExamIds.includes(exam.id));
      
      console.log('Pending exams:', pendingExams);

      const totalExams = allExams.length;
      const completedCount = completedExams.length;
      const pendingCount = pendingExams.length;
      
      // Calculate average score
      let totalScore = 0;
      completedExams.forEach(result => {
        // Handle different response structures for score/percentage
        const score = result.percentage || result.score || 0;
        totalScore += score;
      });
      const averageScore = completedCount > 0 ? (totalScore / completedCount).toFixed(2) : 0;

      setStats({
        totalExams,
        completedExams: completedCount,
        pendingExams: pendingCount,
        averageScore
      });

      setRecentResults(completedExams.slice(0, 5));
      setUpcomingExams(pendingExams.slice(0, 3));

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Total Exams',
      value: stats.totalExams,
      icon: FiBookOpen,
      color: 'bg-blue-500'
    },
    {
      title: 'Completed',
      value: stats.completedExams,
      icon: FiCheckCircle,
      color: 'bg-green-500'
    },
    {
      title: 'Pending',
      value: stats.pendingExams,
      icon: FiClock,
      color: 'bg-yellow-500'
    },
    {
      title: 'Avg. Score',
      value: `${stats.averageScore}%`,
      icon: FiTrendingUp,
      color: 'bg-purple-500'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
        <p className="text-gray-600">Welcome back! Ready for your next exam?</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-4 rounded-xl`}>
                <stat.icon className="text-white text-2xl" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Exams (Pending) */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Upcoming Exams ({stats.pendingExams} pending)</h3>
          {upcomingExams.length > 0 ? (
            <div className="space-y-3">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium">{exam.title}</h4>
                    <p className="text-sm text-gray-600">Duration: {exam.duration} mins</p>
                    <p className="text-xs text-gray-500">Questions: {exam.questions?.length || 'N/A'}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/student/exams/${exam.id}/take`)}
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition text-sm"
                  >
                    Start Exam
                  </button>
                </div>
              ))}
              {stats.pendingExams > 3 && (
                <button
                  onClick={() => navigate('/student/exams')}
                  className="w-full text-center text-primary-600 hover:text-primary-700 text-sm font-medium mt-2"
                >
                  View all {stats.pendingExams} pending exams →
                </button>
              )}
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-gray-500">No pending exams</p>
              {stats.completedExams > 0 && (
                <p className="text-sm text-gray-400 mt-1">You've completed all available exams!</p>
              )}
            </div>
          )}
        </div>

        {/* Recent Results */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Results</h3>
          {recentResults.length > 0 ? (
            <div className="space-y-3">
              {recentResults.map((result) => {
                // Handle different response structures
                const examTitle = result.examTitle || (result.exam && result.exam.title) || 'Exam';
                const obtainedMarks = result.obtainedMarks || result.score || 0;
                const totalMarks = result.totalMarks || (result.exam && result.exam.totalMarks) || 100;
                const percentage = result.percentage || ((obtainedMarks / totalMarks) * 100).toFixed(2) || 0;
                
                return (
                  <div key={result.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">{examTitle}</h4>
                      <p className="text-sm text-gray-600">Score: {obtainedMarks}/{totalMarks}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      percentage >= 40 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {percentage}%
                    </span>
                  </div>
                );
              })}
              {stats.completedExams > 5 && (
                <button
                  onClick={() => navigate('/student/results')}
                  className="w-full text-center text-primary-600 hover:text-primary-700 text-sm font-medium mt-2"
                >
                  View all results →
                </button>
              )}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No results yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;