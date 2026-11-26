import { Wordmark } from "./Sparkle";
import { PillLink } from "./Ui";

const COLS = [
  {
    t: "Servicios",
    l: [
      ["Clásico", "#paquetes"],
      ["Fantasía", "#paquetes"],
      ["Lencería", "#paquetes"],
      ["Despedida", "#paquetes"],
    ],
  },
  {
    t: "La casa",
    l: [
      ["Reglas", "#reglas"],
      ["Seguridad", "#seguridad"],
      ["Únete al equipo", "#unete"],
      ["Preguntas", "#faq"],
    ],
  },
  {
    t: "Legal",
    l: [
      ["Aviso de privacidad", "#"],
      ["Términos y cancelaciones", "#"],
      ["Aviso legal", "#"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-4 pt-24 text-ivory md:px-[3vw]">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="max-w-[16ch] text-heading font-medium tracking-tight">
            Limpieza a domicilio, con fantasía. Ciudad de México.
          </p>
          <PillLink href="#reserva" tone="dark" className="mt-7">
            Reservar
          </PillLink>
        </div>
        {COLS.map((c) => (
          <div key={c.t} className="md:col-span-2">
            <p className="text-label text-ivory/55">{c.t}</p>
            <ul className="mt-4 space-y-2 text-body">
              {c.l.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-ivory/85 hover:text-champagne">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-8 border-t border-dotted border-ivory/35 pt-8 text-label text-ivory/70 md:grid-cols-2">
        <p>
          Satín es un servicio de limpieza a domicilio con temática para adultos, solo para
          mayores de 18 años. No ofrecemos servicios sexuales de ningún tipo; cualquier
          solicitud de contacto termina el servicio. Precios en pesos con IVA incluido.
        </p>
        <p>
          ¿Sabes de algún caso de trata de personas? Llama a la Línea Nacional contra la Trata:{" "}
          <a href="tel:8005533000" className="text-ivory underline underline-offset-2">
            800 5533 000
          </a>{" "}
          (24/7, gratuita y confidencial).
        </p>
      </div>

      <Wordmark className="-mb-[5vw] mt-10 block text-[38vw] leading-[0.8] tracking-[-0.04em] text-satin" />
      <div className="relative flex justify-between gap-4 pb-5 text-label text-ivory/55">
        <span>© 2026 Satín · Maqueta conceptual</span>
        <span>Fotos de referencia: Unsplash</span>
      </div>
    </footer>
  );
}
