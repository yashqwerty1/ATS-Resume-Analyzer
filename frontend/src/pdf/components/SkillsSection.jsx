import React from "react";
import { View, Text } from "@react-pdf/renderer";

import styles, { COLORS } from "../reportStyles";

function SkillChip({ text, type = "default" }) {
  let background = "#111827";
  let border = COLORS.border;
  let color = COLORS.white;

  if (type === "matched") {
    background = "#052E16";
    border = "#166534";
    color = "#4ADE80";
  }

  if (type === "missing") {
    background = "#450A0A";
    border = "#7F1D1D";
    color = "#FCA5A5";
  }

  return (
    <View
      style={{
        backgroundColor: background,
        borderWidth: 1,
        borderColor: border,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingVertical: 5,
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      <Text
        style={{
          color,
          fontSize: 9,
        }}
      >
        {text}
      </Text>
    </View>
  );
}

function SkillCategory({ title, skills }) {
  if (!skills || skills.length === 0) return null;

  return (
    <View
      style={{
        marginBottom: 18,
      }}
    >
      <Text
        style={{
          color: COLORS.primary,
          fontSize: 11,
          fontWeight: "bold",
          marginBottom: 8,
        }}
      >
        {title}
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        {skills.map((skill) => (
          <SkillChip key={skill} text={skill} />
        ))}
      </View>
    </View>
  );
}

export default function SkillsSection({ analysisResult }) {
  const matched = analysisResult.matched_skills || [];

  const missing = analysisResult.missing_skills || [];

  const categories = analysisResult.categorized_resume_skills || {};

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>Skills Analysis</Text>

      {/* Summary */}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 18,
        }}
      >
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Skills Found</Text>

          <Text style={styles.statValue}>
            {analysisResult.resume_skills?.length || 0}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Matched</Text>

          <Text
            style={[
              styles.statValue,
              {
                color: "#22C55E",
              },
            ]}
          >
            {matched.length}
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Missing</Text>

          <Text
            style={[
              styles.statValue,
              {
                color: "#EF4444",
              },
            ]}
          >
            {missing.length}
          </Text>
        </View>
      </View>

      {/* Matched Skills */}

      <Text
        style={{
          color: "#4ADE80",
          fontWeight: "bold",
          marginBottom: 8,
          fontSize: 11,
        }}
      >
        Matched Skills
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          marginBottom: 18,
        }}
      >
        {matched.length === 0 ? (
          <Text
            style={{
              color: COLORS.muted,
            }}
          >
            No matched skills detected.
          </Text>
        ) : (
          matched.map((skill) => (
            <SkillChip key={skill} text={skill} type="matched" />
          ))
        )}
      </View>

      {/* Missing Skills */}

      <Text
        style={{
          color: "#F87171",
          fontWeight: "bold",
          marginBottom: 8,
          fontSize: 11,
        }}
      >
        Missing Skills
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          marginBottom: 18,
        }}
      >
        {missing.length === 0 ? (
          <Text
            style={{
              color: COLORS.muted,
            }}
          >
            No missing skills detected.
          </Text>
        ) : (
          missing.map((skill) => (
            <SkillChip key={skill} text={skill} type="missing" />
          ))
        )}
      </View>

      {/* Skill Categories */}

      <Text
        style={{
          color: COLORS.white,
          fontWeight: "bold",
          fontSize: 12,
          marginBottom: 12,
        }}
      >
        Categorized Skills
      </Text>

      {Object.entries(categories).map(([category, skills]) => (
        <SkillCategory key={category} title={category} skills={skills} />
      ))}
    </View>
  );
}
    