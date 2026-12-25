// Modelo de datos de la ficha de un club. La ficha (datos) va separada del diseño:
// los componentes de src/components/equipo/ solo leen esta estructura, nunca texto escrito a mano para un club.
export type Posicion = 'POR' | 'DEF' | 'MED' | 'DEL';

export interface EstadisticasJugador { pj?: number; goles?: number; asistencias?: number; minutos?: number }

export interface Jugador {
  nombre: string;
  dorsal: number | null;
  posicion: Posicion;
  nacionalidad: string;          // código de 3 letras (ESP, FRA…), ver NACIONALIDAD en utils.ts
  nacimiento: string;            // AAAA-MM-DD (la edad se calcula al generar la web)
  procedencia?: string;
  contrato?: number;             // año de fin de contrato
  capitan?: boolean;
  canterano?: boolean;
  cedidoDe?: string;             // club propietario si llega cedido
  cedidoA?: string;              // club al que está cedido
  alturaCm?: number;
  stats?: EstadisticasJugador;   // temporada actual; vacío hasta que haya fuente de datos
}

export type TipoNoticia = 'noticia' | 'fichaje' | 'rumor' | 'lesion' | 'declaraciones' | 'cronica' | 'analisis' | 'institucional';
export interface Noticia { titulo: string; fecha: string; tipo: TipoNoticia; imagen?: string; url?: string }

export interface TituloCompeticion { nombre: string; titulos: number; temporadas: string[]; nota?: string; cuenta?: boolean; trofeo?: string /* id de public/fotos/trofeos/<id> */ }
export interface GrupoPalmares { id: 'liga' | 'copas' | 'supercopas' | 'europa' | 'internacional' | 'otros'; nombre: string; competiciones: TituloCompeticion[]; vacio?: string }

export interface Goleador {
  nombre: string; nacionalidad: string; temporadas: string; goles: number;
  golesTexto?: string;           // sustituye a `goles` en pantalla cuando las fuentes discrepan
  liga?: number; copa?: number; europa?: number; otros?: number; partidos?: number;
  /** Dorsal confirmado en una fuente y temporada en la que lo llevó (p. ej. '2026/27'). Sin los dos, no se muestra camiseta. */
  dorsal?: number; dorsalTemporada?: string;
  nota?: string;
}

export interface RecordClub { titulo: string; valor: string; detalle: string; nota?: string }
export interface FuenteDato { nombre: string; url: string; usado: string }
/** Frase célebre del club y de dónde sale (se muestra bajo el nombre en la cabecera). Debe ser un lema oficial o una frase documentada; nunca inventada. */
export interface FraseClub { texto: string; fuente: string }
/** Estado de revisión de la ficha: pendiente (solo datos básicos) → en-revision (se está rellenando) → completa (revisada y publicada). */
export type EstadoFicha = 'pendiente' | 'en-revision' | 'completa';
export interface FotoEstadio { base: string; anchos: number[]; alt: string; foco?: string }

/** Una de las tres equipaciones de la temporada. Todo lo que figura aquí debe salir de una fuente citada en `fuentes`. */
export interface Equipacion {
  tipo: 'local' | 'visitante' | 'tercera';
  temporada: string;             // '2026/27'
  fabricante?: string;
  nombreDiseno?: string;         // nombre con el que el club presenta la camiseta, si lo tiene
  colores: string[];             // colores en texto, tal como los describen las fuentes: ['Rojo', 'Blanco']
  descripcion: string;           // 1-2 frases con lo que cuentan las fuentes (en palabras propias)
  disponible?: string;           // «A la venta desde el 10 de junio de 2026»
  precio?: string;               // «95 €»
  /** Datos del dibujo orientativo de la camiseta (no es la imagen oficial). */
  dibujo: { base: string; patron?: 'liso' | 'rayas-verticales' | 'rayas-horizontales' | 'mitades'; color2?: string; rayas?: number; remate?: string };
  fuentes: { nombre: string; url: string }[];
  nota?: string;                 // p. ej. «Diseño según imágenes filtradas; pendiente de contrastar»
  foto?: FotoEstadio;            // fotografía libre de la camiseta (nunca de personas), con crédito en creditos.json
}

/** Once inicial de un partido ya jugado. Solo se rellena con el acta oficial del partido (y la fuente en `fuentes`). */
export interface UltimoOnce {
  fecha: string;                 // AAAA-MM-DD
  resultado: string;             // con equipos, tal como figura en el acta: «Athletic 2-1 Osasuna»
  competicion: string;           // «LALIGA EA SPORTS · J12»
  formacion?: string;            // «4-2-3-1»
  titulares: { nombre: string; dorsal: number | null; posicion: Posicion }[];
  banquillo?: { nombre: string; dorsal: number | null }[];
  fuente?: string;
}
export interface BajaJugador { nombre: string; tipo: 'lesion' | 'sancion'; detalle: string; regreso?: string }
/** Parte de bajas a una fecha. `lista: []` significa «sin bajas confirmadas a esa fecha» (dato verificado); si no hay parte, el campo `bajas` se omite. */
export interface ParteBajas { fecha: string; lista: BajaJugador[]; fuente?: string }
export interface PosicionJornada { jornada: number; posicion: number }
export interface MovimientoMercado { nombre: string; posicion?: Posicion; club: string; detalle?: string }
export interface MercadoClub { altas: MovimientoMercado[]; bajas: MovimientoMercado[]; fuente?: string; actualizado?: string }
export interface HitoClub { anio: string; texto: string }
export interface PersonaClub { nombre: string; cargo: string }

export interface FichaClub {
  estado?: EstadoFicha;
  frase?: FraseClub;
  nombreOficial?: string;
  fundacion?: string;            // AAAA-MM-DD
  ciudad?: string;
  estadio?: { nombre: string; capacidad?: number; inauguracion?: string; foto?: FotoEstadio };
  presidente?: string;
  directorDeportivo?: string;
  entrenador?: { nombre: string; nota?: string };
  apodos?: string[];
  colores?: string;
  rival?: string;                // slug del rival histórico
  fotoAficion?: FotoEstadio;
  fotoFachada?: FotoEstadio;
  tema?: { principal?: string };
  plantilla?: Jugador[];
  cedidos?: Jugador[];
  notaPlantilla?: string;
  noticias?: Noticia[];
  palmares?: GrupoPalmares[];
  goleadores?: Goleador[];
  notaGoleadores?: string;
  records?: RecordClub[];
  fuentes?: FuenteDato[];
  actualizado?: string;          // AAAA-MM-DD
  notaClub?: string;             // aviso sobre el origen y la vigencia de los datos institucionales
  equipaciones?: Equipacion[];   // local, visitante y tercera de la temporada
  // Bloques que solo se muestran con datos verificados (si faltan, la página indica «pendiente»):
  directiva?: PersonaClub[];     // consejo de administración / junta, además del presidente
  cuerpoTecnico?: PersonaClub[]; // staff del primer equipo, además del entrenador
  hitos?: HitoClub[];            // hitos de la historia del club, además de los que salen del palmarés
  mercado?: MercadoClub;         // altas y bajas de la temporada 2026/27
  ultimoOnce?: UltimoOnce;       // alineación del último partido (acta oficial)
  bajas?: ParteBajas;            // lesionados y sancionados
  posiciones?: PosicionJornada[]; // puesto en la clasificación al cierre de cada jornada
}
