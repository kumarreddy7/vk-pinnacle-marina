import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
  Phone,
  Compass,
  Building2,
  Play,
  Map,
  Route,
  Trees,
  Landmark,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PROJECTS } from '../data/projects';
import { GALLERY_ITEMS, SITE_VIDEOS, VideoItem } from '../data/gallery';
import { TESTIMONIALS } from '../data/testimonials';
import { ProjectCard } from '../components/ProjectCard';
import { Lightbox } from '../components/Lightbox';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { useEnquiry } from '../context/EnquiryContext';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { Carousel3D } from '../components/Carousel3D';
import { Marina3DExplorer } from '../components/Marina3DExplorer';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const FEATURE_CHAPTERS = [
  {
    id: 'roads',
    label: 'BT Roads & Tracks',
    eyebrow: 'Infrastructure',
    title: '40 ft Main & 30 ft Internal BT Roads.',
    description:
      'Engineered with walking track on both sides, underground drainage, and solar LED street lighting across every avenue.',
    image: './images/site-real-4.jpg',
    stat: '52 ft ROW',
    statLabel: 'Main Avenue Right of Way',
  },
  {
    id: 'park',
    label: 'Park & Fitness',
    eyebrow: 'Open Spaces',
    title: 'Ac. 0.39.5 Cts of Landscaped Greenery.',
    description:
      'A dedicated community park featuring landscaped lawns, outdoor gym & fitness zone, kids play area, and walking tracks.',
    image: './images/marina-3d-aerial.jpg',
    stat: 'Ac. 0.39.5',
    statLabel: 'Dedicated Open Space Park',
  },
  {
    id: 'approvals',
    label: 'MUDA & Loans',
    eyebrow: 'Legal Clarity',
    title: 'MUDA Approved. Spot Registration.',
    description:
      'LP NO: 1101_0009_LP_MTM_2026 in R.S No. 120/2, Mekavanipalem Panchayat—with bank loan finance available from leading banks.',
    image: './images/marina-layout-plan.jpg',
    stat: '57 Plots',
    statLabel: '135.03 to 331.37 Sq. Yards',
  },
  {
    id: 'port',
    label: 'Port Corridor',
    eyebrow: 'Connectivity',
    title: '600 Metres from the 12-Lane Port Highway.',
    description:
      'Just 3 minutes (2 km) to Machilipatnam Port, 2 minutes to Engineering College, and 5 minutes to Medical College.',
    image: './images/site-real-3.jpg',
    stat: '600m',
    statLabel: 'To 12-Lane Port Highway',
  },
] as const;

const PROPERTY_CATEGORIES = [
  {
    title: 'Residential Plots (11–57)',
    subtitle: '47 MUDA-approved plots (151–331 Sq. Yards) with walking track on both sides',
    icon: Compass,
    image: './images/marina-3d-aerial.jpg',
    to: '/projects?category=Residential%20Plots',
  },
  {
    title: 'Commercial Plots (1–10)',
    subtitle: '10 highway-approach commercial plots (135–199 Sq. Yards)',
    icon: Building2,
    image: './images/project-commercial.jpg',
    to: '/projects?category=Commercial%20Properties',
  },
  {
    title: '57-Plot Master Layout',
    subtitle: 'Interactive survey plan in R.S No. 120/2, Mekavanipalem',
    icon: Map,
    image: './images/marina-layout-plan.jpg',
    to: '/projects/marina-by-vk-pinnacle',
  },
];

function VideoShowcaseCard({ vid }: { vid: VideoItem }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="bg-white rounded-[24px] overflow-hidden border border-stone-200/80 shadow-xs hover:shadow-xl transition-all duration-300">
      <div className="aspect-video bg-black relative">
        {isPlaying ? (
          <video
            src={vid.src}
            poster={vid.poster}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <img
              src={vid.poster}
              alt={vid.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <AnimatePresence>
              <motion.button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play ${vid.title}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group absolute inset-0 bg-gradient-to-t from-[#08231A]/75 via-[#08231A]/25 to-transparent flex flex-col items-center justify-center gap-3 cursor-pointer"
              >
                <motion.span
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                  className="relative flex items-center justify-center w-16 h-16 rounded-full bg-white/95 text-[#08231A] shadow-2xl ring-4 ring-white/30 transition-transform"
                >
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </motion.span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                  Watch Site Film
                </span>
              </motion.button>
            </AnimatePresence>
          </>
        )}
      </div>
      <div className="p-6 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#AD8253]">{vid.project}</span>
          <span className="bg-[#F5F5F7] text-[#0F3D2E] font-semibold px-2.5 py-0.5 rounded-full">
            {vid.tag}
          </span>
        </div>
        <h3 className="font-display text-lg font-bold text-[#0F3D2E]">{vid.title}</h3>
        <p className="text-sm text-stone-600">{vid.description}</p>
      </div>
    </div>
  );
}

const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HomePage() {
  useDocumentTitle(
    `${COMPANY_INFO.name} | MARINA — The Gateway to Coastal Growth`,
    'Explore MARINA by VK Pinnacle — MUDA Approved Residential & Commercial Layout (LP NO: 1101_0009_LP_MTM_2026) 600m from the 12-Lane Port Highway, Machilipatnam.'
  );

  const { openEnquiry } = useEnquiry();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeChapter, setActiveChapter] = useState<string>('roads');

  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroMediaScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroMediaY = useTransform(heroScroll, [0, 1], ['0px', '48px']);

  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 6);
  const lightboxImages = GALLERY_ITEMS.map((g) => ({
    src: g.image,
    title: g.title,
    subtitle: `${g.project} — ${g.caption}`,
  }));

  const currentChapter =
    FEATURE_CHAPTERS.find((c) => c.id === activeChapter) ?? FEATURE_CHAPTERS[0];

  return (
    <div className="bg-white text-[#1D1D1F]">
      {/* Apple-Style Product Sub-Bar */}
      <div className="bg-[#F5F5F7]/90 backdrop-blur-md border-b border-stone-200/80 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-bold text-sm text-[#0F3D2E]">MARINA</span>
            <span className="text-stone-400">|</span>
            <span className="text-stone-600 font-medium">LP NO: 1101_0009_LP_MTM_2026</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#bento-highlights" className="hidden sm:inline text-stone-600 hover:text-[#0F3D2E] font-medium">
              Highlights
            </a>
            <a href="#interactive-3d" className="hidden sm:inline text-stone-600 hover:text-[#0F3D2E] font-medium">
              3D Explorer
            </a>
            <a href="#distances" className="hidden sm:inline text-stone-600 hover:text-[#0F3D2E] font-medium">
              Connectivity
            </a>
            <button
              onClick={() => openEnquiry({ project: 'MARINA – Premium MUDA Approved Layout', mode: 'site-visit' })}
              className="bg-[#0F3D2E] hover:bg-[#16523E] text-white font-semibold px-3.5 py-1 rounded-full transition-colors cursor-pointer"
            >
              Book Site Visit
            </button>
          </div>
        </div>
      </div>

      {/* 1. Apple-Style Monumental Hero + Scroll-Zoom 3D Showcase */}
      <section ref={heroRef} className="pt-12 sm:pt-16 pb-16 bg-gradient-to-b from-white via-[#FAF8F5] to-[#F5F5F7] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: APPLE_EASE }}
            className="inline-flex items-center gap-2 bg-[#0F3D2E]/8 border border-[#0F3D2E]/15 text-[#0F3D2E] text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#AD8253]" />
            <span>MUDA Approved • LP NO: 1101_0009_LP_MTM_2026</span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: APPLE_EASE }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0F3D2E] leading-[1.06]"
          >
            The Gateway to{' '}
            <span className="bg-gradient-to-r from-[#0F3D2E] via-[#1E6B52] to-[#AD8253] bg-clip-text text-transparent">
              Coastal Growth.
            </span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: APPLE_EASE }}
            className="text-base sm:text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed font-normal"
          >
            Own a premium plot at <strong className="text-[#0F3D2E]">MARINA by VK Pinnacle</strong>
            —just <strong className="text-[#0F3D2E]">600 metres</strong> from the 12-Lane Port
            Highway in Machilipatnam. Spot registration &amp; bank loans available.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: APPLE_EASE }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            <Link
              to="/projects/marina-by-vk-pinnacle"
              className="inline-flex items-center gap-2 bg-[#0F3D2E] hover:bg-[#16523E] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>Explore 57 Plots</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => openEnquiry({ mode: 'site-visit' })}
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-[#0F3D2E] border border-stone-300 font-semibold text-sm px-7 py-3.5 rounded-full hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#AD8253]" />
              <span>Book a Site Visit</span>
            </button>
          </motion.div>

          {/* Apple-Style Scroll-Zoom Product Visual */}
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: heroMediaScale, y: heroMediaY }}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: APPLE_EASE }}
            className="pt-8 will-change-transform"
          >
            <Tilt3DCard maxTilt={5} className="rounded-[28px]">
              <div className="relative rounded-[28px] overflow-hidden shadow-2xl border border-stone-200/80 bg-[#08231A]">
                <img
                  src="./images/marina-3d-aerial.jpg"
                  alt="MARINA 3D Master Plan by VK Pinnacle"
                  className="w-full max-h-[540px] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08231A]/90 via-[#08231A]/40 to-transparent p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4 text-left text-white">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C69C6D] font-bold">
                      R.S No. 120/2 • Mekavanipalem Panchayat
                    </span>
                    <p className="font-display text-xl sm:text-2xl font-bold mt-1">
                      57 Plots • 40 ft &amp; 30 ft BT Roads • Ac. 0.39.5 Cts Park
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      ✓ Spot Registration
                    </span>
                    <span className="bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      ✓ Bank Loans
                    </span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </section>

      {/* 2. Animated Key Metrics Strip */}
      <section className="bg-[#08231A] text-white py-10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="text-center lg:text-left lg:border-l lg:border-white/15 lg:pl-6 first:border-l-0 first:pl-0">
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#C69C6D]">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs sm:text-sm text-stone-300 mt-1">{stat.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Apple-Style Bento Grid Highlights */}
      <section id="bento-highlights" className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
              Get to Know MARINA
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0F3D2E] tracking-tight">
              Thoughtfully Planned. Perfectly Connected.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Bento Card 1 */}
            <Reveal className="md:col-span-7">
              <Tilt3DCard maxTilt={5} className="rounded-[28px]">
                <div className="h-full bg-white rounded-[28px] overflow-hidden border border-stone-200/80 shadow-xs flex flex-col justify-between">
                  <div className="p-7 sm:p-9 space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#AD8253]">
                      <Route className="w-4 h-4" />
                      <span>Infrastructure</span>
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D2E]">
                      40 ft Main &amp; 30 ft Internal BT Roads with Walking Track on Both Sides.
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Every road is engineered with durable blacktop surfacing, underground drainage,
                      and solar LED street lights.
                    </p>
                  </div>
                  <img
                    src="./images/site-real-4.jpg"
                    alt="MARINA actual site road formation"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </Tilt3DCard>
            </Reveal>

            {/* Dark Bento Card 2 */}
            <Reveal delay={100} className="md:col-span-5">
              <Tilt3DCard maxTilt={6} className="rounded-[28px]">
                <div className="h-full bg-[#0F3D2E] text-white rounded-[28px] p-7 sm:p-9 flex flex-col justify-between shadow-lg">
                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C69C6D]">
                      <Landmark className="w-4 h-4" />
                      <span>Legal Assurance</span>
                    </span>
                    <div className="font-display text-5xl sm:text-6xl font-bold text-[#C69C6D]">
                      MUDA
                    </div>
                    <h3 className="font-display text-2xl font-bold">
                      LP NO: 1101_0009_LP_MTM_2026
                    </h3>
                    <p className="text-sm text-stone-200 leading-relaxed">
                      Approved layout in R.S No. 120/2, Mekavanipalem Panchayat, Chilakalapudi
                      Village with spot registration and bank loans from all leading banks.
                    </p>
                  </div>
                  <div className="pt-6 border-t border-white/15 grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-white/10 rounded-xl p-3">
                      <span className="text-stone-300 block">Residential (11–57)</span>
                      <span className="font-bold text-[#C69C6D]">151 – 331 Sq.Yds</span>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3">
                      <span className="text-stone-300 block">Commercial (1–10)</span>
                      <span className="font-bold text-[#C69C6D]">135 – 199 Sq.Yds</span>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>

            {/* Bento Card 3 */}
            <Reveal delay={120} className="md:col-span-5">
              <Tilt3DCard maxTilt={6} className="rounded-[28px]">
                <div className="h-full bg-white rounded-[28px] p-7 sm:p-9 border border-stone-200/80 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#AD8253]">
                      <Trees className="w-4 h-4" />
                      <span>Open Space Park</span>
                    </span>
                    <div className="font-display text-4xl sm:text-5xl font-bold text-[#0F3D2E]">
                      Ac. 0.39.5 Cts
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      Dedicated green park featuring landscaped lawns, outdoor gym &amp; fitness
                      zone, kids play area, and secured compound wall with 24x7 CCTV.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-[#0F3D2E]">
                    {['Grand Entrance Arch', 'Outdoor Gym Zone', 'Kids Play Area', '24x7 CCTV Security'].map(
                      (item) => (
                        <div key={item} className="flex items-center gap-1.5 bg-[#F5F5F7] px-3 py-2 rounded-xl">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B52] shrink-0" />
                          <span>{item}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>

            {/* Bento Card 4 */}
            <Reveal delay={160} className="md:col-span-7">
              <Tilt3DCard maxTilt={5} className="rounded-[28px]">
                <div className="h-full bg-white rounded-[28px] overflow-hidden border border-stone-200/80 flex flex-col sm:flex-row items-stretch">
                  <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#AD8253]">
                        <MapPin className="w-4 h-4" />
                        <span>Port Growth Zone</span>
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F3D2E]">
                        600 Metres to 12-Lane Port Highway.
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        Direct proximity to Machilipatnam Port (2 km), Engineering College (1 km),
                        and Medical College (3 km).
                      </p>
                    </div>
                    <Link
                      to="/projects/marina-by-vk-pinnacle"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D2E] hover:text-[#1E6B52]"
                    >
                      <span>View Full Survey Plan</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <img
                    src="./images/marina-layout-plan.jpg"
                    alt="MARINA 57-Plot Survey Layout Plan"
                    className="sm:w-64 h-56 sm:h-auto object-cover border-t sm:border-t-0 sm:border-l border-stone-100"
                  />
                </div>
              </Tilt3DCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Apple-Style Interactive Feature Chapter Switcher */}
      <section className="py-20 bg-white border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
              Closer Look
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E]">
              Built on Trust. Delivered with Pride.
            </h2>
          </Reveal>

          {/* Segmented Pill Selector */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1.5 bg-[#F5F5F7] p-1.5 rounded-full border border-stone-200">
              {FEATURE_CHAPTERS.map((chap) => {
                const active = chap.id === activeChapter;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => setActiveChapter(chap.id)}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-stone-600 hover:text-[#0F3D2E]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="apple-chapter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 bg-[#0F3D2E] rounded-full"
                      />
                    )}
                    <span className="relative z-10">{chap.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: APPLE_EASE }}
              className="bg-[#F5F5F7] rounded-[28px] overflow-hidden border border-stone-200/80 grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-5 p-8 sm:p-12 space-y-5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
                  {currentChapter.eyebrow}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] leading-tight">
                  {currentChapter.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">{currentChapter.description}</p>
                <div className="pt-2 border-t border-stone-200">
                  <div className="font-display text-3xl font-bold text-[#0F3D2E]">
                    {currentChapter.stat}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">{currentChapter.statLabel}</div>
                </div>
              </div>
              <div className="lg:col-span-7 h-72 sm:h-96 overflow-hidden">
                <img
                  src={currentChapter.image}
                  alt={currentChapter.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. Interactive Three.js 3D Township Build Sequence & Featured Projects */}
      <section id="interactive-3d" className="py-20 bg-[#FAF8F5] border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal>
            <Marina3DExplorer />
          </Reveal>

          <div>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
                  Available Offerings
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] mt-1">
                  Featured Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-[#0F3D2E] font-semibold text-sm px-5 py-2.5 rounded-full border border-stone-300 shrink-0 transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {featuredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 90}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>

          {/* Key Distances Strip */}
          <div id="distances">
            <Reveal className="bg-[#0F3D2E] text-white rounded-[28px] p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C69C6D]">
                  Location Advantage
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Key Distances from MARINA
                </h3>
              </div>
              <a
                href={COMPANY_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#C69C6D] hover:underline"
              >
                Open Site Location on Google Maps →
              </a>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { place: '12-Lane Port Highway', dist: '600 Metres' },
                { place: 'Engineering College', dist: '1 KM | 2 Min' },
                { place: 'Machilipatnam Port', dist: '2 KM | 3 Min' },
                { place: 'Medical College', dist: '3 KM | 5 Min' },
                { place: 'Machilipatnam', dist: '18 KM' },
                { place: 'Gudivada', dist: '40 KM | 45 Min' },
                { place: 'Gannavaram Airport', dist: '65 KM | 60 Min' },
                { place: 'Vijayawada', dist: '70 KM | 65 Min' },
              ].map((d) => (
                <div
                  key={d.place}
                  className="bg-white/10 rounded-2xl p-4 border border-white/10"
                >
                  <div className="text-xs text-stone-300">{d.place}</div>
                  <div className="text-sm font-bold text-[#C69C6D] mt-0.5">{d.dist}</div>
                </div>
              ))}
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Explore By Property Type */}
      <section className="py-20 bg-white border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
              Explore By Property Type
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] mt-1">
              Plots Tailored to Your Goals
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROPERTY_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <Reveal key={cat.title} delay={idx * 100}>
                  <Tilt3DCard maxTilt={7} className="rounded-[24px]">
                    <Link
                      to={cat.to}
                      className="group relative block rounded-[24px] overflow-hidden h-64 shadow-sm hover:shadow-2xl transition-all duration-300"
                    >
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#08231A]/95 via-[#08231A]/40 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 text-white">
                        <div className="w-9 h-9 rounded-lg bg-[#C69C6D] text-[#08231A] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display text-xl font-bold">{cat.title}</h3>
                        <p className="text-xs text-stone-200 mt-1">{cat.subtitle}</p>
                      </div>
                    </Link>
                  </Tilt3DCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Site Walkthrough Videos & 3D Coverflow Gallery */}
      <section className="py-20 bg-[#F5F5F7] border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
                Actual Site &amp; Corridor Footage
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] mt-1">
                Site Walkthrough &amp; Port Corridor Videos
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D2E] hover:text-[#1E6B52] group"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SITE_VIDEOS.map((vid, idx) => (
              <Reveal key={vid.id} delay={idx * 100}>
                <Tilt3DCard maxTilt={5} className="rounded-[24px]">
                  <VideoShowcaseCard vid={vid} />
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
                Interactive 3D Photo Gallery
              </span>
              <span className="text-xs text-stone-500">
                Click side cards to rotate • Center card to zoom
              </span>
            </div>
            <Carousel3D
              items={GALLERY_ITEMS}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section className="py-20 bg-white border-t border-stone-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#AD8253]">
                Customer Stories
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F3D2E] mt-1">
                Trusted by Families &amp; Investors
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D2E] hover:text-[#1E6B52] group"
            >
              <span>Read All Testimonials</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <Reveal key={t.id} delay={idx * 90}>
                <div className="h-full bg-[#F5F5F7] rounded-[24px] p-7 border border-stone-200/60 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[#C69C6D] mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed italic">“{t.quote}”</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-stone-200/70">
                    <div className="font-semibold text-sm text-[#0F3D2E]">{t.name}</div>
                    <div className="text-xs text-stone-500 mt-0.5">
                      {t.role} • {t.project}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Enquiry CTA Banner */}
      <section className="bg-[#0F3D2E] text-white py-20">
        <Reveal
          direction="scale"
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C69C6D]">
            Get in Touch
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Own Tomorrow’s Landmark Address Today.
          </h2>
          <p className="text-stone-200 max-w-2xl mx-auto">
            Share your requirements and our team will contact you with plot availability, MUDA
            approval records, and guided site-visit options.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              onClick={() => openEnquiry({ mode: 'enquiry' })}
              className="inline-flex items-center gap-2 bg-[#C69C6D] hover:bg-[#AD8253] text-[#08231A] font-bold text-sm px-6 py-3.5 rounded-full hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Enquire Now</span>
            </button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace('+', '')}?text=${encodeURIComponent(
                'Hello VK Pinnacle, I would like to enquire about MARINA plots.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm px-6 py-3.5 rounded-full hover:-translate-y-0.5 transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <button
              onClick={() => openEnquiry({ mode: 'site-visit' })}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-full hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#C69C6D]" />
              <span>Schedule a Site Visit</span>
            </button>
          </div>
        </Reveal>
      </section>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
