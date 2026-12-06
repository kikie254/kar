import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { TimelineEvent } from '../data/publicRecord';

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline = ({ events }: TimelineProps) => (
  <div className="relative max-w-4xl mx-auto">
    <div className="absolute left-2 md:left-8 top-0 bottom-0 w-px bg-[#E9E7E1]" />
    <div className="space-y-8 md:space-y-10">
      {events.map((event, index) => <TimelineItem key={`${event.title}-${index}`} event={event} index={index} />)}
    </div>
  </div>
);

const TimelineItem = ({ event, index }: { event: TimelineEvent; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.article ref={ref} initial={{ opacity: 0, x: -18 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }} transition={{ duration: 0.45, delay: index * 0.06 }} className="relative pl-8 md:pl-20">
      <div className="absolute left-2 md:left-8 top-2 -translate-x-1/2">
        <div className={`w-3.5 h-3.5 rounded-full border-2 ${event.verified ? 'bg-[#476B45] border-[#476B45]' : 'bg-[#B18B00] border-[#B18B00]'}`} />
      </div>
      <div className="flex flex-wrap items-center gap-3 mb-3">
        <span className="inline-block px-3 py-1 bg-[#171717] text-[#F5C400] text-xs font-bold tracking-wide">{event.year}</span>
        <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${event.verified ? 'text-[#476B45]' : 'text-[#8A6500]'}`}>
          {event.verified ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
          {event.verified ? 'Source cited' : 'Limited source detail'}
        </span>
      </div>
      <div className="bg-white border border-[#E9E7E1] p-5 md:p-6 hover:border-[#C6A34A] transition-colors">
        <h3 className="text-lg md:text-xl font-serif font-bold text-[#171717] mb-3">{event.title}</h3>
        <p className="text-sm md:text-base text-[#555] leading-relaxed">{event.description}</p>
      </div>
    </motion.article>
  );
};

export default Timeline;
