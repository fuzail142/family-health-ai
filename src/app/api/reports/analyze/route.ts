import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { analyzeReport } from '@/lib/gemini';
import connectDB from '@/lib/mongodb';
import Report from '@/models/Report';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { reportId, fileData, fileType, reportType } = await req.json();

    const { analysis, flags } = await analyzeReport(fileData, fileType, reportType);

    if (reportId) {
      await connectDB();
      await Report.findByIdAndUpdate(reportId, {
        aiAnalysis: analysis,
        flags,
      });
    }

    return NextResponse.json({ analysis, flags });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}