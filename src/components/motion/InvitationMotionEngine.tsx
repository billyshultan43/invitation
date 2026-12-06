"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface InvitationMotionEngineProps {
  isOpen?: boolean;
  isPreview?: boolean;
  motionPreset?: string;
}

export function InvitationMotionEngine({
  isOpen = true,
  isPreview = false,
}: InvitationMotionEngineProps) {
  useEffect(() => {
    if (!isOpen) return;

    gsap.registerPlugin(ScrollTrigger);

    const sections = gsap.utils.toArray<HTMLElement>(
      "[data-noir-section], [data-formal-section]"
    );
    if (sections.length === 0) return;

    const customScroller = sections[0].closest<HTMLElement>(".overflow-y-auto");
    const isStudioPreview = isPreview || Boolean(customScroller);

    const ctx = gsap.context(() => {
      sections.forEach((section, index) => {
        const items = section.querySelectorAll<HTMLElement>(
          "[data-noir-reveal], [data-formal-reveal]"
        );

        if (items.length > 0) {
          if (isStudioPreview || index === 0) {
            gsap.fromTo(
              items,
              { opacity: 0, y: 20, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.9,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
              }
            );
          } else {
            gsap.fromTo(
              items,
              { opacity: 0, y: 26, scale: 0.97 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1.05,
                stagger: 0.12,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: section,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          }
        }

        const floatTargets = section.querySelectorAll<HTMLElement>(
          "[data-formal-float]"
        );
        floatTargets.forEach((target, fIdx) => {
          gsap.to(target, {
            y: fIdx % 2 === 0 ? -7 : 7,
            rotation: fIdx % 2 === 0 ? 1.8 : -1.8,
            duration: 2.8 + (fIdx % 3) * 0.45,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        const parallaxTarget = section.querySelector<HTMLElement>(
          "[data-noir-parallax]"
        );
        if (parallaxTarget && !isStudioPreview) {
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

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [isOpen, isPreview]);

  return null;
}