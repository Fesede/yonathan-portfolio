import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Yonathan Zeleke | Photographer, Videographer & Video Editor',
  description:
    'Photographer, videographer, and video editor with 3+ years of experience and 300+ videos produced using Premiere Pro, DaVinci Resolve, and Photoshop.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#060911] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}