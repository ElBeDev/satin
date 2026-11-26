"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const LINKS = [
  { href: "#paquetes", label: "Paquetes" },
  { href: "#reglas", label: "Reglas" },
  { href: "#seguridad", label: "Seguridad" },
  { href: "#unete", label: "Únete" },
  { href: "#faq", label: "Preguntas" },
];

function Plus({ open = false }: { open?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
    >
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Nav en esquinas, estilo ViV: mix-blend para leerse sobre foto y sobre marfil */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-5 text-label text-white mix-blend-difference md:px-[3vw]">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <Plus open={open} /> Menú
        </button>
        <a href="#paquetes" className="hidden items-center gap-2 md:flex">
          <Plus /> Servicios
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {LINKS.slice(1).map((l, i) => (
            <span key={l.href} className="flex items-center gap-1">
              {i > 0 && <span className="opacity-60">/</span>}
              <a href={l.href} className="hover:opacity-60">
                {l.label}
              </a>
            </span>
          ))}
        </nav>

        <a href="#reserva" className="flex items-center gap-2">
          Reservar <Plus />
        </a>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-4 pb-10 text-ivory md:hidden"
          >
            <ul className="space-y-1">
              {[...LINKS, { href: "#reserva", label: "Reservar" }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-display italic"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
