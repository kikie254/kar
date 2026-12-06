import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import Hero from '../components/Hero';
import Timeline from '../components/Timeline';
import { publicRecordData } from '../data/publicRecord';

const PublicRecord = () => {
  return (
    <div className="bg-[#FAF9F5]">
      <Hero
        subtitle="Timeline"
        title="Public Record"
        description="Chronological documentation of education, professional experience, and public service activities."
      />

      {/* Notice Banner */}
      <NoticeBanner />

      {/* Timeline Section */}
      <TimelineSection />

      {/* Documentation Notes */}
      <DocumentationSection />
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
              <strong className="font-semibold">Documentation Status:</strong> This timeline presents 
              information from historical media reporting and available public sources. Items marked 
              with a green check are verified with cited sources. Items with an orange alert require 
              candidate confirmation. Specific dates for several entries are pending verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const TimelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="max-w-4xl">
            <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
              Professional History
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">
              Career Timeline
            </h2>
            <div className="w-16 h-1 bg-[#F5C400]" />
          </div>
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
    <section ref={ref} className="py-16 bg-white border-t border-[#E9E7E1]">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#171717] text-[#FAF9F5] p-8 md:p-12">
              <h3 className="text-2xl font-serif font-bold mb-6 text-[#F5C400]">
                Sources and Verification
              </h3>
              
              <div className="space-y-6 text-sm leading-relaxed">
                <div className="pb-6 border-b border-[#FAF9F5]/10">
                  <h4 className="font-semibold mb-2 text-[#FAF9F5]">Verified Information</h4>
                  <p className="text-[#FAF9F5]/80">
                    Details marked as verified are sourced from published media reports or publicly 
                    accessible third-party directories. Each verified entry includes source attribution.
                  </p>
                </div>

                <div className="pb-6 border-b border-[#FAF9F5]/10">
                  <h4 className="font-semibold mb-2 text-[#FAF9F5]">Pending Verification</h4>
                  <p className="text-[#FAF9F5]/80">
                    Information requiring confirmation includes specific dates, employer names, position 
                    titles, and department details that were described generally in historical reporting 
                    but lack specific documentation.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-[#FAF9F5]">Primary Source</h4>
                  <p className="text-[#FAF9F5]/80">
                    A June 2021 profile published by The Star newspaper provided the foundational 
                    information for several timeline entries, including educational credentials and 
                    general professional background.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PublicRecord;
