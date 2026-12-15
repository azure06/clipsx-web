import { describe, expect, it } from 'vitest';
import { blogPosts } from '@/content/blog';
import { pick } from '@/content/marketing';
import { articleMetadata, articleSchema, blogSchema } from './blog-seo';
import { localizedUrl } from './seo';

describe('article search and sharing metadata', () => {
  it('matches the localized article, date, and unique image across all metadata', () => {
    for (const post of blogPosts) for (const locale of ['en', 'ja'] as const) {
      const metadata = articleMetadata(post, locale);
      const schema = articleSchema(post, locale);
      expect(metadata.alternates?.canonical).toBe(localizedUrl(locale, `/blog/${post.slug}`));
      expect(metadata.openGraph).toMatchObject({ type: 'article', publishedTime: post.date });
      expect(metadata.openGraph.images).toEqual([expect.objectContaining({ url: expect.stringContaining(post.image.src), width: 1600, height: 900, alt: pick(post.image.alt, locale) })]);
      expect(metadata.twitter?.images).toEqual([expect.objectContaining({ url: schema.image, alt: pick(post.image.alt, locale) })]);
      expect(schema).toMatchObject({ datePublished: post.date, headline: pick(post.title, locale), inLanguage: locale, mainEntityOfPage: metadata.alternates?.canonical });
      expect(schema.dateModified).toBe(post.modifiedDate);
      expect(metadata.openGraph.modifiedTime).toBe(post.modifiedDate);
    }
  });

  it('adds a real modification date without replacing publication history', () => {
    const post = { ...blogPosts[0], modifiedDate: '2026-11-07' };
    expect(articleSchema(post, 'en')).toMatchObject({ datePublished: post.date, dateModified: '2026-11-07' });
    expect(articleMetadata(post, 'en').openGraph).toMatchObject({ publishedTime: post.date, modifiedTime: '2026-11-07' });
  });
});

describe('blog index', () => {
  it.each(['en', 'ja'] as const)('lists every article in display order using canonical %s links', locale => {
    const schema = blogSchema(blogPosts, locale, 'Blog', 'ClipsX');
    expect(schema.url).toBe(localizedUrl(locale, '/blog'));
    expect(schema.inLanguage).toBe(locale);
    expect(schema.mainEntity.numberOfItems).toBe(blogPosts.length);
    expect(schema.mainEntity.itemListElement).toEqual(blogPosts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: pick(post.title, locale),
      url: articleMetadata(post, locale).alternates?.canonical,
    })));
  });
});
