import { useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activePage: "home" | "privacy";
  onNavigateHome: (sectionId?: string) => void;
}

const NAV_LINKS = [
  { name: "Strategy", id: "strategy" },
  { name: "Conversion", id: "conversion" },
  { name: "Offer", id: "offer" },
  { name: "Work", id: "work" },
];

export default function Navbar({ activePage, onNavigateHome }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setIsOpen(false);
    if (activePage !== "home") {
      onNavigateHome(sectionId);
      return;
    }
    if (sectionId === "home") {
      window.location.hash = "home";
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = sectionId;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-off-white/90 backdrop-blur-md border-b border-ink/8">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "home")}
          className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          Forge<span className="text-mango-deep">Studios</span>
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="text-sm font-medium text-grey hover:text-ink transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-mango hover:after:w-full after:transition-all after:duration-200 whitespace-nowrap shrink-0"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#enquiry"
            onClick={(e) => handleLinkClick(e, "enquiry")}
            className="bg-ink text-off-white hover:bg-ink-soft px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Book Strategy Call
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink rounded-lg hover:bg-ink/5 transition-colors shrink-0"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-off-white border-b border-ink/10 px-6 py-6">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="py-3 text-lg font-display font-semibold text-ink border-b border-ink/6 hover:text-mango-deep transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#enquiry"
              onClick={(e) => handleLinkClick(e, "enquiry")}
              className="mt-4 bg-mango text-ink px-6 py-3.5 rounded-lg text-base font-semibold text-center transition-colors hover:bg-mango-deep"
            >
              Book Strategy Call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
