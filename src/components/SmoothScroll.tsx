"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useState, type ReactNode } from "react";

interface ScrollContextValue {
  scrollTo: (target: string | number) => void;
  pause: () => void;
  resume: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  pause: () => {},
  resume: () => {},
});

export function useLenisControl() {
  return useContext(ScrollContext);
}

/** Lightweight native-speed scroll controller (zero RAF overhead). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [api] = useState<ScrollContextValue>(() => ({
    scrollTo: (target) => {
      if (typeof target === "string") {
        const el = document.querySelector(target);
        if (el) {
          const top =
            el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top, behavior: "smooth" });
        }
        return;
      }
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    pause: () => {},
    resume: () => {},
  }));

  return (
    <MotionConfig reducedMotion="user">
      <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>
    </MotionConfig>
  );
}
