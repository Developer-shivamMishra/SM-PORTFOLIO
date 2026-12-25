import type { Metadata } from "next";
import { ThemeProvider } from "@/providers/theme-provder";
import { Analytics } from "@vercel/analytics/next";
import PortfolioShell from "@/components/layout/PortfolioShell";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const nunito = localFont({
  src: "./fonts/Nunito/Nunito-VariableFont_wght.ttf",
  display: "swap",
  variable: "--font-nunito",
});

const thasadith = localFont({
  src: [
    {
      path: "./fonts/Thasadith/Thasadith-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Thasadith/Thasadith-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Thasadith/Thasadith-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/Thasadith/Thasadith-BoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-thasadith",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shivamport.online"),
  title: "Shivam Mishra",
  description: "Hey! I'm Shivam Mishra, Software Developer",
  keywords: [
    "Shivam Mishra",
    "Software Developer",
    "React Developer",
   
    "Node.js Developer",
    "MongoDB",
    "JavaScript",
    "Backend Developer",
    "Computer Science Student",
    "Web Developer",
    "Portfolio",
    "Freelancer",
    "Internship",
  ],
  authors: [
    {
      name: "Shivam Mishra",
      url: "https://github.com/Developer-shivamMishra",
    },
  ],
  creator: "Shivam Mishra",
  publisher: "Shivam Mishra",

  openGraph: {
    title: "Shivam Mishra Portfolio",
    description: "Shivam Mishra - Software Developer",
    url: "https://www.shivamport.online",
    siteName: "Shivam Mishra",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shivam Mishra Portfolio",
    description: "Shivam Mishra - Software Developer",
    creator: "@cheaf25master",
  },

  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${nunito.variable} ${thasadith.variable} ${jetbrainsMono.variable}`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <PortfolioShell>{children}</PortfolioShell>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
