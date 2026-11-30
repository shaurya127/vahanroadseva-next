"use client";

import { useSyncExternalStore } from "react";
import { calm } from "@/lib/motion";

const noop = () => () => {};

export function useCalm(): boolean {
  return useSyncExternalStore(noop, calm, () => false);
}
