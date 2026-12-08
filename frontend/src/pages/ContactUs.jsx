import { useEffect, useMemo, useRef, useState } from "react";

const env = import.meta.env;

const ACCESS_KEY = env.VITE_WEB3FORMS_ACCESS_KEY;
const COMPANY_NAME = env.VITE_COMPANY_NAME || "Company";
const COMPANY_LOCATION = env.VITE_COMPANY_LOCATION || "";
const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || "";
const PHONE_DISPLAY = env.VITE_CONTACT_PHONE || "";
const PHONE_LINK = PHONE_DISPLAY.replace(/[^\d+]/g, "");
const WHATSAPP_NUMBER = (env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const SHOW_WHATSAPP = env.VITE_SHOW_WHATSAPP === "true";
const WHATSAPP_MESSAGE =
  env.VITE_WHATSAPP_MESSAGE || "Hello, I'd like to enquire about your engineering services.";
const DEFAULT_COUNTRY = (env.VITE_DEFAULT_COUNTRY || "IN").toUpperCase();

const MAX_MESSAGE = 1000;

const PROJECT_TYPES = [
  "Structural Design",
  "Precast Detailing",
  "Reinforcement Detailing",
  "Shop / Erection Drawings",
  "BOQ & Quantity Estimation",
  "Structural Analysis",
  "Engineering Consultation",
  "Customized Precast Element",
  "Other",
];

const COUNTRIES = [
  { code: "IN", name: "India", dial: "+91" },
  { code: "US", name: "United States", dial: "+1" },
  { code: "CA", name: "Canada", dial: "+1" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "AE", name: "United Arab Emirates", dial: "+971" },
  { code: "SA", name: "Saudi Arabia", dial: "+966" },
  { code: "QA", name: "Qatar", dial: "+974" },
  { code: "KW", name: "Kuwait", dial: "+965" },
  { code: "OM", name: "Oman", dial: "+968" },
  { code: "BH", name: "Bahrain", dial: "+973" },
  { code: "SG", name: "Singapore", dial: "+65" },
  { code: "MY", name: "Malaysia", dial: "+60" },
  { code: "ID", name: "Indonesia", dial: "+62" },
  { code: "TH", name: "Thailand", dial: "+66" },
  { code: "PH", name: "Philippines", dial: "+63" },
  { code: "VN", name: "Vietnam", dial: "+84" },
  { code: "JP", name: "Japan", dial: "+81" },
  { code: "KR", name: "South Korea", dial: "+82" },
  { code: "CN", name: "China", dial: "+86" },
  { code: "HK", name: "Hong Kong", dial: "+852" },
  { code: "BD", name: "Bangladesh", dial: "+880" },
  { code: "LK", name: "Sri Lanka", dial: "+94" },
  { code: "NP", name: "Nepal", dial: "+977" },
  { code: "PK", name: "Pakistan", dial: "+92" },
  { code: "AU", name: "Australia", dial: "+61" },
  { code: "NZ", name: "New Zealand", dial: "+64" },
  { code: "DE", name: "Germany", dial: "+49" },
  { code: "FR", name: "France", dial: "+33" },
  { code: "IT", name: "Italy", dial: "+39" },
  { code: "ES", name: "Spain", dial: "+34" },
  { code: "PT", name: "Portugal", dial: "+351" },
  { code: "NL", name: "Netherlands", dial: "+31" },
  { code: "BE", name: "Belgium", dial: "+32" },
  { code: "CH", name: "Switzerland", dial: "+41" },
  { code: "SE", name: "Sweden", dial: "+46" },
  { code: "NO", name: "Norway", dial: "+47" },
  { code: "DK", name: "Denmark", dial: "+45" },
  { code: "FI", name: "Finland", dial: "+358" },
  { code: "IE", name: "Ireland", dial: "+353" },
  { code: "PL", name: "Poland", dial: "+48" },
  { code: "GR", name: "Greece", dial: "+30" },
  { code: "TR", name: "Turkey", dial: "+90" },
  { code: "RU", name: "Russia", dial: "+7" },
  { code: "IL", name: "Israel", dial: "+972" },
  { code: "JO", name: "Jordan", dial: "+962" },
  { code: "EG", name: "Egypt", dial: "+20" },
  { code: "ZA", name: "South Africa", dial: "+27" },
  { code: "NG", name: "Nigeria", dial: "+234" },
  { code: "KE", name: "Kenya", dial: "+254" },
  { code: "BR", name: "Brazil", dial: "+55" },
  { code: "MX", name: "Mexico", dial: "+52" },
  { code: "AR", name: "Argentina", dial: "+54" },
  { code: "CL", name: "Chile", dial: "+56" },
  { code: "CO", name: "Colombia", dial: "+57" },
];

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (form, country) => {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (form.phone) {
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 6 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number.";
    }
  }
  if (!form.message.trim()) errors.message = "Please describe your project.";
  if (!country) errors.country = "Please select a country code.";
  return errors;
};

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:outline-none focus:ring-4";
const inputOk = "border-slate-200 focus:border-orange-500 focus:ring-orange-500/15";
const inputErr = "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-500/15";

const getInputClass = (hasError) => `${inputBase} ${hasError ? inputErr : inputOk}`;

function Flag({ code }) {
  const c = code.toLowerCase();
  return (
    <img
      src={`https://flagcdn.com/w40/${c}.png`}
      srcSet={`https://flagcdn.com/w80/${c}.png 2x`}
      width="20"
      height="15"
      alt=""
      loading="lazy"
      className="h-[15px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-black/10"
    />
  );
}

function Chevron({ open, className = "" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <path
        d="M5.5 7.5 10 12l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CountryCodeSelect({ value, onChange, invalid }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef(null);
  const searchRef = useRef(null);
  const selected = COUNTRIES.find((c) => c.code === value) || COUNTRIES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKey);
    searchRef.current?.focus();
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digits = q.replace(/^\+/, "");
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase() === q ||
        (digits && c.dial.replace("+", "").startsWith(digits))
    );
  }, [query]);

  const choose = (code) => {
    onChange(code);
    setOpen(false);
    setQuery("");
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${selected.name} ${selected.dial}`}
        className={`flex h-full items-center gap-2 rounded-l-xl border-r px-3.5 text-sm font-medium transition hover:bg-slate-100 focus:outline-none focus-visible:bg-orange-50 ${
          invalid
            ? "border-red-300 bg-red-50/60 text-red-700"
            : "border-slate-200 bg-slate-50 text-slate-700"
        }`}
      >
        <Flag code={selected.code} />
        <span className="tabular-nums">{selected.dial}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
          <div className="border-b border-slate-100 p-2">
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or code"
              aria-label="Search countries"
              className="w-full rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
            />
          </div>
          <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
            {filtered.map((c) => {
              const active = c.code === value;
              return (
                <li key={c.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => choose(c.code)}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition hover:bg-orange-50 ${
                      active ? "bg-orange-50 font-semibold text-orange-700" : "text-slate-700"
                    }`}
                  >
                    <Flag code={c.code} />
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="tabular-nums text-slate-500">{c.dial}</span>
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-slate-500">No matching country</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function FieldLabel({ htmlFor, children, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
      {children}
      {required && <span className="ml-0.5 text-orange-500">*</span>}
    </label>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

export default function ContactUs() {
  const [form, setForm] = useState(initialForm);
  const [countryCode, setCountryCode] = useState(DEFAULT_COUNTRY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const contactDetails = [
    COMPANY_LOCATION && {
      label: "Location",
      value: COMPANY_LOCATION,
      icon: (
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
      ),
    },
    PHONE_DISPLAY && {
      label: "Phone",
      value: PHONE_DISPLAY,
      href: `tel:${PHONE_LINK}`,
      icon: (
        <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
      ),
    },
    CONTACT_EMAIL && {
      label: "Email",
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
      icon: (
        <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 2v.5l8 5 8-5V7H4z" />
      ),
    },
  ].filter(Boolean);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const v = validate(form, countryCode);
    setErrors((prev) => ({ ...prev, [name]: v[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const v = validate(form, countryCode);
    setErrors(v);
    if (Object.keys(v).length > 0) {
      const firstInvalid = e.currentTarget.querySelector("[aria-invalid='true']");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    const country = COUNTRIES.find((c) => c.code === countryCode);
    const fullPhone = form.phone.trim() ? `${country.dial} ${form.phone.trim()}` : "Not provided";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New enquiry${form.projectType ? `: ${form.projectType}` : ""} - ${form.name}`,
          from_name: `${COMPANY_NAME} Website`,
          name: form.name.trim(),
          email: form.email.trim(),
          phone: fullPhone,
          country: country.name,
          company: form.company.trim() || "Not provided",
          service: form.projectType || "Not specified",
          message: form.message.trim(),
          botcheck: "", // honeypot: bots filling this get rejected
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm(initialForm);
        setCountryCode(DEFAULT_COUNTRY);
        setErrors({});
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  const submitting = status === "submitting";
  const phoneInvalid = !!(errors.phone || errors.country);

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-50 pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-900/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-orange-600">
            Contact Us
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl md:text-5xl">
            Let's Build Something <span className="text-orange-500">Solid</span>
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Share your project details and we'll get back to you with a clear, practical engineering approach.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-5 lg:gap-8">
          {/* Contact info */}
          <aside className="lg:col-span-2">
            <div className="rounded-2xl bg-blue-950 p-6 text-white shadow-xl sm:p-8">
              <h2 className="text-xl font-bold">Get in touch</h2>
              <p className="mt-2 text-sm text-blue-100/80">
                Reach out directly or fill in the enquiry form. We respond as quickly as possible.
              </p>

              {contactDetails.length > 0 && (
                <ul className="mt-6 space-y-5">
                  {contactDetails.map((item) => (
                    <li key={item.label} className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                          {item.icon}
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-blue-200/70">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="break-all text-sm font-medium text-white transition hover:text-orange-300 sm:text-base"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium sm:text-base">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {SHOW_WHATSAPP && WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-500 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-green-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-500/40"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.5 4c2.2.9 2.6.7 3.1.7a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              )}
            </div>
          </aside>

          {/* Enquiry form */}
          <div className="rounded-2xl bg-white p-5 shadow-xl ring-1 ring-slate-100 sm:p-8 lg:col-span-3">
            <h2 className="text-xl font-bold text-blue-950">Send an enquiry</h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill in the details below and we'll reply to your email.
            </p>

            {status === "success" ? (
              <div role="status" className="mt-8 rounded-xl border border-green-200 bg-green-50 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-green-800">Thank you!</h3>
                <p className="mt-2 text-sm text-green-700">
                  Your enquiry has been sent. We'll be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-5 rounded-lg px-3 py-1.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-50 hover:text-orange-700"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                {/* Honeypot: hidden from humans */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  onChange={() => {}}
                />

                <div>
                  <FieldLabel htmlFor="name" required>Full name</FieldLabel>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={getInputClass(!!errors.name)}
                  />
                  <FieldError id="name-error" message={errors.name} />
                </div>

                <div>
                  <FieldLabel htmlFor="company">Company</FieldLabel>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company or firm name"
                    className={getInputClass(false)}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="email" required>Email</FieldLabel>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={getInputClass(!!errors.email)}
                  />
                  <FieldError id="email-error" message={errors.email} />
                </div>

                <div>
                  <FieldLabel htmlFor="phone">Phone</FieldLabel>
                  <div
                    className={`flex h-[50px] items-stretch rounded-xl border bg-white shadow-sm transition focus-within:ring-4 ${
                      phoneInvalid
                        ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/15"
                        : "border-slate-200 focus-within:border-orange-500 focus-within:ring-orange-500/15"
                    }`}
                  >
                    <CountryCodeSelect
                      value={countryCode}
                      onChange={setCountryCode}
                      invalid={!!errors.country}
                    />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter Phone number"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone || errors.country ? "phone-error" : undefined}
                      className="min-w-0 flex-1 rounded-r-xl bg-transparent px-4 text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  <FieldError id="phone-error" message={errors.phone || errors.country} />
                </div>

                <div className="sm:col-span-2">
                  <FieldLabel htmlFor="projectType">Service required</FieldLabel>
                  <div className="relative">
                    <select
                      id="projectType"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      className={`${getInputClass(false)} appearance-none pr-11`}
                    >
                      <option value="">Select a service</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <Chevron open={false} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <FieldLabel htmlFor="message" required>Project details</FieldLabel>
                    <span className="text-xs tabular-nums text-slate-400">
                      {form.message.length}/{MAX_MESSAGE}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={MAX_MESSAGE}
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your project, location, scope and timeline..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${getInputClass(!!errors.message)} resize-y`}
                  />
                  <FieldError id="message-error" message={errors.message} />
                </div>

                {status === "error" && (
                  <p role="alert" className="sm:col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMsg}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/40 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto sm:min-w-[200px]"
                  >
                    {submitting ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" className="opacity-25" />
                          <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current transition group-hover:translate-x-1" aria-hidden="true">
                          <path d="M3.4 20.4 21 12 3.4 3.6 3.3 10l12.5 2-12.5 2z" />
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-xs text-slate-400">
                    Your details are sent securely and used only to respond to your enquiry.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}