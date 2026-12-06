import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wheat, Heart, Construction, Droplets, GraduationCap, Users, Mountain, Scale, LucideIcon } from 'lucide-react';

interface PolicyCardProps {
  title: string;
  description: string;
  icon: string;
  status: 'pending' | 'published';
  onClick?: () => void;
  index: number;
}

const iconMap: Record<string, LucideIcon> = {
  Wheat,
  Heart,
  Construction,
  Droplets,
  GraduationCap,
  Users,
  Mountain,
  Scale,
};

const PolicyCard = ({ title, description, icon, status, onClick, index }: PolicyCardProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const IconComponent = iconMap[icon];

  return (
    <motion.button
      ref={ref}
      type="button"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      onClick={onClick}
      className="group w-full text-left bg-white border border-[#E9E7E1] hover:border-[#C6A34A] transition-all duration-300 p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A7A00]"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 bg-[#F5C400]/10 group-hover:bg-[#F5C400]/20 flex items-center justify-center transition-colors">
          {IconComponent && <IconComponent className="text-[#9A7A00]" size={24} />}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-serif font-bold text-[#171717] mb-2">{title}</h3>
          <p className="text-sm text-[#555] leading-relaxed mb-4">{description}</p>
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide bg-[#F1F0EC] text-[#555]">{status === 'published' ? 'Published' : 'Not yet published'}</span>
        </div>
      </div>
    </motion.button>
  );
};

export default PolicyCard;
