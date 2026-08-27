"use client";
import CountUp from "react-countup";
export default function ScoreGauge({ analysisResult }) {
  if (!analysisResult) return null;

  const score = analysisResult.ats_score || 0;

  const grade =
    score >= 90
      ? "A+"
      : score >= 80
        ? "A"
        : score >= 70
          ? "B+"
          : score >= 60
            ? "B"
            : score >= 50
              ? "C"
              : "D";

  const circumference = 2 * Math.PI * 85;

  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="h-full rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
      <h3 className="mb-8 text-2xl font-bold text-white">ATS Performance</h3>

      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <svg width="210" height="210" className="-rotate-90">
            <circle
              cx="105"
              cy="105"
              r="85"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="14"
              fill="transparent"
            />

            <circle
              cx="105"
              cy="105"
              r="85"
              stroke="#22d3ee"
              strokeWidth="14"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <h2 className="text-4xl font-bold text-cyan-300">
              <CountUp end={score} duration={1.8} />%
            </h2>

            <p className="mt-2 text-white/60">ATS Score</p>

            <div className="mt-2 text-3xl font-bold text-white">{grade}</div>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-5">
        <Metric label="Skills" value={analysisResult.skills_score} />

        <Metric label="Keywords" value={analysisResult.keyword_score} />

        <Metric label="Projects" value={analysisResult.project_score} />

        <Metric label="Experience" value={analysisResult.experience_score} />
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-white/70">{label}</span>

        <span className="font-semibold text-cyan-300">{value}%</span>
      </div>

      <div className="h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-cyan-400 transition-all duration-700"
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}
