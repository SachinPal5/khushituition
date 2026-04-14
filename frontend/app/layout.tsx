import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import AnnouncementBar from '../components/layout/AnnouncementBar'


const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Khushi Group Tuition | A Step For Better Tomorrow...',
  description: 'Coaching Std 1–12 Science Commerce Arts CBSE ICSE GSEB English Gujarati Hindi. Narol Ahmedabad.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
<body suppressHydrationWarning className={inter.className}>
        <AnnouncementBar />
        {children}
      </body>
    </html>
  )
}

