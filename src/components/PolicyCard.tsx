import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import * as LucideIcons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface PolicyCardProps {
  title: string;
  description: string;
  icon: string;
  status: 'pending' | 'published';
  onClick?: () => void;
  index: number;
}

const PolicyCard = ({ title, description, icon, status, onClick, index }: PolicyCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const IconComponent = (LucideIcons as any)[icon] as LucideIcon;

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="group w-full text-left bg-white border border-[#E9E7E1] hover:border-[#F5C400] transition-all duration-300 p-6"
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-[#F5C400]/10 group-hover:bg-[#F5C400]/20 flex items-center justify-center transition-colors">
          {IconComponent && <IconComponent className="text-[#F5C400]" size={24} />}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-serif font-bold text-[#171717] mb-2 group-hover:text-[#F5C400] transition-colors">
            {title}
          </h3>
          <p className="text-sm text-[#242424]/70 leading-relaxed mb-3">
            {description}
          </p>
          <span
            className={`inline-block px-3 py-1 text-xs font-semibold tracking-wide ${
              status === 'published'
                ? 'bg-green-100 text-green-700'
                : 'bg-orange-100 text-orange-700'
            }`}
          >
            {status === 'published' ? 'Published' : 'Pending Approval'}
          </span>
        </div>
      </div>
    </motion.button>
  );
};

export default PolicyCard;
