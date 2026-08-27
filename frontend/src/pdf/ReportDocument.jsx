import React from "react";

import { Document, Page } from "@react-pdf/renderer";

import styles from "./reportStyles";

import PDFHeader from "./components/PDFHeader";
import CandidateProfile from "./components/CandidateProfile";
import ATSOverview from "./components/ATSOverview";
import StrengthWeakness from "./components/StrengthWeakness";
import SkillsSection from "./components/SkillsSection";
import CareerMatch from "./components/CareerMatch";
import Recommendations from "./components/Recommendations";
import FinalVerdict from "./components/FinalVerdict";
import PDFFooter from "./components/PDFFooter";

export default function ReportDocument({ analysisResult }) {
  if (!analysisResult) {
    return null;
  }

  return (
    <Document
      title="AI Resume Analysis Report"
      author="AI Resume Analyzer"
      subject="Professional ATS Resume Report"
      creator="AI Resume Analyzer"
      producer="AI Resume Analyzer"
      language="en"
    >
      {/* =======================================
              PAGE 1
      ======================================== */}

      <Page size="A4" style={styles.page} wrap>
        <PDFHeader analysisResult={analysisResult} />

        <CandidateProfile analysisResult={analysisResult} />

        <ATSOverview analysisResult={analysisResult} />

        <PDFFooter />
      </Page>

      {/* =======================================
              PAGE 2
      ======================================== */}

      <Page size="A4" style={styles.page} wrap>
        <StrengthWeakness analysisResult={analysisResult} />

        <SkillsSection analysisResult={analysisResult} />

        <PDFFooter />
      </Page>

      {/* =======================================
              PAGE 3
      ======================================== */}

      <Page size="A4" style={styles.page} wrap>
        <CareerMatch analysisResult={analysisResult} />

        <Recommendations analysisResult={analysisResult} />

        <FinalVerdict analysisResult={analysisResult} />

        <PDFFooter />
      </Page>
    </Document>
  );
}
