/** A community lick shared as an Instagram reel. */
export interface Lick {
  number: number;
  title: string;
  description: string;
  /** Instagram handle without "@". Omitted when the post credits no one. */
  author?: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  instagramUrl: string;
}

export const instagramProfileUrl = (handle: string) =>
  `https://www.instagram.com/${handle}/`;

/** Newest first. */
export const LICKS: Lick[] = [
  {
    number: 9,
    title: "Jazz Latin Pattern",
    description:
      "Un lick con sabor latino y fraseo de jazz fusión, ideal para salir de la pentatónica de siempre.",
    author: "jerksonlavado",
    date: "2026-05-28",
    instagramUrl: "https://www.instagram.com/p/DY5cRnfi25j/",
  },
  {
    number: 8,
    title: "Extended Arpeggio",
    description:
      "Un arpegio que recorre varias octavas del mástil. Trabaja la limpieza en los cambios de cuerda.",
    author: "erpprojectofficial",
    date: "2026-05-27",
    instagramUrl: "https://www.instagram.com/p/DY3gYU7ifiJ/",
  },
  {
    number: 7,
    title: "Major Arp Tapping",
    description:
      "Arpegio mayor con tapping: la mano derecha entra al diapasón para estirar el arpegio.",
    author: "victorfloresguitar20",
    date: "2026-05-27",
    instagramUrl: "https://www.instagram.com/p/DY2Lyvyihr_/",
  },
  {
    number: 6,
    title: "Neoclassical Pattern",
    description:
      "Un patrón neoclásico de los que piden púa alternada precisa y mucha paciencia con el metrónomo.",
    author: "sebasbeltran.guitarra",
    date: "2026-05-27",
    instagramUrl: "https://www.instagram.com/p/DY2BP60ipjh/",
  },
  {
    number: 5,
    title: "Major Chrom Arpeggio",
    description:
      "Arpegio mayor adornado con notas cromáticas de paso para darle más color.",
    author: "carlos.rodriguezg",
    date: "2026-05-25",
    instagramUrl: "https://www.instagram.com/p/DYyXbJAimmU/",
  },
  {
    number: 4,
    title: "Descending Chromatic",
    description:
      "Una bajada cromática para soltar los dedos y ganar control a velocidad. A seguir practicando.",
    author: "luis.ormachea.music",
    date: "2026-05-19",
    instagramUrl: "https://www.instagram.com/p/DYheoK-ic6L/",
  },
  {
    number: 3,
    title: "Pentatonic Legato Fusion",
    description:
      "Pentatónica tocada en legato con un toque fusión. Sácalo, grábate y etiquétanos.",
    author: "erpprojectofficial",
    date: "2026-05-18",
    instagramUrl: "https://www.instagram.com/p/DYgYPDSsGmj/",
  },
  {
    number: 2,
    title: "ASC/DESC Arpeggios",
    description:
      "Arpegios en subida y bajada, el segundo lick que nos mandó la comunidad.",
    author: "jeffreebert",
    date: "2026-05-15",
    instagramUrl: "https://www.instagram.com/p/DYXo44xC9QR/",
  },
  {
    number: 1,
    title: "Pentatonic Hybrid-Picking",
    description:
      "El lick que arrancó la dinámica: pentatónica con hybrid picking, combinando púa y dedos.",
    author: "erpprojectofficial",
    date: "2026-05-15",
    instagramUrl: "https://www.instagram.com/p/DYXn9n1i9CU/",
  },
];
