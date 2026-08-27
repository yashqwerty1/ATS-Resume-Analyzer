import { useEffect } from "react";

export default function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.2,
      },
    );

    const hidden = document.querySelectorAll(".reveal");

    hidden.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
