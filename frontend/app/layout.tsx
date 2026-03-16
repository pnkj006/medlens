import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Medlens — AI Healthcare Platform',
  description: 'Upload blood reports, get AI analysis, book doctors, schedule lab tests, and shop supplements.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
