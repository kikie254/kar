import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import Hero from '../components/Hero';
import PolicyCard from '../components/PolicyCard';
import { policyData, type PolicyArea } from '../data/policies';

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
            <p className="text-sm md:text-base text-[#555] leading-relaxed">These are county development themes for organising public information. They are not presented as approved personal pledges or detailed policy commitments. Each topic will be expanded when a sourced, authorised policy document is available.</p>
            <div className="w-16 h-1 bg-[#F5C400] mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl">
            {policyData.map((policy, index) => (
              <PolicyCard key={policy.id} title={policy.title} description={policy.description} icon={policy.icon} status={policy.status} index={index} onClick={() => setSelectedPolicy(policy)} />
            ))}
          </div>
        </div>
      </section>
      <AnimatePresence>{selectedPolicy && <PolicyModal policy={selectedPolicy} onClose={() => setSelectedPolicy(null)} />}</AnimatePresence>
    </div>
  );
};

const PolicyModal = ({ policy, onClose }: { policy: PolicyArea; onClose: () => void }) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);
  return (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose} role="presentation">
    <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="bg-white max-w-xl w-full shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="policy-dialog-title" tabIndex={-1}>
      <div className="bg-[#171717] p-6 flex items-center justify-between">
        <h2 id="policy-dialog-title" className="text-xl md:text-2xl font-serif font-bold text-[#FAF9F5]">{policy.title}</h2>
        <button type="button" onClick={onClose} className="p-2 text-[#FAF9F5] hover:text-[#F5C400]" aria-label="Close"><X size={22} /></button>
      </div>
      <div className="p-6 md:p-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wide bg-[#F1F0EC] text-[#555]">Information directory <ArrowUpRight size={13} /></span>
        <p className="text-[#555] leading-relaxed mt-5">{policy.description}</p>
        <p className="text-sm text-[#777] leading-relaxed mt-4">This category is included as a public-interest topic only. No personal policy position is implied by its inclusion.</p>
      </div>
    </motion.div>
  </motion.div>
  );
};

export default PolicyPositions;
