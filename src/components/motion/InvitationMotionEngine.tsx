"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface InvitationMotionEngineProps {
  isOpen?: boolean;
  motionPreset?: string;
}

export function InvitationMotionEngine({
  isOpen = true,
}: InvitationMotionEngineProps) {
  useEffect(() => {
    if (!isOpen) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Velvety Editorial Reveal pada kartu, tipografi, dan bingkai
      const sections = gsap.utils.toArray<HTMLElement>("[data-noir-section]");

      sections.forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>("[data-noir-reveal]");
        if (items.length > 0) {
          gsap.fromTo(
            items,
            {
              opacity: 0,
              y: 22,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1.15,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                once: true,
              },
            }
          );
        }

        // 2. Smooth Scroll-Linked Depth Parallax pada foto latar
        const parallaxTarget = section.querySelector<HTMLElement>(
          "[data-noir-parallax]"
        );
        if (parallaxTarget) {
          gsap.fromTo(
            parallaxTarget,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, [isOpen]);

  return null;
}