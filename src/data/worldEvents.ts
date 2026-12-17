import { WorldEvent } from '../types/events';

export const CATEGORY_LABELS: Record<WorldEvent['category'], string> = {
  eclipses: 'Eclipses',
  meteoros: 'Lluvias de Meteoros',
  estaciones: 'Estaciones',
  globales: 'Hitos Globales',
  personalizados: 'Personalizados',
};

export const WORLD_EVENTS: WorldEvent[] = [
  {
    id: 'solsticio-dic-2026',
    title: 'Solsticio de Diciembre',
    subtitle: 'Inicio del invierno boreal y verano austral',
    category: 'estaciones',
    dateUtc: '2026-12-21T20:50:00Z',
    region: 'Todo el planeta',
    description:
      'Instante astronómico en el que el Sol alcanza su declinación más austral (-23.44°). Marca el día más corto del año en el hemisferio norte y el más largo en el hemisferio sur.',
    observationTip:
      'Al mediodía solar local, observa la sombra más larga del año en el hemisferio norte o la más corta en latitudes australes.',
    imageUrl: '/src/assets/images/event_solstice_earth_1797524138794.jpg',
    telemetry: [
      { label: 'Declinación solar', value: '-23.44', unit: '°' },
      { label: 'Inclinación axial', value: '23° 26′', unit: 'N/S' },
      { label: 'Distancia Tierra-Sol', value: '0.9837', unit: 'UA' },
    ],
    impactLevel: 2,
  },
  {
    id: 'ano-nuevo-2027',
    title: 'Año Nuevo Global 2027',
    subtitle: 'Transición de calendario UTC en el meridiano de Greenwich',
    category: 'globales',
    dateUtc: '2027-01-01T00:00:00Z',
    region: 'Meridiano 0° (UTC) · Global',
    description:
      'Cambio oficial de año en Tiempo Universal Coordinado. Las celebraciones comienzan 14 horas antes en Kiribati (UTC+14) y concluyen 12 horas después en las islas Baker y Howland.',
    observationTip:
      'Sigue la ola de medianoches huso por huso desde Oceanía hacia Asia, Europa, América y el Pacífico central.',
    telemetry: [
      { label: 'Duración del año', value: '365', unit: 'días' },
      { label: 'Husos horarios', value: '38', unit: 'zonas' },
      { label: 'Referencia', value: 'UTC+00', unit: 'GMT' },
    ],
    impactLevel: 2,
  },
  {
    id: 'cuadrantidas-2027',
    title: 'Lluvia de Meteoros Cuadrántidas',
    subtitle: 'Primer gran máximo meteórico del año con cielo oscuro',
    category: 'meteoros',
    dateUtc: '2027-01-04T03:25:00Z',
    region: 'Hemisferio Norte (óptimo) · Radiante en Boyero',
    description:
      'Originada por el asteroide 2003 EH1, destaca por su pico extremadamente intenso pero breve de unas 4 a 6 horas. En 2027 coincide con una Luna menguante del 13 %, ofreciendo condiciones excepcionales.',
    observationTip:
      'Observa hacia el noreste durante la madrugada previa al amanecer lejos de luces urbanas; no requiere telescopio.',
    imageUrl: '/src/assets/images/event_meteor_shower_1797524138457.jpg',
    telemetry: [
      { label: 'Tasa horaria (THZ)', value: '120', unit: 'met/h' },
      { label: 'Iluminación lunar', value: '13', unit: '%' },
      { label: 'Velocidad entrada', value: '41.0', unit: 'km/s' },
    ],
    impactLevel: 3,
  },
  {
    id: 'eclipse-solar-anular-feb-2027',
    title: 'Eclipse Solar Anular — Anillo de Fuego',
    subtitle: 'La Luna cubre el 92.8 % del diámetro solar aparente',
    category: 'eclipses',
    dateUtc: '2027-02-06T16:00:00Z',
    region: 'Chile, Argentina, Atlántico Sur y África Occidental',
    description:
      'Al encontrarse la Luna cerca de su apogeo, su disco no cubre por completo al Sol, dejando visible un brillante anillo solar durante más de 7 minutos y 51 segundos en el punto máximo.',
    observationTip:
      'Imprescindible usar gafas certificadas ISO 12312-2 en todo momento; la anularidad nunca permite observación directa sin filtro.',
    imageUrl: '/src/assets/images/hero_solar_eclipse_1797524137607.jpg',
    telemetry: [
      { label: 'Duración máxima', value: '07m 51s', unit: 'anular' },
      { label: 'Oscurecimiento', value: '86.1', unit: '%' },
      { label: 'Ancho de franja', value: '282', unit: 'km' },
    ],
    impactLevel: 3,
  },
  {
    id: 'eclipse-lunar-penumbral-feb-2027',
    title: 'Eclipse Lunar Penumbral',
    subtitle: 'Sutil oscurecimiento del limbo lunar en la penumbra terrestre',
    category: 'eclipses',
    dateUtc: '2027-02-20T23:13:00Z',
    region: 'América, Europa, África y Asia Occidental',
    description:
      'La Luna atraviesa la zona exterior de la sombra de la Tierra sin entrar en la umbra. Se aprecia un sombreado grisáceo tenue en uno de los bordes lunares durante el máximo.',
    observationTip:
      'Visible a simple vista desde cualquier punto con cielo despejado; unos prismáticos 10x50 facilitan detectar el gradiente.',
    imageUrl: '/src/assets/images/event_lunar_eclipse_1797524138121.jpg',
    telemetry: [
      { label: 'Magnitud penumbral', value: '0.952', unit: 'mag' },
      { label: 'Duración total', value: '04h 01m', unit: 'fase' },
      { label: 'Ciclo Saros', value: '114', unit: 'serie' },
    ],
    impactLevel: 1,
  },
  {
    id: 'equinoccio-mar-2027',
    title: 'Equinoccio de Marzo',
    subtitle: 'Primavera boreal y otoño austral en equilibrio solar',
    category: 'estaciones',
    dateUtc: '2027-03-20T20:25:00Z',
    region: 'Todo el planeta',
    description:
      'El Sol cruza el ecuador celeste de sur a norte. El día y la noche alcanzan prácticamente la misma duración en toda la Tierra y el Sol sale exactamente por el este geográfico.',
    observationTip:
      'Excelente fecha para observar la luz zodiacal tras el crepúsculo vespertino hacia el horizonte oeste.',
    imageUrl: '/src/assets/images/event_solstice_earth_1797524138794.jpg',
    telemetry: [
      { label: 'Declinación solar', value: '0.00', unit: '°' },
      { label: 'Longitud eclíptica', value: '0.0', unit: '°' },
      { label: 'Fotoperiodo ecuatorial', value: '12h 07m', unit: 'luz' },
    ],
    impactLevel: 2,
  },
  {
    id: 'liridas-2027',
    title: 'Lluvia de Meteoros Líridas',
    subtitle: 'Estelas rápidas y bólidos del cometa C/1861 G1 Thatcher',
    category: 'meteoros',
    dateUtc: '2027-04-23T01:49:00Z',
    region: 'Global (mejor en Hemisferio Norte) · Constelación de Lira',
    description:
      'Una de las lluvias de meteoros más antiguas registradas en la historia (observada hace más de 2,700 años). Produce meteoros veloces y frecuentes estelas persistentes.',
    observationTip:
      'Mira hacia las proximidades de la brillante estrella Vega entre la medianoche y el alba.',
    imageUrl: '/src/assets/images/event_meteor_shower_1797524138457.jpg',
    telemetry: [
      { label: 'Tasa horaria (THZ)', value: '18', unit: 'met/h' },
      { label: 'Velocidad entrada', value: '49.0', unit: 'km/s' },
      { label: 'Cuerpo progenitor', value: 'Thatcher', unit: 'cometa' },
    ],
    impactLevel: 1,
  },
  {
    id: 'eta-acuaridas-2027',
    title: 'Lluvia de Meteoros Eta Acuáridas',
    subtitle: 'Fragmentos del cometa Halley con radiante en Acuario',
    category: 'meteoros',
    dateUtc: '2027-05-06T15:19:00Z',
    region: 'Hemisferio Sur y zonas ecuatoriales',
    description:
      'Partículas desprendidas por el célebre cometa 1P/Halley ingresan en la atmósfera a altísima velocidad, generando trazos largos y luminosos rasantes sobre el horizonte oriental.',
    observationTip:
      'Ideal para observadores en Sudamérica, África y Oceanía entre las 03:00 y el amanecer.',
    imageUrl: '/src/assets/images/event_meteor_shower_1797524138457.jpg',
    telemetry: [
      { label: 'Tasa horaria (THZ)', value: '50', unit: 'met/h' },
      { label: 'Velocidad entrada', value: '66.0', unit: 'km/s' },
      { label: 'Progenitor', value: '1P/Halley', unit: 'cometa' },
    ],
    impactLevel: 2,
  },
  {
    id: 'solsticio-jun-2027',
    title: 'Solsticio de Junio',
    subtitle: 'Máxima elevación solar en el hemisferio norte',
    category: 'estaciones',
    dateUtc: '2027-06-21T14:11:00Z',
    region: 'Todo el planeta',
    description:
      'El polo norte terrestre alcanza su máxima inclinación hacia el Sol (+23.44°). Inicia el verano astronómico en el norte y el invierno en el sur.',
    observationTip:
      'En latitudes por encima del Círculo Polar Ártico el Sol permanece visible las 24 horas (sol de medianoche).',
    imageUrl: '/src/assets/images/event_solstice_earth_1797524138794.jpg',
    telemetry: [
      { label: 'Declinación solar', value: '+23.44', unit: '°' },
      { label: 'Distancia Tierra-Sol', value: '1.0163', unit: 'UA' },
      { label: 'Longitud eclíptica', value: '90.0', unit: '°' },
    ],
    impactLevel: 2,
  },
  {
    id: 'eclipse-solar-total-ago-2027',
    title: 'Gran Eclipse Solar Total de 2027',
    subtitle: 'El eclipse total de mayor duración terrestre hasta 2114',
    category: 'eclipses',
    dateUtc: '2027-08-02T10:07:00Z',
    region: 'Sur de España, Marruecos, Argelia, Libia, Egipto y Arabia Saudita',
    description:
      'Acontecimiento astronómico del siglo: la sombra umbral recorrerá el estrecho de Gibraltar y el norte de África alcanzando 6 minutos y 23 segundos de totalidad sobre Luxor, Egipto.',
    observationTip:
      'Durante la totalidad (y solo cuando el Sol esté 100 % cubierto) se revela la corona solar y planetas brillantes como Venus y Júpiter a plena luz del día.',
    imageUrl: '/src/assets/images/hero_solar_eclipse_1797524137607.jpg',
    telemetry: [
      { label: 'Totalidad máxima', value: '06m 23s', unit: 'total' },
      { label: 'Magnitud del eclipse', value: '1.079', unit: 'mag' },
      { label: 'Ancho de sombra', value: '258', unit: 'km' },
    ],
    impactLevel: 3,
  },
  {
    id: 'perseidas-2027',
    title: 'Lluvia de Meteoros Perseidas',
    subtitle: 'Las populares Lágrimas de San Lorenzo en el cielo de agosto',
    category: 'meteoros',
    dateUtc: '2027-08-13T09:00:00Z',
    region: 'Hemisferio Norte · Constelación de Perseo',
    description:
      'Escombros del cometa 109P/Swift-Tuttle producen hasta un centenar de meteoros brillantes por hora. Tras la puesta lunar pasada la medianoche, las horas previas al alba quedan completamente oscuras.',
    observationTip:
      'Recuéstate en un lugar abierto mirando hacia el cenit entre la 01:30 y las 04:30 hora local.',
    imageUrl: '/src/assets/images/event_meteor_shower_1797524138457.jpg',
    telemetry: [
      { label: 'Tasa horaria (THZ)', value: '110', unit: 'met/h' },
      { label: 'Velocidad entrada', value: '59.0', unit: 'km/s' },
      { label: 'Ventana oscura', value: '03h 30m', unit: 'pre-alba' },
    ],
    impactLevel: 3,
  },
  {
    id: 'orionidas-2027',
    title: 'Lluvia de Meteoros Oriónidas',
    subtitle: 'Segundo encuentro anual con la estela del cometa Halley',
    category: 'meteoros',
    dateUtc: '2027-10-23T12:48:00Z',
    region: 'Ambos hemisferios · Radiante en Orión',
    description:
      'Meteoros veloces y amarillentos que a menudo dejan estelas ionizadas visibles durante varios segundos cerca del ecuador celeste.',
    observationTip:
      'Visibles desde cualquier latitud poblada después de la medianoche local mirando ligeramente alejado del radiante.',
    imageUrl: '/src/assets/images/event_meteor_shower_1797524138457.jpg',
    telemetry: [
      { label: 'Tasa horaria (THZ)', value: '20', unit: 'met/h' },
      { label: 'Velocidad entrada', value: '66.0', unit: 'km/s' },
      { label: 'Pico activo', value: '21-23 Oct', unit: 'ventana' },
    ],
    impactLevel: 1,
  },
  {
    id: 'geminidas-2027',
    title: 'Lluvia de Meteoros Gemínidas',
    subtitle: 'La lluvia más prolífica del año procedente del asteroide Faetón',
    category: 'meteoros',
    dateUtc: '2027-12-14T20:00:00Z',
    region: 'Global (óptimo Hemisferio Norte) · Constelación de Géminis',
    description:
      'Generada por el asteroide rocoso 3200 Phaethon en lugar de un cometa, ofrece meteoros densos, multicolor y de velocidad moderada.',
    observationTip:
      'La Luna llena brillará en el cielo en 2027; enfócate en capturar los bólidos más brillantes tras medianoche.',
    imageUrl: '/src/assets/images/event_meteor_shower_1797524138457.jpg',
    telemetry: [
      { label: 'Tasa horaria (THZ)', value: '150', unit: 'met/h' },
      { label: 'Velocidad entrada', value: '35.0', unit: 'km/s' },
      { label: 'Cuerpo progenitor', value: '3200 Faetón', unit: 'asteroide' },
    ],
    impactLevel: 2,
  },
  {
    id: 'eclipse-solar-anular-ene-2028',
    title: 'Eclipse Solar Anular 2028',
    subtitle: 'Anillo solar cruzando Sudamérica y la Península Ibérica',
    category: 'eclipses',
    dateUtc: '2028-01-26T15:08:00Z',
    region: 'Ecuador, Perú, Colombia, Brasil, Portugal y España',
    description:
      'Trayectoria excepcional que enlaza el noroeste de Sudamérica con el Atlántico norte hasta alcanzar España y Portugal al atardecer con un anillo de fuego sobre el horizonte.',
    observationTip:
      'En España y Portugal será un espectáculo único al ocaso; busca un horizonte oeste despejado y usa filtros solares homologados.',
    imageUrl: '/src/assets/images/hero_solar_eclipse_1797524137607.jpg',
    telemetry: [
      { label: 'Duración máxima', value: '10m 27s', unit: 'anular' },
      { label: 'Magnitud', value: '0.921', unit: 'mag' },
      { label: 'Ancho de franja', value: '323', unit: 'km' },
    ],
    impactLevel: 3,
  },
  {
    id: 'juegos-olimpicos-la-2028',
    title: 'Juegos Olímpicos de Los Ángeles 2028',
    subtitle: 'Ceremonia de apertura de los XXXIV Juegos Olímpicos',
    category: 'globales',
    dateUtc: '2028-07-14T23:00:00Z',
    region: 'Los Ángeles, Estados Unidos · Retransmisión mundial',
    description:
      'Regreso de los Juegos Olímpicos de verano a California por tercera vez (tras 1932 y 1984), reuniendo a más de 10,500 atletas de más de 200 comités olímpicos nacionales.',
    observationTip:
      'Evento multideportivo de 16 días con competiciones en el Memorial Coliseum y el SoFi Stadium.',
    telemetry: [
      { label: 'Edición', value: 'XXXIV', unit: 'JJ.OO.' },
      { label: 'Deportes', value: '36', unit: 'disciplinas' },
      { label: 'Sede principal', value: '34.01° N', unit: 'Los Ángeles' },
    ],
    impactLevel: 3,
  },
  {
    id: 'eclipse-solar-total-jul-2028',
    title: 'Eclipse Solar Total de Oceanía 2028',
    subtitle: 'La sombra lunar cruza directamente el corazón de Sídney',
    category: 'eclipses',
    dateUtc: '2028-07-22T03:56:00Z',
    region: 'Australia (Kimberley, Sídney) y Nueva Zelanda',
    description:
      'Primera vez desde 1857 que un eclipse solar total atraviesa el área metropolitana de Sídney, ofreciendo casi 4 minutos de oscuridad diurna sobre la bahía y el puente Harbour.',
    observationTip:
      'En Sídney la totalidad ocurrirá alrededor de las 14:08 hora local con el Sol alto sobre el horizonte norte.',
    imageUrl: '/src/assets/images/hero_solar_eclipse_1797524137607.jpg',
    telemetry: [
      { label: 'Totalidad máxima', value: '05m 10s', unit: 'total' },
      { label: 'Totalidad Sídney', value: '03m 48s', unit: 'local' },
      { label: 'Ancho de sombra', value: '230', unit: 'km' },
    ],
    impactLevel: 3,
  },
  {
    id: 'eclipse-lunar-fin-ano-2028',
    title: 'Eclipse Lunar Total de Fin de Año',
    subtitle: 'Luna de sangre coincidiendo con la víspera de Año Nuevo',
    category: 'eclipses',
    dateUtc: '2028-12-31T16:52:00Z',
    region: 'Europa, África, Asia, Australia y Pacífico',
    description:
      'Poco frecuente coincidencia astronómica: una Luna llena en eclipse total teñida de rojo cobrizo iluminará la noche de Nochevieja en gran parte del hemisferio oriental.',
    observationTip:
      'Visible a simple vista sin protección; la totalidad dura más de una hora.',
    imageUrl: '/src/assets/images/event_lunar_eclipse_1797524138121.jpg',
    telemetry: [
      { label: 'Duración totalidad', value: '01h 11m', unit: 'umbra' },
      { label: 'Magnitud umbral', value: '1.246', unit: 'mag' },
      { label: 'Ciclo Saros', value: '125', unit: 'serie' },
    ],
    impactLevel: 2,
  },
  {
    id: 'apofis-flyby-2029',
    title: 'Paso Histórico del Asteroide Apofis',
    subtitle: 'Aproximación a menor distancia que los satélites geoestacionarios',
    category: 'globales',
    dateUtc: '2029-04-13T21:46:00Z',
    region: 'Europa, África y Asia Occidental (visible a simple vista)',
    description:
      'El asteroide (99942) Apofis, de 370 metros de diámetro, pasará sin riesgo de impacto a tan solo 31,600 km de la superficie terrestre, alcanzando magnitud visual 3.1 como una estrella móvil rápida.',
    observationTip:
      'Visible sin telescopio desde cielos rurales en Europa y África mientras cruza la constelación de Cáncer.',
    imageUrl: '/src/assets/images/event_asteroid_apophis_1797524138640.jpg',
    telemetry: [
      { label: 'Distancia mínima', value: '31,600', unit: 'km sup.' },
      { label: 'Diámetro estimado', value: '370', unit: 'metros' },
      { label: 'Brillo máximo', value: '+3.1', unit: 'mag' },
    ],
    impactLevel: 3,
  },
];
