'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiUsers } from 'react-icons/fi';
import MemberCard from '@/components/family/MemberCard';
import AddMemberModal from '@/components/family/AddMemberModal';
import { useApp } from '@/context/AppProvider';
import { FamilyMember } from '@/types';
import toast from 'react-hot-toast';

export default function FamilyPage() {
  const { familyMembers, setFamilyMembers, refreshKey } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, [refreshKey]);

  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/family');
      const data = await res.json();
      setFamilyMembers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Remove this family member?')) return;
    try {
      await fetch(`/api/family?id=${id}`, { method: 'DELETE' });
      setFamilyMembers(familyMembers.filter((m) => m._id !== id));
      toast.success('Member removed');
    } catch (error) {
      toast.error('Failed to remove member');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="section-title">Family Members</h1>
          <p className="text-gray-500 mt-1">Manage health profiles for your family</p>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => setShowModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus /> Add Member
        </motion.button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      ) : familyMembers.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mx-auto mb-4">
            <FiUsers className="text-3xl text-primary-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">No family members yet</h3>
          <p className="text-gray-500 mb-6">Add your first family member to start tracking health</p>
          <button onClick={() => setShowModal(true)} className="btn-primary">
            <FiPlus className="inline mr-2" /> Add First Member
          </button>
        </motion.div>
      ) : (
        <div className="card-grid">
          <AnimatePresence>
            {familyMembers.map((member, i) => (
              <motion.div
                key={member._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.1 }}
              >
                <MemberCard member={member} onDelete={handleDelete} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <AddMemberModal
            onClose={() => setShowModal(false)}
            onAdd={(member) => {
              setFamilyMembers([member, ...familyMembers]);
              setShowModal(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}