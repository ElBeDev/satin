"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EXTRAS, PACKAGES, fmt, type PackageId } from "@/lib/pricing";
import { Arrow, SectionLabel } from "./Ui";

export const SELECT_EVENT = "satin:select";

function choose(id: PackageId) {
  window.dispatchEvent(new CustomEvent<PackageId>(SELECT_EVENT, { detail: id }));
  document.getElementById("reserva")?.scrollIntoView({ behavior: "smooth" });
}

export default function Packages() {
  return (
    <section id="paquetes" className="bg-ivory px-4 pb-24 pt-20 md:px-[3vw] md:pb-32">
      <SectionLabel>Paquetes</SectionLabel>

      <div className="grid items-end gap-8 py-14 md:grid-cols-12 md:py-24">
        <h2 className="font-serif text-display tracking-[-0.03em] md:col-span-7">
          Elige tu <span className="italic text-satin">fantasía.</span>
        </h2>
        <p className="text-lead text-ink/70 md:col-span-4 md:col-start-9">
          Los tres primeros son para ti o para pocos invitados. Para grupos está Despedida.
          Precios en pesos, con IVA incluido.
        </p>
      </div>

      {/* Tarjetas de foto con la información encima */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PACKAGES.map((p, i) => (
          <motion.button
            key={p.id}
            onClick={() => choose(p.id)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl text-left text-ivory"
            aria-label={`Reservar ${p.name}, ${fmt(p.price)}`}
          >
            <Image
              src={p.image}
              alt={p.imageAlt}
              fill
              sizes="(min-width: 1280px) 24vw, (min-width: 640px) 48vw, 100vw"
              className="object-cover transition duration-[1.4s] ease-out group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-linear-to-b from-black/65 via-black/5 to-black/80" />
            <span className="absolute inset-x-5 top-5 flex items-baseline justify-between gap-3 border-b border-ivory/60 pb-4">
              <span className="text-title font-medium">{p.name}</span>
              <span className="text-lead tabular-nums">{fmt(p.price)}</span>
            </span>
            <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
              <span className="max-w-[24ch] text-body">{p.description}</span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ivory text-ink transition group-hover:bg-champagne">
                <Arrow className="h-4 w-4" />
              </span>
            </span>
          </motion.button>
        ))}
      </div>

      {/* Extras */}
      <div className="mt-4 grid overflow-hidden rounded-2xl bg-ink text-ivory lg:grid-cols-12">
        <div className="relative min-h-72 lg:col-span-4">
          <Image
            src="/img/extras-copa.jpg"
            alt="Mujer en lencería rosa con una copa de vino"
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover object-[50%_20%]"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/75 to-transparent" />
          <p className="absolute inset-x-6 bottom-6 font-serif text-heading italic">
            Para que la noche dure un poco más
          </p>
        </div>
        <div className="p-6 md:p-10 lg:col-span-8">
          <SectionLabel tone="dark">Extras</SectionLabel>
          <ul className="mt-4 grid gap-x-12 sm:grid-cols-2">
            {EXTRAS.map((e) => (
              <li
                key={e.name}
                className="flex items-baseline justify-between gap-6 border-b border-ivory/15 py-4 text-body"
              >
                <span className="text-ivory/85">{e.name}</span>
                <span className="whitespace-nowrap text-lead tabular-nums text-champagne">
                  {e.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
