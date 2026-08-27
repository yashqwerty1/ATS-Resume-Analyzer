"use client";

import { pdf } from "@react-pdf/renderer";
import ReportDocument from "@/pdf/ReportDocument";

export default function ReportGenerator({ analysisResult }) {
  const generatePDF = async () => {
    try {
      if (!analysisResult) return;

      const blob = await pdf(
        <ReportDocument analysisResult={analysisResult} />,
      ).toBlob();

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;

      link.download = `${analysisResult.filename || "ATS_Report"}.pdf`;

      document.body.appendChild(link);

      link.click();

      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("PDF Generation Error:", error);
    }
  };

  if (!analysisResult) return null;

  return (
    <button
      onClick={generatePDF}
      className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-black transition hover:scale-105 hover:bg-cyan-300"
    >
      Download ATS Report
    </button>
  );
}
