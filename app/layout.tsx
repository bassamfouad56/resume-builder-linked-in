import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Resume Builder - AI-Powered Professional Resume Creator',
  description: 'Build professional resumes with AI-powered suggestions and improvements. Get better job opportunities with optimized resumes.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
