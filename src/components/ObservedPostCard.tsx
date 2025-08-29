import React from 'react';
import { useInView } from 'react-intersection-observer';
import { PostCard } from './PostCard';
import { MetaTags } from './MetaTags';
import { WordPressPost } from '../types/Post';

interface ObservedPostCardProps {
  post: WordPressPost;
  onInView: (post: WordPressPost) => void;
  isActive: boolean;
}

export const ObservedPostCard: React.FC<ObservedPostCardProps> = ({ post, onInView, isActive }) => {
  const { ref } = useInView({
    threshold: 0.6,
    onChange: (inView) => {
      if (inView) {
        onInView(post);
      }
    },
  });

  return (
    <div ref={ref}>
      {isActive && <MetaTags post={post} />}
      <PostCard post={post} />
    </div>
  );
};