import { Hero } from "@/components/layout/Hero";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <>
      <Hero
        title="Página no encontrada"
        description={
          <>
            Lo que buscas no existe o se movió.
          </>
        }
      />
      <Container className="py-16">
        <Button href="/blog">Ir al blog</Button>
      </Container>
    </>
  );
}
