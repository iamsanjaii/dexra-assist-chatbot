import './globals.css';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import AppWrapper from '../components/layout/AppWrapper';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Dexra Assist',
  description: 'AI Support Assistant for Dexra',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body className={`${inter.className} min-h-screen bg-white antialiased`}>
        <AppWrapper>
          {children}
        </AppWrapper>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
