import { localizeDocumentationUrl } from '@/config/site';
import styles from './Blog.module.css';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/config';
import { readingMinutes, type BlogLink, type BlogPost } from '@/content/blog';
import { pick } from '@/content/marketing';

export function BlogDate({ date, locale }: { date: string; locale: Locale }) {
  return <time dateTime={date}>{new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date))}</time>;
}

export function BlogMeta({ post, locale }: { post: BlogPost; locale: Locale }) {
  const minutes = readingMinutes(post, locale);
  return <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-6 text-(--ui-text-muted)">
    <span>{pick(post.topic, locale)}</span><span aria-hidden="true">·</span>
    <BlogDate date={post.date} locale={locale} /><span aria-hidden="true">·</span>
    <span>{locale === 'ja' ? `約 ${minutes} 分` : `${minutes} min read`}</span>
  </p>;
}

export function BlogCard({ post, locale, variant = 'related' }: { post: BlogPost; locale: Locale; variant?: 'lead' | 'listing' | 'related' }) {
  return <article className={styles.card}>
    <div className={styles.cover}>
      <Image src={post.image.src} width={post.image.width} height={post.image.height} alt={pick(post.image.alt, locale)}
        preload={variant === 'lead'}
        sizes={variant === 'lead' ? '(min-width: 1280px) 624px, (min-width: 768px) 50vw, 100vw'
          : variant === 'listing' ? '(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
          : '(min-width: 1024px) 500px, (min-width: 768px) 50vw, 100vw'} />
    </div>
    <div className={styles.body}>
      {variant !== 'related' && <p className={`eyebrow ${styles.latest}`}>{locale === 'ja' ? '最新の記事' : 'Latest article'}</p>}
      <BlogMeta post={post} locale={locale} />
      <h2 className="font-heading font-bold tracking-tight">
        <Link href={`/blog/${post.slug}`}>{pick(post.title, locale)}</Link>
      </h2>
      <p className={styles.summary}>{pick(post.excerpt, locale)}</p>
      <span aria-hidden="true" className={styles.read}>
        {locale === 'ja' ? '記事を読む' : 'Read article'}<ArrowRight size={16} />
      </span>
    </div>
  </article>;
}

export function BlogResourceLink({ resource, locale }: { resource: BlogLink; locale: Locale }) {
  const className = 'focus-ring inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-(--ui-violet) underline decoration-(--ui-border-strong) underline-offset-4 hover:decoration-current';
  return resource.href.startsWith('/')
    ? <Link href={resource.href} className={className}>{pick(resource.label, locale)}</Link>
    : <a href={localizeDocumentationUrl(resource.href, locale)} className={className}>{pick(resource.label, locale)}</a>;
}
