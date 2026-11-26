"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

type Shot = { src: string; alt: string; caption?: string; ratio: string; pos?: string };

// Collage editorial con parallax por columna (estilo ViV MGMT)
const COLUMNS: { speed: number; offset: string; shots: Shot[] }[] = [
  {
    speed: 60,
    offset: "md:mt-40",
    shots: [
      { src: "/img/lace-shoulder.jpg", alt: "Encaje negro sobre el hombro a la luz de una vela", caption: "Encaje", ratio: "aspect-[3/4]" },
      { src: "/img/col-tacones.jpg", alt: "Piernas con medias de red y tacones rojos de charol", caption: "Tacones", ratio: "aspect-square", pos: "object-[50%_75%]" },
    ],
  },
  {
    speed: -40,
    offset: "",
    shots: [
      { src: "/img/col-rojo.jpg", alt: "Mujer rubia en lencería roja sobre fondo rojo", caption: "Lencería", ratio: "aspect-[2/3]" },
      { src: "/img/col-cama.jpg", alt: "Mujer en lencería negra con liguero recostada en una cama", caption: "Liguero", ratio: "aspect-[4/3]" },
    ],
  },
  {
    speed: 90,
    offset: "md:mt-24",
    shots: [
      { src: "/img/col-corse.jpg", alt: "Mujer pelirroja de espaldas ajustándose un corsé", caption: "Corsé", ratio: "aspect-[4/5]", pos: "object-[50%_40%]" },
      { src: "/img/col-fiesta.jpg", alt: "Piernas con medias de encaje y tacones junto a champaña y pastel", caption: "Despedida", ratio: "aspect-[4/5]", pos: "object-[50%_60%]" },
    ],
  },
  {
    speed: -20,
    offset: "md:mt-64",
    shots: [
      { src: "/img/silhouette.jpg", alt: "Silueta de espaldas en blanco y negro", caption: "Silueta", ratio: "aspect-[2/3]" },
      { src: "/img/col-medias.jpg", alt: "Piernas con medias negras y tacones de aguja", caption: "Medias", ratio: "aspect-[4/5]", pos: "object-[50%_80%]" },
    ],
  },
];

function Column({
  progress,
  speed,
  offset,
  shots,
}: {
  progress: MotionValue<number>;
  speed: number;
  offset: string;
  shots: Shot[];
}) {
  const y = useTransform(progress, [0, 1], [speed, -speed]);
  return (
    <motion.div style={{ y }} className={`relative z-10 flex flex-col gap-3 md:gap-4 ${offset}`}>
      {shots.map((s) => (
        <figure key={s.src}>
          <div className={`relative overflow-hidden bg-blush ${s.ratio}`}>
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className={`object-cover transition duration-[1.2s] ease-out hover:scale-[1.04] ${s.pos ?? ""}`}
            />
          </div>
          {s.caption && <figcaption className="mt-2 text-label text-ink/70">{s.caption}</figcaption>}
        </figure>
      ))}
    </motion.div>
  );
}

export default function Collage() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wordX = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory px-3 pb-32 pt-10 md:px-4">
      <motion.p
        style={{ x: wordX }}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[38%] z-0 whitespace-nowrap font-serif text-[30vw] italic leading-none text-satin md:text-[22vw]"
      >
        con fantasía
      </motion.p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {COLUMNS.map((c, i) => (
          <Column key={i} progress={scrollYProgress} {...c} />
        ))}
      </div>
    </section>
  );
}
