/*import React, { useState, useEffect } from 'react';
import { Bar, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { FiDownload, FiCalendar, FiFilter } from 'react-icons/fi';
import api from '../../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const Analytics = () => {
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState('week');

  useEffect(() => {
    fetchExams();
  }, []);

  useEffect(() => {
    if (selectedExam) {
      fetchAnalytics(selectedExam);
    }
  }, [selectedExam]);

  const fetchExams = async () => {
    try {
      const response = await api.get('/admin/exams');
      setExams(response.data);
      if (response.data.length > 0) {
        setSelectedExam(response.data[0].id);
      }
    } catch (error) {
      console.error('Error fetching exams:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalytics = async (examId) => {
    try {
      const response = await api.get(`/admin/analytics/${examId}`);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const performanceData = {
    labels: ['0-20%', '21-40%', '41-60%', '61-80%', '81-100%'],
    datasets: [
      {
        label: 'Number of Students',
        data: [12, 19, 25, 30, 14],
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(255, 159, 64, 0.5)',
          'rgba(255, 205, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(54, 162, 235, 0.5)',
        ],
        borderColor: [
          'rgb(255, 99, 132)',
          'rgb(255, 159, 64)',
          'rgb(255, 205, 86)',
          'rgb(75, 192, 192)',
          'rgb(54, 162, 235)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const trendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
      {
        label: 'Average Score',
        data: [65, 68, 72, 70, 75, 78],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.4,
      },
      {
        label: 'Pass Rate %',
        data: [70, 72, 75, 73, 78, 82],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
        <div className="flex gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input-field w-40"
          >
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
          </select>
          <button className="btn-secondary flex items-center gap-2">
            <FiDownload />
            Export
          </button>
        </div>
      </div>

      {/* Exam Selector }
      <div className="mb-6">
        <select
          value={selectedExam || ''}
          onChange={(e) => setSelectedExam(e.target.value)}
          className="input-field max-w-xs"
        >
          <option value="">Select Exam</option>
          {exams.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.title}
            </option>
          ))}
        </select>
      </div>

      {/* Stats Cards }
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <p className="text-gray-600 text-sm">Total Students</p>
            <p className="text-3xl font-bold mt-2">{analytics.totalStudents}</p>
            <p className="text-green-600 text-sm mt-2">+12% from last exam</p>
          </div>
          <div className="card">
            <p className="text-gray-600 text-sm">Average Score</p>
            <p className="text-3xl font-bold mt-2">{analytics.averageScore}%</p>
            <p className="text-green-600 text-sm mt-2">+5% improvement</p>
          </div>
          <div className="card">
            <p className="text-gray-600 text-sm">Highest Score</p>
            <p className="text-3xl font-bold mt-2">{analytics.highestScore}%</p>
            <p className="text-blue-600 text-sm mt-2">Top performer</p>
          </div>
          <div className="card">
            <p className="text-gray-600 text-sm">Pass Rate</p>
            <p className="text-3xl font-bold mt-2">{analytics.passPercentage}%</p>
            <p className="text-green-600 text-sm mt-2">Above average</p>
          </div>
        </div>
      )}

      {/* Charts }
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Performance Distribution</h3>
          <Bar data={performanceData} options={options} />
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Performance Trends</h3>
          <Line data={trendData} options={options} />
        </div>
      </div>

      {/* Top Performers Table }
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Top Performers</h3>
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3">Rank</th>
              <th className="text-left py-3">Student Name</th>
              <th className="text-left py-3">Score</th>
              <th className="text-left py-3">Percentage</th>
              <th className="text-left py-3">Grade</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((rank) => (
              <tr key={rank} className="border-b last:border-0">
                <td className="py-3">#{rank}</td>
                <td className="py-3">Student {rank}</td>
                <td className="py-3">95</td>
                <td className="py-3">95%</td>
                <td className="py-3">
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                    A+
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;*/