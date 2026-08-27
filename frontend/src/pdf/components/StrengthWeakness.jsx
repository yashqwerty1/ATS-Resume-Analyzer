import React from "react";
import { View, Text } from "@react-pdf/renderer";

import styles, { COLORS } from "../reportStyles";

function ListItem({ text, color }) {
  return (
    <View
      style={{
        flexDirection: "row",
        marginBottom: 10,
      }}
    >
      <Text
        style={{
          color,
          marginRight: 8,
          fontSize: 11,
        }}
      >
        ●
      </Text>

      <Text
        style={{
          flex: 1,
          color: COLORS.text,
          fontSize: 10,
          lineHeight: 1.5,
        }}
      >
        {text}
      </Text>
    </View>
  );
}

export default function StrengthWeakness({ analysisResult }) {
  const strengths = analysisResult.resume_strengths || [];

  const weaknesses = analysisResult.resume_weaknesses || [];

  return (
    <View style={styles.section} wrap={false}>
      <Text style={styles.sectionTitle}>Resume Assessment</Text>

      <View
        style={{
          flexDirection: "row",
          gap: 16,
        }}
      >
        {/* Strengths */}

        <View
          style={{
            flex: 1,
            backgroundColor: "#052E16",
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#166534",
            padding: 14,
          }}
        >
          <Text
            style={{
              color: "#4ADE80",
              fontSize: 13,
              fontWeight: "bold",
              marginBottom: 12,
            }}
          >
            Strengths
          </Text>

          {strengths.length === 0 ? (
            <Text
              style={{
                color: COLORS.muted,
                fontSize: 10,
              }}
            >
              No strengths identified.
            </Text>
          ) : (
            strengths.map((item, index) => (
              <ListItem key={index} text={item} color="#22C55E" />
            ))
          )}
        </View>

        {/* Weaknesses */}

        <View
          style={{
            flex: 1,
            backgroundColor: "#450A0A",
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#7F1D1D",
            padding: 14,
          }}
        >
          <Text
            style={{
              color: "#F87171",
              fontSize: 13,
              fontWeight: "bold",
              marginBottom: 12,
            }}
          >
            Weaknesses
          </Text>

          {weaknesses.length === 0 ? (
            <Text
              style={{
                color: COLORS.muted,
                fontSize: 10,
              }}
            >
              No significant weaknesses detected.
            </Text>
          ) : (
            weaknesses.map((item, index) => (
              <ListItem key={index} text={item} color="#EF4444" />
            ))
          )}
        </View>
      </View>

      {/* Summary */}

      <View
        style={{
          marginTop: 18,
          backgroundColor: "#111827",
          borderRadius: 10,
          borderWidth: 1,
          borderColor: COLORS.border,
          padding: 14,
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
          Recruiter Insight
        </Text>

        <Text
          style={{
            color: COLORS.text,
            fontSize: 10,
            lineHeight: 1.6,
          }}
        >
          {strengths.length > weaknesses.length
            ? "The resume demonstrates more strengths than weaknesses and is generally well aligned with the target role. Addressing the remaining gaps can further improve ATS performance."
            : "The resume would benefit from improvements in keyword optimization, missing technical skills, and project descriptions before applying to highly competitive roles."}
        </Text>
      </View>
    </View>
  );
}
