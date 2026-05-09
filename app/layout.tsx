import type { Metadata } from 'next';
import './globals.css';
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'FitAI | Personalized AI Fitness',
  description: 'AI-powered fitness scheduling and nutrition guidance.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <body className="min-h-screen bg-[#050505] font-sans antialiased pb-20 sm:pb-0 overflow-x-hidden relative">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {/* Background Blobs */}
          <div className="fixed top-[-10%] left-[-10%] w-[70%] h-[50%] bg-[#A3E635] rounded-full blur-[160px] opacity-15 pointer-events-none z-0" />
          <div className="fixed bottom-[-10%] right-[-10%] w-[60%] h-[40%] bg-blue-600 rounded-full blur-[140px] opacity-10 pointer-events-none z-0" />
          
          <div className="relative z-10">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
