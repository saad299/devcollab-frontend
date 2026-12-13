import { Poppins, Inter } from "next/font/google";
import AuthProvider from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import Navbar from "../components/layout/Navbar";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: 'DevCollab - Find Developer Collaborators',
  description: 'Connect with developers to build projects together',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'DevCollab',
    description: 'Find collaborators for your projects',
    images: [
      {
        url: '/og-image.jpeg',
        width: 1200,
        height: 630,
        alt: 'DevCollab - Find Developer Collaborators',
      },
    ],
    type: 'website',
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-inter" suppressHydrationWarning>
        <AuthProvider>
          <ToastProvider>
            <Navbar />
            <main>
              {children}
            </main>
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  )
}