import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Hero from '../components/Hero';
import NewsCard from '../components/NewsCard';
import { newsData } from '../data/news';

const gallery = [
  { src: '/thomas-karamai-speaking-outdoors.jpg', alt: 'Thomas Karamai speaking at an outdoor public event', caption: 'Outdoor public address' },
  { src: '/thomas-karamai-speaking-indoors.jpg', alt: 'Thomas Karamai speaking during an indoor gathering', caption: 'Indoor gathering' },
  { src: '/community-meeting-thomas-karamai.jpg', alt: 'Community meeting with Thomas Karamai addressing attendees', caption: 'Community meeting' },
  { src: '/karamai-campaign-community-vest.jpg', alt: 'Campaign-branded vest at a public gathering', caption: 'Public gathering' },
  { src: '/thomas-karamai-indoor-address.jpg', alt: 'Thomas Karamai speaking at an indoor event', caption: 'Indoor address' },
];

const News = () => (
  <div className="bg-[#FAF9F5]">
    <Hero subtitle="Media archive" title="News & Media" description="Selected historical coverage and photographs." />
    <NewsSection />
    <MediaGallerySection />
  </div>
);

const NewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const publishedItems = newsData.filter((item) => !item.isPlaceholder);
  return (
    <section ref={ref} className="py-14 md:py-20">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.5 }} className="mb-10">
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">From the press</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Published coverage</h2>
          <div className="w-16 h-1 bg-[#F5C400]" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
          {publishedItems.map((item, index) => <NewsCard key={item.id} title={item.title} excerpt={item.excerpt} date={item.date} category={item.category} isPlaceholder={false} source={item.source} sourceUrl={item.sourceUrl} index={index} />)}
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
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Photo gallery</h2>
          <p className="text-sm text-[#555] max-w-2xl">A selection of photographs associated with public appearances and gatherings.</p>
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
