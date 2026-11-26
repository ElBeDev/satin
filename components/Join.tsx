"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { PillButton, SectionLabel } from "./Ui";

const input =
  "mt-1.5 block w-full border-b border-ivory/40 bg-transparent py-2.5 text-body text-ivory outline-none transition placeholder:text-ivory/40 focus:border-ivory";

export default function Join() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Maqueta: sin backend. Aquí iría el envío al CRM de reclutamiento.
    setSent(true);
  }

  return (
    <section id="unete" className="relative overflow-hidden bg-ink px-4 pb-24 pt-20 text-ivory md:px-[3vw] md:pb-32">
      <Image
        src="/img/lipstick-mirror.jpg"
        alt="Mujer pintándose los labios de rojo frente a un espejo de mano"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <span className="absolute inset-0 bg-linear-to-r from-black/80 via-black/55 to-black/40" />

      <div className="relative">
        <SectionLabel tone="dark">Únete al equipo</SectionLabel>

        <div className="grid items-end gap-12 pt-14 md:pt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-display italic tracking-[-0.02em]">
              Desde $650 la hora
            </h2>
            <p className="mt-8 max-w-[36ch] text-lead text-ivory/90">
              Y las propinas son tuyas completas. Tú decides qué paquetes haces y en qué
              horarios, ves quién reservó antes de aceptar y puedes decir que no.
            </p>
            <p className="mt-5 max-w-[44ch] text-body text-ivory/75">
              El vestuario, los productos y la capacitación van por nuestra cuenta. No hay
              cuotas ni exclusividad.
            </p>
          </div>

          <div className="rounded-3xl border border-ivory/25 bg-ivory/10 p-6 backdrop-blur-2xl md:p-10 lg:col-span-5">
            {sent ? (
              <div className="py-8">
                <p className="text-title font-medium">Gracias, te escribimos pronto.</p>
                <p className="mt-3 text-body text-ivory/80">
                  El siguiente paso es una entrevista en persona.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <p className="text-title font-medium">Postúlate</p>
                <label className="block text-label text-ivory/70">
                  Nombre
                  <input required name="nombre" autoComplete="given-name" className={input} />
                </label>
                <label className="block text-label text-ivory/70">
                  WhatsApp
                  <input
                    required
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={input}
                  />
                </label>
                <label className="flex items-start gap-3 text-body">
                  <input required type="checkbox" className="mt-1 h-4.5 w-4.5 accent-champagne" />
                  Tengo 21 años o más e INE vigente.
                </label>
                <PillButton tone="dark">Enviar</PillButton>
              </form>
            )}
            <p className="mt-6 border-t border-dotted border-ivory/35 pt-4 text-label text-ivory/70">
              Nunca te vamos a pedir dinero ni que nos dejes tus documentos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
