"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

// *palabras* entre asteriscos van en itálica (mezcla redonda/itálica, estilo ViV)
const TEXT =
  "Satín limpia tu casa *de verdad.* Llegamos en uniforme, en disfraz o en *lencería,* y nos vamos cuando todo queda *impecable.* Lo único que pedimos es que nadie toque a nadie.";

function parse(text: string) {
  let italic = false;
  return text.split(" ").map((raw) => {
    let w = raw;
    const opens = w.startsWith("*");
    if (opens) {
      italic = true;
      w = w.slice(1);
    }
    const closes = w.endsWith("*");
    if (closes) w = w.slice(0, -1);
    const word = { w, italic };
    if (closes) italic = false;
    return word;
  });
}

const WORDS = parse(TEXT);

function Word({
  children,
  italic,
  progress,
  range,
}: {
  children: string;
  italic: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className={`mr-[0.22em] inline-block ${italic ? "italic" : ""}`}>
      {children}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section id="manifiesto" className="bg-ivory px-4 py-[18vh] md:px-[8vw]">
      <p
        ref={ref}
        className="font-serif text-[10.5vw] leading-[1.02] tracking-[-0.02em] md:text-[5.6vw]"
      >
        {WORDS.map((word, i) => (
          <Word
            key={i}
            italic={word.italic}
            progress={scrollYProgress}
            range={[i / WORDS.length, (i + 1) / WORDS.length]}
          >
            {word.w}
          </Word>
        ))}
      </p>
    </section>
  );
}
