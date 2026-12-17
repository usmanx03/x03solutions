import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Tone = 'blue' | 'peach';

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => data.draft === false);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const toneFor = (posts: Post[], post: Post): Tone =>
  posts.findIndex((p) => p.id === post.id) % 2 === 0 ? 'blue' : 'peach';

export const postUrl = (post: Post) => `/blog/${post.id}/`;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
