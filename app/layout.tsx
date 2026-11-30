import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://godswillai.dev"),

  title: {
    default:
      "Ogheneochuko Godswill | AI Automation Engineer & DevOps Engineer",
    template: "%s | Ogheneochuko Godswill",
  },

  description:
    "Portfolio of Ogheneochuko Godswill, AI Automation Engineer building agentic systems, human-reviewed multilingual automation, cloud infrastructure and local AI operations dashboards.",

  keywords: [
    "Ogheneochuko Godswill",
    "AI Automation Engineer",
    "AI Automation",
    "Workflow Automation Engineer",
    "n8n Automation",
    "n8n Engineer",
    "DevOps Engineer",
    "Cloud Engineer",
    "AWS",
    "Docker",
    "AI Agents",
    "OpenAI",
    "Cloud Automation",
    "Google Cloud",
    "OpenRouter",
    "Human in the Loop",
    "Multilingual Automation",
    "AI Operations Dashboard",
    "Workflow Automation",
    "Nigeria",
    "Abuja",
  ],

  authors: [
    {
      name: "Ogheneochuko Godswill",
      url: "https://godswillai.dev",
    },
  ],

  creator: "Ogheneochuko Godswill",

  alternates: {
    canonical: "https://godswillai.dev",
  },

  openGraph: {
    type: "website",
    url: "https://godswillai.dev",
    title:
      "Ogheneochuko Godswill | AI Automation Engineer & DevOps Engineer",
    description:
      "AI Automation, DevOps and Cloud Engineering portfolio featuring production automation systems, AI workflows, cloud infrastructure and software projects.",
    siteName: "Ogheneochuko Godswill Portfolio",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Ogheneochuko Godswill | AI Automation Engineer & DevOps Engineer",
    description:
      "AI Automation, DevOps and Cloud Engineering portfolio featuring production-ready automation systems and cloud projects.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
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
      <body>{children}</body>
    </html>
  );
}