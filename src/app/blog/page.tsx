import { Hero } from "@/components/layout/Hero";
import { pageMetadata } from "@/lib/metadata";
import { POSTS } from "@/content";
import { PostGrid } from "@/components/ui/PostGrid";
import { Container } from "@/components/layout/Container";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Artículos sobre guitarra, teoría, producción y más.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <Hero
        eyebrow="El lado musical de las ideas"
        title="El blog de Peru Guitar."
        description={
          <>
            Técnica, reflexiones y experiencias para seguir creciendo como
            guitarrista.
          </>
        }
      />
      <Container className="py-16">
        <PostGrid posts={POSTS} />
      </Container>
    </>
  );
}
