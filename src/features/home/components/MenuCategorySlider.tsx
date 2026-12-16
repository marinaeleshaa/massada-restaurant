"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useAnimationFrame, useReducedMotion } from "motion/react";

const SPEED = 40;
const RESUME_DELAY_MS = 800;

type MenuCategorySliderProps = {
  children: ReactNode;
};

export default function MenuCategorySlider({
  children,
}: MenuCategorySliderProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  function clearResumeTimer() {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }

  function pause() {
    pausedRef.current = true;
    clearResumeTimer();
  }

  function resume() {
    clearResumeTimer();
    pausedRef.current = false;
  }

  function resumeSoon() {
    clearResumeTimer();
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  }

  function wrapLoop(scroller: HTMLDivElement) {
    const loopWidth = scroller.scrollWidth / 2;

    if (loopWidth <= 0) {
      return;
    }

    if (scroller.scrollLeft >= loopWidth) {
      scroller.scrollLeft -= loopWidth;
    } else if (scroller.scrollLeft <= 0 && pausedRef.current) {
      scroller.scrollLeft += loopWidth;
    }
  }

  useAnimationFrame((_, delta) => {
    const scroller = scrollerRef.current;

    if (!scroller || pausedRef.current || reduceMotion) {
      return;
    }

    scroller.scrollLeft += (delta / 1000) * SPEED;
    wrapLoop(scroller);
  });

  useEffect(() => {
    return () => {
      clearResumeTimer();
    };
  }, []);

  return (
    <div
      ref={scrollerRef}
      className="flex w-full flex-row flex-nowrap gap-14 overflow-x-auto px-10 scrollbar-none pt-10 overflow-y-hidden"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onPointerDown={pause}
      onPointerUp={resumeSoon}
      onWheel={() => {
        pause();
        resumeSoon();
      }}
      onTouchStart={pause}
      onTouchEnd={resumeSoon}
      onScroll={() => {
        const scroller = scrollerRef.current;

        if (scroller) {
          wrapLoop(scroller);
        }
      }}
    >
      {children}
    </div>
  );
}
