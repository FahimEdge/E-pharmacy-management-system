import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'
import { CartProvider } from '@/contexts/CartContext'
import SideCart from '@/components/SideCart'
import Navbar from '@/components/Navbar'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'PharmaCare - Your Trusted Online Pharmacy',
  description: 'Buy medicines and healthcare products online',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <CartProvider>
            <Navbar />
            {children}
            <SideCart />
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10b981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 4000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </CartProvider>
        </Providers>
      </body>
    </html>
  )
}

