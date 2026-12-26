import { Hero } from "@/components/layout/Hero";
import { Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { contactEmail } from "@/content/settings.json";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Postula a Artistas PG",
  description: "Envíanos un correo con tus datos para aparecer en Artistas PG.",
  path: "/artistas/postular",
});

const FIELDS = [
  { label: "Nombre artístico", hint: "Como quieres que aparezca." },
  { label: "Ciudad y país", hint: "Desde dónde tocas." },
  {
    label: "Sobre ti",
    hint: "Tu historia, bandas, proyectos, lanzamientos, clases y colaboraciones.",
  },
  { label: "Estilos", hint: "De 2 a 4. Por ejemplo: rock, blues, metal." },
  { label: "Redes", hint: "Links de Instagram, YouTube, Spotify, TikTok, Facebook o tu web." },
  { label: "Video destacado", hint: "Un link de YouTube." },
  { label: "Fecha de nacimiento (opcional)", hint: "Se muestra en tu perfil." },
  { label: "Contacto para el público (opcional)", hint: "Para clases o contrataciones." },
];

const SUBJECT = "Postulación a Artistas PG";
const TEMPLATE = FIELDS.map(({ label }) => `${label}:`).join("\n\n");
const MAILTO = `mailto:${contactEmail}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(TEMPLATE)}`;

export default function ApplyArtistPage() {
  return (
    <>
      <Hero
        eyebrow="Artistas PG"
        title="Postula como artista"
        description={
          <>
            Escríbenos a <strong>{contactEmail}</strong> con el asunto <strong>{SUBJECT}</strong> y
            estos datos:
          </>
        }
        narrow
      />
      <Container narrow className="py-16">
        <ul className="mb-8 rounded-card border border-line bg-surface px-5">
          {FIELDS.map(({ label, hint }) => (
            <li key={label} className="border-b border-line py-3 last:border-b-0">
              <p className="font-bold">{label}</p>
              <p className="text-sm text-ink-muted">{hint}</p>
            </li>
          ))}
        </ul>

        <p className="mb-8">
          Adjunta también una <strong>foto cuadrada tuya</strong> y, si quieres, una horizontal para
          la portada de tu perfil.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={MAILTO}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-strong"
          >
            <Mail size={16} /> Escribir correo
          </a>
          <CopyButton text={contactEmail} label="Copiar correo" />
          <CopyButton text={TEMPLATE} label="Copiar plantilla" />
        </div>
      </Container>
    </>
  );
}
