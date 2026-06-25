import React, { useState } from 'react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight, BookOpen, Cpu, Layout } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Business', 'Technology', 'Design'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const getIllustration = (slug: string) => {
    switch (slug) {
      case 'website-cost-india-2026':
        return (
          <div className="w-full h-48 bg-gradient-to-br from-[#DFB269]/10 to-[#B0833E]/20 rounded-2xl flex items-center justify-center border border-black/5 text-optiq-gold-dark relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
            <BookOpen className="w-16 h-16 opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-sm rounded-lg p-2.5 text-[10px] font-mono border border-black/5">
              <span>EST_VAL: ₹15K - ₹1.5L</span>
            </div>
          </div>
        );
      case 'ai-for-small-business':
        return (
          <div className="w-full h-48 bg-gradient-to-br from-ink-black to-[#2A2A28] rounded-2xl flex items-center justify-center text-optiq-gold relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
            <Cpu className="w-16 h-16 opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-2.5 text-[10px] font-mono border border-white/10 text-white/95">
              <span>API_ROUTE: /v1/chat</span>
            </div>
          </div>
        );
      case 'signs-your-site-needs-redesign':
      default:
        return (
          <div className="w-full h-48 bg-gradient-to-br from-[#EAD7C3]/20 to-[#DFB269]/10 rounded-2xl flex items-center justify-center border border-black/5 text-slate-gray relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
            <Layout className="w-16 h-16 opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-sm rounded-lg p-2.5 text-[10px] font-mono border border-black/5 text-ink-black">
              <span>CORE_WEB_VITALS: FAIL</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen text-slate-gray overflow-x-hidden">
      
      {/* Page Header */}
      <div className="mb-16 border-b border-black/10 pb-10">
        <div className="flex items-center eyebrow text-slate-gray mb-6">
          <span className="eyebrow-dot">•</span> INTELLECTUAL CAPITAL
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-8 uppercase">The Ledger / Blog</h1>
        <p className="text-[16px] text-slate-gray max-w-2xl font-[450] leading-relaxed">
          Deep dives, playbooks, and strategic analysis covering cloud architecture, business operations, automation, and digital experience standards in 2026.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
        {/* Category Toggles */}
        <div className="flex flex-wrap items-center bg-white/60 p-1 border border-black/5 rounded-full self-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${selectedCategory === cat ? 'bg-ink-black text-white shadow-sm' : 'text-slate-gray hover:text-ink-black'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resources..."
            className="w-full bg-white border border-black/10 focus:border-black/30 rounded-full pl-10 pr-4 py-3 text-xs focus:outline-none transition-colors"
          />
          <Search className="w-4 h-4 text-slate-gray/60 absolute left-4 top-1/2 transform -translate-y-1/2" />
        </div>
      </div>

      {/* Blog Cards Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white border border-black/5 rounded-3xl p-6 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300 flex flex-col group justify-between"
            >
              <div className="space-y-6">
                {/* Visual Thumbnail */}
                {getIllustration(post.slug)}

                {/* Meta details */}
                <div className="flex justify-between items-center text-[11px] uppercase tracking-wider font-bold">
                  <span className="text-optiq-gold-dark">{post.category}</span>
                  <div className="flex items-center gap-1.5 text-slate-gray">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold uppercase text-ink-black line-clamp-2 group-hover:text-optiq-gold-dark transition-colors duration-300 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-gray leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-black/5 flex justify-between items-center">
                <span className="text-[11px] font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {post.date}
                </span>
                <NavLink
                  to={`/blog/${post.slug}`}
                  className="text-xs font-bold text-ink-black flex items-center gap-1 hover:text-optiq-gold-dark transition-colors"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </NavLink>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white border border-black/5 rounded-[32px] shadow-level-1">
          <p className="text-sm font-semibold text-slate-gray">No resources matching your query were found.</p>
          <button
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="mt-4 text-xs font-bold text-optiq-gold-dark hover:underline"
          >
            Clear Filters & Search
          </button>
        </div>
      )}

    </div>
  );
}
