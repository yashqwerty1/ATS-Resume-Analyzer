import { create } from "zustand";

const useResumeStore = create((set) => ({
  uploadedFile: null,

  setUploadedFile: (file) =>
    set({
      uploadedFile: file,
    }),
}));

export default useResumeStore;
