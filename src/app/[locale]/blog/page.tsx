import { assertLocale } from '@/i18n/validate';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { BlogCard } from '@/components/marketing/Blog';
import { BlogIndex } from '@/components/marketing/BlogIndex';
import { blogCategories, blogPosts } from '@/content/blog';
import { pick } from '@/content/marketing';
import { blogSchema } from '@/lib/blog-seo';
import { jsonLd, pageMetadata } from '@/lib/seo';
import type { Locale } from '@/i18n/config';

const copy = {
  en: {
    title: 'Clipboard history guides, comparisons and local AI',
    heading: 'Make more of your clipboard.',
    description: 'Recover missing clips, compare clipboard managers, and learn how to search your history with local AI.',
  },
  ja: {
    title: 'クリップボード履歴の使い方・アプリ比較・ローカルAI',
    heading: 'クリップボードを、もっと便利に。',
    description: '消えた履歴の探し方から、クリップボード管理アプリの比較、ローカルAIを使った検索まで紹介します。',
  },
};

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  assertLocale(locale);
  const { title, description } = copy[locale];
  return pageMetadata(locale, '/blog', title, description);
}

export default async function Blog({ params }: Props) {
  const { locale } = await params;
  assertLocale(locale);
  setRequestLocale(locale);
  const { title, heading, description } = copy[locale];
  const filters = [
    { id: 'all', label: locale === 'ja' ? 'すべての記事' : 'All articles' },
    ...Object.entries(blogCategories).map(([id, label]) => ({ id, label: pick(label, locale) })),
  ];

  return <div className="marketing-shell pb-20">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogSchema(blogPosts, locale, title, description)) }} />
    <header className="py-7 sm:py-12">
      <p className="eyebrow mb-3">{locale === 'ja' ? 'ブログ' : 'Blog'}</p>
      <h1 className="font-heading text-[2rem] leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">{heading}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-(--ui-text-muted) sm:text-lg">{description}</p>
    </header>
    <BlogIndex locale={locale} filters={filters} articles={blogPosts.map((post, index) => ({
      category: post.category,
      card: <BlogCard key={post.slug} post={post} locale={locale} variant={index === 0 ? 'lead' : 'listing'} />,
    }))} />
    <p className="mt-10 border-t border-(--ui-border) pt-6 text-sm text-(--ui-text-muted)">
      {locale === 'ja' ? '製品の最新情報はこちら。' : 'Looking for product updates?'}{' '}
      <Link href="/changelog" className="focus-ring rounded-sm font-bold text-(--ui-violet) hover:underline">{locale === 'ja' ? '更新履歴を見る' : 'Read the changelog'}</Link>
    </p>
  </div>;
}
