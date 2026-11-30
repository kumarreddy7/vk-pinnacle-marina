import { Eye, Target, CheckCircle2, CalendarCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { Reveal } from '../components/Reveal';
import { useEnquiry } from '../context/EnquiryContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    `About Us | ${COMPANY_INFO.shortName}`,
    'Learn about VK Pinnacle — our vision, mission, and core values in Machilipatnam.'
  );

  const { openEnquiry } = useEnquiry();

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Banner */}
      <section className="bg-[#0F3D2E] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C69C6D]">
              About {COMPANY_INFO.shortName}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
              A Mark of Trust. Delivered with Pride.
            </h1>
            <p className="text-stone-200 mt-4 max-w-3xl text-base sm:text-lg leading-relaxed">
              {COMPANY_INFO.name} is focused on creating MUDA-approved residential and commercial
              plot opportunities along Machilipatnam’s coastal growth corridor. From our flagship
              project MARINA (LP NO: 1101_0009_LP_MTM_2026) just 600 metres from the 12-Lane Port
              Highway, we provide clear documentation and guided site visits.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Story + Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <Reveal direction="right" className="lg:col-span-6">
          <img
            src="./images/marina-3d-aerial.jpg"
            alt="MARINA by VK Pinnacle Master Plan Aerial View"
            className="rounded-2xl shadow-lg w-full h-80 sm:h-96 object-cover"
          />
        </Reveal>
        <Reveal direction="left" delay={100} className="lg:col-span-6 space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
            Our Story & Commitment
          </span>
          <h2 className="font-display text-3xl font-bold text-[#0F3D2E]">
            Gateway to Coastal Growth in Machilipatnam
          </h2>
          <p className="text-stone-600 leading-relaxed">
            With the upcoming Machilipatnam Port expansion and 12-Lane Port Highway connectivity,
            VK Pinnacle brings thoughtfully planned layouts designed for both family living and
            long-term appreciation in R.S No. 120/2, Mekavanipalem Panchayat, Chilakalapudi Village.
          </p>
          <p className="text-stone-600 leading-relaxed">
            Every layout is backed by clear MUDA approvals, 40 ft & 30 ft BT roads with walking
            track on both sides, underground drainage, solar street lights, and a dedicated
            relationship team for spot registration and bank loan assistance.
          </p>
          <button
            onClick={() => openEnquiry({ mode: 'site-visit' })}
            className="inline-flex items-center gap-2 bg-[#0F3D2E] hover:bg-[#16523E] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-[#C69C6D]" />
            <span>Schedule a Site Visit</span>
          </button>
        </Reveal>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white border-y border-stone-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal delay={0}>
            <div className="h-full bg-[#FAF8F5] rounded-2xl p-8 border border-stone-200 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#0F3D2E] text-[#C69C6D] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F3D2E]">Our Vision</h2>
              <p className="text-stone-600 leading-relaxed">
                To create well-planned, legally clear property communities in Machilipatnam that
                support comfortable living and long-term coastal growth value.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full bg-[#FAF8F5] rounded-2xl p-8 border border-stone-200 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#0F3D2E] text-[#C69C6D] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F3D2E]">Our Mission</h2>
              <p className="text-stone-600 leading-relaxed">
                To deliver MUDA-approved layouts with transparent communication, spot registration,
                and dependable on-ground infrastructure.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
            Our Principles
          </span>
          <h2 className="font-display text-3xl font-bold text-[#0F3D2E] mt-1">Core Values</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_INFO.values.map((val, idx) => (
            <Reveal key={val.title} delay={idx * 80}>
              <div className="h-full bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-3">
                <CheckCircle2 className="w-6 h-6 text-[#1E6B52]" />
                <h3 className="font-display text-lg font-bold text-[#0F3D2E]">{val.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{val.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
