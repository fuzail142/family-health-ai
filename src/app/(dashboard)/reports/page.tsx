'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import ReactMarkdown from 'react-markdown';
import {
  FiUploadCloud, FiFileText, FiCpu, FiCheckCircle,
  FiAlertTriangle, FiX, FiSearch, FiFilter
} from 'react-icons/fi';
import { useApp } from '@/context/AppProvider';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ReportsPage() {
  const { familyMembers, setFamilyMembers } = useApp();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [form, setForm] = useState({ memberId: '', memberName: '', title: '', type: 'blood_test' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [reportsRes, membersRes] = await Promise.all([
        fetch('/api/reports'),
        fetch('/api/family'),
      ]);
      const reportsData = await reportsRes.json();
      const membersData = await membersRes.json();
      setReports(Array.isArray(reportsData) ? reportsData : []);
      setFamilyMembers(Array.isArray(membersData) ? membersData : []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    if (!form.memberId) {
      toast.error('Please select a family member first');
      return;
    }

    setUploading(true);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const fileData = reader.result as string;
        const member = familyMembers.find((m) => m._id === form.memberId);

        // Save report
        const res = await fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            memberId: form.memberId,
            memberName: member?.name || form.memberName,
            title: form.title || file.name,
            type: form.type,
            fileData,
            fileName: file.name,
            fileType: file.type,
          }),
        });

        if (!res.ok) throw new Error('Upload failed');

        const report = await res.json();
        toast.success('Report uploaded! Analyzing with AI...');

        // Analyze with AI
        setAnalyzing(true);
        try {
          const analyzeRes = await fetch('/api/reports/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              reportId: report._id,
              fileData,
              fileType: file.type,
              reportType: form.type,
            }),
          });

          if (analyzeRes.ok) {
            const { analysis, flags } = await analyzeRes.json();
            report.aiAnalysis = analysis;
            report.flags = flags;
            toast.success('AI analysis complete!');
          }
        } catch (e) {
          console.error('Analysis failed:', e);
          toast.error('AI analysis failed, but report was saved');
        }

        setReports([report, ...reports]);
        setShowUpload(false);
        setForm({ memberId: '', memberName: '', title: '', type: 'blood_test' });
        setAnalyzing(false);
        setUploading(false);
      };

      reader.readAsDataURL(file);
    } catch (error) {
      toast.error('Upload failed');
      setUploading(false);
    }
  }, [form, familyMembers, reports]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg'],
      'application/pdf': ['.pdf'],
    },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  });

  const reportTypes = [
    { value: 'blood_test', label: 'Blood Test' },
    { value: 'xray', label: 'X-Ray' },
    { value: 'mri', label: 'MRI/CT Scan' },
    { value: 'prescription', label: 'Prescription' },
    { value: 'ecg', label: 'ECG' },
    { value: 'urine_test', label: 'Urine Test' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="section-title">Medical Reports</h1>
          <p className="text-gray-500 mt-1">Upload and analyze medical reports with AI</p>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setShowUpload(!showUpload)}
          className="btn-primary flex items-center gap-2"
        >
          <FiUploadCloud /> Upload Report
        </motion.button>
      </div>

      {/* Upload Section */}
      <AnimatePresence>
        {showUpload && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Upload New Report</h3>
                <button onClick={() => setShowUpload(false)} className="p-2 hover:bg-gray-100 rounded-xl">
                  <FiX className="text-gray-500" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Family Member *</label>
                  <select
                    value={form.memberId}
                    onChange={(e) => {
                      const member = familyMembers.find((m) => m._id === e.target.value);
                      setForm({ ...form, memberId: e.target.value, memberName: member?.name || '' });
                    }}
                    className="input-field"
                    required
                  >
                    <option value="">Select member...</option>
                    {familyMembers.map((m) => (
                      <option key={m._id} value={m._id}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="input-field"
                  >
                    {reportTypes.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report Title</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input-field"
                    placeholder="e.g., Annual Blood Work"
                  />
                </div>
              </div>

              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all
                  ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'}
                  ${uploading || analyzing ? 'pointer-events-none opacity-60' : ''}`}
              >
                <input {...getInputProps()} />
                {analyzing ? (
                  <div>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary-100 flex items-center justify-center">
                      <FiCpu className="text-3xl text-primary-600 animate-pulse" />
                    </div>
                    <p className="text-lg font-semibold text-gray-800">AI is analyzing your report...</p>
                    <p className="text-gray-500 mt-1">This may take a moment</p>
                  </div>
                ) : uploading ? (
                  <div>
                    <div className="w-16 h-16 mx-auto mb-4">
                      <div className="w-full h-full border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                    </div>
                    <p className="text-lg font-semibold text-gray-800">Uploading...</p>
                  </div>
                ) : (
                  <div>
                    <FiUploadCloud className="text-5xl text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-semibold text-gray-800">
                      {isDragActive ? 'Drop your file here' : 'Drag & drop your report here'}
                    </p>
                    <p className="text-gray-500 mt-1">or click to browse • PNG, JPG, PDF up to 10MB</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reports List */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-20">
          <FiFileText className="text-5xl text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No reports yet</h3>
          <p className="text-gray-500">Upload your first medical report to get AI-powered analysis</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report, i) => (
            <motion.div
              key={report._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card rounded-2xl p-6 hover-lift cursor-pointer"
              onClick={() => setSelectedReport(selectedReport?._id === report._id ? null : report)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    report.flags?.length > 0 ? 'bg-yellow-100' : 'bg-green-100'
                  }`}>
                    {report.flags?.length > 0 ? (
                      <FiAlertTriangle className="text-yellow-600 text-xl" />
                    ) : (
                      <FiCheckCircle className="text-green-600 text-xl" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{report.title}</h3>
                    <p className="text-sm text-gray-500">
                      {report.memberName} • {report.type.replace('_', ' ')} • {formatDate(report.uploadedAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {report.flags?.length > 0 && (
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                      {report.flags.length} flags
                    </span>
                  )}
                  {report.aiAnalysis && (
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium flex items-center gap-1">
                      <FiCpu className="text-xs" /> AI Analyzed
                    </span>
                  )}
                </div>
              </div>

              {/* Expanded Analysis */}
              <AnimatePresence>
                {selectedReport?._id === report._id && report.aiAnalysis && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-6 pt-6 border-t border-gray-100"
                  >
                    {report.flags?.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {report.flags.map((flag: string, fi: number) => (
                          <span key={fi} className="px-3 py-1.5 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-lg text-xs font-medium flex items-center gap-1">
                            <FiAlertTriangle className="text-xs" /> {flag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="markdown-content prose prose-sm max-w-none">
                      <ReactMarkdown>{report.aiAnalysis}</ReactMarkdown>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}