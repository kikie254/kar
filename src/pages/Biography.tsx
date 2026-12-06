import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import Hero from '../components/Hero';
import { biographyData } from '../data/biography';

const Biography = () => {
  return (
    <div className="bg-[#FAF9F5]">
      <Hero
        subtitle="About"
        title="Biography"
        description="Education, professional experience, and public service background."
      />

      {/* Notice Banner */}
      <NoticeBanner />

      {/* Biography Content - Editorial Layout */}
      <BiographyContent />

      {/* Sources Section */}
      <SourcesSection />
    </div>
  );
};

const NoticeBanner = () => {
  return (
    <div className="bg-[#F5C400]/10 border-b border-[#F5C400]/20">
      <div className="container-custom py-6">
        <div className="flex items-start space-x-3 max-w-4xl">
          <AlertCircle size={20} className="text-[#F5C400] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[#171717] leading-relaxed">
              <strong className="font-semibold">Verification Status:</strong> This biography section 
              contains information from historical media reporting. Items marked with a green check are 
              verified with cited sources. Items marked with an orange alert require candidate confirmation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const BiographyContent = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          {biographyData.map((section, index) => (
            <BiographySection key={index} section={section} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

const BiographySection = ({ section, index, isInView }: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="mb-12 last:mb-0"
    >
      <div className="editorial-grid items-start">
        {/* Left: Title and Status */}
        <div className="col-span-12 md:col-span-4 mb-4 md:mb-0">
          <div className="md:sticky md:top-24">
            <h3 className="text-xl font-serif font-bold text-[#171717] mb-3">
              {section.title}
            </h3>
            {section.verified ? (
              <div className="inline-flex items-center space-x-2 text-sm">
                <CheckCircle size={16} className="text-green-600" />
                <span className="text-green-600 font-medium">Verified</span>
              </div>
            ) : (
              <div className="inline-flex items-center space-x-2 text-sm">
                <AlertCircle size={16} className="text-orange-500" />
                <span className="text-orange-500 font-medium">Pending Confirmation</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Content */}
        <div className="col-span-12 md:col-span-8">
          <div className={`p-6 ${section.verified ? 'bg-white border border-[#E9E7E1]' : 'bg-orange-50 border border-orange-200'}`}>
            <p className="text-[#242424] leading-relaxed mb-4">
              {section.content}
            </p>

            {section.source && (
              <div className="pt-4 border-t border-[#E9E7E1] mt-4">
                <p className="text-xs text-[#242424]/60 font-medium">
                  Source: {section.source}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SourcesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const sources = [
    {
      name: 'The Star',
      date: 'June 2021',
      description: 'Media profile identifying Thomas Kipkoech Karamai as a gubernatorial aspirant with educational and professional background details.',
      url: 'https://www.the-star.co.ke/'
    },
    {
      name: 'My Leader Kenya',
      date: 'Third-party listing',
      description: 'Aspirant directory entry.',
      url: 'https://myleader.co.ke/'
    }
  ];

  return (
    <section ref={ref} className="py-16 bg-white border-t border-[#E9E7E1]">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-12">
              <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
                References
              </p>
              <h2 className="text-3xl font-serif font-bold text-[#171717] mb-4">
                Information Sources
              </h2>
              <div className="w-16 h-1 bg-[#F5C400]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sources.map((source, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                  className="bg-[#FAF9F5] border border-[#E9E7E1] p-6 hover:border-[#F5C400] transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-[#171717]">{source.name}</h4>
                    <span className="text-xs text-[#242424]/60">{source.date}</span>
                  </div>
                  <p className="text-sm text-[#242424]/80 leading-relaxed mb-4">
                    {source.description}
                  </p>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-[#F5C400] hover:text-[#C6A34A] transition-colors"
                  >
                    Visit source
                    <ExternalLink size={14} className="ml-2" />
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Biography;
