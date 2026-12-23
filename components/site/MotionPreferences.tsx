"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/** Visitors who ask their device for less motion get fades without movement. */
export function MotionPreferences({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
