import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'x03solutions blog',
    description: 'Plain, practical articles about AI, automation and keeping your business in one place.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.tag],
      link: postUrl(post),
    })),
    customData: '<language>en</language>',
  });
}
