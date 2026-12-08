import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/*
  If these already live in your Navbar/constants file, delete the declarations
  below and import them instead, e.g.
  import { COMPANY, DEFAULT_NAVS, SERVICES } from "./Navbar";
*/

const env = import.meta.env;

const COMPANY = "ENG THINKS";
const LOGO_SRC = "/logo.png";
const PHONE_DISPLAY = env.VITE_CONTACT_PHONE || "";
const PHONE_TEL = env.VITE_CONTACT_PHONE || "";
const COMPANY_LOCATION = env.VITE_COMPANY_LOCATION || "";

const DEFAULT_NAVS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/aboutus" },
  { label: "Services", path: "/services", children: true },
  { label: "Expertise", path: "/", section: "expertise" },
  { label: "Why Choose Us", path: "/", section: "section4" },
  { label: "Contact", path: "/contactus" },
];

const SERVICES = [
  {
    label: "Engineering Consultation, Structural Design & Analysis",
    path: "/services",
    section: "design",
  },
  { label: "Custom Precast Engineering", path: "/services", section: "design" },
  {
    label: "Erection & Production Drawings",
    path: "/services",
    section: "drawings",
  },
  { label: "BOQ & Quantity Estimation", path: "/services", section: "estimation" },
];

const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

const goToSection = (section) => {
  if (!section) {
    scrollTop();
    return;
  }
  setTimeout(() => {
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
  }, 100);
};

const focusRing =
  "rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400";

const ChevronIcon = ({ open }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export default function Footer({
  company = COMPANY,
  logoSrc = LOGO_SRC,
  navs = DEFAULT_NAVS,
}) {
  const [showTop, setShowTop] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer
      className="relative overflow-hidden bg-[#0B2545] text-slate-300"
      style={{ fontFamily: "Poppins, system-ui, sans-serif" }}
    >
      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Brand + contact */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              onClick={scrollTop}
              className={`inline-flex items-center gap-3 ${focusRing}`}
              aria-label={`${company} home`}
            >
              <img
                src={logoSrc}
                alt=""
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="h-11 w-auto rounded bg-white p-1.5"
              />
              <span
                className="text-xl font-extrabold tracking-wide text-white"
                style={{ fontFamily: "Montserrat, system-ui, sans-serif" }}
              >
                {company}
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Structural design and precast detailing consultancy.
            </p>

            <div className="mt-6 space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                {COMPANY_LOCATION || ""}
              </p>
              {PHONE_DISPLAY && (
                <a
                  href={`tel:${PHONE_TEL}`}
                  className={`inline-block text-orange-400 transition-colors hover:text-orange-300 ${focusRing}`}
                >
                  {PHONE_DISPLAY}
                </a>
              )}
            </div>
          </div>

          {/* Right side: Quick links + CTA */}
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 lg:col-span-7 lg:gap-10">
            {/* Quick links */}
            <nav aria-label="Footer">
              <h3
                className="mb-5 text-sm font-semibold uppercase tracking-widest text-white"
                style={{ fontFamily: "Montserrat, system-ui, sans-serif" }}
              >
                Quick links
              </h3>

              <ul className="space-y-3 text-sm">
                {navs.map((n) => {
                  if (!n.children) {
                    return (
                      <li key={`${n.path}-${n.section ?? n.label}`}>
                        <Link
                          to={n.path}
                          onClick={() => goToSection(n.section)}
                          className={`inline-flex items-center gap-2 transition-colors hover:text-orange-400 ${focusRing}`}
                        >
                          {n.label}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li
                      key={`${n.path}-${n.label}`}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) {
                          setServicesOpen(false);
                        }
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <Link
                          to={n.path}
                          onClick={scrollTop}
                          className={`transition-colors hover:text-orange-400 ${focusRing}`}
                        >
                          {n.label}
                        </Link>

                        <button
                          type="button"
                          onClick={() => setServicesOpen((o) => !o)}
                          aria-expanded={servicesOpen}
                          aria-controls="footer-services"
                          aria-label={
                            servicesOpen ? "Hide services" : "Show services"
                          }
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-orange-400 ${focusRing}`}
                        >
                          <ChevronIcon open={servicesOpen} />
                        </button>
                      </div>

                      <div
                        id="footer-services"
                        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
                          servicesOpen
                            ? "visible grid-rows-[1fr] opacity-100"
                            : "invisible grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="mt-3 space-y-1 border-l border-white/10 pl-1">
                            {SERVICES.map((s) => (
                              <li key={s.label}>
                                <Link
                                  to={s.path}
                                  onClick={() => {
                                    setServicesOpen(false);
                                    goToSection(s.section);
                                  }}
                                  className={`group flex items-start gap-3 py-1.5 pl-4 text-[13px] leading-relaxed text-slate-300 transition-colors hover:text-orange-400 ${focusRing}`}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-2.5 h-px w-2 shrink-0 bg-orange-500/60 transition-all duration-300 group-hover:w-3 group-hover:bg-orange-400"
                                  />
                                  <span>{s.label}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* CTA card */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-2xl"
              />

              <div className="relative">
                <span className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                  Start a project
                </span>
                <h3
                  className="mt-3 text-lg font-semibold leading-snug text-white"
                  style={{ fontFamily: "Montserrat, system-ui, sans-serif" }}
                >
                  Need structural design or precast detailing?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Share your requirements and our engineers will get back to
                  you with the next steps.
                </p>
              </div>

              <Link
                to="/contactus"
                onClick={scrollTop}
                className={`relative mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 ${focusRing}`}
              >
                Get consultation
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {company}. All rights reserved.
          </p>
        </div>
      </div>

      {/* Fixed back-to-top button */}
      <button
        type="button"
        onClick={scrollTop}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition-all duration-300 hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m18 15-6-6-6 6" />
        </svg>
      </button>
    </footer>
  );
}