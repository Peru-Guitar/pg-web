import { Hero } from "@/components/layout/Hero";
import { LICKS } from "@/content/licks";
import { instagramUrl } from "@/content/settings.json";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { CommunityBackLink } from "@/components/community/CommunityTabs";
import { LickCard } from "@/components/community/LickCard";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Licks de la comunidad",
  description:
    "Licks de guitarra enviados por la comunidad Peru Guitar: sácalos, grábate y compártelos.",
  path: "/comunidad/licks",
});

export default function LicksPage() {
  return (
    <>
      <Hero
        eyebrow={<CommunityBackLink className="!mb-0 normal-case tracking-normal !text-on-night-muted" />}
        title="Licks de la comunidad"
        description={
          <>
            Cada lick lo manda un guitarrista de la comunidad. Sácalo, grábate
            tocándolo y etiqueta a @peruguitar para compartirlo en nuestras
            historias. ¿Tienes un lick propio? Mándanoslo y lo publicamos para que
            todos lo practiquen.
          </>
        }
      />
      <Container className="py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LICKS.map((lick) => (
            <LickCard key={lick.number} lick={lick} />
          ))}
        </div>

        <div className="mt-12">
          <Button href={instagramUrl} external>
            Seguir a Peru Guitar en Instagram
          </Button>
        </div>
      </Container>
    </>
  );
}
