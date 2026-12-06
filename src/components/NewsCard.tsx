import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Tag, ExternalLink } from 'lucide-react';

interface NewsCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  isPlaceholder: boolean;
  source?: string;
  sourceUrl?: string;
  index: number;
}

const NewsCard = ({ title, excerpt, date, category, isPlaceholder, source, sourceUrl, index }: NewsCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const categoryColors: Record<string, string> = { media: 'bg-blue-100 text-blue-700', statement: 'bg-stone-100 text-stone-700', event: 'bg-amber-100 text-amber-800' };

  return (
    <motion.article ref={ref} initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }} transition={{ duration: 0.45, delay: index * 0.06 }} className={`bg-white border hover:border-[#F5C400] transition-colors ${isPlaceholder ? 'border-orange-200' : 'border-[#E9E7E1]'}`}>
      <div className="p-6">
        <div className="flex items-center flex-wrap gap-2 mb-4">
          <span className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider ${categoryColors[category] ?? 'bg-stone-100 text-stone-700'}`}>{category}</span>
          {isPlaceholder && <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-orange-100 text-orange-700">Placeholder</span>}
        </div>
        <h3 className="text-xl font-serif font-bold text-[#171717] mb-3">{title}</h3>
        <p className="text-sm text-[#242424]/70 leading-relaxed mb-4">{excerpt}</p>
        {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B5600] hover:text-[#171717] underline underline-offset-4">Read original coverage <ExternalLink size={14} /></a>}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#E9E7E1] text-xs text-[#242424]/60">
          <div className="flex items-center gap-2"><Calendar size={14} /><span>{date}</span></div>
          {source && <div className="flex items-center gap-2"><Tag size={14} /><span>{source}</span></div>}
        </div>
      </div>
    </motion.article>
  );
};

export default NewsCard;
