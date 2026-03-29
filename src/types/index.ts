export interface User {
  _id: string;
  name: string;
  email: string;
  image?: string;
  createdAt: string;
}

export interface FamilyMember {
  _id: string;
  userId: string;
  name: string;
  relationship: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  bloodGroup: string;
  allergies: string[];
  conditions: string[];
  medications: string[];
  avatar: string;
  createdAt: string;
}

export interface Report {
  _id: string;
  userId: string;
  memberId: string;
  memberName: string;
  title: string;
  type: string;
  fileData: string;
  fileName: string;
  fileType: string;
  aiAnalysis?: string;
  aiSummary?: string;
  flags?: string[];
  uploadedAt: string;
}

export interface Vital {
  _id: string;
  userId: string;
  memberId: string;
  memberName: string;
  type: 'blood_pressure' | 'blood_sugar' | 'heart_rate' | 'weight' | 'temperature' | 'oxygen';
  value: number;
  unit: string;
  systolic?: number;
  diastolic?: number;
  notes?: string;
  recordedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface HealthInsight {
  memberId: string;
  memberName: string;
  category: string;
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  recommendation: string;
}