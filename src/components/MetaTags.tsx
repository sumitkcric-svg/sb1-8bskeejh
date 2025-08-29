import React from 'react';
import { WordPressPost } from '../types/Post';

interface MetaTagsProps {
  post: WordPressPost;
}

export const MetaTags: React.FC<MetaTagsProps> = ({ post }) => {
  const description = post.excerpt.rendered.replace(/<[^>]+>/g, '');
  const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '';
  const postUrl = window.location.href;

  return (
    <>
      <title>{post.title.rendered}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:title" content={post.title.rendered} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={postUrl} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={post.title.rendered} />
      <meta name="twitter:description" content={description} />
      {imageUrl && <meta name="twitter:image" content={imageUrl} />}

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title.rendered,
            "description": description,
            "image": imageUrl,
            "author": { "@type": "Person", "name": post.author.toString() },
            "datePublished": post.date,
            "mainEntityOfPage": { "@type": "WebPage", "@id": postUrl }
          })
        }}
      />
    </>
  );
};
