import React from "react";
import { View, Text } from "@react-pdf/renderer";
import styles, { COLORS } from "../reportStyles";

function RecommendationItem({ title, description, priority }) {
  const priorityColor =
    priority === "High"
      ? "#EF4444"
      : priority === "Medium"
        ? "#F59E0B"
        : "#22C55E";

  return (
    <View
      style={{
        marginBottom: 14,
        padding: 12,
        backgroundColor: "#111827",
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <Text
          style={{
            color: COLORS.white,
            fontSize: 11,
            fontWeight: "bold",
          }}
        >
          {title}
        </Text>

        <Text
          style={{
            color: priorityColor,
            fontSize: 10,
            fontWeight: "bold",
          }}
        >
          {priority}
        </Text>
      </View>

      <Text
        style={{
          color: COLORS.text,
          fontSize: 10,
          lineHeight: 1.5,
        }}
      >
        {description}
      </Text>
    </View>
  );
}

export default function Recommendations({ analysisResult }) {
  const recommendations = analysisResult.recommendations || [];

  const roadmap = analysisResult.learning_roadmap || [];

  const missingSkills = analysisResult.missing_skills || [];

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Recommendations & Action Plan</Text>

      {/* AI Recommendations */}

      <Text
        style={{
          color: COLORS.primary,
          fontWeight: "bold",
          marginBottom: 10,
          fontSize: 12,
        }}
      >
        AI Recommendations
      </Text>

      {recommendations.length === 0 ? (
        <RecommendationItem
          title="Resume Quality"
          priority="Low"
          description="Your resume already aligns well with the supplied job description. Continue refining projects and achievements."
        />
      ) : (
        recommendations.map((item, index) => (
          <RecommendationItem
            key={index}
            title={`Recommendation ${index + 1}`}
            description={item}
            priority="Medium"
          />
        ))
      )}

      {/* Missing Skills */}

      {missingSkills.length > 0 && (
        <>
          <Text
            style={{
              color: COLORS.primary,
              fontWeight: "bold",
              marginTop: 18,
              marginBottom: 10,
              fontSize: 12,
            }}
          >
            Priority Skills to Learn
          </Text>

          {missingSkills.map((skill, index) => (
            <RecommendationItem
              key={index}
              title={skill}
              priority="High"
              description={`Gain hands-on experience with ${skill} through projects, certifications, or practical implementation before applying for similar roles.`}
            />
          ))}
        </>
      )}

      {/* Learning Roadmap */}

      {roadmap.length > 0 && (
        <>
          <Text
            style={{
              color: COLORS.primary,
              fontWeight: "bold",
              marginTop: 18,
              marginBottom: 10,
              fontSize: 12,
            }}
          >
            Suggested Learning Roadmap
          </Text>

          {roadmap.map((item, index) => (
            <RecommendationItem
              key={index}
              title={`Step ${index + 1}`}
              priority="Medium"
              description={item}
            />
          ))}
        </>
      )}

      {/* Recruiter Advice */}

      <View
        style={{
          marginTop: 20,
          padding: 14,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: COLORS.border,
          backgroundColor: "#111827",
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
          Recruiter Advice
        </Text>

        <Text
          style={{
            color: COLORS.text,
            fontSize: 10,
            lineHeight: 1.6,
          }}
        >
          Prioritize measurable project outcomes, quantified achievements, and
          role-specific keywords. Recruiters typically spend only a few seconds
          scanning each resume, so ensuring clear technical strengths and ATS
          compatibility significantly improves the likelihood of progressing to
          the interview stage.
        </Text>
      </View>
    </View>
  );
}
