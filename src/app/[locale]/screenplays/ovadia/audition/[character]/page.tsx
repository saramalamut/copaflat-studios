import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import AuditionForm from '@/components/AuditionForm';
import charactersData from '@/data/ovadia-characters.json';
import { locales } from '@/i18n/request';

interface AuditionPageProps {
  params: {
    locale: string;
    character: string;
  };
}

export function generateStaticParams() {
  const characters = charactersData.characters
    .filter((c) => c.auditionOpen && !c.isMainCharacter)
    .map((character) => character.id);

  return locales.flatMap((locale) =>
    characters.map((character) => ({
      locale,
      character,
    }))
  );
}

export default function AuditionPage({ params }: AuditionPageProps) {
  const { locale, character: characterId } = params;

  setRequestLocale(locale);

  const character = charactersData.characters.find((c) => c.id === characterId);

  if (!character) {
    notFound();
  }

  if (!character.auditionOpen || character.isMainCharacter) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24 bg-neutral-50 min-h-screen">
      <div className="container-custom">
        <AuditionForm characterName={character.name} characterId={character.id} />
      </div>
    </div>
  );
}
