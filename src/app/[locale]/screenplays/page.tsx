import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Card from '@/components/Card';
import screenplaysData from '@/data/screenplays.json';

export default function ScreenplaysPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations('screenplays');

  return (
    <div className="py-16 md:py-24">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="section-title">{t('title')}</h1>
          <p className="text-lg text-neutral-600">{t('subtitle')}</p>
        </div>

        {/* Screenplays Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {screenplaysData.screenplays.map((screenplay) => (
            <Card
              key={screenplay.id}
              title={locale === 'pt' ? screenplay.title.pt : screenplay.title.en}
              subtitle={locale === 'pt' ? screenplay.genre.pt : screenplay.genre.en}
              description={
                locale === 'pt' ? screenplay.logline.pt : screenplay.logline.en
              }
              image={screenplay.image}
              href={
                screenplay.slug === 'ovadia'
                  ? `/${locale}/screenplays/ovadia`
                  : undefined
              }
              badge={locale === 'pt' ? screenplay.status.pt : screenplay.status.en}
              badgeColor={screenplay.hasAuditions ? 'green' : 'blue'}
              action={
                screenplay.slug === 'ovadia'
                  ? { label: t('readMore'), href: `/${locale}/screenplays/ovadia` }
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
