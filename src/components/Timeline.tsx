import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { TimelineEvent } from '../data/publicRecord';

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline = ({ events }: TimelineProps) => {
  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Vertical Line */}
      <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-[#E9E7E1]" />

      <div className="space-y-12">
        {events.map((event, index) => (
          <TimelineItem key={index} event={event} index={index} />
        ))}
      </div>
    </div>
  );
};

const TimelineItem = ({ event, index }: { event: TimelineEvent; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-6 md:pl-20"
    >
      {/* Timeline Dot */}
      <div className="absolute left-0 md:left-8 top-2 transform -translate-x-1/2">
        <div className={`w-4 h-4 rounded-full border-2 ${
          event.verified 
            ? 'bg-green-500 border-green-500' 
            : 'bg-orange-400 border-orange-400'
        }`} />
      </div>

      {/* Year Badge */}
      <div className="absolute left-6 md:left-24 top-0">
        <div className="inline-block px-3 py-1 bg-[#171717] text-[#F5C400] text-xs font-bold tracking-wider">
          {event.year}
        </div>
      </div>

      {/* Content Card */}
      <div className="mt-10 bg-white border border-[#E9E7E1] p-6 hover:border-[#F5C400] transition-colors">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-serif font-bold text-[#171717] pr-4">
            {event.title}
          </h3>
          {event.verified ? (
            <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
          ) : (
            <AlertCircle size={20} className="text-orange-500 flex-shrink-0" />
          )}
        </div>
        
        <p className="text-[#242424]/80 text-sm leading-relaxed mb-3">
          {event.description}
        </p>

        {!event.verified && (
          <p className="text-xs text-orange-600 italic font-medium">
            Awaiting verification
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default Timeline;
