"use client";

import { create } from "zustand";

const getStoredAnalysis = () => {
  if (typeof window === "undefined") return null;

  try {
    return JSON.parse(localStorage.getItem("analysisResult") || "null");
  } catch {
    return null;
  }
};

const useAnalysisStore = create((set) => ({
  loading: false,

  uploadedFile: null,

  analysisResult: getStoredAnalysis(),

  terminalSteps: [],

  setLoading: (loading) =>
    set({
      loading,
    }),

  setUploadedFile: (file) =>
    set({
      uploadedFile: file,
    }),

  setAnalysisResult: (result) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("analysisResult", JSON.stringify(result));
    }

    set({
      analysisResult: result,
    });
  },

  addTerminalStep: (step) =>
    set((state) => ({
      terminalSteps: [...state.terminalSteps, step],
    })),

  clearTerminal: () =>
    set({
      terminalSteps: [],
    }),

  clearAnalysis: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("analysisResult");
    }

    set({
      analysisResult: null,
    });
  },
}));

export default useAnalysisStore;
