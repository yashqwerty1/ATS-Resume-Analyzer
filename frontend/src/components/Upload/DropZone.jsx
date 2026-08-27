"use client";

import { useCallback, useState } from "react";

import { useDropzone } from "react-dropzone";

import { UploadCloud, Loader2 } from "lucide-react";

import { motion } from "framer-motion";

import { useRouter } from "next/navigation";

import { uploadResume } from "@/services/uploadService";

import { analyzeResume } from "@/services/analysisService";

import useAnalysisStore from "@/store/useAnalysisStore";

export default function DropZone() {
  const [fileName, setFileName] = useState("");

  const router = useRouter();

  const {
    loading,
    setLoading,
    setUploadedFile,
    setAnalysisResult,
    addTerminalStep,
    clearTerminal,
  } = useAnalysisStore();

  const onDrop = useCallback(
    async (acceptedFiles) => {
      if (acceptedFiles.length === 0) return;

      const file = acceptedFiles[0];

      setFileName(file.name);

      setUploadedFile(file);

      clearTerminal();

      try {
        setLoading(true);

        // STEP 1

        addTerminalStep("Uploading resume...");

        const uploadResponse = await uploadResume(file);

        console.log("Upload Response:", uploadResponse);

        addTerminalStep("Resume uploaded successfully");

        // STEP 2

        addTerminalStep("Parsing resume...");

        await new Promise((resolve) => setTimeout(resolve, 700));

        // STEP 3

        addTerminalStep("Extracting skills...");

        await new Promise((resolve) => setTimeout(resolve, 700));

        // STEP 4

        addTerminalStep("Running ATS analysis...");

        const analysis = await analyzeResume(file);

        console.log("Analysis Result:", analysis);

        // STEP 5

        addTerminalStep("Generating AI recommendations...");

        await new Promise((resolve) => setTimeout(resolve, 700));

        addTerminalStep("Analysis completed");

        setAnalysisResult(analysis);

        // AUTO REDIRECT TO DASHBOARD

        setTimeout(() => {
          router.push("/dashboard");
        }, 1200);
      } catch (error) {
        console.error("DropZone Error:", error);

        addTerminalStep("Analysis failed");
      } finally {
        setLoading(false);
      }
    },
    [
      setLoading,
      setUploadedFile,
      setAnalysisResult,
      addTerminalStep,
      clearTerminal,
      router,
    ],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,

    multiple: false,

    accept: {
      "application/pdf": [".pdf"],

      "application/msword": [".doc"],

      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
    },
  });

  return (
    <motion.div
      {...getRootProps()}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
      className={`group cursor-pointer rounded-[30px] border-2 border-dashed p-16 text-center transition-all duration-300 ${
        isDragActive
          ? "border-cyan-400 bg-cyan-400/10"
          : "border-white/10 bg-black/20 hover:border-cyan-400/40"
      }`}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center">
        <div className="mb-6 rounded-full bg-cyan-400/10 p-6">
          {loading ? (
            <Loader2 className="h-14 w-14 animate-spin text-cyan-300" />
          ) : (
            <UploadCloud className="h-14 w-14 text-cyan-300" />
          )}
        </div>

        <h3 className="mb-3 text-2xl font-semibold text-white">
          {loading ? "Analyzing Resume..." : "Drag & Drop Resume"}
        </h3>

        <p className="mb-6 text-white/60">Upload PDF or DOCX resume files</p>

        <button
          type="button"
          disabled={loading}
          className="rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:scale-105 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Browse Files"}
        </button>

        {fileName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-cyan-300"
          >
            Uploaded: {fileName}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
