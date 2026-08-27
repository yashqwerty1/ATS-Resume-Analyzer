import React from "react";
import { View, Text } from "@react-pdf/renderer";
import styles, { COLORS } from "../reportStyles";

function getBarColor(score) {
  if (score >= 80) return "#22C55E";
  if (score >= 65) return "#06B6D4";
  if (score >= 50) return "#F59E0B";
  return "#EF4444";
}

function getFitLevel(score) {
  if (score >= 80) return "Excellent Fit";
  if (score >= 65) return "Strong Fit";
  if (score >= 50) return "Moderate Fit";
  return "Low Fit";
}

function CareerBar({ role, score }) {
  const width = Math.max(0, Math.min(100, score));
  const color = getBarColor(score);

  return (
    <View
      style={{
        marginBottom: 16,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 5,
        }}
      >
        <Text
          style={{
            color: COLORS.white,
            fontSize: 11,
            fontWeight: "bold",
          }}
        >
          {role}
        </Text>

        <Text
          style={{
            color,
            fontSize: 10,
            fontWeight: "bold",
          }}
        >
          {score}% • {getFitLevel(score)}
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

export default function CareerMatch({ analysisResult }) {
  const careerMatches = analysisResult.career_matches || {};

  const sortedMatches = Object.entries(careerMatches).sort(
    (a, b) => b[1] - a[1],
  );

  const bestMatch = sortedMatches[0];

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>Career Match Analysis</Text>

      {bestMatch && (
        <View
          style={{
            backgroundColor: "#111827",
            borderWidth: 1,
            borderColor: COLORS.border,
            borderRadius: 10,
            padding: 16,
            marginBottom: 20,
          }}
        >
          <Text
            style={{
              color: COLORS.primary,
              fontSize: 11,
              marginBottom: 8,
              fontWeight: "bold",
            }}
          >
            Best Career Match
          </Text>

          <Text
            style={{
              color: COLORS.white,
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            {bestMatch[0]}
          </Text>

          <Text
            style={{
              marginTop: 4,
              color: getBarColor(bestMatch[1]),
              fontSize: 12,
              fontWeight: "bold",
            }}
          >
            {bestMatch[1]}% Compatibility
          </Text>
        </View>
      )}

      {sortedMatches.map(([role, score]) => (
        <CareerBar key={role} role={role} score={score} />
      ))}

      <View
        style={{
          marginTop: 18,
          padding: 14,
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
            marginBottom: 8,
            fontSize: 11,
          }}
        >
          Career Recommendation
        </Text>

        <Text
          style={{
            color: COLORS.text,
            fontSize: 10,
            lineHeight: 1.6,
          }}
        >
          {bestMatch
            ? `Based on the current resume, the strongest alignment is with the ${bestMatch[0]} role. Strengthening missing skills and improving ATS optimization can further increase compatibility with other related positions.`
            : "No career match information is available."}
        </Text>
      </View>
    </View>
  );
}
