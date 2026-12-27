import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, getWhatsAppUrl } from "../data/studioData";

interface EnquiryFormProps {
  selectedOffer: string;
  onOfferChange: (offer: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  businessType?: string;
}

export default function EnquiryForm({
  selectedOffer,
  onOfferChange,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessType, setBusinessType] = useState("Multi-Specialty / General Clinic");
  const [instagram, setInstagram] = useState("");
  const [goal, setGoal] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) {
      next.phone = "Please enter a valid WhatsApp or phone number.";
    }
    if (!businessType.trim()) {
      next.businessType = "Please select your business category.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const summaryLines = [
      `Hi Forge Studios! I'd like to book a strategy call.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Business: ${businessType}`,
      `Offer: ${selectedOffer}`,
      instagram.trim() ? `Instagram: ${instagram.trim()}` : "",
      goal.trim() ? `Goal: ${goal.trim()}` : "",
    ].filter(Boolean);

    setSubmittedUrl(getWhatsAppUrl(summaryLines.join("\n")));
  };

  return (
    <section
      id="enquiry"
      className="py-24 md:py-32 bg-soft-yellow/65 border-t border-ink/8"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Clear invitation */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-ink/70 mb-4">
              Start Your Strategy
            </p>
            <h2 className="text-3xl md:text-5xl leading-[1.08] text-ink mb-6">
              Ready to turn views into high-intent enquiries?
            </h2>
            <p className="text-base md:text-lg text-grey leading-relaxed mb-10 max-w-[46ch]">
              Share your business type, Instagram page, and goal. We will review
              your market positioning and reply directly on WhatsApp with clear
              next steps.
            </p>

            <div className="space-y-4 pt-6 border-t border-ink/12 text-sm text-ink">
              <div>
                <p className="text-xs font-medium text-grey mb-1">
                  WhatsApp Direct
                </p>
                <a
                  href={getWhatsAppUrl(
                    "Hi Forge Studios! I'd like to discuss turning my content views into enquiries."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-base font-medium hover:text-mango-deep transition-colors tabular-nums"
                >
                  {WHATSAPP_NUMBER}
                </a>
              </div>
              <div>
                <p className="text-xs font-medium text-grey mb-1">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-base font-medium hover:text-mango-deep transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Validated minimalist lead form */}
          <div className="lg:col-span-7 bg-surface border border-ink/10 rounded-2xl p-8 md:p-10">
            {submittedUrl ? (
              <div className="py-6">
                <CheckCircle2 size={36} className="text-mango-deep mb-4" />
                <h3 className="text-2xl md:text-3xl text-ink mb-3">
                  Your strategy brief is ready
                </h3>
                <p className="text-base text-grey leading-relaxed mb-8 max-w-[52ch]">
                  Thanks, {name.trim()}. Click below to open WhatsApp with your
                  details pre-filled so we can review your market and schedule
                  your call right away.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-mango text-ink hover:bg-mango-deep px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle size={18} />
                    Send Brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="text-sm font-medium text-grey hover:text-ink underline underline-offset-4 cursor-pointer"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. Arjun / Priya Sharma"
                      className="w-full px-4 py-3 rounded-lg bg-off-white border border-ink/15 text-ink placeholder:text-muted/70 text-sm focus:border-ink focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-700 mt-1.5" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      WhatsApp / phone number
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-4 py-3 rounded-lg bg-off-white border border-ink/15 text-ink placeholder:text-muted/70 text-sm tabular-nums focus:border-ink focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-700 mt-1.5" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-business"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Specialty or business type
                    </label>
                    <select
                      id="enquiry-business"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-off-white border border-ink/15 text-ink text-sm focus:border-ink focus:outline-none transition-colors"
                    >
                      <option value="Multi-Specialty / General Clinic">
                        Multi-Specialty / General Clinic
                      </option>
                      <option value="Dental Clinic">Dental Clinic</option>
                      <option value="Dermatology / Skin Clinic">
                        Dermatology / Skin Clinic
                      </option>
                      <option value="Orthopedics / Physiotherapy">
                        Orthopedics / Physiotherapy
                      </option>
                      <option value="Individual Doctor / Specialist">
                        Individual Doctor / Specialist
                      </option>
                      <option value="Other Business / Brand">
                        Other Business / Brand
                      </option>
                    </select>
                    {errors.businessType && (
                      <p className="text-xs text-red-700 mt-1.5" role="alert">
                        {errors.businessType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-offer"
                      className="block text-sm font-medium text-ink mb-2"
                    >
                      Interested offer
                    </label>
                    <select
                      id="enquiry-offer"
                      value={selectedOffer}
                      onChange={(e) => onOfferChange(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-off-white border border-ink/15 text-ink text-sm focus:border-ink focus:outline-none transition-colors"
                    >
                      <option value="Full Done-For-You Patient Enquiry System">
                        Full Done-For-You Patient Enquiry System
                      </option>
                      <option value="Strategy & Scripting Blueprint">
                        Strategy &amp; Scripting Blueprint
                      </option>
                      <option value="Not sure yet — recommend on call">
                        Not sure yet — recommend on call
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-instagram"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    Instagram handle{" "}
                    <span className="text-muted font-normal">(optional)</span>
                  </label>
                  <input
                    id="enquiry-instagram"
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@yourbrand"
                    className="w-full px-4 py-3 rounded-lg bg-off-white border border-ink/15 text-ink placeholder:text-muted/70 text-sm focus:border-ink focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-goal"
                    className="block text-sm font-medium text-ink mb-2"
                  >
                    Main goal{" "}
                    <span className="text-muted font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="enquiry-goal"
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="More patient bookings, consistent reels, clearer brand positioning..."
                    className="w-full px-4 py-3 rounded-lg bg-off-white border border-ink/15 text-ink placeholder:text-muted/70 text-sm focus:border-ink focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="bg-ink text-off-white hover:bg-ink-soft px-7 py-3.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Prepare WhatsApp Strategy Brief
                    <ArrowRight size={16} />
                  </button>
                  <span className="text-xs text-muted">
                    Replies directly via WhatsApp
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
