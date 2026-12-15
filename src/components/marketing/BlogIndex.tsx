'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import type { Locale } from '@/i18n/config';
import type { BlogPost } from '@/content/blog';
import styles from './Blog.module.css';

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

type Category = BlogPost['category'];
type Props = {
  locale: Locale;
  filters: { id: string; label: string }[];
  articles: { category: Category; card: ReactNode }[];
};

export function BlogIndex({ locale, filters, articles }: Props) {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => '');
  const active = filters.find(filter => filter.id === hash) ?? filters[0];
  const visible = active.id === 'all' ? articles : articles.filter(post => post.category === active.id);

  return <>
    <div className={`${styles.filters} mb-5 flex flex-wrap items-center justify-between gap-3`}>
      <nav aria-label={locale === 'ja' ? '記事のカテゴリー' : 'Article categories'} className="flex flex-wrap gap-2">
        {filters.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active.id === id ? 'true' : undefined}
            className="flex min-h-10 items-center rounded-full border border-(--ui-border) bg-(--ui-surface) px-3 text-sm sm:px-3.5 font-semibold transition-colors hover:border-(--ui-violet) aria-current:border-(--ui-violet) aria-current:bg-(--ui-accent-subtle) aria-current:text-(--ui-violet)">
            {label}
          </a>
        ))}
      </nav>
      <p role="status" className="max-lg:sr-only text-sm tabular-nums text-(--ui-text-muted)">
        <span className="sr-only">{active.label} </span>
        {locale === 'ja' ? `${visible.length} 件` : `${visible.length} article${visible.length === 1 ? '' : 's'}`}
      </p>
    </div>
    <div className={styles.grid}>{visible.map(article => article.card)}</div>
  </>;
}
