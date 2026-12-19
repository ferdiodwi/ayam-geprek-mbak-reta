"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";

export function usePageMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(root.querySelectorAll("h1 span"), {
        y: 16, opacity: 0, duration: .5, stagger: .08, ease: "power2.out", clearProps: "transform,opacity",
      });
      gsap.from(root.querySelector(".hero-art"), {
        y: 12, opacity: 0, duration: .6, ease: "power2.out", clearProps: "transform,opacity",
      });
      const reveal = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal.unobserve(entry.target);
          entry.target.animate([{ opacity: .4, translate: "0 14px" }, { opacity: 1, translate: "0 0" }],
            { duration: 420, easing: "ease-out" });
        }
      });
      root.querySelectorAll(".photo, .gallery-header").forEach((element) => reveal.observe(element));
      return () => reveal.disconnect();
    });
    return () => motion.revert();
  }, [rootRef]);
}
