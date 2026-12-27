"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { colorways, cssVars } from "@/lib/colorways";
import { thock } from "@/lib/thock";

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export function SiteProvider({ children }) {
  const [index, setIndex] = useState(0);
  const [sound, setSound] = useState(false);
  const colorway = colorways[index];

  useEffect(() => {
    for (const [name, value] of Object.entries(cssVars(colorway))) {
      document.documentElement.style.setProperty(name, value);
    }
  }, [colorway]);

  const nextColorway = useCallback(() => setIndex((i) => (i + 1) % colorways.length), []);
  const keySound = useCallback(() => sound && thock(), [sound]);
  const toggleSound = useCallback(() => {
    if (!sound) thock();
    setSound(!sound);
  }, [sound]);

  const value = useMemo(
    () => ({ colorway, index, nextColorway, sound, toggleSound, keySound }),
    [colorway, index, nextColorway, sound, toggleSound, keySound]
  );

  return (
    <SiteContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SiteContext.Provider>
  );
}
