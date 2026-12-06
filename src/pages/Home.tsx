import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, FileText, Newspaper, Landmark } from 'lucide-react';
import Hero from '../components/Hero';
import { candidateData } from '../data/candidate';

const profileSections = [
  { to: '/biography', title: 'Biography', description: 'Education and professional background reported in published sources.', icon: FileText },
  { to: '/public-record', title: 'Public record', description: 'A dated record of publicly available references and statements.', icon: CalendarDays },
  { to: '/news', title: 'News & media', description: 'Published reporting and media references, with dates and source links.', icon: Newspaper },
];

export default function Home() {
  return (
    <div className="bg-[#FAF9F5]">
      <Hero variant="homepage" subtitle="Public profile · Elgeyo Marakwet" title="Thomas Kipkoech Karamai" description="Biographical information, public references and published material in one place." showScrollIndicator />
      <section id="introduction" className="bg-white py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-[0.18em] uppercase mb-3">Profile overview</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] leading-tight">About Thomas Karamai</h2>
            <div className="w-14 h-1 bg-[#F5C400] mt-5" />
          </div>
          <div className="lg:col-span-8">
            <p className="text-lg md:text-xl text-[#333] leading-relaxed">{candidateData.introduction}</p>
            <div className="grid sm:grid-cols-2 gap-6 mt-9">
              <div className="border-l-2 border-[#C6A34A] pl-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B00] mb-2">Education reported in 2021</p>
                <p className="text-sm text-[#555] leading-relaxed">The Star reported a degree in Economics from Strathmore University. This detail is attributed to that historical article.</p>
              </div>
              <div className="border-l-2 border-[#E9E7E1] pl-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B00] mb-2">Public references</p>
                <p className="text-sm text-[#555] leading-relaxed">The site distinguishes dated media reports from independently verified records and current statements.</p>
              </div>
            </div>
            <Link to="/biography" className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-[#171717] hover:text-[#8A6B00]">View biographical details <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-xs text-[#9A7A00] font-semibold tracking-[0.18em] uppercase mb-3">Explore</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717]">Profile & public information</h2>
            </div>
            <p className="text-sm text-[#666] max-w-md leading-relaxed">Browse the available material by subject. Each section identifies the nature and date of its sources.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {profileSections.map((item, index) => {
              const Icon = item.icon;
              return <motion.div key={item.to} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.06 }}>
                <Link to={item.to} className="group flex flex-col h-full min-h-64 bg-white border border-[#E9E7E1] p-7 hover:border-[#C6A34A] transition-colors">
                  <Icon size={23} className="text-[#9A7A00] mb-9" />
                  <h3 className="text-xl font-serif font-bold text-[#171717] mb-3">{item.title}</h3>
                  <p className="text-sm text-[#5B5B5B] leading-relaxed mb-8">{item.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#8A6B00]">Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              </motion.div>;
            })}
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-[#E9E7E1] py-12 md:py-16">
        <div className="container-custom flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs text-[#9A7A00] font-semibold tracking-[0.18em] uppercase mb-3">Additional resources</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#171717] mb-3">County governance reference library</h2>
            <p className="text-sm text-[#5B5B5B] leading-relaxed">A separate collection of historical Elgeyo Marakwet governance material, including public participation and accountability frameworks. It is not presented as a personal policy document.</p>
          </div>
          <Link to="/governance" className="shrink-0 inline-flex items-center gap-3 px-5 py-3 bg-[#171717] text-white text-sm font-semibold hover:bg-[#333] transition-colors">Browse reference library <Landmark size={17} /></Link>
        </div>
      </section>

      <section className="bg-[#171717] py-12 md:py-16">
        <div className="container-custom flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-xs text-[#F5C400] font-semibold tracking-[0.18em] uppercase mb-2">Contact</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#FAF9F5]">Share a correction or source</h2>
            <p className="text-sm text-white/65 mt-2">Use the contact page to submit information for review.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#F5C400] text-[#171717] text-sm font-semibold hover:bg-[#E4B800] transition-colors">Contact <ArrowRight size={17} /></Link>
        </div>
      </section>
    </div>
  );
}
