import { Hero } from "@/components/layout/Hero";
import { Container } from "@/components/layout/Container";
import { CommunityBackLink } from "@/components/community/CommunityTabs";
import { PodcastEpisodes } from "@/components/community/PodcastEpisodes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Podcast",
  description:
    "Archivo del podcast de Peru Guitar: conversaciones entre guitarristas peruanos.",
  path: "/comunidad/podcast",
});

export default function PodcastPage() {
  return (
    <>
      <Hero
        eyebrow={<CommunityBackLink className="!mb-0 normal-case tracking-normal !text-on-night-muted" />}
        title="Podcast"
        description={
          <>
            Conversaciones entre guitarristas que grabamos en su momento.
          </>
        }
      />
      <Container className="py-16">
        <PodcastEpisodes />
      </Container>
    </>
  );
}
