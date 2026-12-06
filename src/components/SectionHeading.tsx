import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  variant?: 'default' | 'underline' | 'minimal';
}

const SectionHeading = ({ title, subtitle, centered = false, variant = 'default' }: SectionHeadingProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className={centered ? 'text-center' : ''}
    >
      {subtitle && (
        <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-[#171717]">
        {title}
      </h2>
      {variant === 'underline' && (
        <div className={`mt-4 h-1 bg-[#F5C400] ${centered ? 'w-16 mx-auto' : 'w-16'}`} />
      )}
    </motion.div>
  );
};

export default SectionHeading;
