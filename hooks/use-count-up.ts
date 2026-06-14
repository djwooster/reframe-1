"use client";

import { useEffect, useState } from "react";
import { animate } from "framer-motion";

export function useCountUp(target: number, inView: boolean, decimals = 0) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, target]);

  return decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString();
}
