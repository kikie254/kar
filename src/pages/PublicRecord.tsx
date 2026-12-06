import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Hero from '../components/Hero';
import Timeline from '../components/Timeline';
import { publicRecordData } from '../data/publicRecord';

const PublicRecord = () => (
  <div className="bg-[#FAF9F5]">
    <Hero subtitle="Historical timeline" title="Public Record" description="A chronological view of biographical and public references available in published sources." />
    <TimelineSection />
    <DocumentationSection />
  </div>
);

const TimelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-16 md:py-20">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.45 }} className="max-w-3xl mb-12">
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Career & public references</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Timeline</h2>
          <p className="text-sm text-[#555] leading-relaxed">Entries distinguish between information directly attributed to a dated media report and background details for which the available source gives limited specifics.</p>
          <div className="w-16 h-1 bg-[#F5C400] mt-5" />
        </motion.div>
        <Timeline events={publicRecordData} />
      </div>
    </section>
  );
};

const DocumentationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-14 md:py-16 bg-white border-t border-[#E9E7E1]">
      <div className="container-custom max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} transition={{ duration: 0.45 }} className="bg-[#171717] text-[#FAF9F5] p-7 md:p-10">
          <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">References</p>
          <h3 className="text-2xl font-serif font-bold mb-4">About this record</h3>
          <p className="text-sm text-[#FAF9F5]/75 leading-relaxed">The principal biographical reference currently available is a June 2021 profile published by The Star. Where that report does not provide dates, employer names or specific job titles, the timeline states this rather than estimating details.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default PublicRecord;
