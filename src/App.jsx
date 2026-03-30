import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

import IntroCopy from "./components/IntroCopy";
import Headers from "./components/Headers";
import SectionPreviews from "./components/SectionPreviews";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    /* ===============================
       LENIS
    =============================== */
    const lenis = new Lenis({
      smooth: true,
      lerp: 0.08,
      wheelMultiplier: 1,
      smoothTouch: false
    });

    function raf(time) {
      lenis.raf(time);
      ScrollTrigger.update(); // sync GSAP
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    /* ===============================
       GSAP CODE
    =============================== */
    function addImageScaleAnimation() {
      gsap.utils.toArray("section").forEach((section, index) => {
        const image = document.querySelector(`#preview-${index + 1} img`);
        if (!image) return;

        const startCondition = index === 0 ? "top top" : "bottom bottom";

        gsap.to(image, {
          scrollTrigger: {
            trigger: section,
            start: startCondition,
            end: () => {
              const vh = window.innerHeight;
              const bottom = section.offsetTop + section.offsetHeight;
              return `+=${bottom - vh + vh * 0.5}`;
            },
            scrub: 1,
          },
          scale: 3,
          ease: "none",
        });
      });
    }

    function animateClipPath(
      sectionId,
      previewId,
      startClipPath,
      endClipPath,
      start = "top center",
      end = "bottom top"
    ) {
      const section = document.querySelector(sectionId);
      const preview = document.querySelector(previewId);

      ScrollTrigger.create({
        trigger: section,
        start,
        end,
        onEnter: () => {
          gsap.to(preview, {
            scrollTrigger: {
              trigger: section,
              start,
              end,
              scrub: 0.125,
            },
            clipPath: endClipPath,
            ease: "none",
          });
        },
      });
    }

    addImageScaleAnimation();

    animateClipPath(
      "#section-1",
      "#preview-1",
      "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
    );

    const totalSections = 7;

    for (let i = 2; i <= totalSections; i++) {
      animateClipPath(
        `#section-${i}`,
        `#preview-${i - 1}`,
        "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        "top bottom",
        "center center"
      );

      if (i < totalSections) {
        animateClipPath(
          `#section-${i}`,
          `#preview-${i}`,
          "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          "center center",
          "bottom top"
        );
      }
    }

    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="container">
      <IntroCopy />
      <Headers />
      <SectionPreviews />
    </div>
  );
}
