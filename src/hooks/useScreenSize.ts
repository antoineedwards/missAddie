import { useEffect, useState } from "react";

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type Breakpoint = "base" | keyof typeof BREAKPOINTS;

export interface ScreenSize {
  width: number;
  breakpoint: Breakpoint;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

function getScreenSize(width: number): ScreenSize {
  let breakpoint: Breakpoint = "base";
  if (width >= BREAKPOINTS["2xl"]) breakpoint = "2xl";
  else if (width >= BREAKPOINTS.xl) breakpoint = "xl";
  else if (width >= BREAKPOINTS.lg) breakpoint = "lg";
  else if (width >= BREAKPOINTS.md) breakpoint = "md";
  else if (width >= BREAKPOINTS.sm) breakpoint = "sm";
  else if (width >= BREAKPOINTS.xs) breakpoint = "xs";

  return {
    width,
    breakpoint,
    isMobile: width < BREAKPOINTS.md,
    isTablet: width >= BREAKPOINTS.md && width < BREAKPOINTS.lg,
    isDesktop: width >= BREAKPOINTS.lg,
  };
}

export function useScreenSize(): ScreenSize {
  const [screenSize, setScreenSize] = useState<ScreenSize>(() =>
    getScreenSize(typeof window !== "undefined" ? window.innerWidth : BREAKPOINTS.lg)
  );

  useEffect(() => {
    const handleResize = () => setScreenSize(getScreenSize(window.innerWidth));
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return screenSize;
}
