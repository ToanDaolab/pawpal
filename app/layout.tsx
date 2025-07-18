import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/components/auth/auth-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Virtual Pet Clothing Try-On with AI | PawPal",
  description:
    "Experience AI-powered virtual try-on for pet clothing. See how your pets look in stylish outfits before you buy. Advanced AI technology for cats, dogs, and more.",
  keywords:
    "pet clothing, virtual try-on, AI pet fashion, pet clothes online, dog clothes, cat clothes, pet accessories",
  authors: [{ name: "PawPal Team" }],
  openGraph: {
    title: "Virtual Pet Clothing Try-On with AI",
    description: "AI-powered virtual try-on for pet clothing. See your pets in stylish outfits instantly!",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virtual Pet Clothing Try-On with AI",
    description: "AI-powered virtual try-on for pet clothing",
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <head>
        <link rel="icon" href="🐾" />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  )
}
