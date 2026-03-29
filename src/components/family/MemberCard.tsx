'use client';

import { FiCalendar, FiDroplet, FiAlertTriangle, FiTrash2, FiHeart } from 'react-icons/fi';
import { FamilyMember } from '@/types';
import { getAge, getInitials, avatarColors } from '@/lib/utils';

interface MemberCardProps {
  member: FamilyMember;
  onDelete: (id: string) => void;
}

export default function MemberCard({ member, onDelete }: MemberCardProps) {
  const age = getAge(member.dateOfBirth);
  const colorIndex = member.name.charCodeAt(0) % avatarColors.length;

  return (
    <div className="glass-card rounded-2xl p-6 hover-lift group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-xl ${avatarColors[colorIndex]} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
            {getInitials(member.name)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">{member.name}</h3>
            <p className="text-sm text-gray-500 capitalize">{member.relationship}</p>
          </div>
        </div>
        <button
          onClick={() => onDelete(member._id)}
          className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-50 rounded-lg transition-all text-gray-400 hover:text-red-500"
        >
          <FiTrash2 />
        </button>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <FiCalendar className="text-primary-500" />
          <span>{age} years old • {member.gender}</span>
        </div>

        {member.bloodGroup && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FiDroplet className="text-red-500" />
            <span>Blood Group: {member.bloodGroup}</span>
          </div>
        )}

        {member.allergies.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FiAlertTriangle className="text-yellow-500" />
            <span>Allergies: {member.allergies.join(', ')}</span>
          </div>
        )}

        {member.conditions.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <FiHeart className="text-pink-500" />
            <span>Conditions: {member.conditions.join(', ')}</span>
          </div>
        )}
      </div>

      {member.medications.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Medications</p>
          <div className="flex flex-wrap gap-2">
            {member.medications.map((med) => (
              <span key={med} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                {med}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}