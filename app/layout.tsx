import type { Metadata, Viewport } from 'next'
import { DM_Sans, DM_Serif_Display } from 'next/font/google'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const serif = DM_Serif_Display({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-dm-serif' })
export const metadata: Metadata = { title: 'Dubem Menakaya | Transformative Leadership Coach & Facilitator', description: 'Activate untapped potential, expand what’s possible and create beyond what you imagine with Dubem Menakaya.' }
export const viewport: Viewport = { themeColor: '#173b36' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`bg-background ${sans.variable} ${serif.variable}`}><body className="font-sans antialiased">{children}</body></html> }
