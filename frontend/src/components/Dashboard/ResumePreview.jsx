"use client";

export default function ResumePreview({ analysisResult }) {
  if (!analysisResult) return null;

  return (
    <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
      <h3 className="mb-6 text-2xl font-bold text-white">Resume Preview</h3>

      <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
        <p className="mb-3 text-cyan-300">{analysisResult.filename}</p>

        <div className="space-y-3 text-sm text-white/70">
          <p>Skills Detected: {analysisResult.resume_skills?.length || 0}</p>

          <p>ATS Score: {analysisResult.ats_score}%</p>

          <p>Semantic Match: {analysisResult.semantic_similarity}%</p>
        </div>
      </div>
    </div>
  );
}
