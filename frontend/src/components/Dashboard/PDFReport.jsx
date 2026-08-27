"use client";

export default function PDFReport({ analysisResult }) {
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
  const recruiterDecision =
    score >= 80 && (analysisResult.semantic_similarity || 0) >= 70
      ? "RECOMMENDED"
      : "NEEDS IMPROVEMENT";

  const semanticGrade =
    (analysisResult.semantic_similarity || 0) >= 85
      ? "Excellent"
      : (analysisResult.semantic_similarity || 0) >= 70
        ? "Good"
        : (analysisResult.semantic_similarity || 0) >= 50
          ? "Average"
          : "Poor";

  return (
    <div
      id="pdf-report"
      style={{
        width: "794px",
        minHeight: "1123px",

        background: "linear-gradient(180deg,#020617 0%,#081226 100%)",

        color: "#ffffff",

        fontFamily: "'Inter', Arial, sans-serif",

        padding: "45px",

        boxSizing: "border-box",

        position: "relative",

        overflow: "hidden",
      }}
    >
      {/* Decorative Top Bar */}

      <div
        style={{
          position: "absolute",

          top: 0,

          left: 0,

          width: "100%",

          height: "8px",

          background: "linear-gradient(90deg,#06b6d4,#3b82f6,#8b5cf6)",
        }}
      />
      {/* ===================================================== */}
      {/* HEADER */}
      {/* ===================================================== */}

      <div
        style={{
          display: "flex",

          justifyContent: "space-between",

          alignItems: "center",

          marginBottom: "35px",

          paddingBottom: "25px",

          borderBottom: "2px solid rgba(255,255,255,.08)",
        }}
      >
        <div>
          <div
            style={{
              color: "#22d3ee",

              fontSize: "16px",

              fontWeight: 700,

              letterSpacing: "2px",

              textTransform: "uppercase",
            }}
          >
            AI Resume Analyzer
          </div>

          <div
            style={{
              fontSize: "38px",

              fontWeight: 800,

              marginTop: "8px",
            }}
          >
            ATS Resume Report
          </div>
          <div
            style={{
              fontSize: "14px",
              color: "#94a3b8",
              marginTop: "6px",
            }}
          >
            Professional Resume Intelligence Platform
          </div>

          <div
            style={{
              color: "#94a3b8",

              marginTop: "12px",

              fontSize: "15px",
            }}
          >
            Generated on {new Date().toLocaleString()}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "#22d3ee",
              color: "#020617",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: "800",
            }}
          >
            {(analysisResult.name || analysisResult.filename || "R")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div style={{ textAlign: "right" }}>
            <div
              style={{
                color: "#94a3b8",
                fontSize: "14px",
              }}
            >
              Resume
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: "700",
              }}
            >
              {analysisResult.filename || "Unknown Resume"}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* ATS HERO */}
      {/* ===================================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr",
          gap: "25px",
          marginBottom: "35px",
        }}
      >
        {/* LEFT */}

        <div
          style={{
            background: "#071225",
            borderRadius: "22px",
            padding: "32px",
            border: "1px solid rgba(34,211,238,.15)",
          }}
        >
          <div
            style={{
              color: "#94a3b8",
              fontSize: "15px",
              marginBottom: "10px",
            }}
          >
            EXECUTIVE SUMMARY
          </div>

          <div
            style={{
              fontSize: "32px",
              fontWeight: 800,
              color: "#22d3ee",
              marginBottom: "20px",
            }}
          >
            ATS Resume Evaluation
          </div>

          <div
            style={{
              fontSize: "18px",
              lineHeight: "1.8",
              color: "#dbeafe",
            }}
          >
            {analysisResult.resume_summary ||
              "Your resume demonstrates strong ATS compatibility with relevant technical skills, projects and keywords. Continue improving missing skills to maximize recruiter visibility."}
          </div>
        </div>

        {/* RIGHT */}

        <div
          style={{
            background: "#071225",
            borderRadius: "22px",
            padding: "30px",
            textAlign: "center",
            border: "1px solid rgba(34,211,238,.15)",
          }}
        >
          <div
            style={{
              color: "#94a3b8",
              fontSize: "15px",
            }}
          >
            ATS SCORE
          </div>

          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              color: "#22d3ee",
              marginTop: "10px",
            }}
          >
            {score}%
          </div>

          <div
            style={{
              marginTop: "15px",
              fontSize: "34px",
              fontWeight: 700,
            }}
          >
            Grade {grade}
          </div>

          <div
            style={{
              marginTop: "18px",
              display: "inline-block",
              padding: "10px 20px",
              borderRadius: "999px",
              background:
                score >= 90
                  ? "#15803d"
                  : score >= 75
                    ? "#2563eb"
                    : score >= 60
                      ? "#ca8a04"
                      : "#dc2626",
              color: "white",
              fontWeight: 700,
            }}
          >
            {recruiterDecision}
          </div>
        </div>
      </div>

      {/* OVERVIEW */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        <Card title="ATS SCORE" value={`${score}%`} />

        <Card
          title="SEMANTIC MATCH"
          value={`${analysisResult.semantic_similarity || 0}% (${semanticGrade})`}
        />

        <Card
          title="TECHNICAL SKILLS"
          value={analysisResult.resume_skills?.length || 0}
        />

        <Card
          title="SKILL GAP"
          value={analysisResult.missing_skills?.length || 0}
        />
      </div>

      {/* ATS BREAKDOWN */}

      <Section title="📊 ATS Score Breakdown">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "20px",
          }}
        >
          <HealthBar
            label="Skills Score"
            value={analysisResult.skills_score || 0}
          />

          <HealthBar
            label="Keyword Score"
            value={analysisResult.keyword_score || 0}
          />

          <HealthBar
            label="Project Score"
            value={analysisResult.project_score || 0}
          />

          <HealthBar
            label="Experience Score"
            value={analysisResult.experience_score || 0}
          />
        </div>
      </Section>

      <Section title="👤 Candidate Profile">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "25px",
          }}
        >
          <div
            style={{
              background: "#071225",
              padding: "24px",
              borderRadius: "18px",
              border: "1px solid rgba(34,211,238,.15)",
            }}
          >
            <h3
              style={{
                color: "#67e8f9",
                marginBottom: "20px",
              }}
            >
              Candidate Information
            </h3>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Resume
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {analysisResult.filename || "Unknown Resume"}
              </div>
            </div>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Email
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {analysisResult.email || "Not Available"}
              </div>
            </div>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Phone
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {analysisResult.phone || "Not Available"}
              </div>
            </div>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Generated
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {new Date().toLocaleDateString()}
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2,1fr)",
                gap: "12px",
                marginTop: "20px",
              }}
            >
              <Card
                title="Matched"
                value={(analysisResult.matched_skills || []).length}
              />

              <Card
                title="Missing"
                value={(analysisResult.missing_skills || []).length}
              />
            </div>
          </div>

          <div
            style={{
              background: "#071225",
              padding: "24px",
              borderRadius: "18px",
              border: "1px solid rgba(34,211,238,.15)",
            }}
          >
            <h3
              style={{
                color: "#67e8f9",
                marginBottom: "20px",
              }}
            >
              ATS Information
            </h3>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                ATS Score
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {score}%
              </div>
            </div>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Grade
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {grade}
              </div>
            </div>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Skills Found
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {(analysisResult.resume_skills || []).length}
              </div>
            </div>

            <div
              style={{
                marginBottom: "18px",
                paddingBottom: "12px",
                borderBottom: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "4px",
                }}
              >
                Missing Skills
              </div>

              <div
                style={{
                  fontWeight: "700",
                  fontSize: "16px",
                }}
              >
                {(analysisResult.missing_skills || []).length}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div
        style={{
          pageBreakInside: "avoid",
          marginTop: "35px",
        }}
      >
        <Section title="🩺 ATS Health Assessment">
          <HealthBar
            label="ATS Compatibility"
            value={analysisResult.ats_score || 0}
          />

          <HealthBar
            label="Keyword Coverage"
            value={analysisResult.keyword_score || 0}
          />

          <HealthBar
            label="Projects Strength"
            value={analysisResult.project_score || 0}
          />

          <HealthBar
            label="Experience Strength"
            value={analysisResult.experience_score || 0}
          />
        </Section>
      </div>

      <Section title="📝 Resume Analysis">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "25px",
          }}
        >
          <div>
            <h3
              style={{
                color: "#4ade80",
                marginBottom: "15px",
              }}
            >
              Strengths
            </h3>

            {(analysisResult.resume_strengths || []).map((item) => (
              <div
                key={item}
                style={{
                  marginBottom: "12px",
                  padding: "12px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,.04)",
                }}
              >
                ✅ {item}
              </div>
            ))}
          </div>

          <div>
            <h3
              style={{
                color: "#f87171",
                marginBottom: "15px",
              }}
            >
              Weaknesses
            </h3>

            {(analysisResult.resume_weaknesses || []).map((item) => (
              <div
                key={item}
                style={{
                  marginBottom: "12px",
                  padding: "12px",
                  borderRadius: "12px",
                  background: "rgba(239,68,68,.08)",
                }}
              >
                ⚠ {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CAREER MATCH */}

      <Section title="🎯 Career Match Analysis">
        {Object.entries(analysisResult.career_matches || {}).map(
          ([role, value]) => (
            <div
              key={role}
              style={{
                background: "#071225",
                padding: "18px",
                borderRadius: "16px",
                marginBottom: "18px",
                border: "1px solid rgba(255,255,255,.08)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                }}
              >
                <span>{role}</span>

                <span>{value}%</span>
              </div>

              <div
                style={{
                  height: "12px",
                  background: "#1e293b",
                  borderRadius: "999px",
                }}
              >
                <div
                  style={{
                    width: `${value}%`,
                    height: "100%",
                    background:
                      value >= 90
                        ? "#22c55e"
                        : value >= 75
                          ? "#3b82f6"
                          : value >= 60
                            ? "#facc15"
                            : "#ef4444",
                    borderRadius: "999px",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: "10px",
                  color: "#94a3b8",
                  fontSize: "13px",
                }}
              >
                {value >= 90 ? (
                  <>
                    <div style={{ fontWeight: "700", marginBottom: "3px" }}>
                      Excellent Match
                    </div>
                    <div style={{ color: "#facc15" }}>★★★★★</div>
                  </>
                ) : value >= 80 ? (
                  <>
                    <div style={{ fontWeight: "700", marginBottom: "3px" }}>
                      Strong Match
                    </div>
                    <div style={{ color: "#facc15" }}>★★★★☆</div>
                  </>
                ) : value >= 70 ? (
                  <>
                    <div style={{ fontWeight: "700", marginBottom: "3px" }}>
                      Good Match
                    </div>
                    <div style={{ color: "#facc15" }}>★★★☆☆</div>
                  </>
                ) : (
                  <>
                    <div style={{ fontWeight: "700", marginBottom: "3px" }}>
                      Improve Skills
                    </div>
                    <div style={{ color: "#facc15" }}>★★☆☆☆</div>
                  </>
                )}
              </div>
            </div>
          ),
        )}
      </Section>

      {/* SKILL CATEGORIES */}

      <Section title="🧠 Skill Categories">
        {Object.entries(analysisResult.categorized_resume_skills || {}).map(
          ([category, skills]) => (
            <div
              key={category}
              style={{
                background: "#071225",

                padding: "18px",

                borderRadius: "16px",

                border: "1px solid rgba(255,255,255,.08)",

                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <h3
                  style={{
                    color: "#67e8f9",
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: "700",
                  }}
                >
                  {category}
                </h3>

                <span
                  style={{
                    fontSize: "12px",
                    background: "#22d3ee",
                    color: "#020617",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    fontWeight: "700",
                    minWidth: "26px",
                    textAlign: "center",
                  }}
                >
                  {skills.length}
                </span>
              </div>

              <SkillBadges skills={skills} color="rgba(34,211,238,.15)" />
            </div>
          ),
        )}
      </Section>

      {/* MATCHED SKILLS */}

      <Section title="✅ Matched Skills">
        <SkillBadges
          skills={analysisResult.matched_skills || []}
          color="rgba(34,197,94,0.25)"
        />
      </Section>

      {/* MISSING SKILLS */}

      <Section title="❌ Missing Skills">
        <SkillBadges
          skills={analysisResult.missing_skills || []}
          color="rgba(239,68,68,0.25)"
        />
      </Section>

      <Section title="🚀 Priority Action Plan">
        <div
          style={{
            color: "#f87171",
            fontWeight: "700",
            marginBottom: "15px",
          }}
        >
          HIGH PRIORITY
        </div>
        <div
          style={{
            height: "2px",
            background: "#ef4444",
            marginBottom: "18px",
            opacity: 0.4,
          }}
        />

        {(analysisResult.missing_skills || []).map((skill) => (
          <div
            key={skill}
            style={{
              background: "#071225",

              padding: "16px",

              borderRadius: "14px",

              borderLeft: "5px solid #ef4444",

              marginBottom: "12px",
            }}
          >
            ✓ Learn and implement {skill}
          </div>
        ))}

        <div
          style={{
            color: "#facc15",
            fontWeight: "700",
            marginTop: "20px",
            marginBottom: "10px",
          }}
        >
          MEDIUM PRIORITY
        </div>
        <div
          style={{
            height: "2px",
            background: "#facc15",
            marginBottom: "18px",
            opacity: 0.4,
          }}
        />

        <div
          style={{
            background: "#071225",

            padding: "16px",

            borderRadius: "14px",

            borderLeft: "5px solid #facc15",

            marginBottom: "10px",
          }}
        >
          ✓ Add quantified achievements
        </div>

        <div
          style={{
            background: "#071225",

            padding: "16px",

            borderRadius: "14px",

            borderLeft: "5px solid #facc15",

            marginBottom: "10px",
          }}
        >
          ✓ Improve keyword density
        </div>

        <div
          style={{
            background: "#071225",

            padding: "16px",

            borderRadius: "14px",

            borderLeft: "5px solid #facc15",

            marginBottom: "10px",
          }}
        >
          ✓ Expand project descriptions
        </div>
      </Section>

      {/* RECOMMENDATIONS */}

      <Section title="💡 AI Recommendations">
        {(analysisResult.recommendations || []).map((item, index) => (
          <div
            key={index}
            style={{
              background: "#071225",
              padding: "18px",
              borderRadius: "16px",
              marginBottom: "15px",
              borderLeft: "6px solid #22d3ee",
              boxShadow: "0 8px 20px rgba(0,0,0,.25)",
            }}
          >
            {index + 1}. {item}
          </div>
        ))}
      </Section>

      <Section title="🏆 Final ATS Verdict">
        <div
          style={{
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "78px",

              fontWeight: 800,

              color: "#22d3ee",
            }}
          >
            {score}%
          </div>

          <div
            style={{
              fontSize: "40px",

              marginTop: "10px",

              fontWeight: 700,
            }}
          >
            Grade {grade}
          </div>

          <div
            style={{
              marginTop: "20px",

              display: "inline-block",

              padding: "10px 25px",

              background:
                score >= 90
                  ? "#15803d"
                  : score >= 75
                    ? "#2563eb"
                    : score >= 60
                      ? "#ca8a04"
                      : "#dc2626",
              borderRadius: "999px",
            }}
          >
            {recruiterDecision}
          </div>

          <div
            style={{
              marginTop: "25px",

              lineHeight: "1.8",

              fontSize: "18px",
            }}
          >
            {score >= 90
              ? "Excellent ATS compatibility. Your resume is highly competitive for AI, Data Science and Software Engineering roles."
              : score >= 75
                ? "Strong ATS compatibility. A few targeted improvements can further increase recruiter visibility."
                : score >= 60
                  ? "Moderate ATS compatibility. Improving missing skills and keywords will significantly strengthen your resume."
                  : "Your resume requires substantial improvements before it becomes competitive for ATS-based screening."}
          </div>

          <div
            style={{
              display: "grid",

              gridTemplateColumns: "repeat(4,1fr)",

              gap: "18px",

              marginTop: "35px",
            }}
          >
            <Card
              title="Matched"
              value={(analysisResult.matched_skills || []).length}
            />

            <Card
              title="Missing"
              value={(analysisResult.missing_skills || []).length}
            />

            <Card
              title="Semantic"
              value={`${analysisResult.semantic_similarity || 0}%`}
            />
            <Card
              title="Technical Skills"
              value={(analysisResult.resume_skills || []).length}
            />
          </div>
        </div>
      </Section>

      {/* FOOTER */}

      <div
        style={{
          marginTop: "70px",

          paddingTop: "25px",

          borderTop: "1px solid rgba(255,255,255,.1)",

          display: "flex",

          justifyContent: "space-between",

          alignItems: "center",

          color: "#94a3b8",

          fontSize: "13px",
        }}
      >
        <div>AI Resume Analyzer v1.0</div>

        <div>Confidential ATS Evaluation Report</div>

        <div>Generated: {new Date().toLocaleDateString()}</div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        background: "#071225",

        border: "1px solid rgba(34,211,238,.15)",

        borderRadius: "18px",

        padding: "18px",

        boxShadow: "0 20px 40px rgba(0,0,0,.35)",

        transition: "all .3s ease",

        minHeight: "95px",
      }}
    >
      <div
        style={{
          fontSize: "14px",

          color: "#94a3b8",

          fontWeight: 600,

          letterSpacing: ".5px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "28px",

          fontWeight: 800,

          marginTop: "18px",

          color: "#67e8f9",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function SkillBadges({ skills = [], color }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
      }}
    >
      {skills.map((skill) => (
        <span
          key={skill}
          style={{
            padding: "8px 16px",
            borderRadius: "999px",
            background: color,
            border: "1px solid rgba(255,255,255,.18)",
            fontWeight: 700,
            color: "#fff",
            fontSize: "13px",
            letterSpacing: ".3px",
            boxShadow: "0 4px 12px rgba(0,0,0,.15)",
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div
      style={{
        marginTop: "28px",

        padding: "24px",

        background: "#081426",

        borderRadius: "22px",

        border: "1px solid rgba(255,255,255,.08)",

        boxShadow: "0 12px 24px rgba(0,0,0,.22)",

        pageBreakInside: "avoid",

        breakInside: "avoid",
      }}
    >
      <h2
        style={{
          color: "#67e8f9",
          fontSize: "30px",
          fontWeight: "700",
          marginBottom: "22px",
        }}
      >
        {title}
      </h2>

      {children}
    </div>
  );
}

function HealthBar({ label, value }) {
  return (
    <div
      style={{
        marginBottom: "22px",
        pageBreakInside: "avoid",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "6px",
        }}
      >
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div
        style={{
          height: "16px",
          background: "#0f172a",
          borderRadius: "999px",
          overflow: "hidden",
          boxShadow: "inset 0 0 10px rgba(0,0,0,.35)",
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: "100%",
            background:
              value >= 80 ? "#22c55e" : value >= 60 ? "#facc15" : "#ef4444",
            borderRadius: "999px",
            transition: "all .5s ease",
          }}
        />
      </div>
    </div>
  );
}
