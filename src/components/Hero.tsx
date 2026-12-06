import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  showScrollIndicator?: boolean;
  variant?: 'homepage' | 'inner';
}

const Hero = ({ title, subtitle, description, showScrollIndicator = false, variant = 'inner' }: HeroProps) => {
  if (variant === 'homepage') {
    return (
      <section className="relative bg-[#171717] overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F5C400]/10 to-transparent" />
        <div className="container-custom py-14 md:py-20 lg:py-24 relative z-10">
          <div className="editorial-grid items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="col-span-12 lg:col-span-7"
            >
              {subtitle && <p className="text-[#F5C400] text-xs md:text-sm font-semibold tracking-widest uppercase mb-4">{subtitle}</p>}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-[#FAF9F5] leading-[1.08] mb-6">{title}</h1>
              {description && <p className="text-base md:text-lg text-[#FAF9F5]/80 leading-relaxed max-w-2xl mb-8">{description}</p>}
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#introduction" className="inline-flex items-center justify-center px-6 py-3 bg-[#F5C400] text-[#171717] font-semibold text-sm tracking-wide hover:bg-[#e4b800] transition-colors">
                  Explore Profile <ArrowRight size={18} className="ml-2" />
                </a>
                <a href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-[#FAF9F5]/30 text-[#FAF9F5] font-semibold text-sm tracking-wide hover:border-[#F5C400] hover:text-[#F5C400] transition-colors">
                  Contact
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="col-span-12 lg:col-span-5 mt-10 lg:mt-0"
            >
              <div className="relative max-w-md mx-auto lg:ml-auto lg:mr-4">
                <div className="aspect-[4/5] max-h-[620px] overflow-hidden bg-[#242424]">
                  <img
                    src="/thomas-karamai-speaking-outdoors.jpg"
                    alt="Thomas Karamai speaking at an outdoor public event"
                    className="w-full h-full object-cover object-center"
                    width="928"
                    height="1392"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#F5C400]/50 -z-10" />
              </div>
            </motion.div>
          </div>
        </div>
        {showScrollIndicator && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center">
            <span className="text-[10px] text-[#FAF9F5]/50 mb-2 uppercase tracking-widest">Scroll</span>
            <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-px h-8 bg-gradient-to-b from-[#F5C400] to-transparent" />
          </motion.div>
        )}
      </section>
    );
  }

  return (
    <section className="bg-[#171717] border-b border-[#F5C400]/20">
      <div className="container-custom py-14 md:py-18">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-4xl">
          {subtitle && <p className="text-[#F5C400] text-xs font-semibold tracking-widest uppercase mb-4">{subtitle}</p>}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#FAF9F5] leading-tight mb-4">{title}</h1>
          {description && <p className="text-base md:text-lg text-[#FAF9F5]/70 leading-relaxed">{description}</p>}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
