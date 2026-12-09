import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Chakra_Petch, Geist } from 'next/font/google'
import { CartProvider } from '@/components/cart-context'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const chakra = Chakra_Petch({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-chakra',
})

export const metadata: Metadata = {
  title: 'VOLTCORE — Next-Gen GPUs & Gaming Rigs',
  description:
    'Shop RTX graphics cards, custom gaming PCs and pro peripherals. Configure your build and explore the GPU in 3D.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0c08',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${chakra.variable} bg-background`}>
      <body className="antialiased">
        <CartProvider>{children}</CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
