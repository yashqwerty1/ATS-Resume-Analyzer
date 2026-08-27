"use client";

const faqs = [
  [
    "How accurate is the ATS analysis?",
    "Our AI engine is trained on modern ATS parsing standards used by recruiters globally.",
  ],

  [
    "Can I upload PDF resumes?",
    "Yes. PDF and DOCX resumes are fully supported.",
  ],

  [
    "Does AI rewrite resumes?",
    "Yes. Smart AI suggestions improve readability, keywords, and recruiter appeal.",
  ],
];

export default function FAQSection() {
  return (
    <section className="mx-auto mt-32 max-w-5xl px-6">
      <div className="mb-14 text-center">
        <h2 className="text-5xl font-bold text-white">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-6">
        {faqs.map(([question, answer]) => (
          <div
            key={question}
            className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h3 className="text-xl font-semibold text-white">{question}</h3>

            <p className="mt-4 leading-relaxed text-white/60">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
