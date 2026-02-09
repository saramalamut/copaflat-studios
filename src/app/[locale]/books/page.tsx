import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Card from '@/components/Card';
import booksData from '@/data/books.json';

export default function BooksPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const t = useTranslations('books');

  return (
    <div className="py-16 md:py-24">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="section-title">{t('title')}</h1>
          <p className="text-lg text-neutral-600">{t('subtitle')}</p>
        </div>

        {/* Books Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {booksData.books.map((book) => (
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
                  : t('comingSoon')
              }
              badgeColor={book.status === 'published' ? 'green' : 'yellow'}
              action={
                book.buyLink
                  ? { label: t('buyNow'), href: book.buyLink }
                  : undefined
              }
            />
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-neutral-100 rounded-xl p-8 text-center">
          <h2 className="text-xl font-serif font-bold text-neutral-900 mb-4">
            {locale === 'pt' ? 'Interessado em nossos livros?' : 'Interested in our books?'}
          </h2>
          <p className="text-neutral-600 mb-6 max-w-2xl mx-auto">
            {locale === 'pt'
              ? 'Entre em contato conosco para mais informações sobre onde comprar nossos livros ou para consultas de atacado.'
              : 'Contact us for more information about where to purchase our books or for wholesale inquiries.'}
          </p>
          <a
            href="mailto:contact@copaflatstudios.com"
            className="btn-secondary"
          >
            {locale === 'pt' ? 'Entre em Contato' : 'Get in Touch'}
          </a>
        </div>
      </div>
    </div>
  );
}
