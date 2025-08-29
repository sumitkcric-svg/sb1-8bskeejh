import { useState, useEffect } from 'react';
import { WordPressPost } from '../types/Post';
import { getReadPostIds, addReadPostId } from '../utils/storageUtils';

export const usePosts = () => {
  const [posts, setPosts] = useState<WordPressPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMorePosts, setHasMorePosts] = useState(true);

  const fetchPosts = async (pageNum = 1) => {
    try {
      if (pageNum === 1) setLoading(true);
      setError(null);

      const response = await fetch(`https://zandunews.com/wp-json/wp/v2/posts?_embed&per_page=20&page=${pageNum}`);
      if (!response.ok) {
        if (response.status === 400) {
          setHasMorePosts(false);
          return [];
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: WordPressPost[] = await response.json();
      if (data.length === 0) setHasMorePosts(false);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch posts');
      console.error('Error fetching posts:', err);
      return [];
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  const loadInitialPosts = async () => {
    const data = await fetchPosts(1);
    setPosts(data);
    setPage(2);
  };

  const loadMorePosts = async () => {
    if (!hasMorePosts) return;
    const data = await fetchPosts(page);
    setPosts(prev => [...prev, ...data]);
    setPage(prev => prev + 1);
  };

  const refreshPosts = async (): Promise<{ hasNewPosts: boolean; newPostsCount: number }> => {
    try {
      setIsRefreshing(true);
      setError(null);
      const data = await fetchPosts(1);
      const readPostIds = getReadPostIds();

      const unreadPosts = data.filter(post => !readPostIds.has(post.id));
      setPosts(unreadPosts);
      setPage(2);
      setHasMorePosts(true);

      return { hasNewPosts: unreadPosts.length > 0, newPostsCount: unreadPosts.length };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh posts');
      console.error('Error refreshing posts:', err);
      return { hasNewPosts: false, newPostsCount: 0 };
    } finally {
      setIsRefreshing(false);
    }
  };

  const markPostAsRead = (postId: number) => addReadPostId(postId);

  useEffect(() => {
    loadInitialPosts();
  }, []);

  const retry = () => loadInitialPosts();

  return { posts, loading, error, retry, refreshPosts, isRefreshing, markPostAsRead, loadMorePosts, hasMorePosts };
};
