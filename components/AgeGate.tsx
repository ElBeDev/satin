"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Wordmark } from "./Sparkle";

const KEY = "satin-age-ok";

function readOk() {
  try {
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export default function AgeGate() {
  // "unknown" se renderiza en el servidor: cubre el sitio sin botones hasta leer el storage.
  const [status, setStatus] = useState<"unknown" | "show" | "ok">("unknown");

  useEffect(() => {
    const ok = readOk();
    // Sincroniza con localStorage tras montar; no hay otra fuente para este dato.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(ok ? "ok" : "show");
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = status === "ok" ? "" : "hidden";
  }, [status]);

  function accept() {
    try {
      window.localStorage.setItem(KEY, "1");
    } catch {
      /* modo privado: solo se oculta en esta visita */
    }
    setStatus("ok");
  }

  return (
    <AnimatePresence>
      {status !== "ok" && (
        <motion.div
          key="gate"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink px-6 text-center text-ivory"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
        >
          <Wordmark className="text-[28vw] text-satin md:text-[14vw]" />
          {status === "show" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 max-w-lg"
            >
              <h2 id="gate-title" className="font-serif text-heading italic">
                Solo para mayores de 18 años.
              </h2>
              <p className="mx-auto mt-4 max-w-[40ch] text-body text-ivory/75">
                Satín es un servicio de limpieza a domicilio con temática para adultos. No
                ofrecemos servicios sexuales de ningún tipo.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  onClick={accept}
                  className="rounded-full bg-ivory px-7 py-3.5 text-body font-medium text-ink transition hover:bg-champagne"
                >
                  Tengo 18 o más
                </button>
                <a
                  href="https://www.google.com"
                  className="rounded-full border border-ivory/40 px-7 py-3.5 text-body font-medium transition hover:border-ivory"
                >
                  Salir
                </a>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
