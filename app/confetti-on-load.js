"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiOnLoad() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setSize(
        motion.matches
          ? null
          : { width: window.innerWidth, height: window.innerHeight },
      );
    };

    update();
    window.addEventListener("resize", update);
    motion.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  if (!size || done) return null;

  return (
    <div className="confetti-layer" aria-hidden="true">
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={400}
        recycle={false}
        tweenDuration={1000}
        onConfettiComplete={() => setDone(true)}
      />
    </div>
  );
}
