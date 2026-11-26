import { PillLink, SectionLabel } from "./Ui";

const FAQ = [
  {
    q: "¿Es un servicio sexual?",
    a: "No. Limpiamos tu casa con vestuario de fantasía y no hay contacto físico de ningún tipo.",
  },
  {
    q: "¿De verdad limpian?",
    a: "Sí, y nos gusta que se note. Trabajamos con una lista de tareas y con nuestros propios productos. No hacemos limpieza profunda de horno o refrigerador, ventanas exteriores ni ropa.",
  },
  {
    q: "¿Hay topless o desnudo?",
    a: "No. El catálogo es uniforme, disfraz y lencería.",
  },
  {
    q: "¿Tienen equipo masculino?",
    a: "Sí, mayordomos para despedidas de soltera. Las reglas son las mismas.",
  },
  {
    q: "¿Qué hacen con mi INE?",
    a: "La usamos para confirmar que eres tú y la borramos 90 días después del servicio.",
  },
  {
    q: "¿Y si cancelo?",
    a: "Con dos días de anticipación te devolvemos todo el anticipo. Con un día, la mitad.",
  },
  {
    q: "¿Facturan?",
    a: "Sí, emitimos CFDI. El cargo aparece con un nombre discreto.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-ivory px-4 pb-24 pt-20 md:px-[3vw] md:pb-32">
      <SectionLabel>Preguntas</SectionLabel>

      <div className="grid gap-12 pt-14 md:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="max-w-[12ch] text-heading font-medium tracking-tight">
            Lo que más nos <span className="font-serif italic text-satin">preguntan</span>
          </h2>
          <p className="mt-5 max-w-[30ch] text-body text-ink/70">
            Si la tuya no está aquí, escríbenos al reservar.
          </p>
          <PillLink href="#reserva" className="mt-7">
            Reservar
          </PillLink>
        </div>

        <div className="border-t border-ink/25 lg:col-span-7 lg:col-start-6">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-ink/25">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-title font-medium">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/40 transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-ivory"
                >
                  <span className="relative block h-3.5 w-3.5">
                    <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                    <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                  </span>
                </span>
              </summary>
              <p className="max-w-[52ch] pb-7 text-lead text-ink/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
