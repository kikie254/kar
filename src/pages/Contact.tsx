import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import Hero from '../components/Hero';

const Contact = () => (
  <div className="bg-[#FAF9F5]">
    <Hero subtitle="Get in touch" title="Contact" description="Contact information and enquiries." />
    <section className="py-16 md:py-24">
      <div className="container-custom max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Enquiries</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-5">Contact information</h2>
            <p className="text-[#555] leading-relaxed">Official email and telephone details have not been provided for publication. This page will display the appropriate contact channels once confirmed.</p>
          </div>
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="lg:col-span-7 bg-white border border-[#E9E7E1] p-7 md:p-9">
            <h3 className="text-xl font-serif font-bold text-[#171717] mb-6">Contact details</h3>
            <div className="space-y-5">
              <ContactItem icon={Mail} label="Email" value="Not currently published" />
              <ContactItem icon={Phone} label="Telephone" value="Not currently published" />
              <ContactItem icon={MapPin} label="Area" value="Elgeyo Marakwet County, Kenya" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  </div>
);

const ContactItem = ({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) => (
  <div className="flex items-center gap-4 border-b border-[#E9E7E1] pb-5 last:border-0 last:pb-0">
    <div className="w-11 h-11 bg-[#F5C400]/10 flex items-center justify-center shrink-0"><Icon size={19} className="text-[#8A6B00]" /></div>
    <div>
      <p className="text-xs text-[#777] uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm font-medium text-[#242424]">{value}</p>
    </div>
  </div>
);

export default Contact;
