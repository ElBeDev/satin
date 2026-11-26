import Image from "next/image";
import { SectionLabel } from "./Ui";

/*
 * Reglas, seguridad y equipo. Cada panel ocupa la pantalla completa, con su
 * propio fondo, y el siguiente sube encima (como "The Foundations of Ayurveda"
 * en vaishaliayurveda.com).
 */

type Slide = {
  id: string;
  label: string;
  title: string;
  lead: string;
  note: string;
  link: { href: string; text: string };
  terms: string[];
  bg: string;
  photo: string;
  photoAlt: string;
  photoPos: string;
};

const SLIDES: Slide[] = [
  {
    id: "cero-contacto",
    label: "Reglas de la casa",
    title: "Cero contacto",
    lead: "Nadie toca a nadie. Es la primera regla y la aceptas por escrito al reservar. Si alguien se pasa, recogemos y nos vamos, sin reembolso.",
    note: "Las demás reglas son fáciles de cumplir y aplican a todos los presentes.",
    link: { href: "#faq", text: "Ver preguntas" },
    terms: ["Sin fotos", "Cortinas cerradas", "Solo 18+", "Hasta 4 personas", "El equipo no bebe"],
    bg: "/img/bg-reglas.jpg",
    photo: "/img/casa-contacto.jpg",
    photoAlt: "Silueta de una mujer detrás de una cortina translúcida",
    photoPos: "object-[50%_55%]",
  },
  {
    id: "seguridad",
    label: "Seguridad",
    title: "Equipo primero",
    lead: "Sabemos quién reserva: pedimos identificación, selfie y que el anticipo salga de una cuenta a su nombre. Durante el servicio hay alguien de guardia que sabe dónde está cada persona.",
    note: "Cualquiera del equipo puede irse cuando quiera. Si es por algo que hizo el cliente, cobra completo.",
    link: { href: "#reserva", text: "Reservar" },
    terms: ["Identificación", "Guardia en vivo", "Dúo en grupos", "Derecho a irse"],
    bg: "/img/bg-seguridad.jpg",
    photo: "/img/casa-duo.jpg",
    photoAlt: "Dos mujeres vestidas de negro sentadas en un sillón rojo",
    photoPos: "object-[50%_24%]",
  },
  {
    id: "equipo",
    label: "El equipo",
    title: "Pago justo",
    lead: "Cada persona recibe el 45 % de lo que pagas y todas las propinas, en dos días como máximo. Elige qué paquetes hace y puede decir que no a cualquier reserva.",
    note: "Nadie les guarda documentos ni les cobra por trabajar.",
    link: { href: "#unete", text: "Trabaja con nosotros" },
    terms: ["45 % del precio", "Propinas completas", "21 años o más", "Sin cuotas"],
    bg: "/img/bg-equipo.jpg",
    photo: "/img/casa-pago.jpg",
    photoAlt: "Mujer con abrigo de piel y lentes oscuros sosteniendo una copa",
    photoPos: "object-[50%_29%]",
  },
];

export default function House() {
  return (
    <section className="bg-ink text-ivory">
      {/* Apertura */}
      <div
        id="reglas"
        className="relative flex h-[85svh] min-h-[32rem] items-center justify-center overflow-hidden px-4 text-center"
      >
        <Image
          src="/img/satin-wave.jpg"
          alt="Ondas de satén rojo"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <span className="absolute inset-0 bg-black/35" />
        <p className="absolute inset-x-4 top-24 text-body text-ivory/85">
          Lo que hace posible este servicio
        </p>
        <h2 className="relative max-w-[11ch] font-serif text-display italic">
          Las reglas de la casa
        </h2>
      </div>

      {SLIDES.map((s) => (
        <div
          key={s.id}
          id={s.id}
          className="relative flex min-h-[100svh] items-center overflow-hidden px-4 py-24 tall:sticky tall:top-0 tall:h-[100svh] tall:py-0 md:px-[5vw]"
        >
          <Image src={s.bg} alt="" fill sizes="100vw" className="object-cover" />
          <span className="absolute inset-0 bg-ink/35" />

          <article className="relative grid w-full gap-10 rounded-3xl border border-ivory/25 bg-ivory/10 p-6 backdrop-blur-2xl tall:min-h-[66svh] md:grid-cols-12 md:p-12">
            <div className="flex flex-col md:col-span-6">
              <SectionLabel tone="dark" line={false}>
                {s.label}
              </SectionLabel>
              <h3 className="mt-6 text-mega font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-10 max-w-[36ch] text-lead text-ivory/90 md:mt-auto md:pt-12">
                {s.lead}
              </p>
            </div>

            <div className="flex flex-col md:col-span-5 md:col-start-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={s.photo}
                  alt={s.photoAlt}
                  fill
                  sizes="(min-width: 768px) 36vw, 100vw"
                  className={`object-cover ${s.photoPos}`}
                />
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-8">
                <p>
                  <a
                    href={s.link.href}
                    className="text-body font-medium underline decoration-ivory/50 underline-offset-4 transition hover:decoration-ivory"
                  >
                    {s.link.text}
                  </a>
                </p>
                <p className="text-label text-ivory/85">{s.note}</p>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-1 text-body font-semibold md:mt-auto md:pt-10">
                <li aria-hidden="true">(</li>
                {s.terms.map((t) => (
                  <li key={t}>{t}</li>
                ))}
                <li aria-hidden="true">)</li>
              </ul>
            </div>
          </article>
        </div>
      ))}
    </section>
  );
}
