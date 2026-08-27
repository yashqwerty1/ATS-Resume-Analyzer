"use client";

const testimonials = [
  [
    "Aarav Mehta",
    "This AI improved my resume dramatically and helped me get interviews.",
  ],

  [
    "Priya Shah",
    "The ATS insights were incredibly accurate and recruiter-focused.",
  ],

  ["Rohan Patel", "One of the best resume optimization tools I've used."],
];

export default function TestimonialsSection() {
  return (
    <section className="mx-auto mt-32 max-w-7xl px-6">
      <div className="mb-16 text-center">
        <h2 className="text-5xl font-bold text-white">What Users Say</h2>

        <p className="mt-4 text-white/60">
          Trusted by candidates and professionals worldwide.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map(([name, text]) => (
          <div
            key={name}
            className="flex min-h-[300px] flex-col justify-between rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/20"
          >
            {/* REVIEW */}
            <p className="text-lg leading-relaxed text-white/70">
              &ldquo;{text}&rdquo;
            </p>

            {/* USER */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400/20 text-xl font-bold text-cyan-300">
                {name.charAt(0)}
              </div>

              <div>
                <div className="text-lg font-semibold text-cyan-300">
                  {name}
                </div>

                <div className="text-sm text-white/40">Verified User</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
