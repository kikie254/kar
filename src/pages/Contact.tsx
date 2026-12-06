import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';

const Contact = () => (
  <div className="bg-[#FAF9F5]">
    <Hero subtitle="Get in touch" title="Contact" description="Contact information and enquiries relating to this public profile." />
    <section className="py-16 md:py-24">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-[0.18em] uppercase mb-4">Enquiries</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] leading-tight mb-6">A clear channel for every conversation.</h2>
            <p className="text-[#555] leading-relaxed">For accurate communication, this page will only publish contact channels that have been supplied and confirmed for public use. No personal telephone number, email address or social account has been added without verification.</p>
            <div className="mt-9 flex items-start gap-4 border-t border-[#E5E1D8] pt-6">
              <div className="w-10 h-10 bg-[#F5C400]/15 flex items-center justify-center shrink-0"><ShieldCheck size={19} className="text-[#806300]" /></div>
              <div><h3 className="text-sm font-semibold text-[#171717] mb-1">Verified contact details</h3><p className="text-sm text-[#666] leading-relaxed">Official channels will appear here once confirmed for publication.</p></div>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="lg:col-span-7">
            <div className="bg-[#171717] text-white p-7 md:p-10">
              <p className="text-xs uppercase tracking-[0.18em] text-[#F5C400] font-semibold mb-3">Contact directory</p>
              <h3 className="text-2xl font-serif font-bold mb-8">Public contact channels</h3>
              <div className="divide-y divide-white/10">
                <ContactItem icon={<Mail size={19} />} label="Email" value="Not published" />
                <ContactItem icon={<Phone size={19} />} label="Telephone" value="Not published" />
                <ContactItem icon={<MessageCircle size={19} />} label="WhatsApp" value="Not published" />
                <ContactItem icon={<MapPin size={19} />} label="County" value="Elgeyo Marakwet, Kenya" />
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                <p className="text-xs text-white/55">No unverified contact links are displayed.</p>
                <ArrowUpRight size={18} className="text-[#F5C400] shrink-0" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

const ContactItem = ({ icon, label, value }: { icon: ReactNode; label: string; value: string }) => (
  <div className="flex items-center gap-4 py-5">
    <div className="w-11 h-11 bg-white/5 flex items-center justify-center shrink-0 text-[#F5C400]">{icon}</div>
    <div><p className="text-[11px] text-white/50 uppercase tracking-[0.16em] mb-1">{label}</p><p className="text-sm font-medium text-white">{value}</p></div>
  </div>
);

export default Contact;
