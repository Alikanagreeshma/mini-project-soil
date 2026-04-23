import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/lib/language-context' // ✅ ADD THIS
import './globals.css'


export const metadata: Metadata = {
  title: 'SoilSense - Smart Crop & Fertilizer Recommendation',
  description: 'Get the right crop and fertilizer recommendations using soil data.',
  icons: {
    icon: '/favicon-32x32.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        
        {/* 🔥 THIS FIXES YOUR ERROR */}
        <LanguageProvider>
          {children}
        </LanguageProvider>

        <Analytics />
      </body>
    </html>
  )
}
