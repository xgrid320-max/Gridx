"use client";

import { createContext, useContext } from "react";
import type { HouseKey } from "./houses";

const HouseNavContext = createContext<(key: HouseKey | null) => void>(() => {});

export const HouseNavProvider = HouseNavContext.Provider;

/** Lets any room jump straight to another house, e.g. a "Get a quote" button opening Contact. */
export function useGoToHouse() {
  return useContext(HouseNavContext);
}
