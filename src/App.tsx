import React, { useState, useRef, useEffect } from 'react';
import { ObservedPostCard } from './components/ObservedPostCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorState } from './components/ErrorState';
import { RefreshButton } from './components/RefreshButton';
import { Toast } from './components/Toast';
import { usePosts } from './hooks/usePosts';
import { updateBrowserUrl, findPostByUrl } from './utils/urlUtils';
import { WordPressPost } from './types/Post';
import { MetaTags } from './components/MetaTags';

const menuItems = ['Home', 'Latest', 'Trending', 'Technology', 'Health', 'Sports', 'Finance', 'Entertainment'];

function App() {
  const { posts, loading, error, retry, refreshPosts, isRefreshing, markPostAsRead, loadMorePosts, hasMorePosts } = usePosts();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [menuIndex, setMenuIndex] = useState(0); // menu appears on this post
  const containerRef = useRef<HTMLDivElement>(null);
  const [toast, setToast] = useState<{ message: string; isVisible: boolean; type?: 'success' | 'info' }>({
    message: '',
    isVisible: false
  });

  // Initial URL scroll
  useEffect(() => {
    if (posts.length > 0) {
      const targetPost = findPostByUrl(posts);
      if (targetPost) {
        const postIndex = posts.findIndex(post => post.id === targetPost.id);
        if (postIndex !== -1) {
          setTimeout(() => {
            const container = containerRef.current;
            if (container) container.scrollTo({ top: postIndex * container.clientHeight, behavior: 'smooth' });
            setCurrentIndex(postIndex);
            setMenuIndex(postIndex);
          }, 100);
        }
      }
    }
  }, [posts]);

  const handlePostInView = (post: WordPressPost, index: number) => {
    updateBrowserUrl(post);
    markPostAsRead(post.id);
    setCurrentIndex(index);
  };

  const handleCardClick = (index: number) => {
    setMenuIndex(index);
    const container = containerRef.current;
    if (container) {
      container.scrollTo({ top: index * container.clientHeight, behavior: 'smooth' });
    }
  };

  const handleRefresh = async () => {
    const result = await refreshPosts();
    if (result.hasNewPosts) {
      setToast({
        message: `${result.newPostsCount} new article${result.newPostsCount === 1 ? '' : 's'} loaded`,
        isVisible: true,
        type: 'success'
      });
      setCurrentIndex(0);
      setMenuIndex(0);
      setTimeout(() => {
        const container = containerRef.current;
        if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      setToast({ message: 'No new articles available', isVisible: true, type: 'info' });
    }
  };

  // Infinite scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = async () => {
      const scrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const scrollHeight = container.scrollHeight;

      const cardHeight = containerHeight;
      const newIndex = Math.round(scrollTop / cardHeight);
      setCurrentIndex(Math.max(0, Math.min(newIndex, posts.length - 1)));

      if (hasMorePosts && scrollTop + containerHeight >= scrollHeight - 200) {
        await loadMorePosts();
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [posts.length, hasMorePosts, loadMorePosts]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState onRetry={retry} />;
  if (posts.length === 0 && !hasMorePosts) return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-slate-700 mb-2">No Posts Available</h2>
        <p className="text-slate-500">Please try again later.</p>
      </div>
    </div>
  );

  return (
    <>
      {posts[currentIndex] && <MetaTags post={posts[currentIndex]} />}

      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        type={toast.type}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />

      <RefreshButton onRefresh={handleRefresh} isRefreshing={isRefreshing} />

      <div
        ref={containerRef}
        className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitScrollbar: { display: 'none' } }}
      >
        {posts.map((post, idx) => (
          <div key={post.id} className="relative">
            {/* Show menu only on the selected post */}
            {idx === menuIndex && (
              <div className="absolute top-0 left-0 right-0 z-20">
                <div className="flex overflow-x-auto whitespace-nowrap py-2 bg-black/30 backdrop-blur-sm">
                  {menuItems.map((item, mIdx) => (
                    <span
                      key={mIdx}
                      className="inline-block text-white font-semibold px-4 py-1 cursor-pointer bg-black/50 hover:bg-white/20 first:ml-0 last:mr-0"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <ObservedPostCard
              post={post}
              onInView={() => handlePostInView(post, idx)}
              isActive={idx === currentIndex}
              onClick={() => handleCardClick(idx)}
            />
          </div>
        ))}
        {!hasMorePosts && posts.length > 0 && (
          <div className="text-center py-8 text-gray-500">You have reached the end of available posts.</div>
        )}
      </div>
    </>
  );
}

export default App;
