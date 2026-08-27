"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function SkillRadarChart({ analysisResult }) {
  if (!analysisResult) return null;

  const categories = analysisResult.categorized_resume_skills || {};

  const data = Object.entries(categories).map(([category, skills]) => ({
    category,
    value: skills.length,
  }));

  return (
    <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
      <h3 className="mb-6 text-2xl font-bold text-white">
        Skill Radar Analysis
      </h3>

      <div className="h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid stroke="rgba(255,255,255,0.12)" />

            <PolarRadiusAxis stroke="rgba(255,255,255,0.2)" />

            <PolarAngleAxis
              dataKey="category"
              tick={{
                fill: "#67e8f9",
                fontSize: 12,
              }}
            />

            <Radar
              dataKey="value"
              stroke="#22d3ee"
              fill="#22d3ee"
              fillOpacity={0.4}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
