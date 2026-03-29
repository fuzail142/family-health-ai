'use client';

import { useState, useEffect } from 'react';
import { FamilyMember } from '@/types';

export function useFamily() {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/family');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setMembers(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addMember = async (data: Partial<FamilyMember>) => {
    const res = await fetch('/api/family', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to add');
    const member = await res.json();
    setMembers([member, ...members]);
    return member;
  };

  const deleteMember = async (id: string) => {
    await fetch(`/api/family?id=${id}`, { method: 'DELETE' });
    setMembers(members.filter((m) => m._id !== id));
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return { members, loading, error, fetchMembers, addMember, deleteMember };
}