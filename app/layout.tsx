import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ContentSynth AI',
  description: 'Remix your content, amplify your reach. Effortlessly.',
  openGraph: {
    title: 'ContentSynth AI',
    description: 'Remix your content, amplify your reach. Effortlessly.',
    images: ['https://contentsynth-ai.vercel.app/og-image.png'],
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': 'https://contentsynth-ai.vercel.app/og-image.png',
    'fc:frame:button:1': 'Start Remixing',
    'fc:frame:post_url': 'https://contentsynth-ai.vercel.app/api/frame',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
