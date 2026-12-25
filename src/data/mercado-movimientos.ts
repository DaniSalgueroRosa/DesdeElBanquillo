// Apartado «Movimientos de mercado» (/mercado/): rumores, fichajes y noticias.
//  · Fichajes: salen solos de las fichas de los clubes (campo `mercado`), no se escriben aquí.
//  · Noticias: son las de noticias-portada.ts que lleven `mercado: true` (las sube el equipo de Dani).
//  · Rumores: se escriben aquí, siempre atribuidos («según [medio]»), con la fecha de la fuente, y nunca como hecho confirmado.
//    Reglas (superprompt, sección 5): resumen con palabras propias, citas de 15 palabras como máximo, sin apuestas ni cuotas,
//    nada de salud ni vida privada. Cuando un club lo desmiente o el fichaje se cierra, el rumor se marca o se retira.

export interface Rumor {
  id: string;
  /** Fecha de publicación de la fuente, AAAA-MM-DD. */
  fecha: string;
  titulo: string;
  /** Resumen con palabras propias; debe decir quién lo cuenta y qué no está confirmado. */
  resumen: string;
  /** Medio que lo publica (el enlace se abre en otra pestaña). */
  fuente: { nombre: string; url: string };
  /** Medio o periodista de origen, si la fuente lo cita. */
  atribuido?: string;
  /** Slugs de los clubes implicados (sus escudos enlazan a /equipos/<slug>/). */
  equipos?: string[];
  /** sin-confirmar (por defecto) o desmentido (lo ha negado el club o el jugador). */
  estado?: 'sin-confirmar' | 'desmentido';
  /** Aviso sobre la fiabilidad de la fuente, informaciones contradictorias, etc. */
  nota?: string;
}

/** Última vez que se revisó la lista de rumores, AAAA-MM-DD. */
export const ACTUALIZADO_RUMORES = '2026-12-13';

/** Ventanas de fichajes en España. Fuente: LALIGA (https://www.laliga.com/fichajes), consultada el 13-dic-2026. */
export const VENTANAS = {
  verano: { nombre: 'Mercado de verano 2026', abre: '2026-07-01', cierra: '2026-09-01' },
  invierno: { nombre: 'Mercado de invierno 2027', abre: '2027-01-02', cierra: '2027-02-02' },
  fuente: { nombre: 'LALIGA', url: 'https://www.laliga.com/fichajes' },
};

export const RUMORES: Rumor[] = [
  {
    id: 'endrick-milan-enero-2027',
    fecha: '2026-12-03',
    titulo: 'Endrick, entre seguir en el Madrid y salir al Milan en enero',
    resumen:
      'Según Fabrizio Romano, recogido por Telemundo, el delantero brasileño busca más minutos y vería al AC Milan como destino preferido si el Real Madrid autoriza su salida en el mercado de invierno. El Milan estudiaría una cesión con opción de compra y recompra para el Madrid. Siempre según esa información, Mourinho quiere conservar a toda la plantilla. Los clubes no han llegado a ningún acuerdo y ninguno se ha pronunciado.',
    fuente: { nombre: 'Telemundo', url: 'https://www.telemundo.com/deportes/serie-a/endrick-podria-salir-del-real-madrid-en-enero-y-tiene-al-ac-milan-como-rcna612630' },
    atribuido: 'Fabrizio Romano',
    equipos: ['real-madrid'],
    nota: 'Hay versiones contradictorias: Fichajes.net publicó el 4 de diciembre que el Madrid habría respondido al Milan que no saldrá esta temporada. Tampoco lo ha confirmado el club.',
  },
  {
    id: 'barca-defensa-enero-2027',
    fecha: '2026-12-07',
    titulo: 'El Barça enfría el fichaje de un defensa para enero',
    resumen:
      'Fichajes.net recoge una información del diario Sport según la cual Deco condiciona cualquier fichaje de invierno a que salga alguien de la plantilla y a que haya margen con el fair play; el club tendría ocupadas sus 25 fichas. El central neerlandés Ruud Nijstad (Twente, 18 años) quedaría fuera por una lesión. La salida del lateral Alejandro Balde liberaría ficha y dinero, pero el texto aclara que no se plantea como una necesidad deportiva.',
    fuente: { nombre: 'Fichajes.net', url: 'https://www.fichajes.net/noticias/deco-frena-fichajes-barca-enero-20261207.html' },
    atribuido: 'Sport',
    equipos: ['barcelona'],
    nota: 'Fichajes.net es un agregador que cita a Sport; no hemos podido contrastar la información en el diario original. El club no ha anunciado ningún fichaje.',
  },
  {
    id: 'barca-objetivos-enero-2027',
    fecha: '2026-11-06',
    titulo: 'Los nombres que se relacionan con el Barça para el mercado de invierno',
    resumen:
      'Según Fichajes.net, que cita a Sport y a Mundo Deportivo, el Barcelona seguiría a Pedro Porro (Tottenham, unos 70 millones de euros según Sport), a Piero Hincapié (Arsenal, con contactos con su entorno según Mundo Deportivo), a Lisandro Martínez (Manchester United, con contrato hasta junio de 2027) y valoraría una cesión de seis meses de Estêvão (Chelsea). El presupuesto del club para enero sería muy limitado.',
    fuente: { nombre: 'Fichajes.net', url: 'https://www.fichajes.net/noticias/deco-vigila-gangas-mercado-invierno-20261106.html' },
    atribuido: 'Sport y Mundo Deportivo',
    equipos: ['barcelona'],
    nota: 'Información de hace más de un mes y anterior al rumor del 7 de diciembre, que enfría cualquier fichaje. Ningún club ha confirmado contactos.',
  },
];
