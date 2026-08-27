import './globals.css';
import type { Metadata } from 'next';
import { LocaleProvider } from '@/components/locale-provider';

export const metadata: Metadata = {
  metadataBase: new URL('https://roziatelye.com'),
  title: 'رُزی آتلیه — آتلیه‌ای برای طراحی اصیل',
  description: 'طراحی‌های اصلی سطح را از هنرمندان مستقل سراسر جهان کشف کنید.',
  openGraph: {
    title: 'رُزی آتلیه — آتلیه‌ای برای طراحی اصیل',
    description: 'طراحی‌های اصلی سطح را از هنرمندان مستقل سراسر جهان کشف کنید.',
    images: ['https://images.pexels.com/photos/5117322/pexels-photo-5117322.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <LocaleProvider locale="fa">{children}</LocaleProvider>
      </body>
    </html>
  );
}
