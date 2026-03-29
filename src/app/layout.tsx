import type { Metadata } from 'next';
import './globals.css';
import AppProvider from '@/context/AppProvider';

export const metadata: Metadata = {
  title: 'FamilyHealth AI — Smart Family Health Management',
  description: 'AI-powered family health management. Upload reports, track vitals, get intelligent insights.',
  icons: { icon: '/logo.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}