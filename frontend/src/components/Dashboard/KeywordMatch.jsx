"use client";

import useAnalysisStore from "@/store/useAnalysisStore";

export default function KeywordMatch() {
  const { analysisResult } = useAnalysisStore();

  if (!analysisResult) return null;

  const keywords = analysisResult.matched_skills || [];

  return (
    <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
      <h3 className="text-2xl font-semibold text-white">Matched Skills</h3>

      <div className="mt-6 flex flex-wrap gap-4">
        {keywords.length > 0 ? (
          keywords.map((keyword) => (
            <div
              key={keyword}
              className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300"
            >
              {keyword}
            </div>
          ))
        ) : (
          <p className="text-white/50">No matched skills found</p>
        )}
      </div>
    </div>
  );
}
