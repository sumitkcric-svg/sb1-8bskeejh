import { WordPressPost } from '../types/Post';

export const getPostUrl = (post: WordPressPost): string => {
  const category = post._embedded?.['wp:term']?.[0]?.[0]?.slug;
  if (category) {
    return `/category/${category}/${post.slug}`;
  }
  return `/${post.slug}`;
};

export const updateBrowserUrl = (post: WordPressPost): void => {
  const url = getPostUrl(post);
  window.history.replaceState(null, '', url);
};

export const findPostByUrl = (posts: WordPressPost[]): WordPressPost | null => {
  const path = window.location.pathname;
  
  // Handle /category/categorySlug/postSlug format
  const categoryMatch = path.match(/^\/category\/([^\/]+)\/([^\/]+)$/);
  if (categoryMatch) {
    const [, categorySlug, postSlug] = categoryMatch;
    return posts.find(post => {
      const postCategory = post._embedded?.['wp:term']?.[0]?.[0]?.slug;
      return post.slug === postSlug && postCategory === categorySlug;
    }) || null;
  }
  
  // Handle /postSlug format
  const directMatch = path.match(/^\/([^\/]+)$/);
  if (directMatch) {
    const [, postSlug] = directMatch;
    return posts.find(post => post.slug === postSlug) || null;
  }
  
  return null;
};