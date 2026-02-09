'use client';

import { useParams, usePathname, useRouter } from 'next/navigation';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const currentLocale = params.locale as string;

  const switchLocale = (newLocale: string) => {
    const pathWithoutLocale = pathname.replace(`/${currentLocale}`, '');
    router.push(`/${newLocale}${pathWithoutLocale}`);
  };

  return (
    <div className="flex items-center space-x-1 bg-neutral-100 rounded-full p-1">
      <button
        onClick={() => switchLocale('en')}
        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors duration-200 ${
          currentLocale === 'en'
            ? 'bg-accent text-white'
            : 'text-neutral-600 hover:text-accent'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => switchLocale('pt')}
        className={`px-3 py-1 text-xs font-medium rounded-full transition-colors duration-200 ${
          currentLocale === 'pt'
            ? 'bg-accent text-white'
            : 'text-neutral-600 hover:text-accent'
        }`}
        aria-label="Mudar para Português"
      >
        PT
      </button>
    </div>
  );
}
