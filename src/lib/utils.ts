import { twMerge } from 'tailwind-merge';

export function cn(...classes: (string | undefined | null | boolean)[]) {
  return twMerge(classes.filter(Boolean).join(' '));
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getAge(dateOfBirth: string | Date) {
  const today = new Date();
  const birth = new Date(dateOfBirth);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

export function getVitalColor(type: string, value: number): string {
  switch (type) {
    case 'heart_rate':
      if (value < 60 || value > 100) return 'text-health-red';
      if (value < 70 || value > 90) return 'text-health-yellow';
      return 'text-health-green';
    case 'blood_sugar':
      if (value > 200 || value < 70) return 'text-health-red';
      if (value > 140) return 'text-health-yellow';
      return 'text-health-green';
    case 'temperature':
      if (value > 100.4 || value < 96) return 'text-health-red';
      if (value > 99.5) return 'text-health-yellow';
      return 'text-health-green';
    case 'oxygen':
      if (value < 90) return 'text-health-red';
      if (value < 95) return 'text-health-yellow';
      return 'text-health-green';
    default:
      return 'text-health-green';
  }
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export const vitalUnits: Record<string, string> = {
  blood_pressure: 'mmHg',
  blood_sugar: 'mg/dL',
  heart_rate: 'bpm',
  weight: 'kg',
  temperature: '°F',
  oxygen: '%',
};

export const vitalLabels: Record<string, string> = {
  blood_pressure: 'Blood Pressure',
  blood_sugar: 'Blood Sugar',
  heart_rate: 'Heart Rate',
  weight: 'Weight',
  temperature: 'Temperature',
  oxygen: 'SpO2',
};

export const avatarColors = [
  'bg-gradient-to-br from-blue-400 to-blue-600',
  'bg-gradient-to-br from-purple-400 to-purple-600',
  'bg-gradient-to-br from-pink-400 to-pink-600',
  'bg-gradient-to-br from-green-400 to-green-600',
  'bg-gradient-to-br from-orange-400 to-orange-600',
  'bg-gradient-to-br from-teal-400 to-teal-600',
];