"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PillLink, SectionLabel } from "./Ui";

type Step = {
  n: string;
  title: string;
  text: string;
  word: string;
  img: string;
  alt: string;
  pos: string;
};

const STEPS: Step[] = [
  {
    n: "01",
    title: "Haz tu reserva",
    text: "Eliges paquete, fecha y zona en esta página, y nos cuentas qué quieres que limpiemos.",
    word: "Reserva",
    img: "/img/paso-reserva.jpg",
    alt: "Mujer en lencería negra acostada en la cama, riendo con un teléfono rojo",
    pos: "object-[50%_60%]",
  },
  {
    n: "02",
    title: "Verificamos tu identidad",
    text: "Te pedimos tu INE y una selfie. Con eso nuestro equipo sabe a qué casa va.",
    word: "Identidad",
    img: "/img/paso-identidad.jpg",
    alt: "Mujer con antifaz y guantes de encaje negro",
    pos: "object-[45%_50%]",
  },
  {
    n: "03",
    title: "Apartas con el 40\u00a0%",
    text: "Por transferencia, desde una cuenta a tu nombre. El resto se paga cuando llegamos, antes de empezar.",
    word: "Anticipo",
    img: "/img/paso-anticipo.jpg",
    alt: "Tarjeta blanca con un beso de labial entre pétalos de rosa",
    pos: "object-center",
  },
  {
    n: "04",
    title: "Llegamos y limpiamos",
    text: "Sala, cocina, recámara y baño, con nuestros productos. Dos horas como mínimo.",
    word: "Limpieza",
    img: "/img/paso-limpieza.jpg",
    alt: "Mujer con vestido negro de satén y guantes de hule limpiando un espejo",
    pos: "object-[50%_45%]",
  },
];

function StepCard({
  step,
  index,
  onActive,
}: {
  step: Step;
  index: number;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Se activa cuando la tarjeta cruza el centro de la pantalla
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl text-ivory">
        <Image
          src={step.img}
          alt={step.alt}
          fill
          sizes="(min-width: 1024px) 32vw, 100vw"
          className={`object-cover ${step.pos}`}
        />
        <span className="absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-black/60" />
        <div className="absolute inset-5 flex flex-col justify-between rounded-xl border border-ivory/60 p-5 md:inset-7">
          <p className="flex items-start gap-1.5">
            <span className="text-heading font-light">{step.n}</span>
            <span className="pt-1 text-label">paso</span>
          </p>
          <p className="text-center font-serif text-title italic">{step.title}</p>
        </div>
      </div>
      <p className="mt-4 text-body text-ink/75 lg:hidden">{step.text}</p>
    </div>
  );
}

export default function Steps() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <section className="bg-blush px-4 pb-24 pt-20 md:px-[3vw] md:pb-32">
      <SectionLabel>Cómo funciona</SectionLabel>

      <div className="grid gap-x-8 gap-y-12 pt-14 md:pt-24 lg:grid-cols-12">
        {/* Columna fija: título */}
        <div className="flex flex-col lg:sticky lg:top-28 lg:col-span-4 lg:h-[calc(100svh-9rem)] lg:self-start">
          <h2 className="max-w-[13ch] text-heading font-medium tracking-tight">
            Reservar toma unos cinco minutos
          </h2>
          <p className="mt-5 max-w-[30ch] text-body text-ink/70">
            Todo se hace en esta página y te confirmamos por WhatsApp.
          </p>
          <PillLink href="#reserva" className="mt-7 self-start">
            Reservar
          </PillLink>

          <div className="mt-auto hidden lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-serif text-lead italic">{current.word}</p>
                <div className="relative mt-2 h-44 w-36 overflow-hidden rounded-xl">
                  <Image
                    src={current.img}
                    alt=""
                    fill
                    sizes="9rem"
                    className={`object-cover ${current.pos}`}
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Columna fija: pasos que se van sumando */}
        <div className="hidden flex-col border-l border-ink/40 pl-8 lg:sticky lg:top-28 lg:col-span-4 lg:flex lg:h-[calc(100svh-9rem)] lg:self-start">
          <p className="text-label text-ink/55">
            {active + 1} / {STEPS.length} pasos
          </p>
          <ol className="mt-4 space-y-5">
            {STEPS.slice(0, active + 1).map((s) => (
              <motion.li
                key={s.n}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex gap-4"
              >
                <span className="pt-1.5 text-label">({s.n})</span>
                <span className="max-w-[13ch] text-title font-medium">{s.title}</span>
              </motion.li>
            ))}
          </ol>
          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-auto max-w-[32ch] text-body"
            >
              {current.text}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Fotos altas que pasan */}
        <div className="space-y-8 lg:col-span-4 lg:space-y-10">
          {STEPS.map((s, i) => (
            <StepCard key={s.n} step={s} index={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
