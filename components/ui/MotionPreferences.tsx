"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Drops movement (but still shows everything) when the device asks for reduced motion. */
export function MotionPreferences({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
