'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

interface Character {
  id: string;
  name: string;
  age: string;
  description: {
    en: string;
    pt: string;
  };
  auditionOpen: boolean;
  isMainCharacter: boolean;
  gender: string;
}

interface CharacterListProps {
  characters: Character[];
}

export default function CharacterList({ characters }: CharacterListProps) {
  const t = useTranslations('ovadia');
  const params = useParams();
  const locale = params.locale as string;

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {characters.map((character) => (
        <div
          key={character.id}
          className="bg-white rounded-xl shadow-sm p-6 border border-neutral-100"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-neutral-900">
                {character.name}
              </h3>
              <p className="text-sm text-neutral-500">
                {character.age} | {character.gender}
              </p>
            </div>
            {character.auditionOpen && !character.isMainCharacter ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {t('auditionOpen')}
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600">
                {t('auditionClosed')}
              </span>
            )}
          </div>

          <p className="text-sm text-neutral-600 mb-4">
            {locale === 'pt' ? character.description.pt : character.description.en}
          </p>

          {character.auditionOpen && !character.isMainCharacter && (
            <Link
              href={`/${locale}/screenplays/ovadia/audition/${character.id}`}
              className="btn-primary w-full text-center text-sm"
            >
              {t('applyNow')}
            </Link>
          )}

          {character.isMainCharacter && (
            <p className="text-xs text-neutral-400 italic text-center py-2">
              {locale === 'pt'
                ? 'Papel principal - elenco confirmado'
                : 'Lead role - casting confirmed'}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
