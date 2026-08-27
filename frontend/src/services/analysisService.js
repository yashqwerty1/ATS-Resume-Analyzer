const API_URL = "http://127.0.0.1:8000";

export async function analyzeResume(file) {
  try {
    const formData = new FormData();

    formData.append("file", file);

    formData.append(
      "job_description",
      "Python Developer React AI Machine Learning FastAPI Data Science",
    );

    // IMPORTANT FIX
    const response = await fetch(`${API_URL}/resume/ats-analysis`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();

      console.error("Backend Error:", errorText);

      throw new Error("Analysis failed");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Analyze Resume Error:", error);

    throw error;
  }
}
