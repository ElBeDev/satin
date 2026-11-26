"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Sparkle } from "./Sparkle";
import { PillLink } from "./Ui";

const LETTERS = "satín".split("");

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-ink text-ivory">
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
        <Image
          src="/img/hero-satin.jpg"
          alt="Pliegues de satén rojo"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/5 to-black/30" />

      {/* Copy corto arriba a la derecha, estilo Zeyra */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="absolute left-4 right-4 top-20 max-w-md md:left-auto md:right-[6vw] md:top-24"
      >
        <h1 className="text-heading font-medium tracking-tight">
          Limpieza a domicilio, con fantasía.
        </h1>
        <p className="mt-4 max-w-[34ch] text-body text-ivory/85">
          Limpiamos tu casa en uniforme, disfraz o lencería. En Ciudad de México y solo con
          reserva.
        </p>
        <PillLink href="#reserva" tone="dark" className="mt-6">
          Reservar
        </PillLink>
      </motion.div>

      {/* Wordmark gigante abajo a la izquierda */}
      <motion.div
        style={{ y: markY }}
        className="pointer-events-none absolute -bottom-[4vw] left-[2vw] flex items-start font-serif text-[34vw] leading-[0.85] tracking-[-0.04em] md:text-[26vw]"
        aria-hidden="true"
      >
        {LETTERS.map((l, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
            <motion.span
              className="inline-block"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              {l}
            </motion.span>
          </span>
        ))}
        <motion.span
          initial={{ opacity: 0, scale: 0.4, rotate: -45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-[0.1em] inline-block text-champagne"
        >
          <Sparkle className="h-[0.2em] w-[0.2em]" />
        </motion.span>
      </motion.div>

      <div className="absolute bottom-5 right-4 flex flex-col items-end gap-1 text-label text-ivory/85 md:right-6">
        <span>Solo mayores de 18</span>
        <a href="#manifiesto" className="hover:text-ivory">
          Desliza ↓
        </a>
      </div>
    </section>
  );
}
