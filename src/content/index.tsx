import { Post } from "./types";

import { pentatonicFusionLick01 } from "./posts/01-pentatonic-fusion-lick";
import { porQueNoMejoramos } from "./posts/02-por-que-no-mejoramos-en-la-guitarra";
import { tiposDeGuitarrista } from "./posts/05-tipos-de-guitarrista";
import { conQuienEstudiarGuitarraEnPeru } from "./posts/06-con-quien-estudiar-guitarra-en-peru";
import { recomendacionParaGrabarGuitarras } from "./posts/07-recomendacion-para-grabar-guitarras";
import { hazEstoCuandoNoSepasQuePracticar } from "./posts/08-haz-esto-cuando-no-sepas-que-practicar";
import { porqQueComponemosMalosSolos } from "./posts/09-por-que-componemos-malos-solos";
import { elProblemaDelGuitarristaModerno } from "./posts/10-el-guitarrista-moderno";
import { porQuePeruNoTieneGuitarristasQueDenLaTallaMundial } from "./posts/11-por-que-peru-no-tiene-guitarristas-que-den-la-talla-mundial";
import { comoTocarFraseosOutsideYQueSuenenBien } from "./posts/12-como-tocar-fraseos-outside";
import { comoComponerUsandoIA } from "./posts/13-como-componer-con-usando-ia";
import { concursoIResultados } from "./posts/14-concurso-i-resultados";
import { fretQuest } from "./posts/15-fret-quest";
import { losEjerciciosAburridosTeHacenCrecer } from "./posts/16-los-ejercicios-aburridos-te-hacen-crecer";
import { pentatonicasModales } from "./posts/17-pentatonicas-modales";
import { concursoIIResultados } from "./posts/18-concurso-ii-resultados";
import { historiaDePeruGuitar } from "./posts/19-historia-de-peru-guitar";
import { tiposDeDistorsion } from "./posts/20-tipos-de-distorsion";
import { tePasanLaGuitarraYTeQuedasEnBlanco } from "./posts/21-te-pasan-la-guitarra-y-te-quedas-en-blanco";
import { teSientesEstancadoEnLaGuitarra } from "./posts/22-te-sientes-estancado-en-la-guitarra";
import { cancionesNavidenasEnGuitarraElectrica } from "./posts/23-canciones-navidenas-en-guitarra-electrica";
import { porQueSientesQueImprovisasMal } from "./posts/24-por-que-sientes-que-improvisas-mal-en-la-guitarra";

export const POSTS: Post[] = [
  pentatonicFusionLick01,
  porQueNoMejoramos,
  tiposDeGuitarrista,
  conQuienEstudiarGuitarraEnPeru,
  recomendacionParaGrabarGuitarras,
  hazEstoCuandoNoSepasQuePracticar,
  porqQueComponemosMalosSolos,
  elProblemaDelGuitarristaModerno,
  porQuePeruNoTieneGuitarristasQueDenLaTallaMundial,
  comoTocarFraseosOutsideYQueSuenenBien,
  comoComponerUsandoIA,
  concursoIResultados,
  fretQuest,
  losEjerciciosAburridosTeHacenCrecer,
  pentatonicasModales,
  concursoIIResultados,
  historiaDePeruGuitar,
  tiposDeDistorsion,
  tePasanLaGuitarraYTeQuedasEnBlanco,
  teSientesEstancadoEnLaGuitarra,
  cancionesNavidenasEnGuitarraElectrica,
  porQueSientesQueImprovisasMal,
].sort((a, b) => b.date.getTime() - a.date.getTime());
