"use client";

import useAuthStore from "@/store/useAuthStore";

import AnalysisDashboard from "@/components/Dashboard/AnalysisDashboard";

export default function DashboardPage() {
  const { user, loading } = useAuthStore();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040816] text-white">
        Loading Dashboard...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#040816] text-white">
        Please login first
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#040816] px-6 pt-10 pb-16">
      <AnalysisDashboard />
    </main>
  );
}
