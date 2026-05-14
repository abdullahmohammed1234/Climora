import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  Droplet, 
  Heart, 
  Backpack, 
  ShieldCheck,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { LIBRARY_DATA, LibraryArticle } from '../constants/libraryData';
import { cn } from '../lib/utils';

export default function Education() {
  const [selectedArticle, setSelectedArticle] = useState<LibraryArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');

  const filteredArticles = useMemo(() => {
    return LIBRARY_DATA.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const categories = [
    { id: 'all', label: 'All Guides', icon: BookOpen },
    { id: 'first-aid', label: 'First Aid', icon: Heart },
    { id: 'water', label: 'Water Safety', icon: Droplet },
    { id: 'equipment', label: 'Gear & Prep', icon: Backpack },
    { id: 'survival', label: 'Survival', icon: ShieldCheck },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Climate_Library</h1>
          <p className="text-white/40 text-xs font-mono tracking-widest uppercase">Protocol: Wisdom_Retention / Offline_Enabled</p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
          <input 
            type="text" 
            placeholder="Search Protocol 01..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-80 bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm outline-none focus:border-[#00F0FF]/50 transition-all font-mono"
          />
        </div>
      </div>

      <div className="flex gap-2 pb-4 overflow-x-auto scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "px-6 py-2.5 rounded-full flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-all",
              activeCategory === cat.id 
                ? "bg-[#00F0FF] text-[#05070A] shadow-[0_0_15px_rgba(0,240,255,0.3)]" 
                : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white border border-white/5"
            )}
          >
            <cat.icon className="w-3.5 h-3.5" />
            {cat.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selectedArticle ? (
          <motion.div
            key="article-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-[#0D1929] rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            <button 
              onClick={() => setSelectedArticle(null)}
              className="mb-8 flex items-center gap-2 text-white/40 hover:text-[#00F0FF] transition-colors text-[10px] font-black uppercase tracking-widest group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Portal Escape
            </button>
            
            <div className="prose prose-invert prose-cyan max-w-none">
              <div className="markdown-body">
                <ReactMarkdown>{selectedArticle.content}</ReactMarkdown>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-2">
              {selectedArticle.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-mono text-[#00F0FF] uppercase tracking-wider">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredArticles.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelectedArticle(article)}
                className="group cursor-pointer bg-[#0D1929] border border-white/5 rounded-2xl p-6 hover:border-[#00F0FF]/30 transition-all shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ShieldCheck className="w-16 h-16 text-[#00F0FF]" />
                </div>
                
                <span className="inline-block px-2 py-1 bg-[#00F0FF]/10 text-[#00F0FF] text-[8px] font-mono uppercase tracking-widest rounded mb-4">
                  {article.category}
                </span>
                
                <h3 className="text-xl font-black text-white italic tracking-tighter uppercase mb-2 group-hover:text-[#00F0FF] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-white/40 text-sm mb-6 line-clamp-3">
                  {article.content.replace(/[#*`]/g, '').slice(0, 150)}...
                </p>

                <div className="flex items-center text-[#00F0FF] text-[10px] font-black uppercase tracking-widest gap-2">
                  Access Node
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {filteredArticles.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-white/20" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Zero Matches Found</h3>
          <p className="text-white/40 text-sm uppercase font-mono tracking-widest">Adjust search query or category filters</p>
        </div>
      )}
    </div>
  );
}
