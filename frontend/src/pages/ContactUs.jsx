import { useState } from "react";

const env = import.meta.env;

const ACCESS_KEY = env.VITE_WEB3FORMS_ACCESS_KEY;
const COMPANY_NAME = env.VITE_COMPANY_NAME || "Company";
const COMPANY_LOCATION = env.VITE_COMPANY_LOCATION || "";
const CONTACT_EMAIL = env.VITE_CONTACT_EMAIL || "";
const PHONE_DISPLAY = env.VITE_CONTACT_PHONE || "";
const PHONE_LINK = PHONE_DISPLAY.replace(/[^\d+]/g, "");
const WHATSAPP_NUMBER = (env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
const SHOW_WHATSAPP = env.VITE_SHOW_WHATSAPP === "true";
const WHATSAPP_MESSAGE = env.VITE_WHATSAPP_MESSAGE || "Hello, I'd like to enquire about your engineering services.";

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

const initialForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  projectType: "",
  message: "",
};

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-800 placeholder-slate-400 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30";

export default function ContactUs() {
  const [form, setForm] = useState(initialForm);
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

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
          name: form.name,
          email: form.email,
          phone: form.phone || "Not provided",
          company: form.company || "Not provided",
          service: form.projectType || "Not specified",
          message: form.message,
          botcheck: "", // honeypot: bots filling this get rejected
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-50 pt-28 pb-20">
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
            Share your project details and we'll get back to you with a clear,
            practical engineering approach.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact info */}
          <aside className="lg:col-span-2">
            <div className="rounded-2xl bg-blue-950 p-6 text-white shadow-xl sm:p-8">
              <h2 className="text-xl font-bold">Get in touch</h2>
              <p className="mt-2 text-sm text-blue-100/80">
                Reach out directly or fill in the enquiry form. We respond as
                quickly as possible.
              </p>

              <ul className="mt-6 space-y-5">
                {contactDetails.map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                        {item.icon}
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-blue-200/70">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="break-all text-sm font-medium text-white hover:text-orange-300 sm:text-base"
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

              {/* WhatsApp: controlled by VITE_SHOW_WHATSAPP */}
              {SHOW_WHATSAPP && WHATSAPP_NUMBER && (
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-500 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-green-600"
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
          <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-100 sm:p-8 lg:col-span-3">
            <h2 className="text-xl font-bold text-blue-950">Send an enquiry</h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill in the details below and we'll reply to your email.
            </p>

            {status === "success" ? (
              <div className="mt-8 rounded-xl border border-green-200 bg-green-50 p-6 text-center">
                <h3 className="text-lg font-semibold text-green-800">Thank you!</h3>
                <p className="mt-2 text-sm text-green-700">
                  Your enquiry has been sent. We'll be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-5 text-sm font-semibold text-orange-600 hover:text-orange-700"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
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
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Full name <span className="text-orange-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Company or firm name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Email <span className="text-orange-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Service required
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select a service</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Project details <span className="text-orange-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, location, scope and timeline..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {status === "error" && (
                  <p className="sm:col-span-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                    {errorMsg}
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/40 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:w-auto"
                  >
                    {status === "submitting" ? "Sending..." : "Send Enquiry"}
                    {status !== "submitting" && (
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 fill-current transition group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <path d="M3.4 20.4 21 12 3.4 3.6 3.3 10l12.5 2-12.5 2z" />
                      </svg>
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