import { ArrowUpRight, Globe, Instagram, PlayCircle, Youtube } from "lucide-react";
import {
  PUBLISHED_REELS,
  WORK_SHOWCASE,
  getWhatsAppUrl,
  type WorkItem,
} from "../data/studioData";

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  return (
    <article className="flex flex-col bg-white border border-ink/10 rounded-2xl p-7 md:p-9 h-full">
      {/* Unboxed quiet metadata line */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>{item.specialty}</span>
          <span aria-hidden="true">·</span>
          <span>{item.location}</span>
        </div>
        <span className="font-mono text-xs text-muted tabular-nums shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="text-2xl md:text-3xl text-ink leading-tight mb-2">
        {item.client}
      </h3>
      <p className="text-sm font-medium text-ink/80 mb-1.5">{item.practice}</p>
      <p className="text-xs text-muted leading-relaxed mb-5">
        {item.credentials}
      </p>

      <p className="text-sm md:text-base text-grey leading-relaxed mb-7">
        {item.summary}
      </p>

      <div className="border-t border-ink/8 pt-6 mb-6">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3.5">
          Content Topics &amp; Series
        </h4>
        <ul className="space-y-2">
          {item.contentThemes.map((topic) => (
            <li
              key={topic}
              className="text-sm text-ink/90 flex items-baseline gap-2.5 leading-snug"
            >
              <span className="text-mango-deep font-mono text-xs shrink-0">
                —
              </span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-ink/8 pt-6 mb-7 flex-1">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3.5">
          Strategy Focus
        </h4>
        <ul className="space-y-2">
          {item.strategyApplied.map((point) => (
            <li
              key={point}
              className="text-sm text-grey flex items-baseline gap-2.5 leading-snug"
            >
              <span className="text-mango-deep font-mono text-xs shrink-0">
                +
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {item.reels && item.reels.length > 0 && (
        <div className="border-t border-ink/8 pt-6 mb-7">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3.5">
            Featured Reels
          </h4>
          <div className="grid sm:grid-cols-2 gap-3">
            {item.reels.map((reel) => (
              <a
                key={reel.url}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-2.5 rounded-lg border border-ink/10 p-3 hover:border-mango-deep hover:bg-soft-yellow/40 transition-colors"
              >
                <PlayCircle
                  size={16}
                  className="text-ink/70 group-hover:text-mango-deep shrink-0 mt-0.5"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-ink leading-snug truncate">
                    {reel.title}
                  </span>
                  <span className="block text-xs text-muted truncate">
                    {reel.topic}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="pt-5 border-t border-ink/10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-mango-deep transition-colors whitespace-nowrap shrink-0"
        >
          <Instagram size={16} />
          @{item.instagramHandle}
          <ArrowUpRight size={15} />
        </a>

        {item.youtubeUrl && item.youtubeHandle && (
          <a
            href={item.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-grey hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            <Youtube size={16} />
            {item.youtubeHandle}
          </a>
        )}

        {item.websiteUrl && item.websiteLabel && (
          <a
            href={item.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-grey hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            <Globe size={15} />
            {item.websiteLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export default function WorkShowcase() {
  return (
    <section id="work" className="py-24 md:py-32 bg-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-muted mb-4">
              Doctors We Work With · Bangalore
            </p>
            <h2 className="text-3xl md:text-5xl leading-[1.08] text-ink">
              Real specialists turning expertise into patient trust
            </h2>
          </div>

          <a
            href={getWhatsAppUrl(
              "Hi Forge Studios! Could you share recent reels from Dr. Rohit Madhurkar and Toothfluencer Dental?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 hover:text-mango-deep transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            Request recent reel samples
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {WORK_SHOWCASE.map((item, idx) => (
            <div key={item.id} className="contents">
              <WorkCard item={item} index={idx} />
            </div>
          ))}
        </div>

        {/* Published Instagram Reels Grid */}
        {PUBLISHED_REELS.length > 0 && (
          <div id="reels" className="mt-20 pt-14 border-t border-ink/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-muted mb-3">
                  Published Work · Instagram Reels
                </p>
                <h3 className="text-2xl md:text-4xl leading-[1.1] text-ink">
                  Watch the live reels we&apos;ve produced
                </h3>
              </div>
              <p className="text-sm text-grey max-w-sm">
                Scripted, directed, edited, and published straight to our
                doctors&apos; Instagram channels. Tap any reel to play or open
                on Instagram.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {PUBLISHED_REELS.map((reel) => (
                <article
                  key={reel.id}
                  className="flex flex-col bg-white border border-ink/10 rounded-2xl overflow-hidden"
                >
                  <div className="relative w-full h-[540px] sm:h-[560px] bg-off-white">
                    <iframe
                      src={reel.embedUrl}
                      title={`Forge Studios published Instagram ${reel.label}`}
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="w-full h-full border-0"
                    />
                  </div>
                  <div className="px-5 py-3.5 border-t border-ink/8 bg-white flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {reel.label}
                    </span>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-mango-deep transition-colors whitespace-nowrap shrink-0"
                    >
                      <Instagram size={14} />
                      Open on Instagram
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Quiet note for additional reel links and clinics */}
        <div className="mt-14 pt-8 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-grey max-w-2xl">
            Starting with doctors and clinics in Bangalore, expanding across
            specialties. Visit either Instagram profile above to see their live
            content—or message us on WhatsApp for specific reel links and a
            walkthrough of how we approach medical content.
          </p>
          <a
            href={getWhatsAppUrl(
              "Hi Forge Studios! I'd like to discuss building a patient enquiry content system for my clinic."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-mango-deep transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram size={16} />
            Ask for case walkthrough
          </a>
        </div>
      </div>
    </section>
  );
}
