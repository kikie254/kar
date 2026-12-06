import { motion } from 'framer-motion';
import {
  Landmark, Users, FileCheck2, MessageSquareText, ClipboardList,
  FileText, Scale, MapPin, BookOpen, ArrowRight, CheckCircle2
} from 'lucide-react';
import Hero from '../components/Hero';
import type { ReactNode } from 'react';

const pillars = [
  {
    number: '01',
    icon: Users,
    title: 'Participatory budgeting & citizen engagement',
    intro: 'The county action plan set out ways for residents to contribute more meaningfully to budget-making.',
    details: [
      'Design, develop and publish simplified, accessible budget templates.',
      'Enable residents to provide quality feedback during budget preparation.',
      'Institutionalise sector interest forums with direct citizen representation.'
    ]
  },
  {
    number: '02',
    icon: FileCheck2,
    title: 'Progressive open contracting',
    intro: 'The brief describes a commitment to progressively make project procurement and implementation records accessible for public scrutiny.',
    details: [
      'Bills of Quantities (BoQs) and tender advertisement documents.',
      'Bid submissions, evaluation analyses and contract award records.',
      'Executed contract agreements and technical progress documentation.',
      'Project completion certificates and official hand-over documents.'
    ]
  },
  {
    number: '03',
    icon: MessageSquareText,
    title: 'Institutionalising citizen feedback',
    intro: 'The source notes that feedback collection had historically been sporadic and ad hoc, and describes a reform direction towards coordinated processes.',
    details: [
      'Create clear channels for receiving public concerns.',
      'Coordinate the handling and tracking of citizen feedback.',
      'Strengthen the process for surfacing concerns and responding to residents.'
    ]
  },
  {
    number: '04',
    icon: ClipboardList,
    title: 'Project monitoring, evaluation & reporting',
    intro: 'The brief outlines a county monitoring and evaluation process linking field visits, quarterly reports and public scrutiny.',
    details: [
      'The County Monitoring and Evaluation Committee conducts project field visits.',
      'Operational data is compiled and analysed under the county M&E Plan.',
      'Quarterly reports are prepared and shared with the County Executive for review.',
      'Reports are submitted to the County Assembly for approval before publication.'
    ]
  }
];

const procurementRecords = [
  'Bills of Quantities and tender advertisements',
  'Bid submissions and evaluation analyses',
  'Contract award records',
  'Executed contract agreements',
  'Technical progress documentation',
  'Project completion certificates',
  'Official project hand-over documents'
];

const legalFramework = [
  ['Constitution of Kenya', '2010'],
  ['County Governments Act', '2010'],
  ['Public Finance Management Act', '2012'],
  ['Transition to Devolved Government Act', '2012'],
  ['Elgeyo Marakwet Equitable Development Act', '2015'],
  ['County Annual Development Plan', '2016/2017'],
  ['County OGP Action Plan', '2017–2017 action period; submitted November 2016']
];

const Governance = () => (
  <div className="bg-[#FAF9F5]">
    <Hero
      subtitle="County governance • County code 028"
      title="Open Government & Public Accountability"
      description="A detailed guide to the transparency, participation, contracting and project-monitoring mechanisms described in Elgeyo Marakwet County’s Open Government Partnership action plan."
    />

    <section className="bg-[#174D32] text-white">
      <div className="container-custom py-9 md:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-7">
          <Fact icon={<MapPin size={19} className="text-[#E7C34A] mt-1 shrink-0" />} label="County headquarters" value="Iten" />
          <Fact icon={<Landmark size={19} className="text-[#E7C34A] mt-1 shrink-0" />} label="County code" value="028" />
          <Fact icon={<ClipboardList size={19} className="text-[#E7C34A] mt-1 shrink-0" />} label="Action plan period" value="Jan–Dec 2017" />
          <Fact icon={<FileText size={19} className="text-[#E7C34A] mt-1 shrink-0" />} label="Submission" value="November 2016" />
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#987500] font-bold tracking-[0.18em] uppercase mb-3">01 / County profile</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] leading-tight">Devolution, people and place</h2>
            <div className="w-14 h-1 bg-[#D6AD20] mt-5" />
          </div>
          <div className="lg:col-span-7 space-y-5 text-sm md:text-base text-[#505050] leading-relaxed">
            <p>Elgeyo Marakwet is one of Kenya’s county governments established under the constitutional two-tier system created by the Constitution of Kenya, 2010. The county government commenced constitutional operations following the March 2013 General Elections.</p>
            <p>The supplied brief identifies the Keiyo and Marakwet as the county’s two main communities, alongside minority communities including the Sengwer and Cherangany. It describes settlement patterns across distinct ecological zones, including Sengwer communities in the Cherangany Hills, Embobut and Kabolot forests.</p>
            <p>Iten, the county headquarters, is described as the “Home of Champions”, recognised for its high altitude and favourable climate for athlete training. The brief identifies agriculture as a major livelihood, reporting that more than 80% of the population engaged in farming and related activities in the source context.</p>
            <p className="text-xs text-[#777]">The population and livelihood description is reproduced from the supplied synthesis and should not be treated as a current statistical estimate.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-white border-y border-[#E8E5DC]">
      <div className="container-custom max-w-6xl">
        <div className="max-w-3xl mb-11">
          <p className="text-xs text-[#987500] font-bold tracking-[0.18em] uppercase mb-3">02 / Open Government Partnership</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">Four commitments in the county brief</h2>
          <p className="text-[#606060] leading-relaxed">The OGP action plan described an approach to citizen oversight, co-creation and fiscal accountability. The four areas below summarise the mechanisms set out in the supplied document.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-[#FAF9F5] border border-[#E8E5DC] p-7 md:p-8"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold tracking-[0.18em] text-[#987500]">{item.number}</span>
                  <Icon size={24} strokeWidth={1.7} className="text-[#987500]" />
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-[#171717] mb-3">{item.title}</h3>
                <p className="text-sm text-[#555] leading-relaxed mb-5">{item.intro}</p>
                <ul className="space-y-3">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-sm text-[#4F4F4F] leading-relaxed">
                      <CheckCircle2 size={16} className="text-[#47764D] mt-0.5 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#987500] font-bold tracking-[0.18em] uppercase mb-3">03 / Public procurement</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-5">What open contracting makes visible</h2>
            <p className="text-sm text-[#555] leading-relaxed">The county brief identifies the following records as part of the information that should be made accessible to support informed public discussion and oversight of development expenditure.</p>
          </div>
          <div className="lg:col-span-7 bg-white border border-[#E8E5DC] p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <FileCheck2 size={22} className="text-[#987500]" />
              <h3 className="text-lg font-serif font-bold text-[#171717]">Project procurement record checklist</h3>
            </div>
            <div className="divide-y divide-[#EEECE6]">
              {procurementRecords.map((record, index) => (
                <div key={record} className="flex gap-4 py-3.5">
                  <span className="text-xs font-bold text-[#987500] tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-sm text-[#454545]">{record}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-[#171717] text-white">
      <div className="container-custom max-w-6xl">
        <div className="max-w-3xl mb-11">
          <p className="text-xs text-[#E7C34A] font-bold tracking-[0.18em] uppercase mb-3">04 / Monitoring & evaluation</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">How project reporting is described</h2>
          <p className="text-sm text-white/65 leading-relaxed">The supplied brief outlines a reporting chain intended to move from field-level information to review, approval and public access.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            ['01', 'Field visits', 'The County M&E Committee visits projects and compiles operational data.'],
            ['02', 'Analysis & reports', 'Data is analysed under the county M&E Plan and quarterly reports are drafted.'],
            ['03', 'Executive review', 'Quarterly reports are shared with the County Executive for review.'],
            ['04', 'Assembly & publication', 'Reports go to the County Assembly for approval before publication.']
          ].map((step, index) => (
            <div key={step[0]} className="relative border border-white/15 bg-white/[0.04] p-6">
              <span className="text-xs font-bold tracking-widest text-[#E7C34A]">{step[0]}</span>
              <h3 className="text-lg font-serif font-bold mt-4 mb-2">{step[1]}</h3>
              <p className="text-sm text-white/65 leading-relaxed">{step[2]}</p>
              {index < 3 && <ArrowRight size={17} className="hidden lg:block absolute -right-3 top-1/2 z-10 text-[#E7C34A]" />}
            </div>
          ))}
        </div>
        <div className="mt-8 border-l-2 border-[#E7C34A] pl-5 max-w-4xl">
          <p className="text-sm text-white/75 leading-relaxed">The brief also says county planning annexes catalogue ongoing, new and stalled projects by sector, with project titles, descriptions, objectives, targets, implementation timeframes and responsible implementing agencies.</p>
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-white">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs text-[#987500] font-bold tracking-[0.18em] uppercase mb-3">05 / Institutional references</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#171717] mb-4">People and institutions named in the brief</h2>
            <p className="text-sm text-[#555] leading-relaxed">These names and roles are reproduced as historical document references, not as confirmation of current appointments.</p>
          </div>
          <div className="lg:col-span-7 space-y-3">
            <Person name="John Maritim" role="Director, Economic Planning and Budget; identified as OGP Focal Point Person." />
            <Person name="Vincent Bartoo" role="Director of Public Communication." />
            <Person name="Ruth Kendagor" role="Independent Reporting Mechanism (IRM) Researcher." />
          </div>
        </div>
      </div>
    </section>

    <section className="py-16 bg-[#F1EFE8]">
      <div className="container-custom max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs text-[#987500] font-bold tracking-[0.18em] uppercase mb-3">06 / Legal & policy framework</p>
            <h2 className="text-3xl font-serif font-bold text-[#171717]">Referenced frameworks</h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {legalFramework.map(([name, year]) => (
              <div key={name} className="bg-white border border-[#E4E0D6] p-4 flex items-start gap-3">
                <Scale size={17} className="text-[#987500] mt-0.5 shrink-0" />
                <div><p className="text-sm font-semibold text-[#292929]">{name}</p><p className="text-xs text-[#777] mt-1">{year}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="py-14 md:py-16">
      <div className="container-custom max-w-5xl">
        <div className="bg-white border border-[#E8E5DC] p-7 md:p-9">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen size={21} className="text-[#987500]" />
            <h2 className="text-xl font-serif font-bold text-[#171717]">Source & interpretation</h2>
          </div>
          <p className="text-sm text-[#555] leading-relaxed">This page is based on the supplied two-page document, <em>Elgeyo Marakwet County: Open Government Partnership & Governance Overview</em>, County Governance & Devolution Synthesis, County Code 028. The document cites the County OGP Action Plan for January–December 2017 (submitted November 2016), the Constitution of Kenya (2010), county planning documents, and a 2025 Maarifa Centre / Council of Governors article by Bartoo, Kendagor and Gatabi.</p>
          <p className="text-xs text-[#777] mt-4 leading-relaxed">The OGP commitments are presented as historical county-government commitments described by the source. This page does not claim that every commitment was completed, remains active today, or represents the personal position of Thomas Kipkoech Karamai.</p>
        </div>
      </div>
    </section>
  </div>
);

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      {icon}
      <div><p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">{label}</p><p className="text-sm md:text-base font-semibold">{value}</p></div>
    </div>
  );
}

function Person({ name, role }: { name: string; role: string }) {
  return (
    <div className="bg-[#FAF9F5] border border-[#E8E5DC] p-5 md:p-6">
      <h3 className="text-base font-semibold text-[#171717]">{name}</h3>
      <p className="text-sm text-[#666] mt-1 leading-relaxed">{role}</p>
    </div>
  );
}

export default Governance;
