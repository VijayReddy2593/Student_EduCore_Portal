import React, { useState, useEffect } from 'react';
import { 
  FiUsers, 
  FiBookOpen, 
  FiCheckCircle, 
  FiBarChart2,
  FiTrendingUp,
  FiAward
} from 'react-icons/fi';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import api from '../../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalExams: 0,
    totalResults: 0,
    averageScore: 0,
    passRate: 0
  });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [students, exams, results] = await Promise.all([
        api.get('/admin/students'),
        api.get('/admin/exams'),
        api.get('/admin/results')
      ]);

      const totalStudents = students.data.length;
      const totalExams = exams.data.length;
      const totalResults = results.data.length;
      
      // Calculate average score and pass rate
      let totalScore = 0;
      let passCount = 0;
      
      results.data.forEach(result => {
        totalScore += result.obtainedMarks;
        if (result.grade !== 'F') passCount++;
      });

      const averageScore = totalResults > 0 ? (totalScore / totalResults) : 0;
      const passRate = totalResults > 0 ? (passCount / totalResults) * 100 : 0;

      setStats({
        totalStudents,
        totalExams,
        totalResults,
        averageScore: averageScore.toFixed(2),
        passRate: passRate.toFixed(2)
      });

      

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: FiUsers,
      color: 'bg-blue-500',
      trend: '+12%'
    },
    {
      title: 'Total Exams',
      value: stats.totalExams,
      icon: FiBookOpen,
      color: 'bg-green-500',
      trend: '+5%'
    },
    {
      title: 'Results Published',
      value: stats.totalResults,
      icon: FiCheckCircle,
      color: 'bg-purple-500',
      trend: '+8%'
    },
    {
      title: 'Pass Rate',
      value: `${stats.passRate}%`,
      icon: FiAward,
      color: 'bg-yellow-500',
      trend: '+2%'
    }
  ];

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Students',
        data: [65, 75, 85, 95, 105, 115],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1
      },
      {
        label: 'Exams',
        data: [25, 30, 35, 40, 45, 50],
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Growth Overview'
      }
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
                <p className="text-green-600 text-sm mt-2">
                  <FiTrendingUp className="inline mr-1" />
                  {stat.trend}
                </p>
              </div>
              <div className={`${stat.color} p-4 rounded-xl`}>
                <stat.icon className="text-white text-2xl" />
              </div>
            </div>
          </div>
        ))}
      </div>

    

     
    </div>
  );
};

export default AdminDashboard;