import { Hero } from "@/components/layout/Hero";
import { Container } from "@/components/layout/Container";
import { CommunityBackLink } from "@/components/community/CommunityTabs";
import { ResourcesList } from "@/components/ui/ResourcesList";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Recursos gratuitos",
  description:
    "Ebooks y backing tracks gratuitos de Peru Guitar para practicar guitarra.",
  path: "/comunidad/recursos",
});

export default function ResourcesPage() {
  return (
    <>
      <Hero
        eyebrow={<CommunityBackLink className="!mb-0 normal-case tracking-normal !text-on-night-muted" />}
        title="Recursos gratuitos"
        description={
          <>
            Material gratuito para poner las manos en las cuerdas: ebooks para leer
            en línea y backing tracks para descargar.
          </>
        }
      />
      <Container className="py-16">
        <ResourcesList />
      </Container>
    </>
  );
}
