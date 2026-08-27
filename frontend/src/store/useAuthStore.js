"use client";

import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: null,

  loading: true,

  premium: false,

  analysesLeft: 3,

  setUser: (user) =>
    set({
      user,
    }),

  setLoading: (loading) =>
    set({
      loading,
    }),

  setPremium: (premium) =>
    set({
      premium,
    }),

  decreaseUsage: () =>
    set((state) => ({
      analysesLeft: state.analysesLeft - 1,
    })),
}));

export default useAuthStore;
