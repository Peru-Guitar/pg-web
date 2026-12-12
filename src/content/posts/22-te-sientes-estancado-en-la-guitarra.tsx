import { Post, PostAuthor, PostCategory } from "../types";
import { YouTubePlayer } from "../components/YouTubePlayer";

export const teSientesEstancadoEnLaGuitarra: Post = {
  id: "te-sientes-estancado-en-la-guitarra",
  cover: "/content/te-sientes-estancado-en-la-guitarra/header.webp",
  title: "¿Te sientes estancado en la guitarra? Puede ser tu forma de practicar",
  description:
    "Llevas tiempo tocando y no avanzas. No es tu límite: casi siempre es cómo practicas. Esto es lo que te saca del estancamiento.",
  category: PostCategory.Reflections,
  date: new Date("2026-12-12T01:00:00"),
  author: PostAuthor.ErpProject,
  content: () => (
    <>
      <p>
        Llevas tiempo tocando y sientes que no avanzas. Tocas todos los días,
        pero suenas igual que hace meses. <strong>No es tu límite</strong>:
        casi siempre es tu forma de practicar.
      </p>

      <YouTubePlayer id="hmIXaeEqITU" vertical />

      <h2>Por qué te estancas</h2>
      <p>
        Coges la guitarra y tocas <strong>lo que ya te sale</strong>. Se siente
        bien, pero no te exige nada nuevo. Practicas sin un objetivo claro y
        vas acumulando teoría que <strong>nunca llevas a la música</strong>.
      </p>

      <h2>Lo que te saca del estancamiento</h2>

      <h3>Practica lo que aún no te sale</h3>
      <p>
        Lo que dominas ya está hecho. El avance está en{" "}
        <strong>lo que todavía suena mal</strong>: ahí es donde tienes que
        pasar la mayor parte de tu tiempo.
      </p>

      <h3>Un objetivo pequeño por semana</h3>
      <p>
        No “mejorar en general”, sino algo concreto que puedas comprobar al
        final de la semana. <strong>Pequeño y medible</strong>.
      </p>

      <h3>Sal de tu zona de confort</h3>
      <p>
        Otro estilo, otra zona del mástil, otra técnica. Lo incómodo es lo que{" "}
        <strong>te obliga a crecer</strong>.
      </p>

      <h3>Lleva cada concepto a la música real</h3>
      <p>
        Si aprendes una escala o un acorde nuevo, úsalo en una canción o en
        una improvisación. <strong>La teoría que no tocas se olvida</strong>.
      </p>

      <h3>Paso a paso</h3>
      <p>
        No quieras todo a la vez. Avanza de a poco y{" "}
        <strong>consolida antes de pasar a lo siguiente</strong>.
      </p>

      <h3>Grábate</h3>
      <p>
        Mientras tocas no te escuchas igual. Grabarte te muestra lo que
        realmente suena y <strong>te deja ver tu progreso</strong> con el
        tiempo.
      </p>

      <h3>Comparte lo que tocas</h3>
      <p>
        Muéstrale tu música a músicos{" "}
        <strong>en cuyo criterio confíes</strong>. Te van a señalar cosas que
        tú solo no ves.
      </p>

      <h2>Por dónde empezar</h2>
      <p>
        Hoy elige una sola cosa que todavía no te sale y ponla como objetivo de
        la semana. Grábate el primer día y grábate el último. Compara.
      </p>
      <p>¿Con cuál te identificas? Cuéntanos en los comentarios del video.</p>
    </>
  ),
};
