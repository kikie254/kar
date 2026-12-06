import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import Hero from '../components/Hero';
import NewsCard from '../components/NewsCard';
import { newsData } from '../data/news';

const gallery = [
  { src: '/thomas-karamai-speaking-outdoors.jpg', alt: 'Thomas Karamai speaking at an outdoor public event', caption: 'Outdoor public address' },
  { src: '/thomas-karamai-speaking-indoors.jpg', alt: 'Thomas Karamai speaking during an indoor gathering', caption: 'Indoor gathering' },
  { src: '/community-meeting-thomas-karamai.jpg', alt: 'A community meeting with Thomas Karamai addressing attendees', caption: 'Community meeting' },
  { src: '/karamai-campaign-community-vest.jpg', alt: 'A campaign-branded vest visible at a public gathering', caption: 'Campaign material at a public gathering' },
  { src: '/thomas-karamai-indoor-address.jpg', alt: 'Thomas Karamai speaking at an indoor event', caption: 'Indoor address' },
];

const News = () => (
  <div className="bg-[#FAF9F5]">
    <Hero subtitle="Updates" title="News & Media" description="Historical media coverage and photographs. Dates, event context and publication permissions should be confirmed before official use." />
    <NoticeBanner />
    <NewsSection />
    <MediaGallerySection />
  </div>
);

const NoticeBanner = () => (
  <div className="bg-[#F5C400]/10 border-b border-[#F5C400]/20">
    <div className="container-custom py-5">
      <div className="flex items-start gap-3 max-w-4xl">
        <AlertCircle size={19} className="text-[#8A6B00] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#171717] leading-relaxed"><strong>Editorial note:</strong> This page includes one historical media reference and photographs supplied for this website concept. No current campaign events, endorsements or policy announcements are implied.</p>
      </div>
    </div>
  </div>
);

const NewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-14 md:py-20">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.5 }} className="mb-10">
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Media archive</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Published Coverage</h2>
          <div className="w-16 h-1 bg-[#F5C400]" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
          {newsData.map((item, index) => <NewsCard key={item.id} title={item.title} excerpt={item.excerpt} date={item.date} category={item.category} isPlaceholder={item.isPlaceholder} source={item.source} sourceUrl={item.sourceUrl} index={index} />)}
        </div>
      </div>
    </section>
  );
};

const MediaGallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-14 md:py-20 bg-white border-t border-[#E9E7E1]">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.5 }} className="mb-10">
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Photography</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Photo Gallery</h2>
          <p className="text-sm text-[#555] max-w-2xl">Photographs provided for this website concept. Dates, locations, event descriptions and image rights remain subject to confirmation.</p>
          <div className="w-16 h-1 bg-[#F5C400] mt-4" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {gallery.map((photo, index) => (
            <motion.figure key={photo.src} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.45, delay: index * 0.05 }} className="group overflow-hidden bg-[#F1F0EC]">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={photo.src} alt={photo.alt} width="1200" height="900" loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
              </div>
              <figcaption className="px-4 py-3 text-xs tracking-wide text-[#555]">{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
