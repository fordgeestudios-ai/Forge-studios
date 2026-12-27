import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { CONVERSION_TRACKS, type ConversionTrack } from "../data/studioData";

export default function ConversionSystem() {
  const [selectedId, setSelectedId] = useState<ConversionTrack["id"]>("cta");
  const activeTrack =
    CONVERSION_TRACKS.find((track) => track.id === selectedId) ??
    CONVERSION_TRACKS[0];

  return (
    <section id="conversion" className="py-24 md:py-32 bg-ink text-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-mango mb-4">
              Turning Reach Into Revenue
            </p>
            <h2 className="text-3xl md:text-5xl leading-[1.08] tracking-wide mb-5">
              Views do not grow a practice. Conversion systems do.
            </h2>
            <p className="text-base md:text-lg text-off-white/75 leading-relaxed max-w-[62ch]">
              Reach only opens the door. Our CTA scripts, Q&amp;A reels, and
              platform-specific distribution guide curious viewers step by step
              until they feel confident enough to enquire or book as a patient.
            </p>
          </div>

          {/* Interactive Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="Conversion systems"
            className="inline-flex items-center gap-1 p-1 bg-white/8 border border-white/10 rounded-xl self-start shrink-0"
          >
            {CONVERSION_TRACKS.map((track) => {
              const isActive = track.id === selectedId;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(track.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-mango text-ink font-semibold"
                      : "text-off-white/80 hover:text-off-white hover:bg-white/6"
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTrack.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch"
          >
            {/* Left: Concrete Tactics */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl md:text-3xl text-off-white mb-4">
                  {activeTrack.headline}
                </h3>
                <p className="text-base text-off-white/70 leading-relaxed mb-10 max-w-[60ch]">
                  {activeTrack.description}
                </p>

                <div className="border-t border-white/12">
                  {activeTrack.tactics.map((tactic, idx) => (
                    <div
                      key={tactic.title}
                      className="py-6 border-b border-white/12 grid sm:grid-cols-12 gap-4"
                    >
                      <div className="sm:col-span-5">
                        <p className="text-xs font-mono text-mango tabular-nums mb-1.5">
                          0{idx + 1}
                        </p>
                        <h4 className="text-lg font-semibold text-off-white">
                          {tactic.title}
                        </h4>
                      </div>
                      <div className="sm:col-span-7">
                        <p className="text-sm md:text-base text-off-white/75 leading-relaxed mb-2.5">
                          {tactic.detail}
                        </p>
                        <p className="text-sm text-mango/90 leading-relaxed">
                          Example: &ldquo;{tactic.example}&rdquo;
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Pathway Flow */}
            <div className="lg:col-span-5 bg-white/[0.04] border border-white/12 rounded-2xl p-8 md:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-off-white/60 mb-6">
                  How the viewer journey unfolds
                </p>

                <div className="space-y-2">
                  {activeTrack.pathway.map((node, idx) => (
                    <div key={node.step}>
                      <div className="py-4 px-5 rounded-xl bg-white/[0.04] border border-white/10 flex items-start justify-between gap-4">
                        <div>
                          <p className="text-base font-display font-semibold text-off-white">
                            {node.step}
                          </p>
                          <p className="text-sm text-off-white/70 mt-1">
                            {node.detail}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-mango tabular-nums shrink-0 pt-1">
                          0{idx + 1}
                        </span>
                      </div>
                      {idx < activeTrack.pathway.length - 1 && (
                        <div className="flex justify-center py-1.5 text-off-white/30">
                          <ArrowDown size={16} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-white/12 flex items-center justify-between gap-4">
                <p className="text-sm text-off-white/75">
                  Want this built for your brand or clinic?
                </p>
                <a
                  href="#enquiry"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("enquiry")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-mango hover:text-soft-yellow transition-colors whitespace-nowrap shrink-0"
                >
                  Plan your funnel
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
