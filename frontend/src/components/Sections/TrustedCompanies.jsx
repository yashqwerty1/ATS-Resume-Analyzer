"use client";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Netflix",
  "OpenAI",
];

export default function TrustedCompanies() {
  return (
    <section className="mx-auto mt-32 max-w-7xl px-6">
      <div className="text-center">
        <p className="text-white/50">Trusted by candidates applying to</p>

        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-6">
          {companies.map((company) => (
            <div
              key={company}
              className="rounded-2xl border border-white/10 bg-white/5 py-5 text-center text-lg font-semibold text-white/70 backdrop-blur-xl"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
