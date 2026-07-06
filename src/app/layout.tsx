import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import NavigationHeader from "@/components/NavigationHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CareMatch AI - Smart Healthcare Provider Discovery & Access Platform",
  description: "The intelligent way to find the right healthcare provider. Powered by AI search, real-time booking, and insurance matching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <AppProvider>
          <NavigationHeader />
          <main className="flex-grow flex flex-col">{children}</main>
          <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 font-bold text-teal-600 dark:text-teal-400">
                <span>CareMatch AI</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-300">
                  v1.0.0
                </span>
              </div>
              <p className="flex flex-col sm:flex-row items-center gap-1.5 justify-center">
                <span>© {new Date().getFullYear()} CareMatch AI. All rights reserved.</span>
                <span className="hidden sm:inline text-slate-300 dark:text-slate-700">|</span>
                <a href="https://www.medclinicx.com/" target="_blank" rel="noopener noreferrer" className="text-teal-650 dark:text-teal-400 hover:underline font-semibold">
                  Healthcare system by Med Clinic X
                </a>
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-teal-600 dark:hover:text-teal-400">Privacy Policy</a>
                <a href="#" className="hover:text-teal-600 dark:hover:text-teal-400">Terms of Service</a>
              </div>
            </div>
          </footer>
        </AppProvider>
      </body>
    </html>
  );
}
