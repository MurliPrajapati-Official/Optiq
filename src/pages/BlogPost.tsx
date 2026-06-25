import React from 'react';
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Calendar, MessageSquare, PhoneCall } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-32 text-center min-h-screen">
        <h2 className="text-3xl font-bold uppercase text-ink-black mb-4">Post Not Found</h2>
        <p className="text-slate-gray mb-8">The requested technical resource could not be located.</p>
        <NavLink to="/blog" className="inline-block px-6 py-3 bg-ink-black text-white rounded-full text-xs font-semibold uppercase tracking-wider">
          Return to Blog
        </NavLink>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen text-slate-gray overflow-x-hidden">
      
      {/* Back button */}
      <div className="mb-12">
        <button
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-gray hover:text-ink-black transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Articles
        </button>
      </div>

      <article className="max-w-3xl mx-auto">
        {/* Post Metadata Header */}
        <div className="border-b border-black/10 pb-8 mb-12 space-y-6">
          <span className="text-xs uppercase tracking-wider font-bold text-optiq-gold-dark bg-optiq-gold-light/25 px-3 py-1 rounded-full">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-[50px] font-bold text-ink-black leading-[1.15] uppercase tracking-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-gray">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
            <span className="text-slate-gray/50">|</span>
            <span className="text-ink-black">By Murli Prajapati</span>
          </div>
        </div>

        {/* Content Render */}
        <div 
          className="prose prose-slate max-w-none text-slate-gray leading-relaxed text-sm sm:text-base space-y-8
            [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-ink-black [&>h2]:uppercase [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:tracking-tight
            [&>h3]:text-lg [&>h3]:font-bold [&>h3]:text-ink-black [&>h3]:uppercase [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:tracking-tight
            [&>p]:leading-relaxed [&>p]:mb-6
            [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-3 [&>ul]:mb-6
            [&>ul>li>strong]:text-ink-black
            [&>strong]:text-ink-black"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Dynamic CTA Footer Section */}
        <div className="border-t border-black/10 mt-16 pt-12">
          <div className="bg-white border border-black/5 rounded-[32px] p-8 sm:p-10 shadow-level-1 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-3 max-w-md text-center md:text-left">
              <h4 className="text-lg font-bold uppercase text-ink-black tracking-tight">
                Have questions about this article?
              </h4>
              <p className="text-xs sm:text-sm text-slate-gray leading-relaxed">
                Connect with our technical lead to discuss how this applies to your specific business infrastructure.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={() => navigate('/contact')}
                className="px-6 py-3.5 bg-ink-black text-white text-xs font-semibold rounded-full uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-optiq-gold hover:text-ink-black transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                Write to Us
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('calendly-booking');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    navigate('/');
                  }
                }}
                className="px-6 py-3.5 bg-transparent border border-black/10 hover:border-black/30 text-ink-black text-xs font-semibold rounded-full uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-black/5 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Book Session
              </button>
            </div>
          </div>
        </div>

      </article>

    </div>
  );
}
