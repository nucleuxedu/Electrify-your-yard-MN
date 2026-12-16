import { useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";
import { cancelFrame, frame } from "motion/react";
import "lenis/dist/lenis.css";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    function update({ timestamp }) {
      lenisRef.current?.lenis?.raf(timestamp);
    }
    frame.setup(update, true);
    const id = requestAnimationFrame(() => {
      const lenis = lenisRef.current?.lenis;
      if (lenis) window.lenis = lenis;
    });
    return () => {
      cancelFrame(update);
      cancelAnimationFrame(id);
      if (window.lenis === lenisRef.current?.lenis) delete window.lenis;
    };
  }, []);

  return (
    <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
      {children}
    </ReactLenis>
  );
}
