import React from "react";
import { View, Text } from "@react-pdf/renderer";

import styles, { COLORS } from "../reportStyles";

function ProgressBar({ label, value, color = COLORS.primary }) {
  const width = Math.max(0, Math.min(100, Number(value) || 0));

  return (
    <View
      style={{
        marginBottom: 14,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 4,
        }}
      >
        <Text
          style={{
            fontSize: 10,
            color: COLORS.text,
          }}
        >
          {label}
        </Text>

        <Text
          style={{
            fontSize: 10,
            color: COLORS.white,
            fontWeight: "bold",
          }}
        >
          {width}%
        </Text>
      </View>

      <View
        style={{
          height: 8,
          backgroundColor: "#1E293B",
          borderRadius: 20,
        }}
      >
        <View
          style={{
            width: `${width}%`,
            height: 8,
            borderRadius: 20,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

export default function ATSOverview({ analysisResult }) {
  const ats = analysisResult?.ats_score || 0;
  const skills = analysisResult?.skills_score || 0;
  const keywords = analysisResult?.keyword_score || 0;
  const projects = analysisResult?.project_score || 0;
  const experience = analysisResult?.experience_score || 0;
  const similarity = analysisResult?.semantic_similarity || 0;

  const grade =
    ats >= 90
      ? "A+"
      : ats >= 80
        ? "A"
        : ats >= 70
          ? "B+"
          : ats >= 60
            ? "B"
            : ats >= 50
              ? "C"
              : "D";

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>ATS Performance Overview</Text>

      {/* Top Summary */}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>ATS SCORE</Text>

          <Text
            style={[
              styles.statValue,
              {
                color: COLORS.primary,
                fontSize: 28,
              },
            ]}
          >
            {ats}%
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>ATS GRADE</Text>

          <Text
            style={[
              styles.statValue,
              {
                fontSize: 28,
              },
            ]}
          >
            {grade}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>SEMANTIC MATCH</Text>

          <Text
            style={[
              styles.statValue,
              {
                color: "#A78BFA",
                fontSize: 28,
              },
            ]}
          >
            {similarity}%
          </Text>
        </View>
      </View>

      {/* Detailed Breakdown */}

      <Text
        style={{
          marginBottom: 10,
          color: COLORS.white,
          fontSize: 12,
          fontWeight: "bold",
        }}
      >
        Score Breakdown
      </Text>

      <ProgressBar label="Skills Match" value={skills} />

      <ProgressBar label="Keyword Coverage" value={keywords} color="#22D3EE" />

      <ProgressBar label="Project Quality" value={projects} color="#22C55E" />

      <ProgressBar
        label="Experience Strength"
        value={experience}
        color="#F59E0B"
      />

      {/* ATS Interpretation */}

      <View
        style={{
          marginTop: 18,
          padding: 14,
          backgroundColor: "#111827",
          borderRadius: 8,
          borderWidth: 1,
          borderColor: COLORS.border,
        }}
      >
        <Text
          style={{
            color: COLORS.primary,
            fontWeight: "bold",
            marginBottom: 8,
            fontSize: 11,
          }}
        >
          ATS Interpretation
        </Text>

        <Text
          style={{
            color: COLORS.text,
            lineHeight: 1.6,
            fontSize: 10,
          }}
        >
          {ats >= 80
            ? "This resume demonstrates excellent ATS compatibility and should perform well in automated screening systems."
            : ats >= 65
              ? "The resume is moderately optimized for ATS systems. Improving missing skills and keyword alignment will significantly improve ranking."
              : "The resume requires substantial ATS optimization. Focus on adding missing skills, improving keyword density, and strengthening project descriptions."}
        </Text>
      </View>
    </View>
  );
}
