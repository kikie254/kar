import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { X, AlertCircle } from 'lucide-react';
import Hero from '../components/Hero';
import PolicyCard from '../components/PolicyCard';
import { policyData, PolicyArea } from '../data/policies';

const PolicyPositions = () => {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyArea | null>(null);

  return (
    <div className="bg-[#FAF9F5]">
      <Hero
        subtitle="Policy Framework"
        title="Policy Positions"
        description="Proposed content categories for candidate-approved policy statements and positions."
      />

      {/* Notice Banner */}
      <NoticeBanner />

      {/* Policy Grid */}
      <PolicyGrid setSelectedPolicy={setSelectedPolicy} />

      {/* Context Section */}
      <ContextSection />

      {/* Policy Modal */}
      {selectedPolicy && (
        <PolicyModal policy={selectedPolicy} onClose={() => setSelectedPolicy(null)} />
      )}
    </div>
  );
};

const NoticeBanner = () => {
  return (
    <div className="bg-orange-50 border-b border-orange-200">
      <div className="container-custom py-6">
        <div className="flex items-start space-x-3 max-w-4xl">
          <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[#171717] leading-relaxed">
              <strong className="font-semibold">Content Status:</strong> The policy categories below 
              represent proposed content areas for this website. No candidate-approved policy positions 
              have been published. These are suggested thematic categories, not confirmed policy 
              statements from Thomas Kipkoech Karamai.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PolicyGrid = ({ setSelectedPolicy }: any) => {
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
            Policy Framework
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">
            Proposed Categories
          </h2>
          <div className="w-16 h-1 bg-[#F5C400]" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
          {policyData.map((policy, index) => (
            <PolicyCard
              key={policy.id}
              title={policy.title}
              description={policy.description}
              icon={policy.icon}
              status={policy.status}
              index={index}
              onClick={() => setSelectedPolicy(policy)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ContextSection = () => {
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
            <div className="editorial-grid">
              <div className="col-span-12 md:col-span-4">
                <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
                  Important
                </p>
                <h3 className="text-2xl font-serif font-bold text-[#171717]">
                  About Policy Content
                </h3>
              </div>
              
              <div className="col-span-12 md:col-span-8">
                <div className="space-y-4 text-[#242424]/80 leading-relaxed">
                  <p>
                    This policy section demonstrates how substantive policy positions could be organized 
                    and presented on this website once candidate-approved content becomes available.
                  </p>
                  <p>
                    The categories shown—Agriculture, Healthcare, Infrastructure, Water, Education, 
                    Youth & Enterprise, Tourism & Sports, and Governance—are common policy areas 
                    relevant to county governance, but do not represent confirmed policy positions 
                    or campaign promises from Thomas Kipkoech Karamai.
                  </p>
                  <p>
                    When official policy content is provided and authorized, it will be published in 
                    these sections with proper attribution and context.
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

const PolicyModal = ({ policy, onClose }: { policy: PolicyArea; onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white max-w-2xl w-full max-h-[80vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#171717] p-6 flex items-center justify-between z-10">
          <h2 className="text-2xl font-serif font-bold text-[#FAF9F5]">
            {policy.title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X size={24} className="text-[#FAF9F5]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 text-xs font-semibold tracking-wide bg-orange-100 text-orange-700">
              {policy.status === 'published' ? 'Published' : 'Pending Approval'}
            </span>
          </div>

          <div className="space-y-6">
            <p className="text-[#242424]/80 leading-relaxed">
              {policy.description}
            </p>
            
            <div className="bg-orange-50 border-l-4 border-orange-400 p-6">
              <p className="text-sm text-[#242424]/80 leading-relaxed">
                {policy.content}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PolicyPositions;
