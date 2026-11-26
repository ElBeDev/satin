// Fuente única de precios (MXN, IVA incluido).
// Para agregar "Privé" en fase 2 basta con añadir un objeto a PACKAGES.

export type PackageId = "clasico" | "fantasia" | "lenceria" | "despedida";

export type Package = {
  id: PackageId;
  name: string;
  description: string;
  price: number; // precio del paquete, IVA incluido
  hours: number;
  people: number;
  extraHour: number; // por persona, por hora
  duoAdd: number | null; // segunda persona; null = ya incluye 2
  maxGuests: number;
  image: string;
  imageAlt: string;
};

export const PACKAGES: Package[] = [
  {
    id: "clasico",
    name: "Clásico",
    description: "Dos horas. Vestido negro de mucama, cofia y guantes blancos.",
    price: 2900,
    hours: 2,
    people: 1,
    extraHour: 1200,
    duoAdd: 2400,
    maxGuests: 4,
    image: "/img/maid-uniform.jpg",
    imageAlt: "Mujer con vestido negro de cuello blanco, cofia y guantes blancos",
  },
  {
    id: "fantasia",
    name: "Fantasía",
    description: "Dos horas. Pin-up de los 50, azafata retro o mesera de diner.",
    price: 3400,
    hours: 2,
    people: 1,
    extraHour: 1400,
    duoAdd: 2800,
    maxGuests: 4,
    image: "/img/pinup.jpg",
    imageAlt: "Mujer con peinado pin-up y top de lunares",
  },
  {
    id: "lenceria",
    name: "Lencería",
    description: "Dos horas. Lencería de encaje negro, bata de satén y tacones.",
    price: 3900,
    hours: 2,
    people: 1,
    extraHour: 1650,
    duoAdd: 3200,
    maxGuests: 4,
    image: "/img/lace-body.jpg",
    imageAlt: "Mujer con body de encaje negro",
  },
  {
    id: "despedida",
    name: "Despedida",
    description: "Tres horas, dos personas. Bebidas, bienvenida y limpieza al final.",
    price: 11900,
    hours: 3,
    people: 2,
    extraHour: 1500,
    duoAdd: null,
    maxGuests: 15,
    image: "/img/despedida-duo.jpg",
    imageAlt: "Dos mujeres con vestido negro brindando con copas",
  },
];

export const EXTRAS = [
  { name: "Hora adicional, por persona", price: "desde $1,200" },
  { name: "Segunda persona", price: "desde $2,400" },
  { name: "Después de las 21:00, domingo o festivo", price: "+15 %" },
  { name: "Fuera de la zona base", price: "$350" },
  { name: "Reserva con menos de 24 horas", price: "$500" },
  { name: "Hora extra de limpieza después de la fiesta", price: "$1,500" },
];

export const ZONES = [
  "Polanco",
  "Lomas de Chapultepec",
  "Condesa",
  "Roma",
  "Juárez",
  "Santa Fe",
  "Del Valle / Narvarte",
  "Nápoles",
  "Coyoacán",
  "San Ángel",
  "Interlomas",
] as const;
export const EXTENDED_ZONE = "Otra zona (CDMX / Edomex)";

export const DEPOSIT_RATE = 0.4;
export const NIGHT_RATE = 0.15;
export const EXTENDED_FEE = 350;
export const EXPRESS_FEE = 500;

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});
export const fmt = (n: number) => mxn.format(n);

export type QuoteOptions = {
  extraHours: number;
  duo: boolean;
  night: boolean;
  extended: boolean;
  express: boolean;
};

export function quote(p: Package, o: QuoteOptions) {
  const lines: { label: string; amount: number }[] = [];
  const duo = o.duo && p.duoAdd !== null;
  const people = p.people + (duo ? 1 : 0);

  lines.push({ label: `${p.name} · ${p.hours} h`, amount: p.price });
  if (duo) lines.push({ label: "Segunda persona (dúo)", amount: p.duoAdd as number });
  if (o.extraHours > 0) {
    lines.push({
      label: `${o.extraHours} h adicional${o.extraHours > 1 ? "es" : ""}${people > 1 ? ` × ${people} personas` : ""}`,
      amount: o.extraHours * p.extraHour * people,
    });
  }
  const service = lines.reduce((s, l) => s + l.amount, 0);
  if (o.night) {
    lines.push({
      label: "Nocturno / domingo (+15 %)",
      amount: Math.round((service * NIGHT_RATE) / 10) * 10,
    });
  }
  if (o.extended) lines.push({ label: "Zona extendida", amount: EXTENDED_FEE });
  if (o.express) lines.push({ label: "Reserva exprés", amount: EXPRESS_FEE });

  const total = lines.reduce((s, l) => s + l.amount, 0);
  const deposit = Math.round((total * DEPOSIT_RATE) / 10) * 10;
  return { lines, total, deposit, rest: total - deposit, people };
}
