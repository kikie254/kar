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
        {/* Accent Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#F5C400]/10 to-transparent" />
        
        <div className="container-custom py-20 md:py-28 lg:py-36 relative z-10">
          <div className="editorial-grid items-center">
            {/* Left Content - 7 columns */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="col-span-12 lg:col-span-7"
            >
              {subtitle && (
                <p className="text-[#F5C400] text-xs md:text-sm font-semibold tracking-widest uppercase mb-4">
                  {subtitle}
                </p>
              )}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-[#FAF9F5] leading-[1.1] mb-6">
                {title}
              </h1>
              {description && (
                <p className="text-base md:text-lg text-[#FAF9F5]/80 leading-relaxed max-w-2xl mb-8">
                  {description}
                </p>
              )}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#introduction"
                  className="inline-flex items-center justify-center px-6 py-3 bg-[#F5C400] text-[#171717] font-semibold text-sm tracking-wide hover:bg-[#F5C400]/90 transition-all duration-200 group"
                >
                  Learn More
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 border border-[#FAF9F5]/20 text-[#FAF9F5] font-semibold text-sm tracking-wide hover:border-[#F5C400] hover:text-[#F5C400] transition-all duration-200"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>

            {/* Right Portrait Placeholder - 5 columns */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-12 lg:col-span-5 mt-12 lg:mt-0"
            >
              <div className="relative">
                <div className="aspect-[3/4] bg-[#242424] border border-[#F5C400]/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#F5C400]/10 flex items-center justify-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#F5C400]/20" />
                    </div>
                    <p className="text-sm text-[#FAF9F5]/60 font-medium mb-1">Official Portrait</p>
                    <p className="text-xs text-[#FAF9F5]/40">Awaiting Photography</p>
                  </div>
                </div>
                {/* Accent Border */}
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#F5C400]/30 -z-10" />
              </div>
            </motion.div>
          </div>
        </div>

        {showScrollIndicator && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center">
              <span className="text-xs text-[#FAF9F5]/40 mb-2 uppercase tracking-widest">Scroll</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-px h-12 bg-gradient-to-b from-[#F5C400] to-transparent"
              />
            </div>
          </motion.div>
        )}
      </section>
    );
  }

  // Inner page hero - minimalist editorial style
  return (
    <section className="bg-[#171717] border-b border-[#F5C400]/20">
      <div className="container-custom py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          {subtitle && (
            <p className="text-[#F5C400] text-xs font-semibold tracking-widest uppercase mb-4">
              {subtitle}
            </p>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#FAF9F5] leading-tight mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-base md:text-lg text-[#FAF9F5]/70 leading-relaxed">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
