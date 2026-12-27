import { motion } from "motion/react";
import { ArrowLeft, Mail, MessageCircle, ShieldCheck } from "lucide-react";

interface PrivacyPolicyProps {
  onBackHome: () => void;
}

const sections = [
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

const fadeIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

export default function PrivacyPolicy({ onBackHome }: PrivacyPolicyProps) {
  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.button
          type="button"
          onClick={onBackHome}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 text-sm font-bold text-grey hover:text-ink transition-colors mb-10 cursor-pointer group"
        >
          <ArrowLeft
            size={18}
            className="text-mango transition-transform group-hover:-translate-x-1"
          />
          Back to Home
        </motion.button>

        {/* Page Header */}
        <motion.div
          {...fadeIn}
          className="relative bg-ink text-off-white rounded-[2.5rem] p-10 md:p-16 mb-16 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-mango/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-mango font-bold text-sm uppercase tracking-widest mb-6">
              <ShieldCheck size={20} />
              Legal & Trust
            </div>
            <h1 className="text-4xl md:text-6xl leading-[1.1] mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg md:text-xl text-off-white/75 leading-relaxed mb-6">
              At Forge Studios, trust is the foundation of every brand we build.
              This policy explains clearly how we collect, use, and protect
              your information when you visit our website or work with us.
            </p>
            <p className="text-sm text-off-white/50">
              Last updated: December 27, 2026
            </p>
          </div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Quick Navigation Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-white border border-ink/5 rounded-3xl p-8 shadow-sm">
              <h2 className="text-sm font-bold uppercase tracking-widest text-ink mb-5">
                On This Page
              </h2>
              <div className="h-1 w-12 bg-mango rounded-full mb-6" />
              <nav aria-label="Privacy policy sections">
                <ul className="space-y-3">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#privacy-policy/${section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(section.id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-sm font-medium text-grey hover:text-mango transition-colors block py-0.5"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Policy Body */}
          <article className="lg:col-span-8 space-y-12 text-grey leading-relaxed">
            <section id="introduction" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                1. Introduction
              </h2>
              <p className="mb-4">
                This Privacy Policy applies to the website operated by{" "}
                <strong className="text-ink">Forge Studios</strong> and to the
                branding, content creation, content distribution, brand
                positioning, and content systems services we offer.
              </p>
              <p>
                By browsing our website or initiating a conversation with us
                through our linked channels, you agree to the practices
                described in this policy. If you do not agree with any part of
                this policy, please discontinue use of the website.
              </p>
            </section>

            <section id="information-collected" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                2. Information We Collect
              </h2>
              <p className="mb-4">
                Our website is designed to be simple and privacy-conscious. We
                do not require you to create an account or submit payment
                information on this site. We may collect information in the
                following ways:
              </p>
              <ul className="space-y-3 ml-1">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    <strong className="text-ink">
                      Information You Voluntarily Provide:
                    </strong>{" "}
                    When you reach out to us via WhatsApp or email, we receive
                    the details you choose to share, such as your name, phone
                    number, email address, business name, social media handles,
                    and project goals.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    <strong className="text-ink">
                      Client Project Materials:
                    </strong>{" "}
                    If you engage Forge Studios for services, we may receive
                    brand guidelines, media assets, creative briefs, and
                    account access details required to deliver agreed work.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    <strong className="text-ink">Basic Technical Data:</strong>{" "}
                    Standard web servers and hosting providers may automatically
                    log non-identifying technical data such as browser type,
                    device category, referring page, and approximate access
                    time to keep the website running reliably and securely.
                  </span>
                </li>
              </ul>
            </section>

            <section id="how-we-use" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                3. How We Use Your Information
              </h2>
              <p className="mb-4">
                We use the information we collect solely for legitimate business
                purposes, including:
              </p>
              <ul className="space-y-3 ml-1">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Responding to inquiries and discussing how Forge Studios can
                    support your brand visibility and strategy.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Planning, creating, and delivering content creation,
                    distribution, positioning, and content system services.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Communicating project updates, deliverables, scheduling, and
                    billing details with active clients.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Maintaining website performance, security, and overall user
                    experience.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Meeting applicable legal, regulatory, or accounting
                    obligations.
                  </span>
                </li>
              </ul>
              <div className="mt-6 p-6 bg-soft-yellow rounded-2xl border-l-4 border-mango">
                <p className="text-ink font-medium">
                  We never sell, rent, or trade your personal information to
                  third-party marketers or data brokers.
                </p>
              </div>
            </section>

            <section id="third-party" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                4. Third-Party Services & Links
              </h2>
              <p className="mb-4">
                Our website includes direct links to external platforms so you
                can connect with us easily. Clicking buttons such as Get
                Started, Start Now, or Chat on WhatsApp redirects you to{" "}
                <strong className="text-ink">WhatsApp</strong> (operated by Meta
                Platforms, Inc.), and footer links may lead to Instagram,
                LinkedIn, or Twitter/X.
              </p>
              <p>
                Once you leave our website, any information you share on those
                platforms is governed by their respective privacy policies and
                terms. We encourage you to review the privacy practices of any
                third-party service you choose to use.
              </p>
            </section>

            <section id="cookies" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                5. Cookies & Analytics
              </h2>
              <p className="mb-4">
                Forge Studios keeps tracking minimal. We do not use intrusive
                advertising cookies or cross-site tracking scripts on this
                website. Basic technical storage or hosting-level analytics may
                be used only to ensure smooth page loading and understand
                general website performance.
              </p>
              <p>
                You can control or disable cookies at any time through your
                browser settings without affecting your ability to view our
                website content.
              </p>
            </section>

            <section id="security-retention" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                6. Data Security & Retention
              </h2>
              <p className="mb-4">
                We take reasonable administrative and technical precautions to
                protect the information and brand assets shared with us against
                unauthorized access, alteration, or disclosure. However, no
                method of electronic transmission or storage is completely
                infallible.
              </p>
              <p>
                We retain your contact and project information only for as long
                as needed to respond to your inquiry, fulfill active client
                engagements, maintain business records, or comply with legal
                requirements.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                7. Your Rights & Choices
              </h2>
              <p className="mb-4">
                Depending on your location and applicable privacy laws, you may
                have the right to:
              </p>
              <ul className="space-y-3 ml-1">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Request access to the personal information we hold about
                    you.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Ask us to correct inaccurate or outdated contact details.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Request deletion of your inquiry or personal data, subject
                    to any legal or contractual retention obligations.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-mango mt-2.5 shrink-0" />
                  <span>
                    Withdraw consent for ongoing communication at any time by
                    contacting us.
                  </span>
                </li>
              </ul>
            </section>

            <section id="children" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                8. Children's Privacy
              </h2>
              <p>
                Forge Studios provides business branding and content strategy
                services intended for adults and business owners. We do not
                knowingly collect personal information from individuals under the
                age of 18. If you believe a minor has shared personal
                information with us, please contact us so we can promptly remove
                it.
              </p>
            </section>

            <section id="changes" className="scroll-mt-28">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                9. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy periodically to reflect
                changes in our services, tools, or legal obligations. When we
                make updates, we will revise the "Last updated" date at the top
                of this page. Continued use of our website after changes are
                posted constitutes your acceptance of the updated policy.
              </p>
            </section>

            <section
              id="contact-us"
              className="scroll-mt-28 bg-white border border-ink/5 rounded-3xl p-8 md:p-10 shadow-sm"
            >
              <h2 className="text-2xl md:text-3xl text-ink mb-4">
                10. Contact Us
              </h2>
              <p className="mb-6">
                If you have any questions about this Privacy Policy, want to
                request access or deletion of your information, or need
                clarification on how we handle client materials, reach out to us
                directly.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/7542878967?text=Hi%20Forge%20Studios!%20I%20have%20a%20question%20about%20your%20Privacy%20Policy."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-mango text-ink px-7 py-3.5 rounded-full font-bold text-base inline-flex items-center gap-2 hover:bg-mango/90 transition-all hover:scale-105 shadow-lg shadow-mango/20"
                >
                  <MessageCircle size={18} />
                  Message on WhatsApp
                </a>
                <a
                  href="mailto:fordgeestudios@gmail.com"
                  className="bg-off-white border border-ink/10 text-ink px-6 py-3.5 rounded-full font-bold text-base inline-flex items-center gap-2 hover:bg-white transition-all"
                >
                  <Mail size={18} className="text-mango" />
                  fordgeestudios@gmail.com
                </a>
              </div>
              <p className="text-sm text-grey/80 mt-5">
                Phone / WhatsApp: <strong className="text-ink">7542878967</strong>
              </p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
