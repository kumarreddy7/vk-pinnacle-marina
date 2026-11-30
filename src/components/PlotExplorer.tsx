import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Trees,
  Building2,
  Home,
  Route,
  Droplets,
  CheckCircle2,
  ArrowRight,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { useEnquiry } from '../context/EnquiryContext';
import { Tilt3DCard } from './Tilt3DCard';

type PlotFilter = 'all' | 'commercial' | 'residential';
type ExplorerView = 'iso' | 'grid' | '3d' | 'survey';
type PlotType = 'Commercial Frontage' | 'Residential';

interface PlotItem {
  plotNo: number;
  type: PlotType;
  sqYds: number;
  road: string;
}

const PLOT_EXTENTS: Record<number, number> = {
  1: 172.03, 2: 173.05, 3: 192.73, 4: 199.12, 5: 155.60,
  6: 151.48, 7: 147.37, 8: 143.25, 9: 139.14, 10: 135.03,
  11: 197.24, 12: 331.37,
  13: 190.55, 14: 190.55, 15: 190.55, 16: 190.55, 17: 190.55, 18: 190.55,
  19: 236.83, 20: 217.77, 21: 190.55, 22: 185.11, 23: 204.00,
  24: 210.00, 25: 240.00, 26: 261.00,
  27: 210.00, 28: 210.00, 29: 210.00, 30: 210.00, 31: 210.00, 32: 210.00, 33: 210.00,
  34: 214.87, 35: 181.87,
  36: 155.55, 37: 155.55, 38: 155.55, 39: 155.55, 40: 155.55, 41: 155.55, 42: 155.55,
  43: 193.33, 44: 177.77, 45: 155.55, 46: 151.11, 47: 210.16, 48: 269.44, 49: 234.41,
  50: 188.61, 51: 188.61, 52: 188.61, 53: 188.61, 54: 188.61, 55: 188.61, 56: 188.61,
  57: 264.02,
};

const ALL_PLOTS: PlotItem[] = Array.from({ length: 57 }, (_, index) => {
  const plotNo = index + 1;
  const isCommercial = plotNo <= 10;
  return {
    plotNo,
    type: isCommercial ? 'Commercial Frontage' : 'Residential',
    sqYds: PLOT_EXTENTS[plotNo],
    road: isCommercial
      ? '40 ft Main BT Road & Port Highway Approach'
      : plotNo <= 26
      ? '40 ft Main BT Road (52 ft ROW)'
      : '30 ft Internal BT Road (42 ft ROW)',
  };
});

const FILTER_TABS: { id: PlotFilter; label: string; count: number }[] = [
  { id: 'all', label: 'All Plots', count: 57 },
  { id: 'commercial', label: 'Commercial Frontage (1–10)', count: 10 },
  { id: 'residential', label: 'Residential (11–57)', count: 47 },
];

export function PlotExplorer() {
  const [filter, setFilter] = useState<PlotFilter>('all');
  const [viewMode, setViewMode] = useState<ExplorerView>('iso');
  const [isoTilt, setIsoTilt] = useState<number>(32);
  const [isoRotate, setIsoRotate] = useState<number>(-8);
  const [selectedPlotNo, setSelectedPlotNo] = useState<number>(1);
  const { openEnquiry } = useEnquiry();
  const shouldReduceMotion = useReducedMotion();

  const selectedPlot =
    ALL_PLOTS.find((p) => p.plotNo === selectedPlotNo) ?? ALL_PLOTS[0];

  const commercialPlots = ALL_PLOTS.filter((p) => p.type === 'Commercial Frontage');
  const residentialPlots = ALL_PLOTS.filter((p) => p.type === 'Residential');

  const showCommercial = filter === 'all' || filter === 'commercial';
  const showResidential = filter === 'all' || filter === 'residential';

  const handleFilterChange = (nextFilter: PlotFilter) => {
    setFilter(nextFilter);
    if (nextFilter === 'commercial' && selectedPlotNo > 10) {
      setSelectedPlotNo(1);
    } else if (nextFilter === 'residential' && selectedPlotNo <= 10) {
      setSelectedPlotNo(11);
    }
  };

  const renderPlotButton = (plot: PlotItem) => {
    const isCommercial = plot.type === 'Commercial Frontage';
    const isSelected = selectedPlotNo === plot.plotNo;

    return (
      <motion.button
        key={plot.plotNo}
        type="button"
        layout={!shouldReduceMotion}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.06, y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        onClick={() => setSelectedPlotNo(plot.plotNo)}
        aria-label={`Select Plot ${plot.plotNo} (${plot.type})`}
        className={`relative rounded-xl p-2.5 text-center border transition-all cursor-pointer select-none ${
          isSelected
            ? isCommercial
              ? 'bg-[#C69C6D] text-[#08231A] border-[#08231A] ring-2 ring-[#C69C6D]/50 shadow-md font-bold'
              : 'bg-[#0F3D2E] text-white border-[#C69C6D] ring-2 ring-[#0F3D2E]/35 shadow-md font-bold'
            : isCommercial
            ? 'bg-[#FAF3E8] hover:bg-[#F3E4CE] text-[#08231A] border-[#C69C6D]/50 font-semibold'
            : 'bg-[#F3F8F6] hover:bg-[#E6F0EC] text-[#0F3D2E] border-[#0F3D2E]/15 font-semibold'
        }`}
      >
        <span className="block text-[10px] uppercase tracking-wider opacity-70">
          {isCommercial ? 'COM' : 'RES'}
        </span>
        <span className="block text-sm sm:text-base leading-tight mt-0.5">
          #{plot.plotNo}
        </span>
        <span className="block text-[9px] opacity-75 mt-0.5">
          {plot.sqYds.toFixed(0)} Sq.Yds
        </span>
        {isSelected && (
          <span
            className={`absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full border-2 border-white ${
              isCommercial ? 'bg-[#08231A]' : 'bg-[#C69C6D]'
            }`}
          />
        )}
      </motion.button>
    );
  };

  return (
    <section
      id="plot-explorer"
      className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden"
    >
      {/* Header */}
      <div className="bg-[#0F3D2E] text-white p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C69C6D] mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>MUDA Approved • LP NO: 1101_0009_LP_MTM_2026</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              MARINA Interactive 57-Plot Master Plan
            </h2>
            <p className="text-sm text-stone-200 mt-1">
              Click any plot below to inspect road access, category, and book or enquire directly.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 bg-[#08231A]/70 p-1.5 rounded-xl border border-white/10">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#08231A]' : 'text-stone-200 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="plot-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#C69C6D] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">
                    {tab.label} ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Legend + View Switcher */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-200">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#FAF3E8] border border-[#C69C6D]" />
              Commercial Frontage (1–10)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#F3F8F6] border border-white/40" />
              Residential Plots (11–57)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#08231A]/70 p-1 rounded-lg border border-white/10">
            {(
              [
                { id: 'iso', label: '3D Isometric Map' },
                { id: 'grid', label: 'Flat Grid' },
                { id: '3d', label: '3D Aerial Render' },
                { id: 'survey', label: 'Survey Plan' },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setViewMode(v.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === v.id
                    ? 'bg-white text-[#0F3D2E]'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {viewMode !== 'grid' && viewMode !== 'iso' && (
        <div className="p-5 sm:p-8 bg-[#FAF8F5]">
          <Tilt3DCard maxTilt={5} className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-lg">
            <img
              src={viewMode === '3d' ? './images/marina-3d-aerial.jpg' : './images/marina-layout-plan.jpg'}
              alt={
                viewMode === '3d'
                  ? 'MARINA 3D Aerial Master Plan'
                  : 'MARINA Official MUDA Survey Layout Plan'
              }
              className="w-full max-h-[560px] object-contain bg-[#FAF8F5]"
            />
            <div className="p-4 bg-[#0F3D2E] text-white flex flex-wrap items-center justify-between gap-3 text-xs">
              <span>
                {viewMode === '3d'
                  ? 'MARINA 3D Aerial Render — 12-Lane Port Highway, 57 Plots & Open Space Park'
                  : 'Official Survey Layout in R.S No. 120/2, Mekavanipalem • Open Space: Ac. 0.39.5 Cts'}
              </span>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className="bg-[#C69C6D] text-[#08231A] font-bold px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Select Plot in Interactive Grid →
              </button>
            </div>
          </Tilt3DCard>
        </div>
      )}

      {/* Master Plan Visual Grid (2D Flat or 3D Isometric) */}
      <div
        className={`p-5 sm:p-8 bg-[#FAF8F5] space-y-6 ${
          viewMode !== 'grid' && viewMode !== 'iso' ? 'hidden' : ''
        }`}
      >
        {viewMode === 'iso' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs">
            <div className="text-xs font-semibold text-[#0F3D2E]">
              Interactive 3D Isometric Camera — Drag sliders to tilt & orbit the 57-plot layout
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <label className="flex items-center gap-2 text-stone-600">
                <span>Tilt ({isoTilt}°)</span>
                <input
                  type="range"
                  min={0}
                  max={52}
                  value={isoTilt}
                  onChange={(e) => setIsoTilt(Number(e.target.value))}
                  className="accent-[#0F3D2E] cursor-pointer"
                />
              </label>
              <label className="flex items-center gap-2 text-stone-600">
                <span>Orbit ({isoRotate}°)</span>
                <input
                  type="range"
                  min={-25}
                  max={25}
                  value={isoRotate}
                  onChange={(e) => setIsoRotate(Number(e.target.value))}
                  className="accent-[#0F3D2E] cursor-pointer"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setIsoTilt(32);
                  setIsoRotate(-8);
                }}
                className="px-2.5 py-1 rounded-md bg-[#E6F0EC] text-[#0F3D2E] font-semibold cursor-pointer"
              >
                Reset 3D
              </button>
            </div>
          </div>
        )}

        <div style={viewMode === 'iso' ? { perspective: 1500 } : undefined} className="overflow-hidden py-2">
          <motion.div
            animate={
              viewMode === 'iso' && !shouldReduceMotion
                ? { rotateX: isoTilt, rotateZ: isoRotate, scale: 0.94 }
                : { rotateX: 0, rotateZ: 0, scale: 1 }
            }
            transition={{ type: 'spring', stiffness: 140, damping: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className={`space-y-6 origin-center ${
              viewMode === 'iso'
                ? 'rounded-3xl p-4 sm:p-6 bg-white/80 border border-stone-300 shadow-2xl'
                : ''
            }`}
          >
        {/* 40 ft Main BT Road Indicator */}
        <div className="rounded-xl bg-stone-800 text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
            <Route className="w-4 h-4 text-[#C69C6D] shrink-0" />
            <span>40 ft (12.00 M) Main BT Road + Walking Track on Both Sides (52 ft ROW)</span>
          </div>
          <span className="text-[11px] uppercase tracking-wider text-[#C69C6D] font-semibold">
            600m to 12-Lane Port Highway
          </span>
        </div>

        {/* Commercial Frontage Zone (Plots 1–10) */}
        <AnimatePresence mode="popLayout">
          {showCommercial && (
            <motion.div
              key="commercial-zone"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl border border-[#C69C6D]/40 p-4 sm:p-5 shadow-xs"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#AD8253]" />
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#0F3D2E]">
                    Commercial Frontage Belt — Plots 1 to 10
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FAF3E8] text-[#AD8253] border border-[#C69C6D]/30">
                  10 Plots
                </span>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {commercialPlots.map(renderPlotButton)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 30 ft Internal BT Road Indicator */}
        {showCommercial && showResidential && (
          <div className="rounded-xl bg-stone-700 text-stone-100 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-medium">
            <div className="flex items-center gap-2">
              <Route className="w-4 h-4 text-[#C69C6D] shrink-0" />
              <span>30 ft (9.00 M) Internal BT Roads + Walking Track on Both Sides (42 ft ROW)</span>
            </div>
            <span className="text-stone-300">Underground Drainage & Solar LED Lighting</span>
          </div>
        )}

        {/* Residential Zone (Plots 11–57) + Park & Utility Areas */}
        <AnimatePresence mode="popLayout">
          {showResidential && (
            <motion.div
              key="residential-zone"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl border border-stone-200 p-4 sm:p-5 shadow-xs space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Home className="w-4 h-4 text-[#0F3D2E]" />
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#0F3D2E]">
                    Residential Enclave — Plots 11 to 57
                  </h3>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#E6F0EC] text-[#0F3D2E]">
                  47 Plots
                </span>
              </div>

              {/* Upper Residential Block (11–34) */}
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2">
                {residentialPlots.slice(0, 24).map(renderPlotButton)}
              </div>

              {/* Central Amenity Spine: Open Space Park + 30 ft Road + Utility Area */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-7 rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F3D2E] text-white flex items-center justify-center shrink-0">
                    <Trees className="w-5 h-5 text-[#C69C6D]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F3D2E]">
                      Open Space Park Area (Ac. 0.39.5 Cts)
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Landscaped Greenery, Outdoor Gym, Fitness Zone & Kids Play Area
                    </p>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl bg-stone-100 border border-stone-200 p-3.5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-stone-700 text-white flex items-center justify-center shrink-0">
                    <Droplets className="w-5 h-5 text-[#C69C6D]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-stone-800">
                      Utility Area
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Underground Drainage & Layout Utility Zone
                    </p>
                  </div>
                </div>
              </div>

              {/* Lower Residential Block (35–57) */}
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-2">
                {residentialPlots.slice(24).map(renderPlotButton)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

          </motion.div>
        </div>

        {/* Selected Plot Action Bar */}
        <motion.div
          key={selectedPlot.plotNo}
          initial={shouldReduceMotion ? false : { opacity: 0.6, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-[#0F3D2E] text-white rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#C69C6D] text-[#08231A]">
                Plot #{selectedPlot.plotNo}
              </span>
              <span className="text-xs font-semibold text-stone-200">
                {selectedPlot.type}
              </span>
            </div>
            <h4 className="font-display text-lg sm:text-xl font-bold">
              MARINA – Plot #{selectedPlot.plotNo} ({selectedPlot.sqYds.toFixed(2)} Sq. Yards •{' '}
              {(selectedPlot.sqYds * 9).toLocaleString(undefined, { maximumFractionDigits: 0 })} Sq. Ft)
            </h4>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-300">
              <span className="inline-flex items-center gap-1.5">
                <Route className="w-3.5 h-3.5 text-[#C69C6D]" />
                {selectedPlot.road}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#C69C6D]" />
                Vaastu Planned
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C69C6D]" />
                Spot Registration & Bank Loans
              </span>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            onClick={() =>
              openEnquiry({
                project: `MARINA – Plot #${selectedPlot.plotNo} (${selectedPlot.sqYds.toFixed(2)} Sq.Yds • ${selectedPlot.type})`,
                mode: 'enquiry',
              })
            }
            className="inline-flex items-center justify-center gap-2 bg-[#C69C6D] hover:bg-[#d4ae82] text-[#08231A] font-bold text-sm px-6 py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer shrink-0"
          >
            <span>Book / Enquire Plot #{selectedPlot.plotNo}</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
