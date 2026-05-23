import React, { useState } from 'react';
import { Search, Sparkles, BookOpen, Clock, Calendar, User, ArrowLeft, ArrowRight, Tag, X } from 'lucide-react';
import { BLOG_POSTS } from '../data';
import { BlogPost } from '../types';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Strategy' | 'Development' | 'SEO' | 'Marketing' | 'Branding'>('All');
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);

  // Available blog categories
  const categories: ('All' | 'Strategy' | 'Development' | 'SEO' | 'Marketing' | 'Branding')[] = [
    'All',
    'Strategy',
    'Development',
    'SEO',
    'Marketing',
    'Branding'
  ];

  // Filtering Core Logic (Combining search state + category tabs)
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog-module-page" className="py-24 bg-navy-950 relative overflow-hidden min-h-screen">
      
      {/* Decorative vectors */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold tracking-widest text-gold-400 uppercase bg-gold-400/5 border border-gold-400/15 rounded-full px-4 py-1.5 inline-block mb-4">
            Knowledge Center
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-white mb-6">
            In-Depth Insights & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 font-extrabold pb-1">
              Enterprise Growth Ideas
            </span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
            Stay ahead of shifting digital paradigms. Our elite strategists share practical case studies, technology audits, and SEO breakthroughs.
          </p>
        </div>

        {/* Search and Category navigation bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-16 pb-8 border-b border-gold-500/10">
          
          {/* Column A: Categories tab list (cols 1-8) */}
          <div className="lg:col-span-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              // Count total posts in this category to show clean metric badge
              const count = cat === 'All' 
                ? BLOG_POSTS.length 
                : BLOG_POSTS.filter(p => p.category === cat).length;
              
              if (count === 0 && cat !== 'All') return null; // hide empty categories to stay clean

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg font-display text-xs font-semibold tracking-wide uppercase transition-all duration-300 focus:outline-none flex items-center space-x-2 border ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-gold-300 to-gold-500 text-navy-950 border-gold-400 font-bold shadow'
                      : 'bg-navy-900/60 border-gold-500/5 text-gray-400 hover:text-white hover:border-gold-500/20'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] rounded-full px-1.5 py-0.2 font-mono ${
                    selectedCategory === cat ? 'bg-navy-950/20 text-navy-950' : 'bg-navy-950 text-gold-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Column B: Luxury Search Input (cols 9-12) */}
          <div className="lg:col-span-4 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-gold-400" />
            </div>
            <input
              type="text"
              placeholder="Search reports or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg font-sans text-xs text-white placeholder-gray-500 bg-navy-900 border border-gold-500/10 hover:border-gold-500/30 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white"
                aria-label="Clear search query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Blog Post Cards Grid List */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 px-4 glass-panel border border-gold-500/10 rounded-2xl max-w-lg mx-auto">
            <BookOpen className="w-12 h-12 text-gold-400/40 mx-auto mb-4" />
            <p className="text-lg font-display text-white mb-2">No Reports Discovered</p>
            <p className="text-gray-400 text-sm">We couldn't locate any briefings matches your search parameters. Try choosing different queries.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl glass-panel border border-gold-500/10 bg-navy-900/40 p-1 hover:border-gold-500/35 hover:-translate-y-1.5 transition-all duration-500"
              >
                {/* Visual Thumbnail */}
                <div className="p-4 sm:p-5 flex-grow">
                  <div className="relative h-48 w-full rounded-xl overflow-hidden mb-5 border border-gold-500/10 cursor-pointer" onClick={() => setSelectedArticle(post)}>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent z-10" />
                    
                    {/* Floating stamp */}
                    <span className="absolute bottom-4 left-4 z-20 font-mono text-[9px] uppercase tracking-widest bg-gold-400 text-navy-950 font-bold px-3 py-1 rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  {/* Metadata labels row */}
                  <div className="flex items-center space-x-4 text-gray-500 font-mono text-[10px] mb-3">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 text-gold-400/60 mr-1.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 text-gold-400/60 mr-1.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title and description */}
                  <h3 
                    onClick={() => setSelectedArticle(post)}
                    className="font-display font-semibold text-lg sm:text-xl text-white tracking-wide mb-3 hover:text-gold-300 transition-colors cursor-pointer line-clamp-2"
                  >
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                    {post.summary}
                  </p>
                </div>

                {/* Author Card Footer segment */}
                <div className="p-5 pt-0 border-t border-gold-500/5 mt-auto flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-left">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-8 h-8 rounded-full border border-gold-500/20"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block text-gray-300 font-medium text-xs leading-none mb-1">{post.author.name}</span>
                      <span className="block text-[9px] text-gray-500 uppercase tracking-widest">{post.author.role}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedArticle(post)}
                    className="p-2 rounded hover:bg-gold-500/10 text-gold-400 hover:text-gold-300 transition-colors focus:outline-none"
                    aria-label="Read complete briefing"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </article>
            ))}
          </div>
        )}

        {/* Blog Article Reader Modal */}
        {selectedArticle && (
          <div
            id="blog-reader-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/95 backdrop-blur-xl animate-fade-in transition-all duration-300"
          >
            <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-navy-900 border border-gold-500/35 p-6 sm:p-10 shadow-3xl shadow-gold-500/15 text-left">
              
              {/* Close reader button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-navy-950 hover:bg-gold-500 border border-gold-500/15 hover:border-gold-500 text-gray-300 hover:text-navy-950 transition-all duration-300 focus:outline-none z-30"
                aria-label="Close reader"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6 pt-4">
                
                {/* Header Stamp */}
                <div className="flex items-center space-x-2 text-gold-400 font-mono text-[10px] uppercase tracking-widest">
                  <Sparkles className="w-4 h-4" />
                  <span>Strategic Briefing Report &bull; {selectedArticle.category}</span>
                </div>

                {/* Main Article Title */}
                <h3 className="font-display font-medium text-2xl sm:text-3xl md:text-4xl tracking-tight text-white leading-normal">
                  {selectedArticle.title}
                </h3>

                {/* Article parameters row */}
                <div className="flex flex-wrap gap-4 items-center border-y border-gold-500/10 py-4">
                  <div className="flex items-center space-x-3 text-left">
                    <img
                      src={selectedArticle.author.avatar}
                      alt={selectedArticle.author.name}
                      className="w-10 h-10 rounded-full border border-gold-500/20 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block text-gray-200 font-semibold text-xs sm:text-sm">{selectedArticle.author.name}</span>
                      <span className="block text-[9px] text-gray-500 font-mono uppercase tracking-widest">{selectedArticle.author.role}</span>
                    </div>
                  </div>

                  <span className="hidden sm:inline text-gold-500/25">|</span>

                  <div className="flex items-center space-x-4 text-xs text-gray-400 font-mono">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 text-gold-400 shrink-0 mr-1.5" />
                      {selectedArticle.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 text-gold-400 shrink-0 mr-1.5" />
                      {selectedArticle.readTime}
                    </span>
                  </div>
                </div>

                {/* Main Header Banner */}
                <div className="relative h-64 sm:h-80 w-full rounded-xl overflow-hidden border border-gold-500/15">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Main Article Copy content */}
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-200 font-semibold text-sm sm:text-base leading-relaxed mb-6 pt-2 select-text font-display border-l-2 border-gold-400 pl-4 italic">
                    {selectedArticle.summary}
                  </p>
                  <div className="text-gray-300 text-sm sm:text-base leading-loose space-y-4 select-text font-sans">
                    {selectedArticle.content.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Interactive tag elements */}
                <div className="flex flex-wrap gap-2 pt-6 border-t border-gold-500/10">
                  {selectedArticle.tags.map((tag, idx) => (
                    <span key={idx} className="inline-flex items-center space-x-1.5 bg-navy-950 px-3 py-1 border border-gold-500/5 text-[10px] text-gray-400 font-mono rounded-lg">
                      <Tag className="w-3.5 h-3.5 text-gold-400/60" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                {/* Actions footer */}
                <div className="pt-4 flex items-center justify-end">
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-6 py-2.5 rounded-lg font-display text-xs font-semibold uppercase tracking-wider text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 transition-colors"
                  >
                    Done Reading
                  </button>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
