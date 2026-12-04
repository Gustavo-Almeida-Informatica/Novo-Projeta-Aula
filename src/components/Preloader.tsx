import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderProps {
  appReady?: boolean;
}

const MIN_DISPLAY_MS = 1100;
const MAX_WAIT_MS = 3500;

export default function Preloader({ appReady = true }: PreloaderProps) {
  const [windowLoaded, setWindowLoaded] = useState(
    () => typeof document !== "undefined" && document.readyState === "complete"
  );
  const [minElapsed, setMinElapsed] = useState(false);
  const [forceDismiss, setForceDismiss] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const minTimer = window.setTimeout(() => setMinElapsed(true), MIN_DISPLAY_MS);
    const maxTimer = window.setTimeout(() => setForceDismiss(true), MAX_WAIT_MS);

    const onLoad = () => setWindowLoaded(true);
    if (document.readyState === "complete") {
      setWindowLoaded(true);
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const isDone = forceDismiss || (windowLoaded && appReady && minElapsed);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="projeta-preloader"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          aria-label="Carregando plataforma"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#000000] px-6 select-none"
        >
          {/* Official logo container integrated on pure #000000 without glow or border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative flex items-center justify-center w-full max-w-[360px] sm:max-w-[440px] aspect-video bg-[#000000]"
          >
            {!videoFailed ? (
              <video
                src="/videos/projeta-aula-intro.mp4"
                poster="/projeta-aula-logo.png"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onError={() => setVideoFailed(true)}
                aria-label="Animação oficial do Projeta Aula"
                className="w-full h-full object-contain bg-[#000000]"
              />
            ) : (
              <motion.img
                src="/projeta-aula-logo-round.png"
                alt="Logo oficial Projeta Aula"
                animate={{ scale: [0.98, 1.02, 0.98] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover"
              />
            )}
          </motion.div>

          {/* Neutral high-contrast progress bar without yellow/gold effects */}
          <div className="relative z-10 mt-6 w-48 sm:w-56 space-y-2.5 text-center">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ width: "8%" }}
                animate={{ width: windowLoaded && appReady ? "100%" : "78%" }}
                transition={{
                  duration: windowLoaded && appReady ? 0.35 : 1.0,
                  ease: "easeOut",
                }}
                className="h-full rounded-full bg-white"
              />
            </div>
            <p className="font-display text-[11px] tracking-[0.22em] uppercase text-white/80">
              CARREGANDO PLATAFORMA
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
