"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  EXTENDED_ZONE,
  PACKAGES,
  ZONES,
  fmt,
  quote,
  type PackageId,
} from "@/lib/pricing";
import { SELECT_EVENT } from "./Packages";
import { PillButton, SectionLabel } from "./Ui";

const field =
  "w-full rounded-xl border border-ink/20 bg-ivory px-4 py-3 text-body outline-none transition focus:border-satin";
const fieldLabel = "grid gap-2 text-label text-ink/70";
const legend = "mb-4 text-lead font-medium";

function isNight(date: string, time: string) {
  const sunday = date ? new Date(`${date}T12:00`).getDay() === 0 : false;
  const late = time ? time >= "21:00" || time < "07:00" : false;
  return sunday || late;
}

export default function Booking() {
  const [pkgId, setPkgId] = useState<PackageId>("lenceria");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [zone, setZone] = useState<string>(ZONES[0]);
  const [guests, setGuests] = useState(2);
  const [extraHours, setExtraHours] = useState(0);
  const [duoWanted, setDuoWanted] = useState(false);
  const [express, setExpress] = useState(false);
  const [error, setError] = useState("");
  const [folio, setFolio] = useState<string | null>(null);

  useEffect(() => {
    const onSelect = (e: Event) => setPkgId((e as CustomEvent<PackageId>).detail);
    window.addEventListener(SELECT_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_EVENT, onSelect);
  }, []);

  const pkg = PACKAGES.find((p) => p.id === pkgId)!;
  const isEvent = pkg.duoAdd === null;
  const duoRequired = !isEvent && guests > pkg.maxGuests;
  const duo = !isEvent && (duoWanted || duoRequired);
  const tooMany = isEvent && guests > pkg.maxGuests;
  const night = isNight(date, time);
  const extended = zone === EXTENDED_ZONE;

  const q = quote(pkg, { extraHours, duo, night, extended, express });

  // Date.now() solo en handlers (no en render)
  function updateWhen(nextDate: string, nextTime: string) {
    setDate(nextDate);
    setTime(nextTime);
    setError("");
    if (nextDate && nextTime) {
      const diff = new Date(`${nextDate}T${nextTime}`).getTime() - Date.now();
      setExpress(diff > 0 && diff < 24 * 3600 * 1000);
    } else {
      setExpress(false);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const start = new Date(`${date}T${time}`).getTime();
    if (!date || Number.isNaN(start) || start < Date.now()) {
      setError("Elige una fecha y hora futuras.");
      return;
    }
    if (tooMany) {
      setError("Para más de 15 invitados pedimos cotización especial. Escríbenos.");
      return;
    }
    // Maqueta: sin backend. Aquí iría: CRM + verificación de identidad + instrucciones SPEI.
    setFolio(`ST-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
  }

  return (
    <section id="reserva" className="bg-blush px-4 pb-24 pt-20 md:px-[3vw] md:pb-32">
      <SectionLabel>Reserva</SectionLabel>

      <div className="grid items-end gap-8 py-14 md:grid-cols-12 md:py-24">
        <h2 className="font-serif text-display tracking-[-0.03em] md:col-span-7">
          <span className="italic text-satin">Reserva</span> tu noche.
        </h2>
        <p className="text-lead text-ink/70 md:col-span-4 md:col-start-9">
          El total se calcula mientras eliges. Al enviar te escribimos para verificar tu
          identidad y pasarte la CLABE del anticipo.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {folio ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl rounded-3xl bg-ink p-8 text-center text-ivory md:p-16"
          >
            <p className="font-serif text-heading italic">Solicitud recibida.</p>
            <p className="mx-auto mt-6 max-w-[44ch] text-lead text-ivory/85">
              Folio <span className="font-medium text-ivory">{folio}</span>. Te escribimos por
              WhatsApp para verificar tu identidad y enviarte la CLABE del anticipo de{" "}
              <span className="text-champagne">{fmt(q.deposit)} MXN</span>.
            </p>
            <p className="mt-6 text-label text-ivory/55">
              Maqueta conceptual: esta solicitud no se envió a ningún servidor.
            </p>
            <PillButton
              type="button"
              tone="dark"
              onClick={() => setFolio(null)}
              className="mt-8"
            >
              Nueva cotización
            </PillButton>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-10 lg:grid-cols-12"
          >
            <div className="grid gap-12 lg:col-span-7">
              {/* Paquete */}
              <fieldset>
                <legend className={legend}>Paquete</legend>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {PACKAGES.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setPkgId(p.id)}
                      aria-pressed={p.id === pkgId}
                      className={`rounded-xl border p-4 text-left transition ${
                        p.id === pkgId
                          ? "border-ink bg-ink text-ivory"
                          : "border-ink/20 bg-ivory hover:border-ink/60"
                      }`}
                    >
                      <span className="block text-body font-medium">{p.name}</span>
                      <span
                        className={`block text-label ${p.id === pkgId ? "text-ivory/70" : "text-mute"}`}
                      >
                        {fmt(p.price)} · {p.hours} h
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Cuándo y dónde */}
              <fieldset className="grid gap-4 sm:grid-cols-3">
                <legend className={`${legend} sm:col-span-3`}>Cuándo y dónde</legend>
                <label className={fieldLabel}>
                  Fecha
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => updateWhen(e.target.value, time)}
                    className={field}
                  />
                </label>
                <label className={fieldLabel}>
                  Hora de llegada
                  <input
                    type="time"
                    required
                    value={time}
                    onChange={(e) => updateWhen(date, e.target.value)}
                    className={field}
                  />
                </label>
                <label className={fieldLabel}>
                  Zona
                  <select value={zone} onChange={(e) => setZone(e.target.value)} className={field}>
                    {ZONES.map((z) => (
                      <option key={z}>{z}</option>
                    ))}
                    <option>{EXTENDED_ZONE}</option>
                  </select>
                </label>
              </fieldset>

              {/* Detalles */}
              <fieldset className="grid gap-4 sm:grid-cols-3">
                <legend className={`${legend} sm:col-span-3`}>Detalles</legend>
                <Stepper
                  label="Personas presentes"
                  value={guests}
                  min={1}
                  max={isEvent ? 20 : 10}
                  onChange={setGuests}
                />
                <Stepper
                  label="Horas adicionales"
                  value={extraHours}
                  min={0}
                  max={3}
                  onChange={setExtraHours}
                />
                <div className={fieldLabel}>
                  Segunda persona
                  <button
                    type="button"
                    disabled={isEvent || duoRequired}
                    onClick={() => setDuoWanted((v) => !v)}
                    aria-pressed={duo}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-body transition disabled:cursor-not-allowed ${
                      duo || isEvent
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/20 bg-ivory text-ink"
                    }`}
                  >
                    {isEvent ? "Incluida" : duo ? "Sí" : "No"}
                    <span
                      className={`h-6 w-11 rounded-full p-0.5 transition ${duo || isEvent ? "bg-champagne" : "bg-ink/20"}`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-ivory transition ${duo || isEvent ? "translate-x-5" : ""}`}
                      />
                    </span>
                  </button>
                </div>
                {duoRequired && (
                  <p className="text-body text-satin sm:col-span-3">
                    Con más de {pkg.maxGuests} personas presentes van dos personas del equipo,
                    por seguridad.
                  </p>
                )}
                {tooMany && (
                  <p className="text-body text-satin sm:col-span-3">
                    Para más de {pkg.maxGuests} invitados hacemos cotización especial.
                  </p>
                )}
              </fieldset>

              {/* Contacto */}
              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className={`${legend} sm:col-span-2`}>Contacto</legend>
                <label className={fieldLabel}>
                  Nombre completo, como en tu INE
                  <input required name="nombre" autoComplete="name" className={field} />
                </label>
                <label className={fieldLabel}>
                  WhatsApp
                  <input
                    required
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={field}
                  />
                </label>
                <label className={`${fieldLabel} sm:col-span-2`}>
                  ¿Qué hay que limpiar? (opcional)
                  <textarea
                    name="notas"
                    rows={3}
                    placeholder="Ej. cocina después de la cena, recámara y sala."
                    className={field}
                  />
                </label>
              </fieldset>

              <fieldset className="grid gap-3 text-body text-ink/85">
                <legend className="sr-only">Confirmaciones</legend>
                {[
                  "Soy mayor de 18 años y todas las personas presentes también.",
                  "Acepto las reglas de la casa, incluida la de cero contacto.",
                  "Entiendo que verificarán mi identidad antes de confirmar.",
                ].map((t) => (
                  <label key={t} className="flex items-start gap-3">
                    <input required type="checkbox" className="mt-1 h-4.5 w-4.5 accent-satin" />
                    {t}
                  </label>
                ))}
              </fieldset>
            </div>

            {/* Cotizador en vivo */}
            <aside className="lg:col-span-5">
              <div className="rounded-3xl bg-ink p-6 text-ivory md:p-10 lg:sticky lg:top-24">
                <SectionLabel tone="dark">Tu cotización</SectionLabel>
                <ul className="mt-6 space-y-3 text-body">
                  {q.lines.map((l) => (
                    <li key={l.label} className="flex justify-between gap-4">
                      <span className="text-ivory/80">{l.label}</span>
                      <span className="tabular-nums">{fmt(l.amount)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-baseline justify-between border-t border-ivory/20 pt-6">
                  <span className="text-body text-ivory/70">Total</span>
                  <span className="font-serif text-mega tabular-nums">
                    {fmt(q.total)}
                    <span className="ml-2 font-sans text-label text-ivory/60">MXN</span>
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-ivory/10 p-4">
                    <p className="text-label text-ivory/70">Anticipo 40 %</p>
                    <p className="mt-1 text-lead tabular-nums text-champagne">{fmt(q.deposit)}</p>
                  </div>
                  <div className="rounded-2xl bg-ivory/10 p-4">
                    <p className="text-label text-ivory/70">Al llegar</p>
                    <p className="mt-1 text-lead tabular-nums">{fmt(q.rest)}</p>
                  </div>
                </div>
                {error && <p className="mt-5 text-body text-champagne">{error}</p>}
                <button className="mt-6 w-full rounded-full bg-ivory px-6 py-4 text-body font-medium text-ink transition hover:bg-champagne">
                  Enviar solicitud
                </button>
                <p className="mt-5 text-label text-ivory/60">
                  Precios en pesos con IVA incluido. El recargo nocturno aplica después de las
                  21:00 y en domingo.
                </p>
              </div>
            </aside>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className={fieldLabel}>
      {label}
      <div className="flex items-center justify-between rounded-xl border border-ink/20 bg-ivory px-1.5 py-1.5">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Menos: ${label}`}
          className="h-10 w-10 rounded-lg text-lead text-ink transition hover:bg-blush disabled:opacity-30"
        >
          −
        </button>
        <span className="text-body tabular-nums text-ink" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Más: ${label}`}
          className="h-10 w-10 rounded-lg text-lead text-ink transition hover:bg-blush disabled:opacity-30"
        >
          +
        </button>
      </div>
    </div>
  );
}
