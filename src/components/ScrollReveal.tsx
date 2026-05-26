"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    document.querySelectorAll(".reveal").forEach((n, i) => {
      (n as HTMLElement).style.transitionDelay = (i % 4) * 0.06 + "s";
      io.observe(n);
    });

    return () => io.disconnect();
  }, []);

  return null;
}
