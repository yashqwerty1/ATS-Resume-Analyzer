"use client";

import { useEffect, useState } from "react";
import useAnalysisStore from "@/store/useAnalysisStore";

export default function AnalysisHistory() {
  const { setAnalysisResult } = useAnalysisStore();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      const response = await fetch("http://localhost:8000/resume/history");

      const data = await response.json();

      setHistory(data);
    } catch (error) {
      console.error("Failed to fetch history:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadHistory = async () => {
      await fetchHistory();
    };

    loadHistory();
  }, []);

  if (loading) {
    return (
      <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
        <h3 className="text-2xl font-bold text-white">Analysis History</h3>

        <div className="mt-8 text-white/60">Loading history...</div>
      </div>
    );
  }

  return (
    <div className="rounded-[30px] border border-cyan-400/10 bg-white/5 p-8 backdrop-blur-2xl">
      <h3 className="mb-6 text-2xl font-bold text-white">Analysis History</h3>

      {history.length === 0 ? (
        <div className="flex h-[280px] items-center justify-center rounded-xl border border-dashed border-white/10">
          <div className="text-center">
            <p className="text-lg text-white/70">No Analysis History Yet</p>

            <p className="mt-2 text-sm text-white/40">
              Upload a resume to start building history
            </p>
          </div>
        </div>
      ) : (
        <div className="max-h-[700px] space-y-3 overflow-y-auto pr-2">
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => setAnalysisResult(item, false)}
              className="w-full rounded-xl border border-white/10 bg-black/20 p-4 text-left transition hover:border-cyan-400/40"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="truncate text-white">{item.filename}</span>

                <span className="font-bold text-cyan-300">
                  {item.ats_score}%
                </span>
              </div>

              <p className="mt-1 text-xs text-white/50">
                {new Date(item.uploaded_at).toLocaleString()}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
