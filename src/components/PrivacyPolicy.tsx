import { ArrowLeft, Mail, MessageCircle } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, getWhatsAppUrl } from "../data/studioData";

interface PrivacyPolicyProps {
  onBackHome: () => void;
}

const SECTIONS = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information-collected", title: "2. Information We Collect" },
  { id: "how-we-use", title: "3. How We Use Your Information" },
  { id: "third-party", title: "4. Third-Party Services & Links" },
  { id: "cookies", title: "5. Cookies & Analytics" },
  { id: "security-retention", title: "6. Data Security & Retention" },
  { id: "your-rights", title: "7. Your Rights & Choices" },
  { id: "children", title: "8. Children's Privacy" },
  { id: "changes", title: "9. Changes to This Policy" },
  { id: "contact-us", title: "10. Contact Us" },
];

export default function PrivacyPolicy({ onBackHome }: PrivacyPolicyProps) {
  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen bg-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-grey hover:text-ink transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back to Home
        </button>

        {/* Page Header */}
        <div className="bg-ink text-off-white rounded-2xl p-10 md:p-14 mb-16">
          <p className="text-sm font-medium text-mango mb-4">Legal &amp; Trust</p>
          <h1 className="text-4xl md:text-5xl leading-[1.08] mb-5 max-w-2xl">
            Privacy Policy
          </h1>
          <p className="text-base md:text-lg text-off-white/75 leading-relaxed max-w-[65ch] mb-6">
            At Forge Studios, trust is the foundation of every brand we build.
            This policy explains clearly how we collect, use, and protect your
            information when you visit our website or work with us.
          </p>
          <p className="text-sm text-off-white/55">
            Last updated: December 27, 2026
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-surface border border-ink/8 rounded-2xl p-7">
              <h2 className="text-sm font-semibold text-ink mb-5">
                On this page
              </h2>
              <nav aria-label="Privacy policy sections">
                <ul className="space-y-3 border-t border-ink/8 pt-5">
                  {SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#privacy-policy/${section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(section.id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-sm text-grey hover:text-ink transition-colors block"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="lg:col-span-8 space-y-12 text-grey leading-relaxed">
            <section id="introduction" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                1. Introduction
              </h2>
              <p className="mb-4 max-w-[68ch]">
                This Privacy Policy applies to the website operated by{" "}
                <strong className="text-ink">Forge Studios</strong> and to the
                branding, content strategy, scripting, shoot direction, editing,
                distribution, and enquiry conversion services we offer.
              </p>
              <p className="max-w-[68ch]">
                By browsing our website or initiating a conversation with us
                through our linked channels, you agree to the practices
                described in this policy.
              </p>
            </section>

            <section id="information-collected" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                2. Information We Collect
              </h2>
              <p className="mb-4 max-w-[68ch]">
                We do not require account creation or payment details on this
                website. Information may be collected in the following ways:
              </p>
              <ul className="space-y-3 max-w-[68ch]">
                <li className="border-b border-ink/8 pb-3">
                  <strong className="text-ink">
                    Information you voluntarily share:
                  </strong>{" "}
                  When you complete the strategy brief or message us on WhatsApp
                  or email, we receive details you choose to provide such as
                  your name, phone number, business type, Instagram handle, and
                  project goals.
                </li>
                <li className="border-b border-ink/8 pb-3">
                  <strong className="text-ink">
                    Client project materials:
                  </strong>{" "}
                  During active engagements, we may receive brand guidelines,
                  raw footage, media assets, and account permissions required to
                  deliver agreed services.
                </li>
                <li>
                  <strong className="text-ink">Basic technical data:</strong>{" "}
                  Hosting infrastructure may automatically record standard
                  non-identifying logs such as browser type, device category,
                  and approximate access time to maintain reliability and
                  security.
                </li>
              </ul>
            </section>

            <section id="how-we-use" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                3. How We Use Your Information
              </h2>
              <ul className="space-y-3 max-w-[68ch] mb-6">
                <li className="border-b border-ink/8 pb-3">
                  Responding to strategy inquiries and discussing suitable
                  content and enquiry systems for your business.
                </li>
                <li className="border-b border-ink/8 pb-3">
                  Delivering competitor research, content scripting, shoot
                  guidance, editing, publishing, and account management.
                </li>
                <li className="border-b border-ink/8 pb-3">
                  Communicating project timelines, approvals, and billing
                  details with active clients.
                </li>
                <li>
                  Maintaining website performance and meeting legal or
                  accounting obligations.
                </li>
              </ul>
              <div className="p-6 bg-soft-yellow/70 border border-mango/30 rounded-xl max-w-[68ch]">
                <p className="text-ink font-medium">
                  We never sell, rent, or trade your personal information to
                  third-party marketers or data brokers.
                </p>
              </div>
            </section>

            <section id="third-party" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                4. Third-Party Services &amp; Links
              </h2>
              <p className="mb-4 max-w-[68ch]">
                Buttons such as Book Strategy Call, Send Brief on WhatsApp, and
                Ask on WhatsApp redirect you to{" "}
                <strong className="text-ink">WhatsApp</strong> (operated by Meta
                Platforms, Inc.), and social links may open Instagram, LinkedIn,
                or Twitter/X.
              </p>
              <p className="max-w-[68ch]">
                Once you leave our website, any information shared on external
                platforms is governed by their respective privacy policies and
                terms.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                5. Cookies &amp; Analytics
              </h2>
              <p className="max-w-[68ch]">
                We keep tracking minimal and do not run intrusive advertising
                cookies or cross-site trackers on this site. You can manage or
                disable cookies anytime through your browser settings.
              </p>
            </section>

            <section id="security-retention" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                6. Data Security &amp; Retention
              </h2>
              <p className="max-w-[68ch]">
                We apply reasonable precautions to safeguard contact details and
                shared brand materials against unauthorized access or
                disclosure. Information is retained only as long as needed for
                your inquiry, active engagement, business records, or legal
                compliance.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                7. Your Rights &amp; Choices
              </h2>
              <p className="max-w-[68ch]">
                Depending on applicable privacy laws, you may request access to,
                correction of, or deletion of personal information we hold about
                you, or withdraw consent for ongoing communication at any time
                by contacting us directly.
              </p>
            </section>

            <section id="children" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                8. Children&apos;s Privacy
              </h2>
              <p className="max-w-[68ch]">
                Our services are intended for adults and business owners. We do
                not knowingly collect personal information from individuals under
                18 years of age.
              </p>
            </section>

            <section id="changes" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                9. Changes to This Policy
              </h2>
              <p className="max-w-[68ch]">
                We may update this policy as our services or obligations evolve
                and will reflect any revision in the &ldquo;Last updated&rdquo;
                date above.
              </p>
            </section>

            <section
              id="contact-us"
              className="scroll-mt-28 bg-surface border border-ink/8 rounded-2xl p-8 md:p-10"
            >
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                10. Contact Us
              </h2>
              <p className="mb-6 max-w-[60ch]">
                For privacy questions or data requests, message us directly on
                WhatsApp or email our studio.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl(
                    "Hi Forge Studios! I have a question about your Privacy Policy."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-mango text-ink hover:bg-mango-deep px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle size={17} />
                  Message on WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="bg-off-white border border-ink/12 text-ink hover:border-ink/30 px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail size={17} />
                  {CONTACT_EMAIL}
                </a>
              </div>
              <p className="text-sm text-muted mt-5 tabular-nums">
                Phone / WhatsApp: {WHATSAPP_NUMBER}
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
