import { Post, PostAuthor, PostCategory } from "../types";
import { YouTubePlayer } from "../components/YouTubePlayer";

export const tePasanLaGuitarraYTeQuedasEnBlanco: Post = {
  id: "te-pasan-la-guitarra-en-una-reunion-y-te-quedas-en-blanco",
  cover:
    "/content/te-pasan-la-guitarra-en-una-reunion-y-te-quedas-en-blanco/header.webp",
  title: "¿Te pasan la guitarra en una reunión y te quedas en blanco?",
  description:
    "Te sabes solos difíciles, pero no una canción completa para tocar con tus amigos. No es falta de talento: es hacia dónde enfocaste tu práctica.",
  category: PostCategory.Reflections,
  date: new Date("2026-12-12T00:00:00"),
  author: PostAuthor.ErpProject,
  content: () => (
    <>
      <p>
        Estás en una reunión, alguien saca una guitarra y te la pasa:{" "}
        <em>“tú que tocas, toca algo”</em>. Y te quedas en blanco. Llevas años
        practicando, te sabes solos difíciles, pero{" "}
        <strong>no tienes una sola canción lista para tocar con todos</strong>.
      </p>

      <YouTubePlayer id="3e9lRoed2KM" vertical />

      <h2>No es falta de talento</h2>
      <p>
        Le pasa a muchos guitarristas que aprendieron con la guitarra eléctrica.
        Cuando sacas una canción, nunca te detienes en los acordes:{" "}
        <strong>vas directo al solo</strong>, porque es lo que te emociona y lo
        que te hace sentir que avanzas.
      </p>
      <p>
        El problema es que un solo, sin la banda detrás, no se sostiene en una
        reunión. Nadie lo puede cantar y tú tampoco lo puedes acompañar. No te
        falta talento: <strong>tu práctica apuntó a otro lado</strong>.
      </p>

      <h2>Lo que te salva</h2>

      <h3>Un repertorio de canciones conocidas</h3>
      <p>
        Arma una lista corta de canciones que todos conozcan y que puedas tocar
        completas, de inicio a fin, sin mirar el celular.{" "}
        <strong>Cinco o seis bien aprendidas valen más que veinte a medias</strong>.
      </p>

      <h3>Saber buscar una canción y reconocer sus acordes</h3>
      <p>
        Siempre te van a pedir una que no tienes en la lista. Ahí te salva saber
        encontrar los acordes rápido y, mejor todavía,{" "}
        <strong>reconocerlos de oído al momento</strong>. Las canciones
        populares se repiten mucho en sus progresiones: cuantas más sacas, más
        rápido reconoces las siguientes.
      </p>

      <h3>Chord Melody, para lucirte sin cantar</h3>
      <p>
        Si no cantas, el Chord Melody es tu mejor carta: tocas los acordes y la
        melodía de la canción al mismo tiempo, en una sola guitarra.{" "}
        <strong>Suena completo sin que nadie tenga que cantar</strong>, y ahí sí
        luce todo lo que practicaste.
      </p>

      <h2>Por dónde empezar</h2>
      <p>
        Esta semana elige tres canciones que todos conozcan y apréndelas
        completas, con sus acordes y su ritmo. Cuando las tengas, elige una y
        trata de armar su melodía sobre los acordes. La próxima vez que te pasen
        la guitarra, vas a tener algo que tocar.
      </p>
      <p>
        ¿Te ha pasado? Cuéntanos en los comentarios del video.
      </p>
    </>
  ),
};
