'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiZap, FiAlertCircle, FiAlertTriangle,
  FiCheckCircle, FiRefreshCw, FiShield, FiHeart, FiActivity
} from 'react-icons/fi';
import { FiCpu } from 'react-icons/fi';
import toast from 'react-hot-toast';

interface Insight {
  memberName: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  recommendation: string;
}

export default function InsightsPage() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/insights');
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setInsights(data.insights || []);
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to generate insights');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  const severityConfig = {
    low: {
      color: 'text-health-green',
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: FiCheckCircle,
      label: 'Low Priority',
    },
    medium: {
      color: 'text-health-yellow',
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: FiAlertTriangle,
      label: 'Medium Priority',
    },
    high: {
      color: 'text-health-red',
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: FiAlertCircle,
      label: 'High Priority',
    },
  };

  const categoryIcons: Record<string, any> = {
    prevention: FiShield,
    lifestyle: FiHeart,
    monitoring: FiActivity,
    medication: FiZap,
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="section-title flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center shadow-lg">
              <FiZap className="text-white" />
            </div>
            AI Health Insights
          </h1>
          <p className="text-gray-500 mt-1">
            Personalized health recommendations powered by Gemini AI
          </p>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={fetchInsights}
          disabled={loading}
          className="btn-secondary flex items-center gap-2"
        >
          <FiRefreshCw className={loading ? 'animate-spin' : ''} />
          Refresh Insights
        </motion.button>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mb-4 animate-pulse">
            <FiCpu className="text-white text-2xl" />
          </div>
          <p className="text-gray-500 font-medium">AI is analyzing your family&apos;s health data...</p>
          <p className="text-gray-400 text-sm mt-1">This may take a moment</p>
        </div>
      ) : insights.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <FiZap className="text-3xl text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No insights yet</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Add family members, upload reports, and track vitals to get personalized AI health insights.
          </p>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['high', 'medium', 'low'] as const).map((severity) => {
              const count = insights.filter((i) => i.severity === severity).length;
              const config = severityConfig[severity];
              return (
                <motion.div
                  key={severity}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`${config.bg} border ${config.border} rounded-2xl p-6`}
                >
                  <div className="flex items-center gap-3">
                    <config.icon className={`text-2xl ${config.color}`} />
                    <div>
                      <p className="text-2xl font-bold text-gray-800">{count}</p>
                      <p className="text-sm text-gray-500">{config.label}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Insights List */}
          <div className="space-y-4">
            {insights.map((insight, i) => {
              const config = severityConfig[insight.severity];
              const CategoryIcon = categoryIcons[insight.category] || FiZap;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`glass-card rounded-2xl p-6 border-l-4 ${config.border} hover-lift`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
                        <config.icon className={config.color} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{insight.title}</h3>
                        <p className="text-sm text-gray-500">
                          {insight.memberName} • {insight.category}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                      {config.label}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">{insight.description}</p>

                  <div className="bg-primary-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-primary-700 mb-1">💡 Recommendation</p>
                    <p className="text-sm text-primary-600">{insight.recommendation}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// Need to import FiCpu
