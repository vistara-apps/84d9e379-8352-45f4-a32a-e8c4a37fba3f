import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') || 'ContentSynth AI';
  const subtitle = searchParams.get('subtitle') || 'Remix your content, amplify your reach. Effortlessly.';

  // Simple SVG-based open graph image
  const svg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:hsl(220, 80%, 60%);stop-opacity:1" />
          <stop offset="100%" style="stop-color:hsl(180, 70%, 50%);stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#bg)"/>
      <rect x="50" y="50" width="1100" height="530" rx="20" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
      
      <!-- Icon -->
      <circle cx="200" cy="200" r="60" fill="rgba(255,255,255,0.2)"/>
      <path d="M170 180 L230 180 M170 200 L230 200 M170 220 L230 220" stroke="white" stroke-width="4" stroke-linecap="round"/>
      
      <!-- Title -->
      <text x="300" y="180" font-family="system-ui, sans-serif" font-size="64" font-weight="bold" fill="white">${title}</text>
      
      <!-- Subtitle -->
      <text x="300" y="240" font-family="system-ui, sans-serif" font-size="32" fill="rgba(255,255,255,0.9)">${subtitle}</text>
      
      <!-- Features -->
      <text x="100" y="350" font-family="system-ui, sans-serif" font-size="24" fill="white">✨ Snippet Extractor</text>
      <text x="100" y="400" font-family="system-ui, sans-serif" font-size="24" fill="white">🔄 Format Shifter</text>
      <text x="100" y="450" font-family="system-ui, sans-serif" font-size="24" fill="white">🎯 Tone Adjuster</text>
      <text x="100" y="500" font-family="system-ui, sans-serif" font-size="24" fill="white">📝 Contextual Rephraser</text>
      
      <text x="600" y="400" font-family="system-ui, sans-serif" font-size="28" font-weight="bold" fill="white">Powered by Base & OnchainKit</text>
    </svg>
  `;

  return new NextResponse(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
