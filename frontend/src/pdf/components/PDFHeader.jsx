import React from "react";
import { View, Text } from "@react-pdf/renderer";

import styles, { COLORS } from "../reportStyles";

export default function PDFHeader({ analysisResult }) {
  const score = analysisResult?.ats_score ?? 0;
  const similarity = analysisResult?.semantic_similarity ?? 0;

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

  const recruiterDecision =
    score >= 80 && similarity >= 70
      ? "RECOMMENDED"
      : score >= 60
        ? "CONSIDER"
        : "NEEDS IMPROVEMENT";

  const decisionColor =
    recruiterDecision === "RECOMMENDED"
      ? COLORS.success
      : recruiterDecision === "CONSIDER"
        ? COLORS.warning
        : COLORS.danger;

  return (
    <View
      style={{
        marginBottom: 24,
      }}
    >
      {/* Top Banner */}

      <View
        style={{
          borderBottomWidth: 2,
          borderBottomColor: COLORS.primary,
          paddingBottom: 16,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            color: COLORS.primary,
            marginBottom: 8,
          }}
        >
          AI Powered Resume Intelligence
        </Text>

        <Text style={styles.title}>AI Resume Analysis Report</Text>

        <Text style={styles.subtitle}>Professional ATS Screening Report</Text>
      </View>

      {/* Candidate */}

      <View
        style={{
          marginTop: 20,
        }}
      >
        <Text
          style={{
            color: COLORS.white,
            fontSize: 14,
            fontWeight: "bold",
          }}
        >
          {analysisResult.filename}
        </Text>

        <Text
          style={{
            marginTop: 5,
            color: COLORS.muted,
            fontSize: 10,
          }}
        >
          Generated on {new Date().toLocaleString()}
        </Text>
      </View>

      {/* ATS Summary */}

      <View
        style={{
          marginTop: 22,
          flexDirection: "row",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        {/* ATS Score */}

        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.card,
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 10,
            padding: 14,
          }}
        >
          <Text
            style={{
              color: COLORS.muted,
              fontSize: 10,
            }}
          >
            ATS SCORE
          </Text>

          <Text
            style={{
              marginTop: 8,
              color: COLORS.primary,
              fontSize: 26,
              fontWeight: "bold",
            }}
          >
            {score}%
          </Text>
        </View>

        {/* Grade */}

        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.card,
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 10,
            padding: 14,
          }}
        >
          <Text
            style={{
              color: COLORS.muted,
              fontSize: 10,
            }}
          >
            ATS GRADE
          </Text>

          <Text
            style={{
              marginTop: 8,
              color: COLORS.white,
              fontSize: 26,
              fontWeight: "bold",
            }}
          >
            {grade}
          </Text>
        </View>

        {/* Recruiter Decision */}

        <View
          style={{
            flex: 1.3,
            backgroundColor: COLORS.card,
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 10,
            padding: 14,
          }}
        >
          <Text
            style={{
              color: COLORS.muted,
              fontSize: 10,
            }}
          >
            RECRUITER DECISION
          </Text>

          <Text
            style={{
              marginTop: 8,
              color: decisionColor,
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            {recruiterDecision}
          </Text>
        </View>
      </View>
    </View>
  );
}
