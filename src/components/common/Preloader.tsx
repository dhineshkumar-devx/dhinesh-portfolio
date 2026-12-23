import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.sessionStorage.getItem("dk-intro-seen") !== "1";
  });

  useEffect(() => {
    if (!visible) return;
    const delay = prefersReduced ? 120 : 480;
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem("dk-intro-seen", "1");
      setVisible(false);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReduced]);

  const dismiss = () => {
    window.sessionStorage.setItem("dk-intro-seen", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25, ease: "easeOut" } }}
          role="presentation"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712] px-6 text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="text-center"
          >
            <p className="font-mono-tech text-xs uppercase tracking-[0.35em] text-cyan-400">
              Loading Portfolio
            </p>
            <p className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Dhinesh<span className="text-cyan-400">.</span>
              <span className="text-violet-400">dev</span>
            </p>
            <div className="mx-auto mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500"
              />
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="mt-6 font-mono-tech text-xs text-slate-400 underline-offset-4 hover:text-white hover:underline"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
