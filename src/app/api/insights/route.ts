import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { generateInsights } from '@/lib/gemini';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import FamilyMember from '@/models/FamilyMember';
import Vital from '@/models/Vital';
import Report from '@/models/Report';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const members = await FamilyMember.find({ userId: user._id });
    const vitals = await Vital.find({ userId: user._id }).sort({ recordedAt: -1 }).limit(100);
    const reports = await Report.find({ userId: user._id }).sort({ uploadedAt: -1 }).limit(10);

    const familyData = {
      members: members.map((m: any) => ({
        name: m.name,
        relationship: m.relationship,
        dateOfBirth: m.dateOfBirth,
        gender: m.gender,
        bloodGroup: m.bloodGroup,
        allergies: m.allergies,
        conditions: m.conditions,
        medications: m.medications,
      })),
      vitals: vitals.map((v: any) => ({
        member: v.memberName,
        type: v.type,
        value: v.value,
        date: v.recordedAt,
      })),
      reports: reports.map((r: any) => ({
        member: r.memberName,
        type: r.type,
        flags: r.flags,
        summary: r.aiSummary?.slice(0, 200),
      })),
    };

    const result = await generateInsights(familyData);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Insights error:', error);
    return NextResponse.json({ error: 'Failed to generate insights' }, { status: 500 });
  }
}