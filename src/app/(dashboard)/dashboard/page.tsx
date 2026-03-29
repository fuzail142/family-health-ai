'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiUsers, FiFileText, FiActivity, FiZap,
  FiTrendingUp, FiAlertCircle, FiCheckCircle, FiClock
} from 'react-icons/fi';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, ArcElement, Filler
} from 'chart.js';
import { useApp } from '@/context/AppProvider';
import { formatDate } from '@/lib/utils';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function DashboardPage() {
  const { refreshKey } = useApp();
  const [stats, setStats] = useState({ members: 0, reports: 0, vitals: 0, insights: 0 });
  const [recentVitals, setRecentVitals] = useState<any[]>([]);
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [membersRes, reportsRes, vitalsRes] = await Promise.all([
          fetch('/api/family'),
          fetch('/api/reports'),
          fetch('/api/vitals?limit=30'),
        ]);

        const members = await membersRes.json();
        const reports = await reportsRes.json();
        const vitals = await vitalsRes.json();

        setStats({
          members: Array.isArray(members) ? members.length : 0,
          reports: Array.isArray(reports) ? reports.length : 0,
          vitals: Array.isArray(vitals) ? vitals.length : 0,
          insights: Array.isArray(reports) ? reports.filter((r: any) => r.flags?.length > 0).length : 0,
        });

        setRecentVitals(Array.isArray(vitals) ? vitals.slice(0, 10) : []);
        setRecentReports(Array.isArray(reports) ? reports.slice(0, 5) : []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [refreshKey]);

  const statCards = [
    { label: 'Family Members', value: stats.members, icon: FiUsers, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50' },
    { label: 'Medical Reports', value: stats.reports, icon: FiFileText, color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50' },
    { label: 'Vitals Tracked', value: stats.vitals, icon: FiActivity, color: 'from-green-500 to-emerald-500', bg: 'bg-green-50' },
    { label: 'AI Insights', value: stats.insights, icon: FiZap, color: 'from-orange-500 to-amber-500', bg: 'bg-orange-50' },
  ];

  const chartData = {
    labels: recentVitals.slice(0, 7).reverse().map((v: any) => formatDate(v.recordedAt)),
    datasets: [
      {
        label: 'Vital Values',
        data: recentVitals.slice(0, 7).reverse().map((v: any) => v.value),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
    ],
  };

  const doughnutData = {
    labels: ['Normal', 'Warning', 'Critical'],
    datasets: [{
      data: [Math.max(stats.vitals - stats.insights, 0), stats.insights, Math.floor(stats.insights * 0.3)],
      backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
      borderWidth: 0,
    }],
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div initial="hidden" animate="visible" variants={fadeIn}>
        <h1 className="section-title">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back! Here&apos;s your family health overview.</p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{card.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{card.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${card.color} flex items-center justify-center shadow-lg`}>
                <card.icon className="text-white text-xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm">
              <FiTrendingUp className="text-health-green" />
              <span className="text-health-green font-medium">Active</span>
              <span className="text-gray-400 ml-1">tracking</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Vitals Trend</h3>
          {recentVitals.length > 0 ? (
            <Line
              data={chartData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false }, ticks: { font: { size: 11 } } },
                  y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 11 } } },
                },
              }}
            />
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-400">
              <p>No vitals data yet. Start tracking to see trends!</p>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Health Status</h3>
          {stats.vitals > 0 ? (
            <Doughnut
              data={doughnutData}
              options={{
                responsive: true,
                cutout: '70%',
                plugins: {
                  legend: { position: 'bottom', labels: { padding: 20, usePointStyle: true } },
                },
              }}
            />
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-400">
              <p>No data to display yet</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Reports</h3>
          <div className="space-y-3">
            {recentReports.length > 0 ? recentReports.map((report: any) => (
              <div key={report._id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <FiFileText className="text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{report.title}</p>
                  <p className="text-xs text-gray-400">{report.memberName} • {formatDate(report.uploadedAt)}</p>
                </div>
                {report.flags?.length > 0 ? (
                  <FiAlertCircle className="text-health-yellow text-lg flex-shrink-0" />
                ) : (
                  <FiCheckCircle className="text-health-green text-lg flex-shrink-0" />
                )}
              </div>
            )) : (
              <p className="text-gray-400 text-sm text-center py-8">No reports uploaded yet</p>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Vitals</h3>
          <div className="space-y-3">
            {recentVitals.length > 0 ? recentVitals.slice(0, 5).map((vital: any) => (
              <div key={vital._id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <FiActivity className="text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">
                    {vital.type.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                  </p>
                  <p className="text-xs text-gray-400">{vital.memberName}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">{vital.value} {vital.unit}</p>
                  <p className="text-xs text-gray-400">{formatDate(vital.recordedAt)}</p>
                </div>
              </div>
            )) : (
              <p className="text-gray-400 text-sm text-center py-8">No vitals recorded yet</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}