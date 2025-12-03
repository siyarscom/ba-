import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/shared/WhatsAppButton'
import ScrollToTop from '@/components/shared/ScrollToTop'
import { ThemeProvider } from '@/components/providers/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ecir Vakti - Bağış Platformu | Hayır ve İyilik',
  description: 'Kurban, su kuyusu, iftar, zekat ve daha fazlası için güvenli online bağış platformu. Stripe ile güvenli ödeme.',
  keywords: 'bağış, kurban, su kuyusu, zekat, iftar, hayır, yardım, online bağış',
  openGraph: {
    title: 'Ecir Vakti - Bağış Platformu',
    description: 'Hayır ve iyilik için güvenli online bağış platformu',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
          <WhatsAppButton />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
