import { motion } from 'framer-motion';
import Hero from '../components/Hero';

const commitments = [
  {
    number: '01',
    title: 'Participatory budgeting',
    text: 'The governance brief describes simplified, accessible budget templates and sector forums intended to give residents a direct role in budget-making discussions.'
  },
  {
    number: '02',
    title: 'Open contracting',
    text: 'The brief identifies procurement and project records for public access, including bills of quantities, tender notices, bid evaluations, contract awards, executed agreements, progress records and completion certificates.'
  },
  {
    number: '03',
    title: 'Citizen feedback',
    text: 'The brief describes an objective of replacing sporadic feedback collection with coordinated processes for receiving, tracking and responding to public concerns.'
  },
  {
    number: '04',
    title: 'Project monitoring and reporting',
    text: 'The brief describes field monitoring, quarterly reporting and publication of information about ongoing, new and stalled projects, including targets, timelines and implementing agencies.'
  }
];

const Governance = () => (
  <div className="bg-[#FAF9F5]">
    <Hero
      subtitle="County reference"
      title="Governance & Public Accountability"
      description="A plain-language overview of governance mechanisms described in the Elgeyo Marakwet County Open Government Partnership brief."
    />

    <section className="border-b border-[#E9E7E1] bg-white">
      <div className="container-custom py-7 max-w-5xl">
        <p className="text-sm leading-relaxed text-[#242424]">
          <strong>Source and date matter.</strong> The supplied brief describes the county’s Open Government Partnership Action Plan for January–December 2017, submitted in November 2016. It is historical reference material, not confirmation that every commitment is currently active, completed or funded, and it is not a policy statement attributable to Thomas Kipkoech Karamai.
        </p>
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container-custom max-w-6xl">
        <div className="max-w-3xl mb-12">
          <p className="text-xs text-[#9A7A00] font-semibold tracking-widest uppercase mb-3">The governance framework</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Four areas documented in the brief</h2>
          <p className="text-[#555] leading-relaxed">These are county governance mechanisms described by the source document. The page presents them as reference information, not as promises, endorsements or a current implementation scorecard.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#D9D6CE] border border-[#D9D6CE]">
          {commitments.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="bg-white p-7 md:p-9"
            >
              <span className="text-xs font-semibold tracking-[0.18em] text-[#9A7A00]">{item.number}</span>
              <h3 className="text-xl md:text-2xl font-serif font-bold text-[#171717] mt-4 mb-3">{item.title}</h3>
              <p className="text-sm md:text-base text-[#555] leading-relaxed">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 bg-[#171717] text-[#FAF9F5]">
      <div className="container-custom max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="text-xs text-[#F5C400] font-semibold tracking-widest uppercase mb-3">County context</p>
          <h2 className="text-3xl font-serif font-bold">Institutional context</h2>
        </div>
        <div className="lg:col-span-8 space-y-5 text-sm md:text-base text-[#FAF9F5]/80 leading-relaxed">
          <p>The brief identifies Elgeyo Marakwet as County 028, with its headquarters at Iten. It describes agriculture as a major livelihood and identifies the Keiyo and Marakwet communities alongside minority communities including the Sengwer and Cherangany.</p>
          <p>It also references the Constitution of Kenya (2010), the County Governments Act (2010), the Public Finance Management Act (2012), the Transition to Devolved Government Act (2012), the county’s 2015 Equitable Development Act and its 2017–2018 planning documents.</p>
          <p className="text-xs text-[#FAF9F5]/55">The socio-economic descriptions and planning references are reproduced as historical context from the supplied brief. They should be checked against current official county publications before being used as current statistics or legal guidance.</p>
        </div>
      </div>
    </section>

    <section className="py-14">
      <div className="container-custom max-w-5xl">
        <div className="border border-[#E9E7E1] bg-white p-7 md:p-9">
          <h2 className="text-xl font-serif font-bold text-[#171717] mb-3">Source note</h2>
          <p className="text-sm text-[#555] leading-relaxed">Primary source used for this page: <em>Elgeyo Marakwet County: Open Government Partnership & Governance Overview</em>, County Governance & Devolution Synthesis, County Code 028, supplied as a two-page PDF. The brief cites the County Government’s OGP Action Plan (January–December 2017; submitted November 2016) and a 2025 Maarifa Centre / Council of Governors article by Bartoo, Kendagor and Gatabi.</p>
          <p className="text-xs text-[#777] mt-4">This summary is informational. It does not certify implementation, evaluate current county performance or attribute these commitments to any individual.</p>
        </div>
      </div>
    </section>
  </div>
);

export default Governance;
