import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertCircle, Image as ImageIcon } from 'lucide-react';
import Hero from '../components/Hero';
import NewsCard from '../components/NewsCard';
import { newsData } from '../data/news';

const News = () => {
  return (
    <div className="bg-[#FAF9F5]">
      <Hero
        subtitle="Updates"
        title="News & Media"
        description="Public statements, media appearances, and community events."
      />

      {/* Notice Banner */}
      <NoticeBanner />

      {/* News Grid */}
      <NewsSection />

      {/* Media Gallery */}
      <MediaGallerySection />
    </div>
  );
};

const NoticeBanner = () => {
  return (
    <div className="bg-blue-50 border-b border-blue-200">
      <div className="container-custom py-6">
        <div className="flex items-start space-x-3 max-w-4xl">
          <AlertCircle size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[#171717] leading-relaxed">
              <strong className="font-semibold">Content Status:</strong> Items marked as "Placeholder" 
              are demonstrative content categories showing how news, statements, and events could be 
              published. Only items without the placeholder tag reference actual published media.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const NewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
            Latest
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">
            Recent Updates
          </h2>
          <div className="w-16 h-1 bg-[#F5C400]" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {newsData.map((item, index) => (
            <NewsCard
              key={item.id}
              title={item.title}
              excerpt={item.excerpt}
              date={item.date}
              category={item.category}
              isPlaceholder={item.isPlaceholder}
              source={item.source}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const MediaGallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 bg-white border-t border-[#E9E7E1]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
              Gallery
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">
              Photo Gallery
            </h2>
            <div className="w-16 h-1 bg-[#F5C400]" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="aspect-[4/3] bg-[#E9E7E1] border border-[#E9E7E1] flex items-center justify-center hover:border-[#F5C400] transition-colors"
              >
                <div className="text-center">
                  <ImageIcon size={32} className="text-[#242424]/30 mx-auto mb-2" />
                  <p className="text-xs text-[#242424]/50">Image {i}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-400 p-6 max-w-4xl">
            <p className="text-sm text-[#242424]/80 leading-relaxed">
              <strong className="font-semibold">Photography Note:</strong> No candidate-supplied 
              photographs have been provided. When official event photography, community engagement 
              images, and portrait photography become available, they will be displayed in this 
              gallery section.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default News;
