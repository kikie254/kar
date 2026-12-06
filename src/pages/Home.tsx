import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Calendar, Award } from 'lucide-react';
import Hero from '../components/Hero';
import { candidateData } from '../data/candidate';

const Home = () => {
  return (
    <div className="bg-[#FAF9F5]">
      {/* Custom Homepage Hero */}
      <Hero
        variant="homepage"
        subtitle="Elgeyo Marakwet County"
        title="Thomas Kipkoech Karamai"
        description="Independent website concept presenting professional background and documented public record."
        showScrollIndicator
      />

      {/* Introduction Section - Editorial Split */}
      <IntroSection />

      {/* Featured Sections - Asymmetric Grid */}
      <FeaturedSections />

      {/* Professional Background - Side by Side */}
      <BackgroundSection />

      {/* Important Notice */}
      <NoticeSection />

      {/* Call to Action - Full Width */}
      <CTASection />
    </div>
  );
};

const IntroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="introduction" ref={ref} className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="editorial-grid">
          {/* Left: Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
            className="col-span-12 lg:col-span-3"
          >
            <div className="lg:sticky lg:top-24">
              <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-2">
                About
              </p>
              <h2 className="text-2xl font-serif font-bold text-[#171717]">
                Introduction
              </h2>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-12 lg:col-span-9"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-[#242424] leading-relaxed mb-6">
                {candidateData.introduction}
              </p>
              
              <div className="bg-[#E9E7E1] p-6 mt-8 border-l-4 border-[#F5C400]">
                <h3 className="text-base font-semibold text-[#171717] mb-3">Factual Context</h3>
                <p className="text-sm text-[#242424]/80 leading-relaxed">
                  A June 2021 profile by The Star newspaper identified Thomas Kipkoech Karamai 
                  as a gubernatorial aspirant in Elgeyo Marakwet County, with a degree in Economics 
                  from Strathmore University and experience in county government and senior accounts 
                  management roles.
                </p>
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

  return (
    <section ref={ref} className="py-16 md:py-24 bg-[#FAF9F5]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">
            Explore Sections
          </h2>
          <div className="w-16 h-1 bg-[#F5C400]" />
        </motion.div>

        {/* Asymmetric Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Large Feature - Biography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:row-span-2"
          >
            <Link
              to="/biography"
              className="group block h-full bg-white border border-[#E9E7E1] hover:border-[#F5C400] transition-all duration-300 overflow-hidden"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="w-12 h-12 bg-[#F5C400]/10 flex items-center justify-center mb-6 group-hover:bg-[#F5C400]/20 transition-colors">
                  <FileText className="text-[#F5C400]" size={24} />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#171717] mb-4 group-hover:text-[#F5C400] transition-colors">
                  Biography
                </h3>
                <p className="text-[#242424]/70 leading-relaxed mb-6 flex-grow">
                  Education, professional experience, and public service background with 
                  source verification status.
                </p>
                <div className="flex items-center text-sm font-medium text-[#F5C400]">
                  <span>Read More</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Small Feature - Public Record */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              to="/public-record"
              className="group block h-full bg-[#171717] border border-[#171717] hover:border-[#F5C400] transition-all duration-300"
            >
              <div className="p-6">
                <div className="w-10 h-10 bg-[#F5C400]/10 flex items-center justify-center mb-4">
                  <Calendar className="text-[#F5C400]" size={20} />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#FAF9F5] mb-3">
                  Public Record
                </h3>
                <p className="text-sm text-[#FAF9F5]/70 leading-relaxed mb-4">
                  Chronological timeline of documented professional activities.
                </p>
                <div className="flex items-center text-xs font-medium text-[#F5C400]">
                  <span>View Timeline</span>
                  <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Small Feature - Policy Positions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/policy-positions"
              className="group block h-full bg-white border border-[#E9E7E1] hover:border-[#F5C400] transition-all duration-300"
            >
              <div className="p-6">
                <div className="w-10 h-10 bg-[#F5C400]/10 flex items-center justify-center mb-4 group-hover:bg-[#F5C400]/20 transition-colors">
                  <Award className="text-[#F5C400]" size={20} />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#171717] mb-3 group-hover:text-[#F5C400] transition-colors">
                  Policy Positions
                </h3>
                <p className="text-sm text-[#242424]/70 leading-relaxed mb-4">
                  Proposed content categories for candidate-approved statements.
                </p>
                <div className="flex items-center text-xs font-medium text-[#F5C400]">
                  <span>Explore Areas</span>
                  <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const BackgroundSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-white">
      <div className="container-custom">
        <div className="editorial-grid items-start">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
            className="col-span-12 lg:col-span-7"
          >
            <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">
              Professional Background
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-6">
              Education & Experience
            </h2>
            <div className="space-y-6">
              <div className="border-l-2 border-[#F5C400] pl-6">
                <h3 className="text-lg font-semibold text-[#171717] mb-2">Education</h3>
                <p className="text-[#242424]/80 leading-relaxed">
                  Degree in Economics from Strathmore University, as reported by The Star in June 2021.
                </p>
              </div>
              <div className="border-l-2 border-[#E9E7E1] pl-6">
                <h3 className="text-lg font-semibold text-[#171717] mb-2">Professional Experience</h3>
                <p className="text-[#242424]/80 leading-relaxed">
                  Historical reporting described experience in senior accounts management roles in both 
                  public and private sector companies. Specific details require confirmation.
                </p>
              </div>
              <div className="border-l-2 border-[#E9E7E1] pl-6">
                <h3 className="text-lg font-semibold text-[#171717] mb-2">Public Service</h3>
                <p className="text-[#242424]/80 leading-relaxed">
                  Previous reports referenced county government experience. Specific positions and dates 
                  require verification.
                </p>
              </div>
            </div>
            <Link
              to="/biography"
              className="inline-flex items-center mt-8 px-6 py-3 bg-[#171717] text-[#FAF9F5] font-semibold text-sm hover:bg-[#242424] transition-colors"
            >
              Full Biography
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>

          {/* Right: Stats/Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-12 lg:col-span-5"
          >
            <div className="bg-[#171717] p-8 text-[#FAF9F5]">
              <h3 className="text-xl font-serif font-bold mb-6 text-[#F5C400]">
                Quick Facts
              </h3>
              <div className="space-y-6">
                <div className="pb-6 border-b border-[#FAF9F5]/10">
                  <p className="text-xs text-[#FAF9F5]/50 uppercase tracking-wider mb-2">County</p>
                  <p className="text-lg font-semibold">Elgeyo Marakwet</p>
                </div>
                <div className="pb-6 border-b border-[#FAF9F5]/10">
                  <p className="text-xs text-[#FAF9F5]/50 uppercase tracking-wider mb-2">Education</p>
                  <p className="text-lg font-semibold">Economics, Strathmore University</p>
                </div>
                <div>
                  <p className="text-xs text-[#FAF9F5]/50 uppercase tracking-wider mb-2">Profile Status</p>
                  <p className="text-lg font-semibold">Gubernatorial Aspirant (2021)</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const NoticeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-12 bg-[#F5C400]/10 border-y border-[#F5C400]/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h3 className="text-lg font-semibold text-[#171717] mb-3">Important Notice</h3>
          <p className="text-[#242424]/80 leading-relaxed">
            {candidateData.disclaimer}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#171717] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5C400]/5 to-transparent" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-4">
            Get in Touch
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-[#FAF9F5] mb-6">
            Connect With Us
          </h2>
          <p className="text-lg text-[#FAF9F5]/80 leading-relaxed mb-8">
            For enquiries, collaboration, or more information about this demonstration concept.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-[#F5C400] text-[#171717] font-semibold text-sm tracking-wide hover:bg-[#F5C400]/90 transition-all duration-200 group"
          >
            Contact Information
            <ArrowRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
