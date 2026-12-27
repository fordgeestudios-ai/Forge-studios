/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, MessageCircle, Pause, Play, Video, Volume2, VolumeX } from "lucide-react";
import heroStrategyImg from "./assets/images/hero_content_strategy_1798371256521.jpg";
import Navbar from "./components/Navbar";
import StrategyExplorer from "./components/StrategyExplorer";
import ConversionSystem from "./components/ConversionSystem";
import OfferSection from "./components/OfferSection";
import WorkShowcase from "./components/WorkShowcase";
import EnquiryForm from "./components/EnquiryForm";
import PrivacyPolicy from "./components/PrivacyPolicy";
import { CONTACT_EMAIL, getWhatsAppUrl } from "./data/studioData";

const HERO_VIDEO_SRC =
  "/assets/aistudio/WhatsApp_Video_2026-12-24_at_21.34.57_d2b98e67.mp4";

const WHY_CONTENT_FAILS = [
  {
    index: "01",
    title: "No competitor benchmark",
    detail:
      "Posting topics blindly without studying what already wins attention and trust in your local market.",
  },
  {
    index: "02",
    title: "Unscripted, low-retention shoots",
    detail:
      "Turning the camera on without a sharp hook or line-by-line guidance leads to rambling clips people scroll past.",
  },
  {
    index: "03",
    title: "One file dumped everywhere",
    detail:
      "Skipping platform-specific covers, searchable captions, and pacing leaves organic reach sitting on the table.",
  },
  {
    index: "04",
    title: "No CTA or Q&A path",
    detail:
      "Viewers watch, nod, and leave—because nothing answers their doubts or directs them straight to an enquiry.",
  },
];

const OUTCOME_STRIP = [
  {
    label: "Competitor Research",
    detail: "Strategy built around real market gaps",
  },
  {
    label: "Line-by-Line Coaching",
    detail: "Scripted hooks and guided shoot delivery",
  },
  {
    label: "Platform Optimization",
    detail: "Native reach across Reels, Shorts & LinkedIn",
  },
  {
    label: "CTA & Q&A Funnels",
    detail: "Views converted into enquiries & patients",
  },
];

export default function App() {
  const [activePage, setActivePage] = useState<"home" | "privacy">(() =>
    typeof window !== "undefined" &&
    window.location.hash.startsWith("#privacy-policy")
      ? "privacy"
      : "home"
  );
  const [selectedOffer, setSelectedOffer] = useState(
    "Full Done-For-You Patient Enquiry System"
  );
  const [heroImgError, setHeroImgError] = useState(false);
  const [heroVideoError, setHeroVideoError] = useState(false);
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const toggleHeroMute = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    const nextMuted = !isHeroMuted;
    video.muted = nextMuted;
    setIsHeroMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
      setIsHeroPlaying(true);
    }
  };

  const toggleHeroPlayback = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsHeroPlaying(true);
    } else {
      video.pause();
      setIsHeroPlaying(false);
    }
  };

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash.startsWith("#privacy-policy")) {
        setActivePage("privacy");
        const sectionId = window.location.hash.split("/")[1];
        if (sectionId) {
          requestAnimationFrame(() => {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: "smooth" });
          });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        setActivePage("home");
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const openPrivacyPolicy = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.hash = "privacy-policy";
    setActivePage("privacy");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHome = (sectionId?: string) => {
    setActivePage("home");
    if (sectionId && sectionId !== "home") {
      window.location.hash = sectionId;
      requestAnimationFrame(() => {
        setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: "smooth" });
        }, 60);
      });
    } else {
      window.location.hash = "home";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectOffer = (offerName: string) => {
    setSelectedOffer(offerName);
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFooterNav = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (activePage !== "home") {
      e.preventDefault();
      navigateToHome(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-off-white text-ink selection:bg-mango selection:text-ink">
      <Navbar activePage={activePage} onNavigateHome={navigateToHome} />

      {activePage === "privacy" ? (
        <PrivacyPolicy onBackHome={() => navigateToHome("home")} />
      ) : (
        <main>
          {/* 1. HERO SECTION */}
          <section
            id="home"
            className="pt-28 pb-14 md:pt-36 md:pb-20 bg-off-white"
          >
            <div className="max-w-7xl mx-auto px-6">
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Left Proposition */}
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <p className="text-sm font-medium text-muted mb-5">
                    Content Strategy for Doctors &amp; Clinics
                  </p>
                  <h1 className="text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.05] text-ink mb-6 max-w-2xl">
                    Turn views into{" "}
                    <span className="underline decoration-mango decoration-[6px] underline-offset-4">
                      high-intent
                    </span>{" "}
                    patient enquiries.
                  </h1>
                  <p className="text-base md:text-lg text-grey leading-relaxed mb-8 max-w-[54ch]">
                    We analyze your market, script every video, guide your shoot
                    line by line on a teleprompter, edit, optimize every
                    platform for reach, and run CTA and Q&amp;A systems that
                    convert viewers into enquiries and booked patients.
                  </p>

                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href="#enquiry"
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById("enquiry")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="bg-mango hover:bg-mango-deep text-ink px-6 py-3.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                    >
                      Book a Strategy Call
                      <ArrowRight size={16} />
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        "Hi Forge Studios! I'd like to discuss turning my content views into high-intent enquiries."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-mango-deep transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle size={17} />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                {/* Right Dominant Vertical Shoot Video */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
                  <div className="w-full max-w-[320px] sm:max-w-[340px]">
                    <div className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden bg-ink border border-ink/10 shadow-xl">
                      {!heroVideoError ? (
                        <>
                          <video
                            ref={heroVideoRef}
                            src={HERO_VIDEO_SRC}
                            poster={heroStrategyImg}
                            autoPlay
                            muted={isHeroMuted}
                            loop
                            playsInline
                            preload="auto"
                            onPlay={() => setIsHeroPlaying(true)}
                            onPause={() => setIsHeroPlaying(false)}
                            onError={() => setHeroVideoError(true)}
                            className="w-full h-full object-cover"
                            aria-label="Real behind-the-scenes doctor shoot by Forge Studios using a 4K camera and teleprompter rig"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12 flex items-end justify-between gap-3">
                            <p className="text-xs font-medium text-off-white leading-snug">
                              Varicose veins reel shoot
                              <span className="block text-off-white/70 font-normal">
                                4K camera &amp; teleprompter rig
                              </span>
                            </p>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={toggleHeroPlayback}
                                aria-label={
                                  isHeroPlaying ? "Pause video" : "Play video"
                                }
                                className="w-10 h-10 rounded-lg bg-black/55 hover:bg-black/75 text-off-white border border-white/15 inline-flex items-center justify-center transition-colors cursor-pointer"
                              >
                                {isHeroPlaying ? (
                                  <Pause size={16} />
                                ) : (
                                  <Play size={16} />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={toggleHeroMute}
                                aria-label={
                                  isHeroMuted ? "Unmute video" : "Mute video"
                                }
                                className="w-10 h-10 rounded-lg bg-mango hover:bg-mango-deep text-ink inline-flex items-center justify-center transition-colors cursor-pointer"
                              >
                                {isHeroMuted ? (
                                  <VolumeX size={16} />
                                ) : (
                                  <Volume2 size={16} />
                                )}
                              </button>
                            </div>
                          </div>
                        </>
                      ) : !heroImgError ? (
                        <img
                          src={heroStrategyImg}
                          alt="Forge Studios workspace with storyboard, script notebook, vertical video preview, and cinema camera"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-soft-yellow to-off-white">
                          <Video size={40} className="text-ink/70 mb-3" />
                          <p className="font-display text-lg font-semibold text-ink">
                            Strategy · Scripting · Production · Conversion
                          </p>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted mt-3 text-center lg:text-right">
                      Tap sound to hear live on-set direction
                    </p>
                  </div>
                </div>
              </div>

              {/* Full-width 4-column outcome strip below the hero split */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14 pt-8 border-t border-ink/10">
                {OUTCOME_STRIP.map((item) => (
                  <div key={item.label}>
                    <p className="font-display text-base md:text-lg font-semibold text-ink">
                      {item.label}
                    </p>
                    <p className="text-sm text-grey mt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. THE GAP SECTION */}
          <section className="py-20 md:py-24 bg-ink text-off-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="max-w-2xl mb-14">
                <p className="text-sm font-medium text-mango mb-4">
                  Why Most Content Fails
                </p>
                <h2 className="text-3xl md:text-5xl leading-[1.08] tracking-wide mb-4">
                  Posting consistently is not the same as having an enquiry strategy
                </h2>
                <p className="text-base text-off-white/75 leading-relaxed">
                  Without market direction and a clear path after someone watches,
                  even well-shot videos end as passive views.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 border-t border-white/12 pt-10">
                {WHY_CONTENT_FAILS.map((point) => (
                  <div key={point.index}>
                    <p className="font-mono text-xs text-mango tabular-nums mb-3">
                      {point.index}
                    </p>
                    <h3 className="text-lg md:text-xl text-off-white mb-2.5">
                      {point.title}
                    </h3>
                    <p className="text-sm text-off-white/70 leading-relaxed">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. HOW WE BRING RESULTS — 8-Stage Interactive Pipeline */}
          <StrategyExplorer />

          {/* 4. CONVERTING VIEWS TO ENQUIRIES & PATIENTS */}
          <ConversionSystem />

          {/* 5. WHAT WE PROVIDE & OUR OFFER */}
          <OfferSection onSelectOffer={handleSelectOffer} />

          {/* 6. OUR WORK & INSTAGRAM SHOWCASE */}
          <WorkShowcase />

          {/* 7. STRATEGY BRIEF & WHATSAPP ENQUIRY */}
          <EnquiryForm
            selectedOffer={selectedOffer}
            onOfferChange={setSelectedOffer}
          />
        </main>
      )}

      {/* QUIET FOOTER */}
      <footer className="py-16 md:py-20 bg-off-white border-t border-ink/8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-12 mb-14">
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-bold tracking-tight text-ink mb-4">
                Forge<span className="text-mango-deep">Studios</span>
              </div>
              <p className="text-sm md:text-base text-grey max-w-sm leading-relaxed">
                End-to-end content strategy, scripted production, and conversion
                systems that turn views into high-intent enquiries and booked
                patients.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-semibold text-ink mb-4">Explore</h4>
              <ul className="space-y-3 text-sm text-grey">
                <li>
                  <a
                    href="#strategy"
                    onClick={(e) => handleFooterNav(e, "strategy")}
                    className="hover:text-ink transition-colors"
                  >
                    Strategy
                  </a>
                </li>
                <li>
                  <a
                    href="#conversion"
                    onClick={(e) => handleFooterNav(e, "conversion")}
                    className="hover:text-ink transition-colors"
                  >
                    Conversion
                  </a>
                </li>
                <li>
                  <a
                    href="#offer"
                    onClick={(e) => handleFooterNav(e, "offer")}
                    className="hover:text-ink transition-colors"
                  >
                    Offer
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    onClick={(e) => handleFooterNav(e, "work")}
                    className="hover:text-ink transition-colors"
                  >
                    Work
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-sm font-semibold text-ink mb-4">Connect</h4>
              <ul className="space-y-3 text-sm text-grey">
                <li>
                  <a
                    href={getWhatsAppUrl(
                      "Hi Forge Studios! I'm reaching out from your website."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ink transition-colors"
                  >
                    WhatsApp · 7542878967
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-ink transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-ink/8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-muted">
            <p>© 2026 Forge Studios. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a
                href="#privacy-policy"
                onClick={openPrivacyPolicy}
                className={
                  activePage === "privacy"
                    ? "text-ink font-semibold"
                    : "hover:text-ink transition-colors"
                }
              >
                Privacy Policy
              </a>
              <a
                href="/terms.html"
                className="hover:text-ink transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
