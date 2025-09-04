import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Handle Farcaster frame interactions
    const buttonIndex = body.untrustedData?.buttonIndex;
    
    if (buttonIndex === 1) {
      // Start Remixing button pressed
      return new NextResponse(
        `<!DOCTYPE html>
        <html>
          <head>
            <meta property="fc:frame" content="vNext" />
            <meta property="fc:frame:image" content="https://contentsynth-ai.vercel.app/api/og" />
            <meta property="fc:frame:button:1" content="Open ContentSynth AI" />
            <meta property="fc:frame:button:1:action" content="link" />
            <meta property="fc:frame:button:1:target" content="https://contentsynth-ai.vercel.app" />
            <title>ContentSynth AI</title>
          </head>
          <body>
            <h1>ContentSynth AI</h1>
            <p>Remix your content, amplify your reach. Effortlessly.</p>
          </body>
        </html>`,
        {
          status: 200,
          headers: {
            'Content-Type': 'text/html',
          },
        }
      );
    }

    return new NextResponse('Invalid request', { status: 400 });
  } catch (error) {
    console.error('Frame API error:', error);
    return new NextResponse('Internal server error', { status: 500 });
  }
}

export async function GET() {
  return new NextResponse(
    `<!DOCTYPE html>
    <html>
      <head>
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:image" content="https://contentsynth-ai.vercel.app/api/og" />
        <meta property="fc:frame:button:1" content="Start Remixing" />
        <meta property="fc:frame:post_url" content="https://contentsynth-ai.vercel.app/api/frame" />
        <title>ContentSynth AI</title>
      </head>
      <body>
        <h1>ContentSynth AI</h1>
        <p>Remix your content, amplify your reach. Effortlessly.</p>
      </body>
    </html>`,
    {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
      },
    }
  );
}
