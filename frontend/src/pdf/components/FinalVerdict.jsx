import React from "react";
import { View, Text } from "@react-pdf/renderer";

import styles, { COLORS } from "../reportStyles";

function getGrade(score) {
  if (score >= 90) return "A+";
  if (score >= 80) return "A";
  if (score >= 70) return "B+";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  return "D";
}

function getStatus(score) {
  if (score >= 90)
    return {
      title: "Excellent",
      color: COLORS.success,
    };

  if (score >= 80)
    return {
      title: "Very Good",
      color: COLORS.success,
    };

  if (score >= 70)
    return {
      title: "Good",
      color: COLORS.primary,
    };

  if (score >= 60)
    return {
      title: "Average",
      color: COLORS.warning,
    };

  return {
    title: "Needs Improvement",
    color: COLORS.danger,
  };
}

export default function FinalVerdict({ analysisResult }) {
  const ats = analysisResult?.ats_score || 0;

  const semantic = analysisResult?.semantic_similarity || 0;

  const grade = getGrade(ats);

  const status = getStatus(ats);

  const recommendation =
    ats >= 80
      ? "The resume demonstrates strong ATS compatibility and is well positioned for technical screening. Continue refining projects and measurable achievements to maximize recruiter impact."
      : ats >= 65
        ? "The resume shows good potential but requires additional optimization. Focus on improving ATS keywords, strengthening project descriptions, and adding quantified achievements."
        : "Significant ATS improvements are recommended before applying to competitive positions. Prioritize missing technical skills, keyword alignment, and stronger project documentation.";

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>Final ATS Verdict</Text>

      {/* Top Summary */}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 22,
        }}
      >
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>ATS Grade</Text>

          <Text
            style={[
              styles.statValue,
              {
                fontSize: 34,
                color: COLORS.primary,
              },
            ]}
          >
            {grade}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Overall Status</Text>

          <Text
            style={[
              styles.statValue,
              {
                fontSize: 20,
                color: status.color,
              },
            ]}
          >
            {status.title}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Semantic Match</Text>

          <Text
            style={[
              styles.statValue,
              {
                fontSize: 24,
              },
            ]}
          >
            {semantic}%
          </Text>
        </View>
      </View>

      {/* Recruiter Recommendation */}

      <View
        style={{
          padding: 16,
          backgroundColor: "#111827",
          borderRadius: 10,
          borderWidth: 1,
          borderColor: COLORS.border,
        }}
      >
        <Text
          style={{
            color: COLORS.primary,
            fontWeight: "bold",
            marginBottom: 10,
            fontSize: 12,
          }}
        >
          Recruiter Recommendation
        </Text>

        <Text
          style={{
            color: COLORS.text,
            lineHeight: 1.7,
            fontSize: 10,
          }}
        >
          {recommendation}
        </Text>
      </View>

      {/* Hiring Decision */}

      <View
        style={{
          marginTop: 18,
          padding: 18,
          borderRadius: 10,
          backgroundColor:
            ats >= 80 ? "#052E16" : ats >= 60 ? "#78350F" : "#450A0A",
          borderWidth: 1,
          borderColor:
            ats >= 80 ? "#166534" : ats >= 60 ? "#F59E0B" : "#7F1D1D",
        }}
      >
        <Text
          style={{
            color: ats >= 80 ? "#4ADE80" : ats >= 60 ? "#FBBF24" : "#F87171",
            fontSize: 14,
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          Hiring Recommendation
        </Text>

        <Text
          style={{
            color: COLORS.white,
            fontSize: 11,
            lineHeight: 1.6,
          }}
        >
          {ats >= 80
            ? "Recommended for interview. The resume demonstrates strong technical competency and good ATS readiness."
            : ats >= 65
              ? "Potential candidate. Resume improvements are recommended before applying to highly competitive roles."
              : "Resume requires significant optimization before submission to ATS-driven recruitment processes."}
        </Text>
      </View>

      {/* Footer Note */}

      <View
        style={{
          marginTop: 20,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: COLORS.gray,
            fontSize: 9,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          This report is generated automatically using AI-powered resume
          analysis. Final hiring decisions should always include technical
          interviews, portfolio review, and recruiter evaluation.
        </Text>
      </View>
    </View>
  );
}
