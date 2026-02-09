import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Card from '@/components/Card';
import productionsData from '@/data/productions.json';

export default function ProductionsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations('productions');

  return (
    <div className="py-16 md:py-24">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="section-title">{t('title')}</h1>
          <p className="text-lg text-neutral-600">{t('subtitle')}</p>
        </div>

        {/* Productions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productionsData.productions.map((production) => (
            <Card
              key={production.id}
              title={locale === 'pt' ? production.title.pt : production.title.en}
              subtitle={locale === 'pt' ? production.type.pt : production.type.en}
              description={
                locale === 'pt' ? production.description.pt : production.description.en
              }
              image={production.image}
              badge={locale === 'pt' ? production.status.pt : production.status.en}
              badgeColor={
                production.status.en === 'Released'
                  ? 'green'
                  : production.status.en === 'In Production'
                  ? 'yellow'
                  : 'blue'
              }
              action={
                production.watchLink
                  ? { label: t('watchNow'), href: production.watchLink }
                  : undefined
              }
            />
          ))}
        </div>

        {/* Production Stats */}
        <div className="mt-16 grid md:grid-cols-4 gap-8">
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-accent mb-2">
              {productionsData.productions.filter((p) => p.status.en === 'Released').length}
            </div>
            <div className="text-sm text-neutral-600">
              {locale === 'pt' ? 'Lançados' : 'Released'}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-accent mb-2">
              {productionsData.productions.filter((p) => p.status.en === 'In Production').length}
            </div>
            <div className="text-sm text-neutral-600">
              {locale === 'pt' ? 'Em Produção' : 'In Production'}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-accent mb-2">
              {productionsData.productions.filter((p) => p.status.en === 'In Development' || p.status.en === 'Pre-Production').length}
            </div>
            <div className="text-sm text-neutral-600">
              {locale === 'pt' ? 'Em Desenvolvimento' : 'In Development'}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-sm">
            <div className="text-3xl font-bold text-accent mb-2">
              {productionsData.productions.length}
            </div>
            <div className="text-sm text-neutral-600">
              {locale === 'pt' ? 'Total de Projetos' : 'Total Projects'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
