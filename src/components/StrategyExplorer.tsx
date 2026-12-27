import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Check, Clapperboard } from "lucide-react";
import shootGuidanceImg from "../assets/images/production_shoot_guidance_1798371256522.jpg";
import { STRATEGY_STEPS } from "../data/studioData";

export default function StrategyExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const activeStep = STRATEGY_STEPS[activeIndex];

  return (
    <section id="strategy" className="py-24 md:py-32 bg-off-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Intro Split: Editorial headline + studio direction photo */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-20 md:mb-24">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-medium text-muted mb-4">
                How We Bring Results
              </p>
              <h2 className="text-3xl md:text-5xl leading-[1.08] text-ink mb-6 max-w-xl">
                One connected system from market research to booked enquiries
              </h2>
              <p className="text-base md:text-lg text-grey leading-relaxed max-w-[60ch]">
                Most clinics treat content as random uploads. We run it like an
                operating system: analyzing competitors first, scripting every
                word for retention, setting up a teleprompter and guiding your
                shoot line by line, optimizing each platform for reach, and
                closing the loop with purposeful CTAs and Q&amp;A videos.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 pt-6 border-t border-ink/10">
              <div>
                <p className="font-display text-xl md:text-2xl font-bold text-ink tabular-nums">
                  8 Stages
                </p>
                <p className="text-sm text-grey mt-1">
                  Research through patient enquiry
                </p>
              </div>
              <div>
                <p className="font-display text-xl md:text-2xl font-bold text-ink">
                  Teleprompter
                </p>
                <p className="text-sm text-grey mt-1">
                  Line-by-line scripted delivery
                </p>
              </div>
              <div>
                <p className="font-display text-xl md:text-2xl font-bold text-ink">
                  4K Capture
                </p>
                <p className="text-sm text-grey mt-1">
                  Edited, posted &amp; managed
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[380px] rounded-2xl overflow-hidden bg-ink/5 border border-ink/8">
              {!imageError ? (
                <img
                  src={shootGuidanceImg}
                  alt="Creative director guiding a doctor through a scripted video shoot"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-soft-yellow to-off-white">
                  <Clapperboard size={36} className="text-ink/70 mb-3" />
                  <p className="font-display font-semibold text-ink">
                    Line-by-Line Shoot Direction
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                <p className="text-sm font-medium text-off-white">
                  On-camera direction · Hook delivery, tone, and framing guided line by line
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 8-Step Pipeline */}
        <div className="border-t border-ink/10 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="text-2xl md:text-3xl text-ink">
                Walk through the full execution pipeline
              </h3>
              <p className="text-sm md:text-base text-grey mt-2">
                Select any stage to see exactly what Forge Studios prepares and delivers.
              </p>
            </div>
            <p className="text-xs font-mono text-muted tabular-nums whitespace-nowrap shrink-0">
              Stage {activeStep.number} / 08
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Step List Selector */}
            <div
              role="tablist"
              aria-label="Strategy execution steps"
              className="lg:col-span-5 flex flex-col border-t border-ink/10"
            >
              {STRATEGY_STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`w-full text-left flex items-center justify-between gap-4 py-4 px-4 border-b border-ink/10 transition-colors cursor-pointer ${
                      isActive
                        ? "bg-ink text-off-white"
                        : "hover:bg-ink/[0.03] text-ink"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isActive ? "text-mango" : "text-muted"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span className="font-display text-base md:text-lg font-semibold truncate">
                        {step.shortTitle}
                      </span>
                    </div>
                    <span
                      className={`text-xs whitespace-nowrap shrink-0 ${
                        isActive ? "text-off-white/75" : "text-muted"
                      }`}
                    >
                      {step.phase}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Detail Surface */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-surface border border-ink/8 rounded-2xl p-8 md:p-10"
                >
                  <div className="flex items-center gap-2 text-xs text-muted mb-5">
                    <span className="font-mono tabular-nums text-ink font-medium">
                      {activeStep.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStep.phase}</span>
                  </div>

                  <h4 className="text-2xl md:text-3xl text-ink mb-4">
                    {activeStep.title}
                  </h4>
                  <p className="text-base text-grey leading-relaxed mb-8 max-w-[62ch]">
                    {activeStep.summary}
                  </p>

                  <div className="border-t border-ink/8 pt-6 mb-8">
                    <p className="text-xs font-semibold text-ink mb-4">
                      What we handle at this stage
                    </p>
                    <ul className="space-y-3.5">
                      {activeStep.whatWeDo.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm md:text-base text-grey"
                        >
                          <Check
                            size={18}
                            className="text-mango-deep shrink-0 mt-0.5"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-ink/8">
                    <div>
                      <p className="text-xs font-semibold text-muted mb-1">
                        Resulting output
                      </p>
                      <p className="text-sm md:text-base font-medium text-ink">
                        {activeStep.outcome}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev + 1) % STRATEGY_STEPS.length
                        )
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-mango-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Next stage
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
