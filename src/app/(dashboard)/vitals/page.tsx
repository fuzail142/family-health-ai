'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiPlus, FiActivity, FiHeart, FiThermometer,
  FiDroplet, FiWind
} from 'react-icons/fi';
import { GiWeightScale } from 'react-icons/gi';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { useApp } from '@/context/AppProvider';
import { vitalLabels, vitalUnits, formatDate, getVitalColor } from '@/lib/utils';
import toast from 'react-hot-toast';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const vitalTypes = [
  { type: 'heart_rate', icon: FiHeart, color: 'from-red-500 to-pink-500', bg: 'bg-red-50' },
  { type: 'blood_pressure', icon: FiActivity, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50' },
  { type: 'blood_sugar', icon: FiDroplet, color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50' },
  { type: 'temperature', icon: FiThermometer, color: 'from-orange-500 to-amber-500', bg: 'bg-orange-50' },
  { type: 'weight', icon: GiWeightScale, color: 'from-green-500 to-emerald-500', bg: 'bg-green-50' },
  { type: 'oxygen', icon: FiWind, color: 'from-teal-500 to-cyan-500', bg: 'bg-teal-50' },
];

export default function VitalsPage() {
  const { familyMembers, setFamilyMembers } = useApp();
  const [vitals, setVitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedType, setSelectedType] = useState('heart_rate');
  const [selectedMember, setSelectedMember] = useState('');
  const [form, setForm] = useState({
    memberId: '',
    memberName: '',
    type: 'heart_rate',
    value: '',
    systolic: '',
    diastolic: '',
    notes: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [vitalsRes, membersRes] = await Promise.all([
        fetch('/api/vitals?limit=100'),
        fetch('/api/family'),
      ]);
      const vitalsData = await vitalsRes.json();
      const membersData = await membersRes.json();
      setVitals(Array.isArray(vitalsData) ? vitalsData : []);
      setFamilyMembers(Array.isArray(membersData) ? membersData : []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const member = familyMembers.find((m) => m._id === form.memberId);
    const payload = {
      memberId: form.memberId,
      memberName: member?.name || '',
      type: form.type,
      value: form.type === 'blood_pressure' ? parseInt(form.systolic) : parseFloat(form.value),
      unit: vitalUnits[form.type],
      systolic: form.type === 'blood_pressure' ? parseInt(form.systolic) : undefined,
      diastolic: form.type === 'blood_pressure' ? parseInt(form.diastolic) : undefined,
      notes: form.notes,
    };

    try {
      const res = await fetch('/api/vitals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to save');

      const vital = await res.json();
      setVitals([vital, ...vitals]);
      setShowForm(false);
      setForm({ memberId: '', memberName: '', type: 'heart_rate', value: '', systolic: '', diastolic: '', notes: '' });
      toast.success('Vital recorded!');
    } catch (error) {
      toast.error('Failed to save vital');
    }
  };

  const filteredVitals = vitals.filter((v) => {
    if (selectedMember && v.memberId !== selectedMember) return false;
    return v.type === selectedType;
  });

  const chartData = {
    labels: filteredVitals.slice(0, 15).reverse().map((v) => formatDate(v.recordedAt)),
    datasets: [
      {
        label: vitalLabels[selectedType],
        data: filteredVitals.slice(0, 15).reverse().map((v) => v.value),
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

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="section-title">Health Vitals</h1>
          <p className="text-gray-500 mt-1">Track and monitor health vitals over time</p>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus /> Record Vital
        </motion.button>
      </div>

      {/* Record Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Record New Vital</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Family Member *</label>
                <select
                  value={form.memberId}
                  onChange={(e) => setForm({ ...form, memberId: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Select...</option>
                  {familyMembers.map((m) => (
                    <option key={m._id} value={m._id}>{m.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vital Type *</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="input-field"
                  required
                >
                  {Object.entries(vitalLabels).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
              {form.type === 'blood_pressure' ? (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Systolic *</label>
                    <input
                      type="number"
                      value={form.systolic}
                      onChange={(e) => setForm({ ...form, systolic: e.target.value })}
                      className="input-field"
                      placeholder="120"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Diastolic *</label>
                    <input
                      type="number"
                      value={form.diastolic}
                      onChange={(e) => setForm({ ...form, diastolic: e.target.value })}
                      className="input-field"
                      placeholder="80"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Value ({vitalUnits[form.type]}) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    className="input-field"
                    placeholder={`Enter ${vitalLabels[form.type]}`}
                    required
                  />
                </div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="input-field"
                placeholder="Optional notes..."
              />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">Save Vital</button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Vital Type Selector */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {vitalTypes.map((vt) => (
          <button
            key={vt.type}
            onClick={() => setSelectedType(vt.type)}
            className={`p-4 rounded-xl text-center transition-all ${
              selectedType === vt.type
                ? `bg-gradient-to-r ${vt.color} text-white shadow-lg`
                : `${vt.bg} text-gray-700 hover:shadow-md`
            }`}
          >
            <vt.icon className="text-2xl mx-auto mb-2" />
            <p className="text-xs font-semibold">{vitalLabels[vt.type]}</p>
          </button>
        ))}
      </div>

      {/* Member Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedMember('')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            !selectedMember ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          All Members
        </button>
        {familyMembers.map((m) => (
          <button
            key={m._id}
            onClick={() => setSelectedMember(m._id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              selectedMember === m._id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {m.name}
          </button>
        ))}
      </div>

      {/* Chart */}
      {filteredVitals.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {vitalLabels[selectedType]} Trend
          </h3>
          <Line
            data={chartData}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: {
                x: { grid: { display: false } },
                y: { grid: { color: 'rgba(0,0,0,0.05)' } },
              },
            }}
          />
        </motion.div>
      )}

      {/* Vitals List */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent {vitalLabels[selectedType]} Records
          </h3>
        </div>
        <div className="divide-y divide-gray-50">
          {filteredVitals.length > 0 ? filteredVitals.slice(0, 20).map((vital, i) => (
            <motion.div
              key={vital._id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                  <FiActivity className="text-gray-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">{vital.memberName}</p>
                  <p className="text-xs text-gray-400">{formatDate(vital.recordedAt)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${getVitalColor(vital.type, vital.value)}`}>
                  {vital.type === 'blood_pressure'
                    ? `${vital.systolic}/${vital.diastolic}`
                    : vital.value
                  } {vital.unit}
                </p>
                {vital.notes && <p className="text-xs text-gray-400">{vital.notes}</p>}
              </div>
            </motion.div>
          )) : (
            <div className="p-12 text-center text-gray-400">
              No {vitalLabels[selectedType]} records found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}