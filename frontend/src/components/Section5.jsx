const STEPS = [
  {
    title: "Consultation",
    text: "Understanding your requirements and project scope.",
  },
  {
    title: "Design & Detailing",
    text: "Structural design, calculations, and complete engineering drawings.",
  },
  {
    title: "Final Delivery",
    text: "Approved documents delivered, with ongoing technical support as needed.",
  },
];

const heading = { fontFamily: "Montserrat, system-ui, sans-serif" };

export default function Section5() {
  return (
    <section
      className="bg-slate-50 py-16 sm:py-20 lg:py-24"
      style={{ fontFamily: "Poppins, system-ui, sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-500">
            How it works
          </span>
          <h2
            className="mt-3 text-3xl font-bold text-[#0B2545] sm:text-4xl"
            style={heading}
          >
            Our workflow
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            From the first discussion to final delivery, every project follows
            three simple steps.
          </p>
        </div>

        {/* Flow */}
        <ol className="relative mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Connecting line (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-gradient-to-r from-[#0B2545] via-orange-400 to-orange-500 md:block"
          />

          {STEPS.map((step, i) => {
            const isLast = i === STEPS.length - 1;
            return (
              <li
                key={step.title}
                className="group relative flex flex-col items-center text-center md:items-center"
              >
                {/* Number badge */}
                <div
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full text-base font-bold shadow-lg transition-transform duration-300 group-hover:-translate-y-1 ${
                    isLast
                      ? "bg-orange-500 text-white shadow-orange-500/30"
                      : "bg-[#0B2545] text-white shadow-[#0B2545]/20"
                  }`}
                  style={heading}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Card */}
                <div className="mt-6 w-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 group-hover:border-orange-200 group-hover:shadow-xl">
                  <h3
                    className="text-lg font-semibold text-[#0B2545] sm:text-xl"
                    style={heading}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {step.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}