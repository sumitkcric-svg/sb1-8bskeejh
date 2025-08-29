import React from 'react';
import { Calendar, User, ExternalLink } from 'lucide-react';
import { WordPressPost } from '../types/Post';
import { formatDate } from '../utils/dateFormatter';

interface PostCardProps {
  post: WordPressPost;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0];
  const author = post._embedded?.author?.[0];
  const imageUrl = featuredImage?.source_url;
  const imageAlt = featuredImage?.alt_text || post.title.rendered;

  // Strip HTML tags for reading time estimation
  const textContent = post.content.rendered.replace(/<[^>]*>/g, '');
  const readingTime = Math.ceil(textContent.split(' ').length / 200);

  return (
    <article className="h-screen w-full bg-white flex flex-col snap-start snap-always">
      {/* Image Section - Top 1/3 */}
      <div className="h-1/3 relative overflow-hidden">
        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              loading="lazy"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const fallback = target.parentElement?.querySelector('.fallback-bg');
                if (fallback) {
                  (fallback as HTMLElement).style.display = 'flex';
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            <div className="fallback-bg absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
              <div className="text-center text-white">
                <div className="text-6xl mb-4">📰</div>
                <p className="text-lg font-medium opacity-90">ZanduNews</p>
              </div>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
            <div className="text-center text-white">
              <div className="text-6xl mb-4">📰</div>
              <p className="text-lg font-medium opacity-90">ZanduNews</p>
            </div>
          </div>
        )}
      </div>

      {/* Content Section - Bottom 2/3 */}
      <div className="h-2/3 flex flex-col bg-white">
        {/* Title */}
        <div className="flex-shrink-0 p-4 md:p-6 pb-3 border-b border-slate-100">
          <h1 
            className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-900 leading-tight mb-2 line-clamp-3"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </div>

        {/* Scrollable content (article + author + date) */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 pt-3">
            <div 
              className="prose prose-slate max-w-none 
                         prose-p:my-2 prose-headings:my-3 
                         prose-p:leading-relaxed prose-p:text-slate-700 
                         prose-headings:text-slate-900 
                         prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline 
                         prose-strong:text-slate-900 
                         prose-img:rounded-lg prose-img:shadow-md
                         [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />

            {/* Author + Date inside scrollable content */}
            <div className="mt-6 flex flex-wrap items-center gap-3 md:gap-4 text-xs text-slate-500">
              {author && (
                <div className="flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-blue-600" />
                  <span className="font-medium">{author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-green-600" />
                <span>{formatDate(post.date)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Read more button (using post.link now) */}
        <div className="flex-shrink-0 p-4 md:p-6 pt-3 bg-slate-50 border-t border-slate-100">
          <a
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 
                       text-white font-medium text-sm py-2.5 px-4 rounded-lg 
                       transition-all duration-300 flex items-center justify-center gap-2 
                       hover:shadow-md hover:scale-105 text-center"
          >
            <span>Read Full Article</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
