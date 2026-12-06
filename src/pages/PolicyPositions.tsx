import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import Hero from '../components/Hero';
import PolicyCard from '../components/PolicyCard';
import { policyData, PolicyArea } from '../data/policies';

const PolicyPositions = () => {
  const [selectedPolicy, setSelectedPolicy] = useState<PolicyArea | null>(null);
  return (
    <div className="bg-[#FAF9F5]">
      <Hero subtitle="County priorities" title="Policy Areas" description="Explore key areas of county development and public service." />
      <section className="py-14 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mb-10">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Focus areas</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Areas of public interest</h2>
            <p className="text-sm md:text-base text-[#555] leading-relaxed">Select an area to view its publication status. No detailed policy statement is currently published in this section.</p>
            <div className="w-16 h-1 bg-[#F5C400] mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
            {policyData.map((policy, index) => (
              <PolicyCard key={policy.id} title={policy.title} description={policy.description} icon={policy.icon} status={policy.status} index={index} onClick={() => setSelectedPolicy(policy)} />
            ))}
          </div>
        </div>
      </section>
      {selectedPolicy && <PolicyModal policy={selectedPolicy} onClose={() => setSelectedPolicy(null)} />}
    </div>
  );
};

const PolicyModal = ({ policy, onClose }: { policy: PolicyArea; onClose: () => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
    <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="bg-white max-w-xl w-full">
      <div className="bg-[#171717] p-6 flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-serif font-bold text-[#FAF9F5]">{policy.title}</h2>
        <button type="button" onClick={onClose} className="p-2 text-[#FAF9F5] hover:text-[#F5C400]" aria-label="Close"><X size={22} /></button>
      </div>
      <div className="p-6 md:p-8">
        <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide bg-[#F1F0EC] text-[#555]">Not yet published</span>
        <p className="text-[#555] leading-relaxed mt-5">{policy.description}</p>
        <p className="text-sm text-[#777] leading-relaxed mt-4">A detailed policy statement for this area has not been published here.</p>
      </div>
    </motion.div>
  </motion.div>
);

export default PolicyPositions;
