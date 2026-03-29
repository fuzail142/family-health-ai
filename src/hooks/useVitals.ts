'use client';

import { useState, useEffect } from 'react';
import { Vital } from '@/types';

export function useVitals(memberId?: string, type?: string) {
  const [vitals, setVitals] = useState<Vital[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVitals = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (memberId) params.set('memberId', memberId);
      if (type) params.set('type', type);

      const res = await fetch(`/api/vitals?${params}`);
      if (!res.ok) throw new Error('Failed');
      const data = await res.json();
      setVitals(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addVital = async (data: Partial<Vital>) => {
    const res = await fetch('/api/vitals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed');
    const vital = await res.json();
    setVitals([vital, ...vitals]);
    return vital;
  };

  useEffect(() => {
    fetchVitals();
  }, [memberId, type]);

  return { vitals, loading, fetchVitals, addVital };
}