import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Calendar, Landmark, BookOpen } from 'lucide-react';
import Hero from '../components/Hero';
import { candidateData } from '../data/candidate';

const Home = () => (
  <div className="bg-[#FAF9F5]">
    <Hero
      variant="homepage"
      subtitle="Elgeyo Marakwet County"
      title="Thomas Kipkoech Karamai"
      description="An independent public-information concept presenting historical background, source references and county governance material."
      showScrollIndicator
    />
    <IntroSection />
    <FeaturedSections />
    <GovernanceFeature />
    <BackgroundSection />
    <NoticeSection />
    <CTASection />
  </div>
);

const IntroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section id="introduction" ref={ref} className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="editorial-grid">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }} transition={{ duration: 0.6 }} className="col-span-12 lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-2">Profile</p>
              <h2 className="text-2xl font-serif font-bold text-[#171717]">Introduction</h2>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.6, delay: 0.2 }} className="col-span-12 lg:col-span-9">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-[#242424] leading-relaxed mb-6">{candidateData.introduction}</p>
              <div className="bg-[#E9E7E1] p-6 mt-8 border-l-4 border-[#F5C400]">
                <h3 className="text-base font-semibold text-[#171717] mb-3">Historical public reference</h3>
                <p className="text-sm text-[#242424]/80 leading-relaxed">A June 2021 profile by The Star identified Thomas Kipkoech Karamai as a gubernatorial aspirant at that time and reported educational and professional background information. This historical report does not establish current candidacy, party affiliation or nomination status.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturedSections = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const cards = [
    { to: '/biography', title: 'Biography', description: 'Reported education and professional background, with verification status.', icon: FileText, dark: false },
    { to: '/public-record', title: 'Public Record', description: 'A dated record of information available in cited public sources.', icon: Calendar, dark: true },
    { to: '/policy-positions', title: 'Policy Documents', description: 'Publication status of policy material; no unapproved positions are attributed.', icon: BookOpen, dark: false },
  ];
  return (
    <section ref={ref} className="py-16 md:py-24 bg-[#FAF9F5]">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.6 }} className="mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Explore the information</h2>
          <div className="w-16 h-1 bg-[#F5C400]" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div key={card.to} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.05 }}>
                <Link to={card.to} className={`group flex flex-col h-full min-h-64 p-7 border transition-colors ${card.dark ? 'bg-[#171717] border-[#171717] text-[#FAF9F5] hover:border-[#F5C400]' : 'bg-white border-[#E9E7E1] text-[#171717] hover:border-[#C6A34A]'}`}>
                  <Icon size={24} className="text-[#B18B00] mb-8" />
                  <h3 className="text-xl font-serif font-bold mb-3">{card.title}</h3>
                  <p className={`text-sm leading-relaxed mb-7 ${card.dark ? 'text-white/70' : 'text-[#555]'}`}>{card.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#9A7A00]">Open section <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const GovernanceFeature = () => (
  <section className="py-16 md:py-20 bg-white border-y border-[#E9E7E1]">
    <div className="container-custom">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">County reference library</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Understand county governance</h2>
          <p className="text-[#555] leading-relaxed max-w-2xl">Explore a sourced summary of the county governance and Open Government Partnership mechanisms described in the supplied historical brief, including participatory budgeting, open contracting, citizen feedback and project monitoring.</p>
        </div>
        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <Link to="/governance" className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#171717] text-white font-semibold text-sm hover:bg-[#333] transition-colors">View governance reference <Landmark size={18} /></Link>
        </div>
      </div>
    </div>
  </section>
);

const BackgroundSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} className="py-16 md:py-24 bg-[#FAF9F5]">
      <div className="container-custom">
        <div className="editorial-grid items-start">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }} transition={{ duration: 0.6 }} className="col-span-12 lg:col-span-7">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">Reported background</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-6">Education & experience</h2>
            <div className="space-y-6">
              <div className="border-l-2 border-[#C6A34A] pl-6">
                <h3 className="text-lg font-semibold text-[#171717] mb-2">Education</h3>
                <p className="text-[#555] leading-relaxed">A degree in Economics from Strathmore University was reported by The Star in June 2021. Supporting documentation has not been supplied for this concept site.</p>
              </div>
              <div className="border-l-2 border-[#E9E7E1] pl-6">
                <h3 className="text-lg font-semibold text-[#171717] mb-2">Professional experience</h3>
                <p className="text-[#555] leading-relaxed">Historical reporting referred to senior accounts-management experience and county-government experience. Specific employers, titles, departments and dates remain unverified here.</p>
              </div>
            </div>
            <Link to="/biography" className="inline-flex items-center mt-8 px-6 py-3 bg-[#171717] text-white font-semibold text-sm hover:bg-[#333] transition-colors">Read biography <ArrowRight size={18} className="ml-2" /></Link>
          </motion.div>
          <motion.aside initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }} transition={{ duration: 0.6, delay: 0.15 }} className="col-span-12 lg:col-span-5">
            <div className="bg-[#171717] p-8 text-[#FAF9F5]">
              <h3 className="text-xl font-serif font-bold mb-6 text-[#F5C400]">Profile details</h3>
              <dl className="space-y-5">
                <div className="pb-5 border-b border-white/10"><dt className="text-xs text-white/50 uppercase tracking-wider mb-2">County</dt><dd className="text-lg font-semibold">Elgeyo Marakwet</dd></div>
                <div className="pb-5 border-b border-white/10"><dt className="text-xs text-white/50 uppercase tracking-wider mb-2">Reported education</dt><dd className="text-base font-semibold">Economics, Strathmore University</dd></div>
                <div><dt className="text-xs text-white/50 uppercase tracking-wider mb-2">Historical reference</dt><dd className="text-base font-semibold">Gubernatorial aspirant, 2021</dd></div>
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

const NoticeSection = () => (
  <section className="py-10 bg-[#E9E7E1]">
    <div className="container-custom max-w-5xl">
      <p className="text-sm text-[#555] leading-relaxed"><strong className="text-[#171717]">Editorial notice:</strong> This independent concept is not officially authorised. Historical media references are not evidence of current candidacy, party affiliation or nomination. All biography, photographs, contact details and policy documents require source and permission checks before official publication.</p>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-14 md:py-18 bg-[#171717]">
    <div className="container-custom flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-2">Corrections & enquiries</p>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#FAF9F5]">Have a source or correction?</h2>
        <p className="text-sm text-[#FAF9F5]/65 mt-2">Use the contact page to identify information that needs review.</p>
      </div>
      <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5C400] text-[#171717] font-semibold text-sm hover:bg-[#E4B800] transition-colors">Contact <ArrowRight size={17} /></Link>
    </div>
  </section>
);

export default Home;
