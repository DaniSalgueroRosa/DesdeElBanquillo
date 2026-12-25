import type { CompeticionSlug } from './competiciones';
// Temporada 2026-27. Escudo en public/escudos/<slug>.png y web oficial tomados de laliga.com. Colores aproximados.
export interface Equipo { slug: string; nombre: string; corto: string; competicion: CompeticionSlug; color: string; texto: string; web: string | null }
const oscuro = '#0b1020', claro = '#ffffff';
const e = (slug: string, nombre: string, corto: string, competicion: CompeticionSlug, color: string, texto: string, web: string | null): Equipo => ({ slug, nombre, corto, competicion, color, texto, web });
export const EQUIPOS: Equipo[] = [
  e('barcelona', 'FC Barcelona', 'FCB', 'laliga', '#a50044', claro, 'https://www.fcbarcelona.es'),
  e('real-madrid', 'Real Madrid', 'RMA', 'laliga', '#e2e8f0', oscuro, 'https://www.realmadrid.com'),
  e('atletico', 'Atlético de Madrid', 'ATM', 'laliga', '#cb3524', claro, 'https://www.atleticodemadrid.com'),
  e('betis', 'Real Betis', 'BET', 'laliga', '#00954c', claro, 'https://www.realbetisbalompie.es'),
  e('sevilla', 'Sevilla FC', 'SEV', 'laliga', '#d71920', claro, 'https://www.sevillafc.es'),
  e('real-sociedad', 'Real Sociedad', 'RSO', 'laliga', '#0067b1', claro, 'https://www.realsociedad.com'),
  e('alaves', 'Deportivo Alavés', 'ALA', 'laliga', '#0761af', claro, 'https://www.deportivoalaves.com'),
  e('racing', 'Racing de Santander', 'RAC', 'laliga', '#0b8a42', claro, 'https://www.realracingclub.es'),
  e('athletic', 'Athletic Club', 'ATH', 'laliga', '#ee2523', claro, 'https://www.athletic-club.eus'),
  e('villarreal', 'Villarreal CF', 'VIL', 'laliga', '#fbe10f', oscuro, 'https://www.villarrealcf.es'),
  e('espanyol', 'RCD Espanyol', 'ESP', 'laliga', '#007fc8', claro, 'https://www.rcdespanyol.com'),
  e('osasuna', 'CA Osasuna', 'OSA', 'laliga', '#d91a21', claro, 'https://www.osasuna.es'),
  e('deportivo', 'Deportivo de La Coruña', 'DEP', 'laliga', '#0a4aa6', claro, 'https://www.rcdeportivo.es'),
  e('rayo', 'Rayo Vallecano', 'RAY', 'laliga', '#e53027', claro, 'https://www.rayovallecano.es'),
  e('celta', 'Celta de Vigo', 'CEL', 'laliga', '#8ac3ee', oscuro, 'https://www.celta.gal'),
  e('valencia', 'Valencia CF', 'VAL', 'laliga', '#f18a00', oscuro, 'https://www.valenciacf.com'),
  e('getafe', 'Getafe CF', 'GET', 'laliga', '#005999', claro, 'https://www.getafecf.com'),
  e('levante', 'Levante UD', 'LEV', 'laliga', '#b4053f', claro, 'https://www.levanteud.com/es'),
  e('elche', 'Elche CF', 'ELC', 'laliga', '#0b7a3b', claro, 'https://www.elchecf.es'),
  e('malaga', 'Málaga CF', 'MAL', 'laliga', '#1c6fb7', claro, 'https://www.malagacf.com'),

  e('sabadell', 'CE Sabadell', 'SAB', 'hypermotion', '#1d4f9c', claro, 'https://www.cesabadell.cat'),
  e('sporting', 'Real Sporting', 'SPO', 'hypermotion', '#e4202c', claro, 'https://www.realsporting.com'),
  e('real-sociedad-b', 'Real Sociedad B', 'RSB', 'hypermotion', '#0067b1', claro, 'https://www.realsociedad.com'),
  e('cadiz', 'Cádiz CF', 'CAD', 'hypermotion', '#fde100', oscuro, 'https://www.cadizcf.com'),
  e('mallorca', 'RCD Mallorca', 'MLL', 'hypermotion', '#e20613', claro, 'https://www.rcdmallorca.es'),
  e('eldense', 'CD Eldense', 'ELD', 'hypermotion', '#0e5da8', claro, 'https://cdeldense.es'),
  e('castellon', 'CD Castellón', 'CAS', 'hypermotion', '#1f2937', claro, 'https://www.cdcastellon.com'),
  e('tenerife', 'CD Tenerife', 'TEN', 'hypermotion', '#0057b8', claro, 'https://www.clubdeportivotenerife.es'),
  e('celta-fortuna', 'Celta Fortuna', 'CEF', 'hypermotion', '#8ac3ee', oscuro, 'https://www.celta.gal'),
  e('oviedo', 'Real Oviedo', 'OVI', 'hypermotion', '#1b4a9b', claro, 'https://realoviedo.es'),
  e('valladolid', 'Real Valladolid CF', 'VLL', 'hypermotion', '#6d2c91', claro, 'https://www.realvalladolid.es'),
  e('leganes', 'CD Leganés', 'LEG', 'hypermotion', '#1c56a6', claro, 'https://www.cdleganes.com'),
  e('girona', 'Girona FC', 'GIR', 'hypermotion', '#d71920', claro, 'https://www.gironafc.cat'),
  e('granada', 'Granada CF', 'GRA', 'hypermotion', '#c8102e', claro, 'https://www.granadacf.es'),
  e('eibar', 'SD Eibar', 'EIB', 'hypermotion', '#1b4b9b', claro, 'https://www.sdeibar.com'),
  e('albacete', 'Albacete BP', 'ALB', 'hypermotion', '#e8e8e8', oscuro, 'https://www.albacetebalompie.com'),
  e('las-palmas', 'UD Las Palmas', 'LPA', 'hypermotion', '#f6c500', oscuro, 'https://www.udlaspalmas.es'),
  e('cordoba', 'Córdoba CF', 'COR', 'hypermotion', '#1a8f3c', claro, 'https://www.cordobacf.com'),
  e('andorra', 'FC Andorra', 'AND', 'hypermotion', '#0a3d91', claro, 'https://www.fcandorra.com'),
  e('burgos', 'Burgos CF', 'BUR', 'hypermotion', '#e5e7eb', oscuro, 'https://www.burgoscf.es'),
  e('ceuta', 'AD Ceuta FC', 'CEU', 'hypermotion', '#1e6fb8', claro, 'https://adceutafc.com'),
  e('almeria', 'UD Almería', 'ALM', 'hypermotion', '#e2001a', claro, 'https://www.udalmeriasad.com'),
];
export const equipo = (slug: string) => EQUIPOS.find((x) => x.slug === slug)!;
export const equiposDe = (comp: string) => EQUIPOS.filter((x) => x.competicion === comp);
