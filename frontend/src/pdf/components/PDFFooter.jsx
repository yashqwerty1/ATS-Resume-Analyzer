import React from "react";
import { View, Text } from "@react-pdf/renderer";
import styles, { COLORS } from "../reportStyles";

export default function PDFFooter() {
  const generatedOn = new Date().toLocaleString();

  return (
    <View style={styles.footer} fixed>
      {/* Left Section */}

      <View
        style={{
          flex: 1,
        }}
      >
        <Text
          style={{
            color: COLORS.gray,
            fontSize: 9,
          }}
        >
          AI Resume Analyzer
        </Text>

        <Text
          style={{
            color: COLORS.gray,
            fontSize: 8,
            marginTop: 2,
          }}
        >
          AI Powered ATS Resume Analysis
        </Text>
      </View>

      {/* Center Section */}

      <View
        style={{
          flex: 1,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: COLORS.gray,
            fontSize: 8,
          }}
        >
          Generated
        </Text>

        <Text
          style={{
            color: COLORS.white,
            fontSize: 8,
            marginTop: 2,
          }}
        >
          {generatedOn}
        </Text>
      </View>

      {/* Right Section */}

      <View
        style={{
          flex: 1,
          alignItems: "flex-end",
        }}
      >
        <Text
          style={{
            color: COLORS.gray,
            fontSize: 8,
          }}
          render={({ pageNumber, totalPages }) =>
            `Page ${pageNumber} of ${totalPages}`
          }
          fixed
        />

        <Text
          style={{
            color: COLORS.gray,
            fontSize: 8,
            marginTop: 2,
          }}
        >
          Confidential Report
        </Text>
      </View>
    </View>
  );
}
