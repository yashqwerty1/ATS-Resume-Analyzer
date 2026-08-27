"use client";

import useAnalysisStore from "@/store/useAnalysisStore";

export default function ResumeMetrics() {
  const { analysisResult } = useAnalysisStore();

  if (!analysisResult) return null;

  const metrics = [
    ["Keywords", `${analysisResult.keyword_score || 0}%`],
    ["Skills", `${analysisResult.skills_score || 0}%`],
    ["Projects", `${analysisResult.project_score || 0}%`],
    ["Experience", `${analysisResult.experience_score || 0}%`],
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {metrics.map(([title, value]) => (
        <div
          key={title}
          className="rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl"
        >
          <p className="text-white/50">{title}</p>

          <h3 className="mt-4 text-4xl font-bold text-cyan-300">{value}</h3>
        </div>
      ))}
    </div>
  );
}
