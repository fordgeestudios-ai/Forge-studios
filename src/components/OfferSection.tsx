import { ArrowRight, Check } from "lucide-react";
import { OFFER_TIERS, getWhatsAppUrl } from "../data/studioData";

interface OfferSectionProps {
  onSelectOffer: (offerName: string) => void;
}

export default function OfferSection({ onSelectOffer }: OfferSectionProps) {
  return (
    <section id="offer" className="py-24 md:py-32 bg-surface border-y border-ink/8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-muted mb-4">
            What We Provide &amp; Our Offer
          </p>
          <h2 className="text-3xl md:text-5xl leading-[1.08] text-ink mb-5">
            Built to own the entire content-to-enquiry workflow
          </h2>
          <p className="text-base md:text-lg text-grey leading-relaxed">
            Choose full done-for-you execution or start with the research,
            strategy, and scripting blueprint your internal team can shoot.
          </p>
        </div>

        {/* Asymmetric 12-col layout giving flagship offer prominence */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {OFFER_TIERS.map((offer) => {
            const isFeatured = Boolean(offer.featured);
            return (
              <div
                key={offer.id}
                className={`rounded-2xl p-8 md:p-10 flex flex-col justify-between ${
                  isFeatured
                    ? "lg:col-span-7 bg-ink text-off-white"
                    : "lg:col-span-5 bg-off-white text-ink border border-ink/10"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-medium mb-4 ${
                      isFeatured ? "text-mango" : "text-muted"
                    }`}
                  >
                    {offer.label}
                  </p>
                  <h3 className="text-2xl md:text-3xl mb-3">{offer.name}</h3>
                  <p
                    className={`text-sm mb-6 ${
                      isFeatured ? "text-off-white/70" : "text-grey"
                    }`}
                  >
                    Best for: {offer.bestFor}
                  </p>
                  <p
                    className={`text-base leading-relaxed mb-8 ${
                      isFeatured ? "text-off-white/80" : "text-grey"
                    }`}
                  >
                    {offer.description}
                  </p>

                  <div
                    className={`border-t pt-6 mb-10 ${
                      isFeatured ? "border-white/12" : "border-ink/10"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold mb-4 ${
                        isFeatured ? "text-off-white/75" : "text-ink"
                      }`}
                    >
                      Included scope
                    </p>
                    <ul className="space-y-3">
                      {offer.deliverables.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-3 text-sm md:text-base ${
                            isFeatured ? "text-off-white/85" : "text-grey"
                          }`}
                        >
                          <Check
                            size={18}
                            className={`shrink-0 mt-0.5 ${
                              isFeatured ? "text-mango" : "text-mango-deep"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectOffer(offer.name)}
                    className={`px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isFeatured
                        ? "bg-mango text-ink hover:bg-mango-deep"
                        : "bg-ink text-off-white hover:bg-ink-soft"
                    }`}
                  >
                    {offer.ctaLabel}
                    <ArrowRight size={16} />
                  </button>
                  <a
                    href={getWhatsAppUrl(offer.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-sm font-medium underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                      isFeatured
                        ? "text-off-white/75 hover:text-mango"
                        : "text-grey hover:text-ink"
                    }`}
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-muted mt-8">
          Custom scopes are tailored to your location, monthly reel volume, and
          shoot format during your strategy call.
        </p>
      </div>
    </section>
  );
}
