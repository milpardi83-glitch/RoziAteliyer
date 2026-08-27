 'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { defaultLocale } from '@/lib/i18n';

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${defaultLocale}`);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6 text-center">
      <Link className="text-primary underline underline-offset-4" href={`/${defaultLocale}`}>
        ورود به رُزی آتلیه
      </Link>
    </main>
  );
}
