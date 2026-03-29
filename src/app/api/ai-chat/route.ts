import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { chatWithAI } from '@/lib/gemini';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import FamilyMember from '@/models/FamilyMember';
import Vital from '@/models/Vital';
import Report from '@/models/Report';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const { message } = await req.json();

    // Build context from family data
    const members = await FamilyMember.find({ userId: user._id });
    const recentVitals = await Vital.find({ userId: user._id }).sort({ recordedAt: -1 }).limit(20);
    const recentReports = await Report.find({ userId: user._id }).sort({ uploadedAt: -1 }).limit(5).select('memberName type aiSummary flags');

    const context = JSON.stringify({
      familyMembers: members.map((m: any) => ({
        name: m.name,
        relationship: m.relationship,
        age: Math.floor((Date.now() - new Date(m.dateOfBirth).getTime()) / 31557600000),
        gender: m.gender,
        bloodGroup: m.bloodGroup,
        allergies: m.allergies,
        conditions: m.conditions,
        medications: m.medications,
      })),
      recentVitals: recentVitals.map((v: any) => ({
        member: v.memberName,
        type: v.type,
        value: v.value,
        unit: v.unit,
        date: v.recordedAt,
      })),
      recentReports: recentReports.map((r: any) => ({
        member: r.memberName,
        type: r.type,
        summary: r.aiSummary,
        flags: r.flags,
      })),
    });

    const response = await chatWithAI(message, context);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Chat failed' }, { status: 500 });
  }
}