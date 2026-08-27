import React from "react";
import { View, Text } from "@react-pdf/renderer";

import styles, { COLORS } from "../reportStyles";

export default function CandidateProfile({ analysisResult }) {
  const {
    filename,
    email,
    phone,
    resume_skills = [],
    missing_skills = [],
    semantic_similarity = 0,
    ats_score = 0,
  } = analysisResult;

  const profile = [
    {
      label: "Resume",
      value: filename || "N/A",
    },
    {
      label: "Email",
      value: email || "Not Detected",
    },
    {
      label: "Phone",
      value: phone || "Not Detected",
    },
    {
      label: "Skills Detected",
      value: resume_skills.length,
    },
    {
      label: "Missing Skills",
      value: missing_skills.length,
    },
    {
      label: "Semantic Match",
      value: `${semantic_similarity}%`,
    },
    {
      label: "ATS Score",
      value: `${ats_score}%`,
    },
    {
      label: "Generated",
      value: new Date().toLocaleDateString(),
    },
  ];

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>Candidate Profile</Text>

      {/* Profile Grid */}

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {profile.map((item) => (
          <View
            key={item.label}
            style={{
              width: "48%",
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                color: COLORS.muted,
                fontSize: 9,
              }}
            >
              {item.label}
            </Text>

            <Text
              style={{
                marginTop: 4,
                color: COLORS.white,
                fontSize: 11,
                fontWeight: "bold",
              }}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      {/* Divider */}

      <View style={styles.divider} />

      {/* Executive Summary */}

      <Text style={styles.sectionTitle}>Executive Summary</Text>

      <Text style={styles.paragraph}>
        {analysisResult.resume_summary || "No executive summary generated."}
      </Text>

      {/* Quick Statistics */}

      <View
        style={{
          marginTop: 18,
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Skills</Text>

          <Text style={styles.statValue}>{resume_skills.length}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Missing</Text>

          <Text style={styles.statValue}>{missing_skills.length}</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>ATS</Text>

          <Text style={styles.statValue}>{ats_score}%</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Match</Text>

          <Text style={styles.statValue}>{semantic_similarity}%</Text>
        </View>
      </View>
    </View>
  );
}
