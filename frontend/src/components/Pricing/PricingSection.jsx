"use client";

const plans = [
  ["Free", "$0", ["Basic ATS Scan", "Resume Upload"]],

  [
    "Pro",
    "$19",
    ["Advanced AI Analysis", "Keyword Optimization", "Recruiter Insights"],
  ],

  ["Enterprise", "$99", ["Unlimited Analysis", "Team Dashboard", "API Access"]],
];

export default function PricingSection() {
  return (
    <section className="mx-auto mt-32 max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="text-5xl font-bold text-white">Pricing Plans</h2>

        <p className="mt-4 text-white/60">
          Flexible plans for every candidate.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {plans.map(([title, price, features]) => (
          <div
            key={title}
            className="flex min-h-[520px] flex-col justify-between rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30"
          >
            {/* TOP CONTENT */}
            <div>
              <h3 className="text-3xl font-bold text-white">{title}</h3>

              <div className="mt-6 text-5xl font-bold text-cyan-300">
                {price}
              </div>

              <div className="mt-10 space-y-5">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-white/70"
                  >
                    <div className="h-2 w-2 rounded-full bg-cyan-300" />

                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* BUTTON */}
            <button className="mt-12 w-full rounded-2xl bg-cyan-400 py-4 font-semibold text-black shadow-[0_0_40px_rgba(34,211,238,0.25)] transition duration-300 hover:scale-[1.02] hover:bg-cyan-300">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
