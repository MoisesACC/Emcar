import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

import { Inter, Geist_Mono as V0_Font_Geist_Mono } from 'next/font/google'

// Initialize fonts
const _geistMono = V0_Font_Geist_Mono({ subsets: ['latin'], weight: ["100","200","300","400","500","600","700","800","900"] })

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "EMCAR - La Boutique de las Carnes | Carnes Premium en Lima",
  description:
    "Descubre los mejores cortes de carne premium en Lima. Combos navideños, cortes parrilleros, carnes importadas y más. Delivery disponible. WhatsApp: 914 153 893",
  keywords: [
    "carnes premium",
    "carnicería Lima",
    "cortes parrilleros",
    "delivery carnes",
    "EMCAR",
    "San Martin de Porres",
  ],
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "EMCAR - La Boutique de las Carnes",
    description: "Los mejores cortes de carne premium en Lima. Combos navideños y cortes parrilleros.",
    type: "website",
    locale: "es_PE",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
