"use client";

import { animate } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./home.module.css";

const targets = [
  `.${styles.hero} > .${styles.container} > div`,
  `.${styles.stats} > .${styles.container} > div`,
  `.${styles.valuesIntro} > *`,
  `.${styles.valuesCards} > *`,
  `.${styles.benefits} > *`,
  `.${styles.ecosystemGrid} > *`,
  `.${styles.tuitionGrid} > *`,
  `.${styles.steps} > *`,
  `.${styles.curriculumGrid} > *`,
  `.${styles.teacher} > *`,
  `.${styles.feedbackWall} > *`,
  `.${styles.blogGrid} > *`,
  `.${styles.faqItem}`,
  `section > .${styles.container} > h2`,
  `.${styles.trial} > .${styles.container} > h2`,
].join(",");

export function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observed = new Set<HTMLElement>();
    const animations = new Map<HTMLElement, ReturnType<typeof animate>>();

    function stop(element: HTMLElement) {
      animations.get(element)?.cancel();
      animations.delete(element);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            stop(element);
            continue;
          }
          if (reduced.matches || element.contains(document.activeElement))
            continue;
          stop(element);
          const siblings = Array.from(element.parentElement?.children ?? []);
          const index = Math.min(siblings.indexOf(element), 4);
          const visual = element.matches(
            `.${styles.valuesIntro} > svg, .${styles.teacher} > :first-child, .${styles.hero} > .${styles.container} > :last-child`,
          );
          const side = index % 2 === 0 ? -1 : 1;
          const fromAbove = entry.boundingClientRect.top < 0;
          const animation = animate(
            element,
            {
              opacity: [0, 1],
              translate: [
                `${visual ? side * 80 : side * 24}px ${fromAbove ? -48 : 48}px`,
                "0px 0px",
              ],
              scale: [visual ? 0.8 : 0.88, 1],
              rotate: [`${visual ? side * 6 : side * 3}deg`, "0deg"],
            },
            {
              type: "spring",
              stiffness: 220,
              damping: 15,
              mass: 1,
              delay: index * 0.12,
            },
          );
          animations.set(element, animation);
          void animation.then(() => {
            if (animations.get(element) === animation) {
              animation.cancel();
              animations.delete(element);
            }
          });
        }
      },
      { threshold: 0.06 },
    );

    function observeTargets() {
      container!.querySelectorAll<HTMLElement>(targets).forEach((element) => {
        if (!observed.has(element)) {
          observed.add(element);
          observer.observe(element);
        }
      });
    }
    function stopOnInteraction(event: Event) {
      const element = (event.target as Element).closest<HTMLElement>(targets);
      if (element && container?.contains(element)) stop(element);
    }
    function onMotionChange() {
      if (reduced.matches) animations.forEach((_, element) => stop(element));
    }
    const mutationObserver = new MutationObserver(observeTargets);
    mutationObserver.observe(container, { childList: true, subtree: true });
    container.addEventListener("focusin", stopOnInteraction);
    container.addEventListener("pointerdown", stopOnInteraction, true);
    reduced.addEventListener("change", onMotionChange);
    observeTargets();

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      container.removeEventListener("focusin", stopOnInteraction);
      container.removeEventListener("pointerdown", stopOnInteraction, true);
      reduced.removeEventListener("change", onMotionChange);
      animations.forEach((_, element) => stop(element));
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
