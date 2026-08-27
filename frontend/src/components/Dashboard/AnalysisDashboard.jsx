"use client";

import SkillRadarChart from "./SkillRadarChart";
import ScoreGauge from "./ScoreGauge";
import AnalysisHistory from "./AnalysisHistory";
import ResumePreview from "./ResumePreview";
import ReportGenerator from "./ReportGenerator";

import useAnalysisStore from "@/store/useAnalysisStore";

export default function AnalysisDashboard() {
  const { analysisResult } = useAnalysisStore();

  if (!analysisResult) {
    return (
      <section className="relative z-10 mx-auto mt-12 max-w-7xl px-6 pb-20">
        <div className="rounded-[32px] border border-cyan-400/10 bg-white/5 p-10 text-center backdrop-blur-2xl">
          <h2 className="mb-4 text-3xl font-bold text-white">
            No Analysis Available
          </h2>

          <p className="text-white/60">
            Upload a resume from the home page to generate ATS analysis.
          </p>
        </div>
      </section>
    );
  }

  const strengths = [...(analysisResult.resume_strengths || [])];

  const weaknesses = [...(analysisResult.resume_weaknesses || [])];

  if (
    analysisResult.ats_score >= 70 &&
    !strengths.includes("Strong ATS Compatibility")
  ) {
    strengths.push("Strong ATS Compatibility");
  }

  if (
    analysisResult.resume_skills?.length >= 15 &&
    !strengths.includes("Strong Technical Skill Set")
  ) {
    strengths.push("Strong Technical Skill Set");
  }

  if (
    analysisResult.semantic_similarity >= 40 &&
    !strengths.includes("Good Resume Relevance")
  ) {
    strengths.push("Good Resume Relevance");
  }

  if (
    analysisResult.missing_skills?.length > 0 &&
    !weaknesses.some((item) => item.includes("important skills"))
  ) {
    weaknesses.push(
      `Missing ${analysisResult.missing_skills.length} important skills`,
    );
  }

  if (
    analysisResult.semantic_similarity < 50 &&
    !weaknesses.includes("Resume can be better aligned to target roles")
  ) {
    weaknesses.push("Resume can be better aligned to target roles");
  }

  return (
    <section className="relative z-10 mx-auto mt-8 max-w-7xl px-6">
      {/* HEADER */}

      <div className="mb-8">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm font-medium text-cyan-300">
              AI Powered Resume Intelligence
            </div>

            <h1 className="mt-5 text-5xl font-bold tracking-tight text-white">
              AI Analysis Dashboard
            </h1>

            <p className="mt-3 text-lg text-white/60">
              Real-time ATS analysis powered by AI
            </p>

            <p className="mt-3 text-cyan-300">{analysisResult.filename}</p>
          </div>

          <ReportGenerator analysisResult={analysisResult} />
        </div>
      </div>

      <div className="grid gap-6">
        {/* RESUME OVERVIEW */}

        <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
          <h3 className="mb-6 text-2xl font-bold text-white">
            Resume Overview
          </h3>

          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <p className="text-white/50">ATS Score</p>

              <p className="text-4xl font-bold text-cyan-300">
                {analysisResult.ats_score}%
              </p>
            </div>

            <div>
              <p className="text-white/50">Semantic Match</p>

              <p className="text-4xl font-bold text-purple-300">
                {analysisResult.semantic_similarity}
              </p>
            </div>

            <div>
              <p className="text-white/50">Skills Found</p>

              <p className="text-4xl font-bold text-green-300">
                {analysisResult.resume_skills?.length || 0}
              </p>
            </div>

            <div>
              <p className="text-white/50">Missing Skills</p>

              <p className="text-4xl font-bold text-red-300">
                {analysisResult.missing_skills?.length || 0}
              </p>
            </div>
          </div>
        </div>

        {/* AI SUMMARY */}

        <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
          <h3 className="mb-4 text-2xl font-bold text-white">
            AI Resume Summary
          </h3>

          <p className="leading-8 text-white/80">
            {analysisResult.resume_summary || "No AI summary available."}
          </p>
        </div>

        {/* SCORE + RADAR */}

        <div className="grid gap-6 lg:grid-cols-3">
          <ScoreGauge analysisResult={analysisResult} />

          <div className="lg:col-span-2">
            <SkillRadarChart analysisResult={analysisResult} />
          </div>
        </div>

        {/* PREVIEW + HISTORY */}

        <div className="grid gap-6 lg:grid-cols-3">
          <ResumePreview analysisResult={analysisResult} />

          <div className="lg:col-span-2">
            <AnalysisHistory />
          </div>
        </div>

        {/* STRENGTHS & WEAKNESSES */}

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] border border-green-500/20 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-green-400">
              Strengths
            </h3>

            {strengths.map((item) => (
              <div
                key={item}
                className="mb-3 rounded-xl bg-green-500/10 p-3 text-green-300"
              >
                ✓ {item}
              </div>
            ))}

            {strengths.length === 0 && (
              <div className="text-white/50">No strengths detected yet.</div>
            )}
          </div>

          <div className="rounded-[30px] border border-red-500/20 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-red-400">Weaknesses</h3>

            {weaknesses.map((item) => (
              <div
                key={item}
                className="mb-3 rounded-xl bg-red-500/10 p-3 text-red-300"
              >
                ⚠ {item}
              </div>
            ))}

            {weaknesses.length === 0 && (
              <div className="text-white/50">No weaknesses detected.</div>
            )}
          </div>
        </div>

        {/* MATCHED SKILLS + CAREER MATCH */}

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[30px] border border-green-500/20 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-green-400">
              Matched Skills
            </h3>

            <div className="flex flex-wrap gap-3">
              {analysisResult.matched_skills?.map((skill) => (
                <div
                  key={skill}
                  className="rounded-full bg-green-500/10 px-4 py-2 text-green-300"
                >
                  ✓ {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-white">Career Match</h3>

            <div className="max-h-[420px] space-y-5 overflow-y-auto pr-2">
              {Object.entries(analysisResult.career_matches || {}).map(
                ([role, score]) => (
                  <div key={role}>
                    <div className="mb-2 flex justify-between">
                      <span className="text-white">{role}</span>

                      <span className="font-bold text-cyan-300">{score}%</span>
                    </div>

                    <div className="h-3 rounded-full bg-white/10">
                      <div
                        className="h-3 rounded-full bg-cyan-400 transition-all duration-1000"
                        style={{
                          width: `${score}%`,
                        }}
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* LEARNING ROADMAP */}

          <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-white">
              Learning Roadmap
            </h3>

            <div className="space-y-4">
              {analysisResult.learning_roadmap?.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-cyan-400/10 bg-black/20 p-5"
                >
                  <div className="mb-2 text-sm font-semibold text-cyan-300">
                    Week {index + 1}
                  </div>

                  <div className="text-white/80">{item}</div>
                </div>
              ))}
            </div>
          </div>

          {/* SKILL CATEGORIES */}

          <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-white">
              Skill Categories
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(
                analysisResult.categorized_resume_skills || {},
              ).map(([category, skills]) => (
                <div key={category} className="rounded-xl bg-black/20 p-4">
                  <h4 className="mb-3 font-semibold text-cyan-300">
                    {category}
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MISSING SKILLS */}

          <div className="rounded-[30px] border border-red-500/20 bg-white/5 p-8 backdrop-blur-2xl">
            <h3 className="mb-6 text-2xl font-bold text-red-400">
              Missing Skills
            </h3>

            <div className="flex flex-wrap gap-3">
              {analysisResult.missing_skills?.map((skill) => (
                <div
                  key={skill}
                  className="rounded-full bg-red-500/10 px-4 py-2 text-red-300"
                >
                  ✗ {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RECOMMENDATIONS */}

        <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
          <h3 className="mb-6 text-2xl font-bold text-white">
            AI Recommendations
          </h3>

          <div className="max-h-[500px] space-y-4 overflow-y-auto pr-2">
            {analysisResult.recommendations?.map((recommendation, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-black/20 p-4 text-white/80"
              >
                {recommendation}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
