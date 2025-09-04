import { NextRequest, NextResponse } from 'next/server';
import { remixContent } from '../../services/llm';
import { getUser, updateUserCredits, createRemixJob } from '../../services/user';

export async function POST(req: NextRequest) {
  try {
    const { userId, content, format, tone, extractedSection } = await req.json();

    // Validate request
    if (!userId || !content || !format || !tone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user and check credits
    const user = getUser(userId);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    if (user.creditBalance < 1) {
      return NextResponse.json(
        { error: 'Insufficient credits' },
        { status: 402 }
      );
    }

    // Perform remix
    const result = await remixContent({
      content,
      format,
      tone,
      extractedSection,
    });

    // Deduct credits and log job
    updateUserCredits(userId, -1);
    const job = createRemixJob(userId, content, format, tone, result);

    return NextResponse.json({
      success: true,
      result,
      jobId: job.jobId,
      creditsRemaining: user.creditBalance - 1,
    });
  } catch (error) {
    console.error('Remix API error:', error);
    return NextResponse.json(
      { error: 'Failed to remix content' },
      { status: 500 }
    );
  }
}
