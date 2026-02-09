import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import OvadiaImage from '@/components/OvadiaImage';
import CharacterList from '@/components/CharacterList';
import charactersData from '@/data/ovadia-characters.json';
import screenplaysData from '@/data/screenplays.json';

export default function OvadiaPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations('ovadia');
  const tScreenplays = useTranslations('screenplays');

  const ovadia = screenplaysData.screenplays.find((s) => s.slug === 'ovadia');

  if (!ovadia) {
    return <div>Screenplay not found</div>;
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container-custom">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href={`/${locale}/screenplays`}
            className="inline-flex items-center text-sm text-neutral-600 hover:text-accent transition-colors"
          >
            <svg
              className="mr-2 h-4 w-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
            {tScreenplays('title')}
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Poster/Image */}
          <OvadiaImage src={ovadia.image} alt={t('title')} />

          {/* Info */}
          <div>
            <div className="mb-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                {locale === 'pt' ? ovadia.status.pt : ovadia.status.en}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-4">
              {t('title')}
            </h1>

            <div className="flex flex-wrap gap-4 text-sm text-neutral-600 mb-6">
              <span>{locale === 'pt' ? ovadia.genre.pt : ovadia.genre.en}</span>
              <span>|</span>
              <span>{ovadia.format}</span>
              <span>|</span>
              <span>{ovadia.pages} pages</span>
              <span>|</span>
              <span>{ovadia.year}</span>
            </div>

            <h2 className="text-lg font-semibold text-neutral-900 mb-3">
              {locale === 'pt' ? 'Sinopse' : 'Synopsis'}
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {t('synopsis')}
            </p>
          </div>
        </div>

        {/* Characters Section */}
        <section>
          <h2 className="section-title flex items-center">
            {t('characters')}
            <span className="ml-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              {t('auditionOpen')}
            </span>
          </h2>
          <p className="text-neutral-600 mb-8">
            {locale === 'pt'
              ? 'Estamos buscando atores talentosos para os papéis abaixo. Clique em um personagem para enviar sua inscrição.'
              : 'We are looking for talented actors for the roles below. Click on a character to submit your application.'}
          </p>
          <CharacterList characters={charactersData.characters} />
        </section>
      </div>
    </div>
  );
}
