import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/layout/navbar";

export const metadata: Metadata = {
   title: "Prompt Refine Agent — AI Prompt Workspace",
   description: "Turn simple ideas into structured, high-performing prompts across coding, writing, research, and marketing.",
};

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
   subsets: ["latin"],
   variable: "--font-mono",
})

export default function RootLayout({
   children,
}: Readonly<{
   children: React.ReactNode
}>) {
   return (
      <html
         lang="en"
         suppressHydrationWarning
         className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
      >
         <body >
            <ThemeProvider>
               <TooltipProvider>
                  <Navbar />
                  {children}
               </TooltipProvider>
            </ThemeProvider>
         </body>
      </html>
   )
}
