"use client";

const steps = [
  ["Upload Resume", "Upload your PDF or DOCX resume instantly."],

  ["AI Analysis", "Advanced AI scans formatting, ATS score, and keywords."],

  ["Get Insights", "Receive recruiter-grade suggestions and improvements."],
];

export default function HowItWorks() {
  return (
    <section className="mx-auto mt-32 max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="text-5xl font-bold text-white">How It Works</h2>

        <p className="mt-4 text-white/60">
          Simple workflow powered by advanced AI.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {steps.map(([title, desc], index) => (
          <div
            key={title}
            className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400/10 text-2xl font-bold text-cyan-300">
              {index + 1}
            </div>

            <h3 className="text-2xl font-semibold text-white">{title}</h3>

            <p className="mt-4 leading-relaxed text-white/60">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
