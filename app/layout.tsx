import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import DarkModeToggle from '@/components/DarkModeToggle'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: {
    default: 'Young Warriors Cricket Club | Learn • Play • Earn',
    template: '%s | Young Warriors CC',
  },
  description:
    'Young Warriors Cricket Club — a premier cricket academy established in 2025. Professional coaching for players aged 6 and above in Nerori, Jharkhand. Learn • Play • Earn.',
  keywords: [
    'cricket academy',
    'Young Warriors Cricket Club',
    'cricket training',
    'Nerori cricket',
    'Jharkhand cricket',
    'youth cricket',
    'cricket coaching',
  ],
  authors: [{ name: 'Young Warriors Cricket Club' }],
  creator: 'Young Warriors CC',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://youngwarriorscc.netlify.app',
    siteName: 'Young Warriors Cricket Club',
    title: 'Young Warriors Cricket Club | Learn • Play • Earn',
    description: 'Premier cricket academy in Nerori, Jharkhand. Professional coaching, elite training, and player development.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Young Warriors Cricket Club',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Young Warriors Cricket Club',
    description: 'Premier cricket academy in Nerori, Jharkhand. Learn • Play • Earn.',
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#141414' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-16">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
