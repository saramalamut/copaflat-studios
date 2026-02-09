import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import Card from '@/components/Card';
import screenplaysData from '@/data/screenplays.json';
import booksData from '@/data/books.json';
import productionsData from '@/data/productions.json';

export default function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations('home');
  const tScreenplays = useTranslations('screenplays');
  const tBooks = useTranslations('books');
  const tProductions = useTranslations('productions');

  const featuredScreenplays = screenplaysData.screenplays.filter((s) => s.featured);
  const featuredBooks = booksData.books.filter((b) => b.featured);
  const featuredProductions = productionsData.productions.filter((p) => p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-neutral-900 to-neutral-800 text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] opacity-5" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300 mb-8">
              {t('hero.subtitle')}
            </p>
            <Link href={`/${locale}/screenplays`} className="btn-primary">
              {t('hero.cta')}
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="section-title">{t('about.title')}</h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {t('about.description')}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Screenplays */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <h2 className="section-title mb-0">{tScreenplays('title')}</h2>
            <Link
              href={`/${locale}/screenplays`}
              className="text-accent hover:text-accent-dark font-medium transition-colors"
            >
              {t('featured.viewAll')} &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredScreenplays.map((screenplay) => (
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
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <h2 className="section-title mb-0">{tBooks('title')}</h2>
            <Link
              href={`/${locale}/books`}
              className="text-accent hover:text-accent-dark font-medium transition-colors"
            >
              {t('featured.viewAll')} &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBooks.map((book) => (
              <Card
                key={book.id}
                title={locale === 'pt' ? book.title.pt : book.title.en}
                subtitle={locale === 'pt' ? book.genre.pt : book.genre.en}
                description={locale === 'pt' ? book.description.pt : book.description.en}
                image={book.image}
                badge={
                  book.status === 'published'
                    ? locale === 'pt'
                      ? 'Publicado'
                      : 'Published'
                    : tBooks('comingSoon')
                }
                badgeColor={book.status === 'published' ? 'green' : 'yellow'}
                action={
                  book.buyLink
                    ? { label: tBooks('buyNow'), href: book.buyLink }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Productions */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12">
            <h2 className="section-title mb-0">{tProductions('title')}</h2>
            <Link
              href={`/${locale}/productions`}
              className="text-accent hover:text-accent-dark font-medium transition-colors"
            >
              {t('featured.viewAll')} &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProductions.map((production) => (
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
                    ? { label: tProductions('watchNow'), href: production.watchLink }
                    : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
