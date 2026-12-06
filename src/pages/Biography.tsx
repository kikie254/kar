import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import Hero from '../components/Hero';
import { biographyData } from '../data/biography';

const starArticle = 'https://www.the-star.co.ke/sports/football/2021-06-02-more-than-10-aspirants-jostle-to-succeed-tolgos-in-elgeyo-marakwet';

const Biography = () => (
  <div className="bg-[#FAF9F5]">
    <Hero subtitle="Profile" title="Biography" description="Education and professional background reported in public sources." />
    <BiographyContent />
    <SourcesSection />
  </div>
);

const BiographyContent = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-16 md:py-20">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-12">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Background</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717]">Education & professional experience</h2>
          </div>
          <div className="space-y-5">
            {biographyData.map((section, index) => (
              <motion.article key={section.title} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.45, delay: index * 0.08 }} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-8 bg-white border border-[#E9E7E1] p-6 md:p-8">
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#171717] mb-3">{section.title}</h3>
                  <div className={`inline-flex items-center gap-2 text-xs font-semibold ${section.verified ? 'text-[#476B45]' : 'text-[#8A6500]'}`}>
                    {section.verified ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
                    {section.verified ? 'Source cited' : 'Further detail unavailable'}
                  </div>
                </div>
                <div>
                  <p className="text-[#555] leading-relaxed">{section.content}</p>
                  {section.source && <p className="text-xs text-[#777] mt-4 pt-4 border-t border-[#E9E7E1]">Source: {section.source}</p>}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SourcesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-16 bg-white border-t border-[#E9E7E1]">
      <div className="container-custom max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.5 }}>
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">References</p>
          <h2 className="text-3xl font-serif font-bold text-[#171717] mb-7">Source material</h2>
          <a href={starArticle} target="_blank" rel="noopener noreferrer" className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#E9E7E1] p-6 hover:border-[#C6A34A] transition-colors">
            <div>
              <h3 className="font-semibold text-[#171717] group-hover:text-[#8A6B00]">The Star — Elgeyo Marakwet aspirants profile</h3>
              <p className="text-sm text-[#666] mt-1">Historical report · 2021</p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B5600]">Read source <ExternalLink size={15} /></span>
          </a>
          <p className="text-xs text-[#777] mt-5">The biography distinguishes between details directly reported in the cited article and experience described without specific dates or employer records.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Biography;
