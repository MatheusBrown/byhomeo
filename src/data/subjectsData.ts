import { BIOQUIMICA_ROWS } from './bioquimicaData';
import { FISIOLOGIA_ROWS } from './fisiologiaData';

export type SubjectId = 'inmunologia' | 'fisiologia' | 'bioquimica';

export type TagType =
  | 'UNIDAD 01'
  | 'UNIDAD 02'
  | 'UNIDAD 03'
  | 'TEMA 01'
  | 'TEMA 02'
  | 'TEMA 03'
  | '1° ERA'
  | '2° ERA'
  | '3° ERA'
  | 'PATOLOGÍAS';

export type EraLabel = 'ERA 1' | 'ERA 2' | 'ERA 3';

export interface MultipleChoiceQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptRef: string;
}

export interface OralQuestion {
  id: string;
  prompt: string;
  context?: string;
  expectedAnswer: string;
  keyCriteria: string[];
}

export interface SyllabusDividerRow {
  kind: 'unit';
  id: string;
  emoji: string;
  title: string;
  tag: 'UNIDAD 01' | 'UNIDAD 02' | 'UNIDAD 03' | '1° ERA' | '2° ERA' | '3° ERA';
  era: EraLabel;
  difficulty: number;
  reference: string;
}

export interface SyllabusTopicRow {
  kind: 'topic';
  id: string;
  emoji: string;
  title: string;
  tag: 'TEMA 01' | 'TEMA 02' | 'TEMA 03' | '1° ERA' | '2° ERA' | '3° ERA' | 'PATOLOGÍAS';
  era: EraLabel;
  difficulty: 1 | 2 | 3 | 4 | 5;
  reference: string;
  introduction: string;
  objectives: string[];
  multipleChoice: MultipleChoiceQuestion[];
  oralQuestions: OralQuestion[];
}

export type SyllabusRow = SyllabusDividerRow | SyllabusTopicRow;

export interface SubjectData {
  id: SubjectId;
  name: string;
  shortDescription: string;
  bibliography: string;
  rows: SyllabusRow[];
}

export interface HeroSlide {
  id: string;
  subjectId: SubjectId;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  image?: string;
  video?: string;
  imageAlt: string;
  isArtworkBanner?: boolean;
}

export interface InstagramPost {
  id: string;
  subject: string;
  date: string;
  caption: string;
  summary: string;
  keyTakeaways: string[];
  image: string;
  imageAlt: string;
  postUrl: string;
}

export interface HealthNewsItem {
  id: string;
  title: string;
  subtitle: string;
  source: string;
  category?: string;
  imageUrl: string;
  externalUrl: string;
  date: string;
}

export type AboutLinkId = 'whatsapp' | 'instagram' | 'discord' | 'biblioteca';

export interface AboutLinkItem {
  id: AboutLinkId;
  title: string;
  description: string;
  url: string;
}

/**
 * Configuración editable de marca y enlaces externos.
 * Podés renombrar la marca o actualizar tus links de Instagram y WhatsApp acá.
 */
export const SITE_CONFIG = {
  brandName: 'By.Homeo',
  instagramHandle: '@by.homeo',
  instagramUrl: 'https://www.instagram.com/by.homeo?fqnt=MTZtbmF6MzFoZWNwNA==',
  whatsappUrl: 'https://wa.me/5493804697467?s=p',
  apostillaLocation: 'Disponible presencialmente en la facultad',
};

/**
 * Enlaces editables de la sección "About".
 * Cambiá fácilmente cualquier URL (WhatsApp, Instagram, Discord o Biblioteca PDF) acá.
 */
export const ABOUT_LINKS: AboutLinkItem[] = [
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    description:
      'Vení a consultar los precios de nuestros apuntes para tus estudios.',
    url: SITE_CONFIG.whatsappUrl,
  },
  {
    id: 'instagram',
    title: 'Instagram',
    description: 'Estate atento a los contenidos más creativos.',
    url: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'discord',
    title: 'Discord',
    description:
      'Formá parte de nuestra comunidad y estudiá junto a amigos a través de Discord.',
    url: 'https://discord.gg/F9bAEK6F',
  },
  {
    id: 'biblioteca',
    title: 'Biblioteca',
    description:
      'Descargá libros en PDF gratuitos para estudiar cada materia.',
    url: 'https://drive.google.com/drive/folders/162XXZgmCRt_tnx4gPf44F8Pb9-fnwazi?usp=sharing',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-cerebro-video',
    subjectId: 'fisiologia',
    eyebrow: 'Fisiología · Neuroanatomía',
    title: 'Arquitectura del sistema nervioso central.',
    subtitle:
      'Corteza cerebral, sistema ventricular, hipófisis y tronco encefálico integrados con enfoque clínico.',
    ctaLabel: 'Explorar Fisiología',
    video: '/assets/aistudio/Cerebro_f24a8f99.mp4',
    imageAlt: 'Animación 3D anatómica en capas del cerebro humano y sistema nervioso central',
    isArtworkBanner: true,
  },
  {
    id: 'slide-ojo-video',
    subjectId: 'fisiologia',
    eyebrow: 'Fisiología · Sentidos Especiales',
    title: 'Óptica ocular y vías de la visión.',
    subtitle:
      'Córnea, iris, cristalino, humor vítreo, retina y nervio óptico explicados capa por capa.',
    ctaLabel: 'Explorar Fisiología',
    video: '/assets/aistudio/Olho_21a9ab74.mp4',
    imageAlt: 'Animación 3D anatómica en capas del ojo humano desde la córnea hasta el nervio óptico',
    isArtworkBanner: true,
  },
  {
    id: 'slide-pancreas-video',
    subjectId: 'bioquimica',
    eyebrow: 'Bioquímica · Metabolismo Endocrino',
    title: 'Páncreas endocrino y regulación metabólica.',
    subtitle:
      'Islotes de Langerhans, células alfa y beta, insulina y glucagón integrados paso a paso.',
    ctaLabel: 'Explorar Bioquímica',
    video: '/assets/aistudio/Pancreas_87f2cc94.mp4',
    imageAlt: 'Animación 3D anatómica en capas del páncreas, conductos e islotes de Langerhans',
    isArtworkBanner: true,
  },
  {
    id: 'slide-histologia-video',
    subjectId: 'inmunologia',
    eyebrow: 'Inmunología · Arquitectura Tisular',
    title: 'Microarquitectura celular y tejidos.',
    subtitle:
      'Exploración microscópica de estructuras celulares, matriz tisular y organización orgánica.',
    ctaLabel: 'Explorar Inmunología',
    video: '/assets/aistudio/Histologia_88bf56d8.mp4',
    imageAlt: 'Recorrido microscópico de corte histológico mostrando estructuras celulares y matriz tisular',
    isArtworkBanner: true,
  },
];

/**
 * Noticias de salud 2026 del Ministerio de Salud de la Nación (Argentina).
 * Array fácilmente editable: podés cambiar título, subtítulo, fuente, imagen, fecha y enlace externo acá.
 */
export const ARGENTINA_HEALTH_NEWS: HealthNewsItem[] = [
  {
    id: 'news-calendario-20m-2026',
    title: 'Calendario Nacional 2026: más de 20 millones de dosis distribuidas',
    subtitle:
      'El Ministerio de Salud completó envíos escalonados a más de 5.000 vacunatorios y hospitales públicos de todo el país.',
    source: 'Min. Salud',
    category: 'Inmunización',
    imageUrl: '/src/assets/images/news_vacunacion_salud_1798393004653.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud/vacunas',
    date: 'Octubre 2026',
  },
  {
    id: 'news-triple-viral-18m-2026',
    title: 'Adelanto de la 2ª dosis de Triple Viral a los 18 meses',
    subtitle:
      'Desde 2026 se actualiza el esquema contra sarampión, rubéola y paperas para reducir el período de susceptibilidad infantil.',
    source: 'Min. Salud',
    category: 'Pediatría',
    imageUrl: '/src/assets/images/news_triple_viral_pediatria_1798393293870.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud/vacunas',
    date: 'Enero 2026',
  },
  {
    id: 'news-nueva-anmat-2026',
    title: 'Reorganización de la ANMAT y evaluación de tecnologías sanitarias',
    subtitle:
      'Mediante el Decreto 1497/2026 se crea la Agencia Nacional de Medicamentos y Análisis de Tecnología Sanitaria.',
    source: 'Min. Salud',
    category: 'Regulación',
    imageUrl: '/src/assets/images/news_conicet_biotech_1798393004248.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud',
    date: 'Diciembre 2026',
  },
  {
    id: 'news-plan-calidad-2026-2030',
    title: 'Plan Nacional de Calidad en Salud 2026–2030',
    subtitle:
      'La Resolución 463/2026 fija guías de buenas prácticas, indicadores de seguridad del paciente y capacitación hospitalaria.',
    source: 'Min. Salud',
    category: 'Hospitales',
    imageUrl: '/src/assets/images/news_calidad_hospital_1798393294585.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud/calidadatencionmedica',
    date: 'Abril 2026',
  },
  {
    id: 'news-dengue-170k-dosis-2026',
    title: 'Envío federal de 170.000 dosis contra el dengue a 11 provincias',
    subtitle:
      'Estrategia focalizada en regiones de mayor riesgo epidemiológico junto a vigilancia activa y control del Aedes aegypti.',
    source: 'Min. Salud',
    category: 'Epidemiología',
    imageUrl: '/src/assets/images/news_dengue_epidemiologia_1798393294365.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud/mosquitos',
    date: 'Enero 2026',
  },
  {
    id: 'news-antigripal-vsr-2026',
    title: 'Campaña Antigripal 2026 y protección frente al VSR en lactantes',
    subtitle:
      'Lineamientos técnicos con cobertura gratuita para personal de salud, personas gestantes y mayores de 65 años.',
    source: 'Min. Salud',
    category: 'Prevención',
    imageUrl: '/src/assets/images/news_cardiologia_medicina_1798393008056.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud/vacunas',
    date: 'Marzo 2026',
  },
  {
    id: 'news-ensayos-clinicos-nvies-2026',
    title: 'Récord de 291 ensayos clínicos e innovación médica con CONICET',
    subtitle:
      'Plan de inversión en investigación clínica hasta 2032 y reconocimiento nacional al software 3D NViES en neurociencias.',
    source: 'Min. Salud · CONICET',
    category: 'Investigación',
    imageUrl: '/src/assets/images/news_neurociencia_hospital_1798393004733.jpg',
    externalUrl: 'https://www.argentina.gob.ar/salud',
    date: 'Septiembre 2026',
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-01',
    subject: 'Inmunología',
    date: 'Hace 2 días',
    caption: 'Mapa rápido del Sistema de Complemento: las 3 vías de activación y dónde convergen en C3.',
    summary:
      'Un repaso visual en una página para diferenciar las convertasas de C3 (C4b2a vs. C3bBb) y recordar las funciones efectoras principales: opsonización (C3b), anafilotoxinas (C3a, C5a) y complejo de ataque a membrana (C5b-9).',
    keyTakeaways: [
      'Vía clásica: iniciada por C1q unido a complejos inmunes (IgM o IgG).',
      'Vía de las lectinas: iniciada por MBL o ficolinas que reconocen manosa microbiana.',
      'Vía alterna: hidrólisis espontánea de C3 (tick-over) estabilizada sobre superficies microbianas.',
    ],
    image: '/src/assets/images/ig_inmunologia_notes_1798388400334.jpg',
    imageAlt: 'Apostilla impresa minimalista de estudio médico abierta sobre escritorio claro',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-02',
    subject: 'Fisiología',
    date: 'Hace 5 días',
    caption: 'Cómo responder en el oral las 5 fases del potencial de acción ventricular sin dudar.',
    summary:
      'Esquema paso a paso de las corrientes iónicas responsables de cada fase del miocito ventricular y por qué la meseta de Ca²⁺ evita la tetanización cardíaca.',
    keyTakeaways: [
      'Fase 0: entrada rápida de Na⁺ a través de canales voltaje-dependientes.',
      'Fase 2 (meseta): equilibrio entre entrada lenta de Ca²⁺ tipo L y salida de K⁺.',
      'Período refractario absoluto prolongado: garantiza llenado diastólico antes de una nueva contracción.',
    ],
    image: '/src/assets/images/ig_microscopio_lab_1798388400673.jpg',
    imageAlt: 'Lente de microscopio y portaobjetos de laboratorio sobre fondo blanco minimalista',
    postUrl: SITE_CONFIG.instagramUrl,
  },
  {
    id: 'ig-03',
    subject: 'Bioquímica',
    date: 'Hace 1 semana',
    caption: 'Los 3 puntos de regulación irreversible de la glucólisis que siempre entran en el parcial.',
    summary:
      'Comparativa directa entre hexoquinasa/glucoquinasa, PFK-1 y piruvato quinasa, destacando el rol central de la fructosa-2,6-bisfosfato en la regulación hepática.',
    keyTakeaways: [
      'Hexoquinasa vs. Glucoquinasa: alta afinidad (bajo Km) en tejidos periféricos vs. sensor de glucemia (alto Km) en hígado y páncreas.',
      'PFK-1: principal paso limitante; activada por AMP y fructosa-2,6-bisfosfato, inhibida por ATP y citrato.',
      'Piruvato quinasa: activación anterógrada por fructosa-1,6-bisfosfato e inhibición por fosforilación mediada por glucagón.',
    ],
    image: '/src/assets/images/ig_anatomia_desk_1798388402419.jpg',
    imageAlt: 'Escritorio minimalista de estudiante de medicina con apostillas blancas y café',
    postUrl: SITE_CONFIG.instagramUrl,
  },
];

export const SUBJECTS: Record<SubjectId, SubjectData> = {
  inmunologia: {
    id: 'inmunologia',
    name: 'Inmunología',
    shortDescription:
      'Programa completo de Inmunología dividido en 3 unidades y 3 ERAs. Seleccioná un tema para revisar los objetivos y practicar.',
    bibliography: 'Abbas · Inmunología Celular y Molecular (10.ª ed.)',
    rows: [
      // ===================== UNIDAD 01 =====================
      {
        kind: 'unit',
        id: 'inmuno-unidad-01',
        emoji: '1️⃣',
        title: 'UNIDAD 01',
        tag: 'UNIDAD 01',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap 01–09',
      },
      {
        kind: 'topic',
        id: 'inmuno-aspectos-generales',
        emoji: '💚',
        title: 'ASPECTO GENERALES',
        tag: 'TEMA 01',
        era: 'ERA 1',
        difficulty: 3,
        reference: 'ABBAS • Cap - 01',
        introduction:
          'Distinguir entre el sistema inmunitario como conjunto de componentes, la inmunidad como capacidad de protección y la respuesta inmunitaria como proceso frente a una amenaza sienta las bases de toda la materia. Este tema compara la inmunidad innata rápida basada en PAMPs y DAMPs con la adaptativa específica con memoria y tolerancia, la división entre inmunidad humoral y celular y la diferencia entre inmunización activa duradera y pasiva inmediata. @By.homeo',
        objectives: [
          'Distinguir los órganos linfoides primarios (médula ósea y timo) de los secundarios (ganglios, bazo y MALT).',
          'Comparar especificidad, diversidad, memoria y cinética de respuesta entre inmunidad innata y adaptativa.',
          'Explicar el concepto de inmunidad activa vs. pasiva, y natural vs. artificial con ejemplos clínicos.',
          'Describir el tráfico linfocitario y el rol de las vénulas de endotelio alto (HEV) en el ganglio linfático.',
        ],
        multipleChoice: [
          {
            id: 'ag-mc-1',
            question:
              '¿Cuál de las siguientes estructuras corresponde a un órgano linfoide primario donde ocurre la maduración independiente de antígeno de los linfocitos?',
            options: [
              'Ganglio linfático cervical',
              'Pulpa blanca del bazo',
              'Timo',
              'Placas de Peyer',
            ],
            correctIndex: 2,
            explanation:
              'El timo y la médula ósea son los órganos linfoides primarios (generadores), donde los linfocitos T y B maduran y expresan receptores antigénicos funcionales sin requerir contacto previo con antígenos exógenos.',
            conceptRef: 'ABBAS • Cap - 02 · Órganos linfoides',
          },
          {
            id: 'ag-mc-2',
            question:
              'Un recién nacido recibe anticuerpos IgG maternos a través de la placenta durante el tercer trimestre. ¿Qué tipo de inmunidad adquiere?',
            options: [
              'Inmunidad activa natural',
              'Inmunidad pasiva natural',
              'Inmunidad pasiva artificial',
              'Inmunidad activa artificial',
            ],
            correctIndex: 1,
            explanation:
              'La transferencia transplacentaria de IgG (y de IgA secretora por lactancia) confiere protección inmediata sin activación de la memoria del receptor: es inmunidad pasiva natural.',
            conceptRef: 'ABBAS • Cap - 01 · Tipos de inmunidad adaptativa',
          },
          {
            id: 'ag-mc-3',
            question:
              '¿Cuál es una característica exclusiva de la inmunidad adaptativa frente a la inmunidad innata?',
            options: [
              'Reconocimiento de patrones moleculares asociados a patógenos (PAMPs)',
              'Activación inmediata en minutos tras la infección',
              'Reordenamiento somático de genes que genera receptores clonales altamente diversos',
              'Participación de barreras epiteliales y péptidos antimicrobianos',
            ],
            correctIndex: 2,
            explanation:
              'Los receptores de la inmunidad adaptativa (TCR y BCR) se generan por recombinación somática V(D)J, logrando una diversidad clonal enorme y memoria específica.',
            conceptRef: 'ABBAS • Cap - 01 · Propiedades de las respuestas inmunes',
          },
        ],
        oralQuestions: [
          {
            id: 'ag-oral-1',
            prompt:
              'Diferenciá en profundidad la inmunidad innata de la inmunidad adaptativa en cuanto a receptores, diversidad, memoria y cinética.',
            context: 'Pregunta clásica de apertura de mesa en ERA 1.',
            expectedAnswer:
              'La inmunidad innata actúa en minutos a horas usando receptores codificados en la línea germinal (PRR) con diversidad limitada que reconocen PAMPs y DAMPs comunes, sin generar memoria clonal clásica. La adaptativa tarda días en una respuesta primaria, emplea receptores clonales (BCR/TCR) generados por recombinación somática V(D)J de altísima especificidad y genera memoria inmunológica de larga duración.',
            keyCriteria: [
              'Mencionar codificación germinal (PRR) vs. recombinación somática (BCR/TCR)',
              'Contrastes en velocidad de respuesta (horas vs. días) y respuesta secundaria más rápida',
              'Citar PAMPs/DAMPs frente a epítopes antigénicos específicos',
              'Destacar la cooperación bidireccional entre ambos brazos',
            ],
          },
          {
            id: 'ag-oral-2',
            prompt:
              '¿Por qué los órganos linfoides secundarios son esenciales para iniciar una respuesta adaptativa eficaz?',
            context: 'Enfocá tu respuesta en anatomía funcional y encuentro antígeno-linfocito.',
            expectedAnswer:
              'Dado que la frecuencia de linfocitos vírgenes específicos para un antígeno dado es muy baja (1 en 10⁵ a 10⁶), los órganos linfoides secundarios (ganglios, bazo, MALT) concentran antígenos capturados por células dendríticas y los presentan en zonas anatómicas organizadas (zona T paracortical y folículos B) donde recirculan continuamente los linfocitos vírgenes.',
            keyCriteria: [
              'Explicar la baja frecuencia clonal de linfocitos vírgenes',
              'Mencionar el ingreso por HEV (L-selectina, CCR7) y drenaje linfático de células dendríticas',
              'Ubicar zona T (paracorteza / PALS) y zona B (folículos corticales)',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-introduccion-si',
        emoji: '💜',
        title: 'INTRODUCCIÓN AL S.IMUNO',
        tag: 'TEMA 01',
        era: 'ERA 1',
        difficulty: 3,
        reference: 'ABBAS • Cap - 01',
        introduction:
          'La respuesta inmune se organiza en tejidos y poblaciones especializadas que vigilan sangre, linfa y barreras epiteliales: el bazo filtra la sangre, el ganglio linfático filtra la linfa, el timo madura y selecciona linfocitos T —cuya falla caracteriza al síndrome de DiGeorge— y el MALT y la piel toleran a los comensales. Acá se revisan además los papeles de neutrófilos, monocitos y macrófagos, mastocitos, basófilos, eosinófilos y células dendríticas convencionales y plasmocitoides. @By.homeo',
        objectives: [
          'Clasificar las principales poblaciones celulares derivadas del progenitor mieloide y del progenitor linfoide común.',
          'Enumerar y explicar secuencialmente las 5 fases de la respuesta inmune adaptativa.',
          'Diferenciar la inmunidad humoral (anticuerpos) de la inmunidad celular (linfocitos T) según la localización del patógeno.',
          'Comprender el principio de selección clonal propuesto por Burnet.',
        ],
        multipleChoice: [
          {
            id: 'isi-mc-1',
            question:
              '¿Qué brazo de la inmunidad adaptativa es el principal mecanismo de defensa frente a microorganismos intracelulares obligados como los virus replicándose en el citosol?',
            options: [
              'Inmunidad humoral mediada por IgE',
              'Inmunidad celular mediada por linfocitos T',
              'Activación exclusiva de basófilos',
              'Secreción de lisozima salival',
            ],
            correctIndex: 1,
            explanation:
              'Los anticuerpos no pueden ingresar al citosol celular. La erradicación de patógenos intracelulares requiere inmunidad celular mediada por linfocitos T CD8⁺ citotóxicos y linfocitos T CD4⁺ cooperadores.',
            conceptRef: 'ABBAS • Cap - 01 · Inmunidad humoral vs. celular',
          },
          {
            id: 'isi-mc-2',
            question:
              'Tras la eliminación del antígeno, la mayoría de los linfocitos efectores mueren por apoptosis. ¿Qué propiedad del sistema inmune explica este fenómeno?',
            options: [
              'Expansión clonal',
              'Especialización',
              'Contracción y homeostasis',
              'Diversidad combinatoria',
            ],
            correctIndex: 2,
            explanation:
              'La fase de contracción y homeostasis permite que el sistema inmune retorne a su estado basal tras eliminar el patógeno, conservando únicamente una población de células de memoria.',
            conceptRef: 'ABBAS • Cap - 01 · Fases de la respuesta adaptativa',
          },
          {
            id: 'isi-mc-3',
            question:
              '¿Cuál de las siguientes células deriva del progenitor linfoide común pero pertenece funcionalmente a la inmunidad innata?',
            options: [
              'Macrófago alveolar',
              'Linfocito NK (Natural Killer)',
              'Neutrófilo polimorfonuclear',
              'Mastocito tisular',
            ],
            correctIndex: 1,
            explanation:
              'Los linfocitos NK (y el resto de las células linfoides innatas, ILC) derivan del progenitor linfoide común pero carecen de receptores reordenados somáticamente.',
            conceptRef: 'ABBAS • Cap - 02 · Células del sistema inmune',
          },
        ],
        oralQuestions: [
          {
            id: 'isi-oral-1',
            prompt:
              'Describí la hipótesis de la selección clonal y cómo se conecta con las fases de la respuesta inmune adaptativa.',
            expectedAnswer:
              'La selección clonal establece que los clones linfocitarios específicos para distintos antígenos preexisten antes del encuentro antigénico. Cuando un antígeno ingresa, selecciona únicamente al clon cuyo receptor es complementario, induciendo su activación, expansión clonal masiva, diferenciación en efectores y posterior contracción con generación de memoria.',
            keyCriteria: [
              'Preexistencia de clones antes de la exposición al antígeno',
              'Reconocimiento específico -> proliferación (expansión clonal) -> diferenciación',
              'Fase de contracción por privación de estímulo y supervivencia de memoria',
            ],
          },
          {
            id: 'isi-oral-2',
            prompt:
              '¿Qué células actúan como puente clave entre la inmunidad innata y la inmunidad adaptativa? Justificá.',
            expectedAnswer:
              'Las células dendríticas convencionales son el puente principal: residen en tejidos periféricos capturando antígenos y censando PAMPs/DAMPs, maduran aumentando la expresión de CMH y coestimuladores (B7-1/B7-2), y migran por vía linfática al ganglio para activar linfocitos T vírgenes.',
            keyCriteria: [
              'Identificar a las células dendríticas como CPA profesionales por excelencia',
              'Mencionar cambio fenotípico: pérdida de capacidad fagocítica y aumento de CMH + B7 + CCR7',
              'Explicar que solo ellas activan eficientemente linfocitos T vírgenes',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-antigeno-anticuerpos-ctq',
        emoji: '😬',
        title: 'ANTÍGENO • ANTICUERPOS • CTQ',
        tag: 'TEMA 01',
        era: 'ERA 1',
        difficulty: 4,
        reference: 'ABBAS • Cap - 05',
        introduction:
          'Comprender cómo interactúan antígenos, anticuerpos y mediadores solubles exige diferenciar antígeno, epítopo, hapteno e inmunógeno y conocer la arquitectura de las inmunoglobulinas con sus regiones Fab de unión y Fc efectora. Este tema integra los conceptos de isotipo, alotipo e idiotipo, las funciones efectoras de los anticuerpos y las propiedades de citocinas y quimiocinas en la comunicación celular y organización de los órganos linfoides. @By.homeo',
        objectives: [
          'Diferenciar inmunógeno, antígeno, hapteno y epítope (lineal vs. conformacional).',
          'Describir la estructura básica de una inmunoglobulina: regiones Fab, Fc, bisagra y dominios hipervariables (CDR).',
          'Relacionar cada isotipo (IgM, IgG, IgA, IgE, IgD) con sus funciones efectoras y localización biológica.',
          'Explicar propiedades generales de las citoquinas: pleiotropismo, redundancia, sinergia y antagonismo.',
        ],
        multipleChoice: [
          {
            id: 'aac-mc-1',
            question:
              '¿Qué propiedad distingue a un hapteno de un inmunógeno completo?',
            options: [
              'El hapteno no puede unirse a anticuerpos preformados',
              'El hapteno es antigénico pero requiere unirse a una proteína transportadora (carrier) para ser inmunogénico',
              'El hapteno siempre es un polisacárido de alto peso molecular',
              'El hapteno activa directamente a los linfocitos T CD8⁺ sin procesamiento',
            ],
            correctIndex: 1,
            explanation:
              'Un hapteno es una molécula pequeña capaz de ser reconocida por un anticuerpo (antigenicidad), pero incapaz por sí sola de inducir una respuesta inmune (inmunogenicidad) hasta conjugarse con un carrier proteico.',
            conceptRef: 'ABBAS • Cap - 05 · Antígenos e inmunogenicidad',
          },
          {
            id: 'aac-mc-2',
            question:
              '¿Cuál es el principal isotipo de inmunoglobulina responsable de la inmunidad de mucosas en forma de dímero unido a componente secretor?',
            options: ['IgM pentamérica', 'IgG4', 'IgA secretora', 'IgE monomérica'],
            correctIndex: 2,
            explanation:
              'La IgA dimérica es transportada a través de los epitelios mucosos mediante el receptor poli-Ig y liberada a la luz asociada al componente secretor, que la protege de la proteólisis.',
            conceptRef: 'ABBAS • Cap - 05 · Isotipos de inmunoglobulinas',
          },
          {
            id: 'aac-mc-3',
            question:
              'Cuando una misma citoquina como la IL-4 ejerce efectos biológicos distintos sobre linfocitos B, linfocitos T y macrófagos, esta propiedad se denomina:',
            options: ['Redundancia', 'Pleiotropismo', 'Antagonismo', 'Sinergismo'],
            correctIndex: 1,
            explanation:
              'El pleiotropismo describe la capacidad de una única citoquina de actuar sobre diferentes tipos celulares desencadenando respuestas biológicas diversas.',
            conceptRef: 'ABBAS • Cap - 02 · Propiedades generales de las citoquinas',
          },
        ],
        oralQuestions: [
          {
            id: 'aac-oral-1',
            prompt:
              'Explicá la relación entre la estructura de una inmunoglobulina (Fab vs. Fc) y sus funciones biológicas.',
            expectedAnswer:
              'La porción Fab contiene los dominios variables (VH y VL) con las regiones determinantes de complementariedad (CDR1-3) encargadas del reconocimiento específico y de alta afinidad del epítope. La porción Fc está formada por dominios constantes de la cadena pesada, determina el isotipo y media funciones efectoras como activación del complemento, opsonización vía receptores Fcγ, citotoxicidad dependiente de anticuerpos (ADCC) y transporte transplacentario vía FcRn.',
            keyCriteria: [
              'Precisar rol de regiones hipervariables (CDR) en Fab',
              'Vincular región Fc con isotipo y funciones efectoras (complemento, FcR, FcRn)',
              'Diferenciar afinidad (un sitio) de avidez (suma de sitios, ej. IgM pentamérica)',
            ],
          },
          {
            id: 'aac-oral-2',
            prompt:
              '¿Qué diferencia existe entre epítopes reconocidos por linfocitos B y epítopes reconocidos por linfocitos T?',
            expectedAnswer:
              'Los linfocitos B (y anticuerpos) reconocen antígenos nativos de naturaleza variada (proteínas, lípidos, hidratos de carbono, ácidos nucleicos) mediante epítopes lineales o conformacionales accesibles en superficie. Los linfocitos T αβ solo reconocen péptidos lineales procesados proteolíticamente y presentados en la hendidura de moléculas del CMH propio.',
            keyCriteria: [
              'BCR reconoce conformacionales y lineales; moléculas proteicas y no proteicas',
              'TCR solo reconoce péptidos lineales unidos a CMH propio',
              'Mencionar necesidad de procesamiento antigénico para linfocitos T',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-innata-1',
        emoji: '🛡️',
        title: 'INMUNIDAD INNATA 1.0',
        tag: 'TEMA 02',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 04',
        introduction:
          'La inmunidad innata actúa como primera línea de defensa siempre lista, combinando barreras epiteliales, células centinela, leucocitos reclutados y complemento para desencadenar inflamación y defensa antivírica al detectar PAMP y DAMP sin agredir a lo propio sano. Acá se detallan los receptores TLR de superficie y endosómicos con sus adaptadores MyD88 y TRIF, la susceptibilidad a encefalitis por VHS-1 sin TLR3 o UNC93B, los sensores citosólicos NOD1 y NOD2 ligados a Crohn y la diferencia entre inmunidad entrenada y memoria adaptativa. @By.homeo',
        objectives: [
          'Identificar los principales receptores tipo Toll (TLR) según su localización (membrana plasmática vs. endosomas) y ligando clásico.',
          'Diferenciar la vía dependiente de MyD88 (NF-κB / AP-1) de la vía dependiente de TRIF (IRF3 / IFN tipo I).',
          'Explicar el ensamblaje y la función del inflamasoma NLRP3 en la activación de IL-1β e IL-18.',
          'Describir los mecanismos de reconocimiento de PAMPs y DAMPs por receptores citosólicos.',
        ],
        multipleChoice: [
          {
            id: 'inn1-mc-1',
            question:
              '¿Qué receptor tipo Toll (TLR) se localiza en la membrana plasmática y reconoce lipopolisacárido (LPS) de bacterias Gram negativas?',
            options: ['TLR3', 'TLR4', 'TLR7', 'TLR9'],
            correctIndex: 1,
            explanation:
              'TLR4 (en complejo con MD-2 y asistido por CD14) reconoce LPS en la superficie celular y puede señalizar tanto por MyD88 como por TRIF tras endocitosis.',
            conceptRef: 'ABBAS • Cap - 04 · Receptores tipo Toll',
          },
          {
            id: 'inn1-mc-2',
            question:
              'La activación del inflamasoma NLRP3 culmina en la activación de la caspasa-1, cuya función principal es:',
            options: [
              'Clivar y activar las proformas de IL-1β e IL-18 e inducir piroptosis',
              'Fosforilar directamente a STAT1 en el núcleo',
              'Sintetizar anticuerpos naturales IgM',
              'Escindir C3 en C3a y C3b en el plasma',
            ],
            correctIndex: 0,
            explanation:
              'La caspasa-1 procesa pro-IL-1β y pro-IL-18 a sus formas biológicamente activas y cliva gasdermina D formando poros que liberan estas citoquinas y desencadenan piroptosis.',
            conceptRef: 'ABBAS • Cap - 04 · Inflamasoma',
          },
          {
            id: 'inn1-mc-3',
            question:
              '¿Dónde se expresan preferentemente los TLR3, TLR7, TLR8 y TLR9 y qué tipo de ligandos reconocen?',
            options: [
              'En membrana plasmática; reconocen flagelina y peptidoglicano',
              'En vesículas endosómicas; reconocen ácidos nucleicos virales y bacterianos',
              'En el núcleo; reconocen histonas acetiladas',
              'En la membrana mitocondrial; reconocen cardiolipina',
            ],
            correctIndex: 1,
            explanation:
              'Su ubicación endosómica limita el acceso a ácidos nucleicos propios, permitiendo detectar ARN bicatenario (TLR3), ARN monocatenario (TLR7/8) y ADN CpG no metilado (TLR9) de patógenos endocitados.',
            conceptRef: 'ABBAS • Cap - 04 · Localización subcelular de TLR',
          },
        ],
        oralQuestions: [
          {
            id: 'inn1-oral-1',
            prompt:
              'Explicá por qué los TLR que reconocen ácidos nucleicos están restringidos al compartimento endosómico y qué vías intracelulares activan.',
            expectedAnswer:
              'Al restringir TLR3, 7, 8 y 9 a endosomas, se evita el reconocimiento inapropiado de ADN y ARN propios liberados en condiciones fisiológicas. Cuando un patógeno es endocitado, estos TLR activan las vías MyD88 (TLR7/8/9) o TRIF (TLR3), promoviendo factores de transcripción IRF3/IRF7 para producir interferones tipo I (IFN-α/β) y NF-κB para citoquinas inflamatorias.',
            keyCriteria: [
              'Justificar compartimentalización como mecanismo de discriminación propio/extraño',
              'Asociar correctamente TLR3 -> ARNdc/TRIF; TLR7/8 -> ARNmc; TLR9 -> ADN CpG',
              'Mencionar inducción de IFN tipo I (estado antiviral) y NF-κB',
            ],
          },
          {
            id: 'inn1-oral-2',
            prompt:
              'Describí el mecanismo de dos señales requerido para la activación del inflamasoma NLRP3 y la secreción de IL-1β.',
            expectedAnswer:
              'La señal 1 (priming) suele ser mediada por TLR y activa NF-κB, induciendo la transcripción de pro-IL-1β y NLRP3. La señal 2 proviene de estrés celular o DAMPs/PAMPs (eflujo de K⁺, cristales de urato, daño lisosomal, ROS mitocondrial) que promueven el ensamblaje de NLRP3-ASC-procaspasa-1, activando caspasa-1 para clivar pro-IL-1β y gasdermina D.',
            keyCriteria: [
              'Señal 1: transcripción dependiente de NF-κB (pro-IL-1β y NLRP3)',
              'Señal 2: ensamblaje del complejo por DAMPs/eflujo de K⁺',
              'Activación de caspasa-1 y liberación de IL-1β activa',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-innata-2',
        emoji: '🛡️',
        title: 'INMUNIDAD INNATA 2 +',
        tag: 'TEMA 02',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 04',
        introduction:
          'Más allá de los TLR, los sensores citosólicos detectan amenazas intracelulares: cGAS-STING responde al ADN bicatenario induciendo interferón tipo I y autofagia, mientras RIG-I y MDA5 detectan ARN vírico a través de MAVS. Este tema recorre el inflamasoma dependiente de caspasa-1 con piroptosis e IL-1β/IL-18, la activación de NLRP3 en gota y enfermedad metabólica, la fiebre mediterránea familiar, las lectinas tipo C, las barreras epiteliales y la acción citotóxica y productora de IFN-γ de las células NK. @By.homeo',
        objectives: [
          'Describir los pasos de la fagocitosis y los mecanismos microbicidas dependientes e independientes de oxígeno.',
          'Explicar la regulación de las células NK por balance entre receptores activadores e inhibidores (hipótesis de la pérdida de lo propio).',
          'Diferenciar la activación clásica (M1) y alternativa (M2) de los macrófagos.',
          'Comprender el rol de las NETs y las citoquinas innatas clave (TNF, IL-1, IL-6, IL-12, IFN tipo I).',
        ],
        multipleChoice: [
          {
            id: 'inn2-mc-1',
            question:
              '¿Qué mecanismo permite a los linfocitos NK lisar células infectadas por virus que disminuyen la expresión de CMH clase I en su superficie?',
            options: [
              'Activación directa del TCR αβ',
              'Ausencia de señal inhibidora (KIR/NKG2A) con predominio de señales activadoras (NKG2D)',
              'Fagocitosis mediada por receptores de manosa',
              'Producción exclusiva de IgA',
            ],
            correctIndex: 1,
            explanation:
              'Los receptores inhibidores de las NK reconocen CMH clase I propio y bloquean la citotoxicidad. Cuando un virus o tumor reduce CMH-I ("pérdida de lo propio"), predomina la señal activadora y la NK libera perforina y granzimas.',
            conceptRef: 'ABBAS • Cap - 04 · Linfocitos NK',
          },
          {
            id: 'inn2-mc-2',
            question:
              'En el estallido respiratorio de los fagocitos, ¿qué enzima convierte el oxígeno molecular en anión superóxido dentro del fagolisosoma?',
            options: ['Catalasa', 'NADPH oxidasa (fagocito oxidasa)', 'Ciclooxigenasa-2', 'Arginasa-1'],
            correctIndex: 1,
            explanation:
              'La NADPH oxidasa ensambla sus subunidades en la membrana del fagolisosoma generando superóxido (O₂•⁻), precursor de especies reactivas de oxígeno; su deficiencia causa enfermedad granulomatosa crónica.',
            conceptRef: 'ABBAS • Cap - 04 · Destrucción microbiana por fagocitos',
          },
        ],
        oralQuestions: [
          {
            id: 'inn2-oral-1',
            prompt:
              'Explicá el circuito de cooperación positiva entre macrófagos y células NK mediado por IL-12 e IFN-γ.',
            expectedAnswer:
              'Al reconocer microbios intracelulares, los macrófagos secretan IL-12, que estimula a los linfocitos NK a producir IFN-γ. A su vez, el IFN-γ activa clásicamente al macrófago (perfil M1), potenciando su capacidad microbicida mediante ROS, NO y enzimas lisosomales.',
            keyCriteria: [
              'Eje macrófago -> IL-12 -> célula NK',
              'Respuesta NK -> IFN-γ -> activación clásica (M1) del macrófago',
              'Aumento de iNOS, NADPH oxidasa y presentación antigénica',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-complemento',
        emoji: '😪',
        title: 'S. DE COMPLEMENTO',
        tag: 'TEMA 02',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 13',
        introduction:
          'El sistema del complemento reúne más de treinta proteínas plasmáticas que se activan en cascada por las vías clásica, de la lectina y alternativa hasta converger en la escisión de C3. En este tema se explican la opsonización por C3b, la inflamación por anafilotoxinas, la lisis por el complejo C5b-9, los reguladores protectores DAF, MCP, CR1 y CD59 y correlatos clínicos como las deficiencias de C2, C3 y C5-C9 junto a la hemoglobinuria paroxística nocturna. @By.homeo',
        objectives: [
          'Comparar iniciadores y convertasas de C3 y C5 de las vías clásica, de las lectinas y alterna.',
          'Explicar las tres funciones efectoras mayores: opsonización (C3b), anafilotoxinas (C3a/C5a) y lisis osmótica (C5b-9).',
          'Describir los mecanismos de regulación que protegen a las células propias (DAF, MCP, Factor H, Factor I, CD59).',
          'Relacionar deficiencias específicas del complemento con sus manifestaciones clínicas (ej. Neisseria en déficit de C5-C9).',
        ],
        multipleChoice: [
          {
            id: 'comp-mc-1',
            question:
              '¿Cuál es la convertasa de C3 generada en la vía clásica y en la vía de las lectinas?',
            options: ['C3bBb', 'C4b2a', 'C5b67', 'C1qrs'],
            correctIndex: 1,
            explanation:
              'Tanto la vía clásica como la de las lectinas escinden C4 y C2 para formar la convertasa de C3 C4b2a (a diferencia de la vía alterna que forma C3bBb).',
            conceptRef: 'ABBAS • Cap - 13 · Vías de activación del complemento',
          },
          {
            id: 'comp-mc-2',
            question:
              '¿Qué proteína de membrana inhibe el ensamblaje final del complejo de ataque a membrana (MAC) impidiendo la polimerización de C9 sobre células propias?',
            options: ['Factor B', 'CD59 (protectina)', 'Properdina', 'C1q'],
            correctIndex: 1,
            explanation:
              'CD59 se une a C5b-8 bloqueando el reclutamiento y polimerización de C9. Su ausencia en la hemoglobinuria paroxística nocturna produce hemólisis intravascular mediada por complemento.',
            conceptRef: 'ABBAS • Cap - 13 · Regulación del complemento',
          },
          {
            id: 'comp-mc-3',
            question:
              'Un paciente presenta infecciones recurrentes diseminadas por Neisseria meningitidis. ¿Qué deficiencia del complemento es más sugestiva?',
            options: [
              'Déficit de componentes terminales (C5–C9 / MAC)',
              'Déficit de IgE',
              'Déficit de perforina',
              'Déficit de CD40L',
            ],
            correctIndex: 0,
            explanation:
              'Las bacterias del género Neisseria tienen una pared delgada especialmente susceptible a la lisis por el complejo de ataque a membrana (C5b-9), por lo que el déficit de componentes tardíos predispone a infecciones meningocócicas recurrentes.',
            conceptRef: 'ABBAS • Cap - 13 · Deficiencias del complemento',
          },
        ],
        oralQuestions: [
          {
            id: 'comp-oral-1',
            prompt:
              'Compará cómo se inician las tres vías del complemento y cómo se evita que la cascada destruya a nuestras propias células.',
            expectedAnswer:
              'La vía alterna se inicia por hidrólisis espontánea de C3 estabilizada en superficies microbianas; la clásica por unión de C1q a complejos IgM/IgG; la de las lectinas por MBL/ficolinas sobre carbohidratos microbianos. Las células propias se protegen mediante reguladores en membrana y plasma ricos en ácido siálico: Factor H, DAF (CD55), MCP (CD46), CR1 y Factor I disocian convertasas o degradan C3b, mientras CD59 bloquea el MAC.',
            keyCriteria: [
              'Detallar iniciadores y convertasas de C3 (C3bBb vs. C4b2a)',
              'Nombrar funciones efectoras (C3b, C3a/C5a, C5b-9)',
              'Citar al menos 3 reguladores clave (Factor H, DAF/MCP, Factor I, CD59)',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-inflamacion',
        emoji: '😵‍💫',
        title: 'INFLAMACIÓN',
        tag: 'TEMA 02',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 04',
        introduction:
          'La inflamación aguda moviliza leucocitos, proteínas plasmáticas y líquido hacia el tejido infectado o lesionado desde el reconocimiento inicial de PAMP y DAMP hasta la resolución mediada por macrófagos reparadores. Acá se integran las acciones de TNF, IL-1, IL-6, CXCL8, IL-12, IL-15, IL-18, interferones e IL-10/TGF-β, las etapas sucesivas del proceso, la tétrada clínica con pérdida de función y la transición hacia la inflamación crónica. @By.homeo',
        objectives: [
          'Describir los pasos moleculares de la migración leucocitaria y las moléculas de adhesión implicadas en cada etapa.',
          'Explicar las acciones locales y sistémicas (fiebre, proteínas de fase aguda, leucocitosis) de TNF, IL-1 e IL-6.',
          'Diferenciar la inflamación aguda neutrofílica de la inflamación crónica y sus mecanismos de resolución.',
        ],
        multipleChoice: [
          {
            id: 'inf-mc-1',
            question:
              'En la cascada de extravasación leucocitaria, ¿qué par de moléculas media la adhesión firme al endotelio activado?',
            options: [
              'Selectina E con Sialil-Lewis X',
              'Integrinas de alta afinidad (LFA-1 / VLA-4) con ICAM-1 / VCAM-1',
              'C1q con IgM',
              'CD28 con B7-1',
            ],
            correctIndex: 1,
            explanation:
              'Las selectinas median el rodamiento de baja afinidad; las quimioquinas endoteliales aumentan la afinidad de las integrinas leucocitarias (LFA-1, VLA-4), que se unen firmemente a ICAM-1 y VCAM-1.',
            conceptRef: 'ABBAS • Cap - 03 · Migración leucocitaria',
          },
          {
            id: 'inf-mc-2',
            question:
              '¿Qué citoquina inflamatoria es el principal inductor hepático de proteínas de fase aguda como la proteína C reactiva (PCR) y el fibrinógeno?',
            options: ['IL-6', 'IL-10', 'TGF-β', 'IL-2'],
            correctIndex: 0,
            explanation:
              'La IL-6 producida por macrófagos y células endoteliales actúa sobre hepatocitos estimulando la síntesis de PCR, amiloide sérico A y fibrinógeno.',
            conceptRef: 'ABBAS • Cap - 04 · Efectos sistémicos de la inflamación',
          },
        ],
        oralQuestions: [
          {
            id: 'inf-oral-1',
            prompt:
              'Relatá paso a paso la cascada de extravasación de un neutrófilo desde la luz vascular hacia un foco infeccioso tisular.',
            expectedAnswer:
              'Primero TNF e IL-1 activan el endotelio induciendo selectinas E y P, que interactúan con ligandos glucídicos del neutrófilo produciendo rodamiento. Luego las quimioquinas (como CXCL8) presentadas en proteoglicanos endoteliales activan receptores acoplados a proteína G que cambian conformacionalmente las integrinas (LFA-1) a estado de alta afinidad, logrando adhesión firme a ICAM-1. Finalmente ocurre la transmigración (diapédesis) mediada por PECAM-1 (CD31) y la quimiotaxis hacia el gradiente químico.',
            keyCriteria: [
              'Activación endotelial por TNF / IL-1',
              'Rodamiento (selectinas) -> Activación por quimioquinas -> Adhesión firme (integrinas/ICAM-1)',
              'Diapédesis (PECAM-1) y migración por gradiente quimiotáctico',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-antiinflamatorio',
        emoji: '🤔',
        title: 'ANTIINFLAMATORIO (Doubts)',
        tag: 'TEMA 02',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 04',
        introduction:
          'Los fármacos antiinflamatorios interrumpen la cascada inflamatoria en niveles distintos, lo que explica tanto su potencia clínica como su perfil de riesgos. Este tema contrasta los AINEs inhibidores de la COX y las prostaglandinas, los corticoides que modifican la expresión génica para reducir citocinas, prostaglandinas y leucotrienos, los antihistamínicos H1 frente a la histamina en cuadros alérgicos y los biológicos dirigidos de forma específica contra TNF, IL-6 o IL-17. @By.homeo',
        objectives: [
          'Comprender que la resolución inflamatoria es un proceso activo regulado y no un simple agotamiento pasivo.',
          'Explicar los mecanismos de acción antiinflamatoria de IL-10 y TGF-β sobre macrófagos y células dendríticas.',
          'Aclarar dudas frecuentes sobre el balance proinflamatorio vs. antiinflamatorio y el rol de los macrófagos M2 y eferocitosis.',
        ],
        multipleChoice: [
          {
            id: 'anti-mc-1',
            question:
              '¿Cuál es el mecanismo principal por el cual la IL-10 atenúa la respuesta inflamatoria?',
            options: [
              'Aumenta la expresión de CMH clase II y B7 en macrófagos',
              'Inhibe la producción de IL-12, TNF y la expresión de moléculas coestimuladoras en macrófagos y células dendríticas',
              'Activa la vía clásica del complemento',
              'Induce la degranulación de mastocitos',
            ],
            correctIndex: 1,
            explanation:
              'La IL-10 frena la activación de macrófagos y células dendríticas, reduciendo citoquinas proinflamatorias y la presentación antigénica coestimuladora.',
            conceptRef: 'ABBAS • Cap - 04 · Regulación de la inmunidad innata',
          },
          {
            id: 'anti-mc-2',
            question:
              '¿Qué fenómeno celular promueve activamente el cambio del macrófago hacia un fenotipo resolutivo y reparador durante el cierre de la inflamación?',
            options: [
              'La eferocitosis (fagocitosis de neutrófilos apoptóticos)',
              'La piroptosis masiva de células dendríticas',
              'La activación continua de TLR4 por LPS',
              'La formación de complejos inmunes circulantes',
            ],
            correctIndex: 0,
            explanation:
              'La eferocitosis de neutrófilos apoptóticos reprograma a los macrófagos para secretar TGF-β, IL-10 y mediadores lipídicos prorresolutivos como resolvinas y lipoxinas.',
            conceptRef: 'ABBAS • Cap - 04 · Resolución inflamatoria',
          },
        ],
        oralQuestions: [
          {
            id: 'anti-oral-1',
            prompt:
              '¿Por qué se afirma que la resolución de la inflamación es un proceso biológicamente activo? Citá mediadores celulares y solubles.',
            expectedAnswer:
              'Porque depende de señales específicas que apagan el reclutamiento neutrofílico y promueven la reparación tisular: síntesis de mediadores lipídicos especializados prorresolutivos (lipoxinas, resolvinas, protectinas), eferocitosis de neutrófilos apoptóticos por macrófagos M2, y secreción de IL-10 y TGF-β junto con inhibidores solubles como IL-1Ra.',
            keyCriteria: [
              'Diferenciar resolución activa de mero cese pasivo',
              'Citar IL-10, TGF-β e IL-1Ra',
              'Mencionar eferocitosis y mediadores lipídicos prorresolutivos',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-cmh',
        emoji: '😙',
        title: 'CMH',
        tag: 'TEMA 03',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 06',
        introduction:
          'El complejo mayor de histocompatibilidad permite que los linfocitos T reconozcan antígenos procesados a través de dos rutas complementarias: la vía endógena del proteasoma y TAP que carga péptidos en CMH I para CD8+ y la vía exógena endosomal asistida por cadena invariante y HLA-DM que carga CMH II para CD4+. En este tema se abordan además el rol de las células dendríticas y la presentación cruzada, el polimorfismo del HLA en la diversidad peptídica y el rechazo de trasplantes, y la presentación lipídica por CD1 a linfocitos NKT. @By.homeo',
        objectives: [
          'Explicar el significado de polimorfismo, poligenia y expresión codominante del sistema HLA.',
          'Comparar estructura, distribución tisular y longitud del péptido unido entre CMH clase I y CMH clase II.',
          'Describir la vía citosólica (proteasoma, TAP, RE) frente a la vía endosómica (cadena invariante, CLIP, HLA-DM).',
          'Definir presentación cruzada y su relevancia en inmunidad antiviral y antitumoral.',
        ],
        multipleChoice: [
          {
            id: 'cmh-mc-1',
            question:
              '¿Cuál es la función de la molécula HLA-DM durante el procesamiento antigénico por la vía del CMH clase II?',
            options: [
              'Transportar péptidos citosólicos al retículo endoplásmico',
              'Catalizar la remoción de CLIP de la hendidura del CMH-II para permitir la unión de péptidos antigénicos de mayor afinidad',
              'Degradar proteínas virales en el proteasoma',
              'Unirse directamente al correceptor CD8',
            ],
            correctIndex: 1,
            explanation:
              'En el compartimento endosómico MIIC, HLA-DM actúa como intercambiador peptídico removiendo el fragmento CLIP (derivado de la cadena invariante Ii) para cargar péptidos derivados de antígenos endocitados.',
            conceptRef: 'ABBAS • Cap - 06 · Vía del CMH clase II',
          },
          {
            id: 'cmh-mc-2',
            question:
              '¿Por qué las moléculas de CMH clase II pueden alojar péptidos más largos (12–30 aminoácidos) que las de CMH clase I (8–11 aminoácidos)?',
            options: [
              'Porque la hendidura de unión peptídica del CMH clase II tiene sus extremos abiertos',
              'Porque el CMH clase II carece de cadena β',
              'Porque se expresa exclusivamente en eritrocitos',
              'Porque se ensambla en el proteasoma',
            ],
            correctIndex: 0,
            explanation:
              'La hendidura del CMH-I (α1-α2) posee extremos cerrados que restringen el tamaño a 8-11 aa, mientras que la del CMH-II (α1-β1) tiene extremos abiertos permitiendo que los péptidos sobresalgan.',
            conceptRef: 'ABBAS • Cap - 06 · Estructura del CMH',
          },
          {
            id: 'cmh-mc-3',
            question:
              '¿Qué vía permite a una célula dendrítica no infectada presentar antígenos endocitados de una célula tumoral o infectada por virus en moléculas CMH clase I a linfocitos T CD8⁺?',
            options: [
              'Restricción isotípica',
              'Presentación cruzada',
              'Edición del receptor',
              'Hipermutación somática',
            ],
            correctIndex: 1,
            explanation:
              'La presentación cruzada desvía antígenos exógenos endocitados hacia el citosol/proteasoma para cargarlos en CMH clase I y activar linfocitos T CD8⁺ vírgenes.',
            conceptRef: 'ABBAS • Cap - 06 · Presentación cruzada',
          },
        ],
        oralQuestions: [
          {
            id: 'cmh-oral-1',
            prompt:
              'Compará paso a paso la vía de procesamiento del CMH clase I con la del CMH clase II, indicando qué subpoblación T reconoce a cada una.',
            expectedAnswer:
              'En la vía clase I (todas las células nucleadas, reconocida por T CD8⁺), proteínas citosólicas son ubiquitinadas y degradadas por el proteasoma, transportadas al RE vía TAP1/2, recortadas por ERAP y cargadas sobre la cadena α + β2-microglobulina estabilizada por tapasina. En la vía clase II (CPA profesionales, reconocida por T CD4⁺), antígenos endocitados se proteolizan en endosomas ácidos; el CMH-II sale del RE bloqueado por la cadena invariante (Ii), que se degrada a CLIP y es reemplazada por el péptido antigénico gracias a HLA-DM.',
            keyCriteria: [
              'Clase I: citosol -> proteasoma -> TAP -> RE -> T CD8⁺',
              'Clase II: endosoma -> cadena invariante (Ii) -> CLIP -> HLA-DM -> T CD4⁺',
              'Mencionar distribución celular (todas nucleadas vs. CPA profesionales)',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-generalidades-linfocitos',
        emoji: '📝',
        title: 'GENERALIDADES LINFOCITOS',
        tag: 'TEMA 03',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 02',
        introduction:
          'A partir de la célula madre hematopoyética y el precursor linfoide común, los linfocitos B maduran en la médula ósea y los T en el timo generando sus receptores BCR y TCR por recombinación V(D)J antes de encontrar el antígeno. Este tema integra el rol de RAG-1/2, TdT y el prerreceptor dependiente de BTK en los linfocitos B, las inmunodeficiencias combinadas graves, los controles de selección positiva y negativa y la función de AIRE en la tolerancia central cuya falla causa APECED/APS-1. @By.homeo',
        objectives: [
          'Distinguir las subunidades de reconocimiento y transducción de señales del complejo TCR y del complejo BCR.',
          'Diferenciar fenotípica y funcionalmente los linfocitos vírgenes, efectores y de memoria (central y efectora).',
          'Explicar el papel de los correceptores CD4, CD8 y del complejo correceptor B (CR2/CD21-CD19-CD81).',
        ],
        multipleChoice: [
          {
            id: 'gl-mc-1',
            question:
              '¿Qué moléculas del complejo TCR poseen motivos ITAM indispensables para iniciar la transducción intracelular de señales?',
            options: [
              'Las cadenas α y β del TCR',
              'Las cadenas del complejo CD3 (γ, δ, ε) y el homodímero ζζ',
              'La molécula CD45 exclusivamente',
              'La cadena ligera κ',
            ],
            correctIndex: 1,
            explanation:
              'Las colas citoplasmáticas de las cadenas α y β del TCR son muy cortas; la señalización depende de los motivos ITAM presentes en CD3 y las cadenas ζ.',
            conceptRef: 'ABBAS • Cap - 07 · Complejo TCR',
          },
          {
            id: 'gl-mc-2',
            question:
              '¿Qué receptores de superficie caracterizan a un linfocito T virgen y le permiten ingresar a los ganglios linfáticos a través de las HEV?',
            options: [
              'L-selectina (CD62L) y CCR7',
              'CD25 y FoxP3 únicamente',
              'FcεRI y c-Kit',
              'CD16 y CD56',
            ],
            correctIndex: 0,
            explanation:
              'Los linfocitos T vírgenes expresan CD62L (que se une a PNAd en las HEV) y CCR7 (que responde a CCL19/CCL21 en la zona T ganglionar).',
            conceptRef: 'ABBAS • Cap - 03 · Recirculación linfocitaria',
          },
        ],
        oralQuestions: [
          {
            id: 'gl-oral-1',
            prompt:
              'Explicá cómo está constituido el complejo receptor del linfocito B (BCR) y cuál es la función del correceptor CD21/CD19.',
            expectedAnswer:
              'El BCR consta de una inmunoglobulina de membrana (IgM o IgD en linfocitos B vírgenes) asociada no covalentemente al heterodímero Igα/Igβ que contiene motivos ITAM para señalizar. El correceptor B (CR2/CD21 unido a CD19 y CD81) reconoce fragmentos C3d del complemento depositados sobre el antígeno, disminuyendo drásticamente el umbral de activación del linfocito B.',
            keyCriteria: [
              'Ig de membrana (reconocimiento) + Igα/Igβ con ITAM (señalización)',
              'Rol de CR2/CD21 uniendo C3d y conectando complemento con inmunidad humoral',
              'Amplificación de señal por CD19',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-ontogenia-t',
        emoji: '😌',
        title: 'ONTOGENIA T',
        tag: 'TEMA 03',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 08',
        introduction:
          'La ontogenia de los linfocitos T conduce a los precursores desde la médula ósea hasta el timo, donde atraviesan los estadios doble negativos, el punto de control del pre-TCR y el estadio doble positivo para reordenar las cadenas β y α. Acá se revisan la selección positiva cortical que define los linajes CD4+ y CD8+, la selección negativa medular asistida por AIRE que elimina clones autorreactivos o genera Treg, la migración por CCR7 y S1PR1 y patologías como el síndrome de Omenn y el síndrome del linfocito desnudo. @By.homeo',
        objectives: [
          'Ordenar los estadios de maduración tímica (DN1-4 → DP → simple positivo CD4⁺ o CD8⁺) y su localización corteza-médula.',
          'Explicar la recombinación somática V(D)J y los mecanismos que generan diversidad de unión (TdT).',
          'Diferenciar los criterios de afinidad y las consecuencias biológicas de la selección positiva y la selección negativa.',
          'Explicar la importancia de AIRE en las células epiteliales tímicas medulares (mTEC).',
        ],
        multipleChoice: [
          {
            id: 'ot-mc-1',
            question:
              '¿Qué garantiza la selección positiva en la corteza tímica durante el estadio doble positivo (CD4⁺CD8⁺)?',
            options: [
              'Restricción al CMH propio y supervivencia de timocitos con afinidad débil/intermedia por complejos péptido propio-CMH',
              'Eliminación de todos los linfocitos B autorreactivos',
              'Cambio de isotipo hacia IgG',
              'Producción de perforina inmediata',
            ],
            correctIndex: 0,
            explanation:
              'Los timocitos DP que reconocen con afinidad baja-intermedia al CMH propio en células epiteliales corticales reciben señales de supervivencia y se comprometen al linaje CD4⁺ o CD8⁺; los que no reconocen CMH propio mueren por abandono.',
            conceptRef: 'ABBAS • Cap - 08 · Selección positiva',
          },
          {
            id: 'ot-mc-2',
            question:
              'Una mutación con pérdida de función en el gen AIRE provoca un síndrome poliglandular autoinmune porque:',
            options: [
              'Impide la expresión de RAG-1 y RAG-2 en corteza',
              'Reduce la expresión ectópica de antígenos restringidos a tejidos periféricos en la médula tímica, fallando la selección negativa',
              'Bloquea la síntesis de C3 hepático',
              'Inhibe la expresión de β2-microglobulina',
            ],
            correctIndex: 1,
            explanation:
              'AIRE permite a las mTEC expresar antígenos propios periféricos (como insulina) en el timo para delecionar clones T fuertemente autorreactivos o desviarlos a linfocitos T reguladores.',
            conceptRef: 'ABBAS • Cap - 08 · Tolerancia central T y AIRE',
          },
        ],
        oralQuestions: [
          {
            id: 'ot-oral-1',
            prompt:
              'Recorré el destino de un timocito doble positivo según la afinidad de su TCR por los complejos péptido propio-CMH en el timo.',
            expectedAnswer:
              'Si el TCR no interactúa con el CMH propio, el timocito muere por abandono (apoptosis). Si interactúa con afinidad débil a moderada en la corteza (cTEC), atraviesa la selección positiva asegurando restricción por CMH propio y se diferencia en simple positivo CD4⁺ (si reconoció CMH-II) o CD8⁺ (si reconoció CMH-I). Si interactúa con afinidad muy alta en médula (mTEC/células dendríticas), sufre selección negativa (apoptosis clonal) o se diferencia en linfocito T regulador (Treg FoxP3⁺).',
            keyCriteria: [
              'Ausencia de reconocimiento -> muerte por abandono',
              'Afinidad débil/intermedia -> selección positiva y compromiso CD4/CD8',
              'Afinidad alta -> selección negativa (deleción clonal) o generación de Treg',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-activacion-t',
        emoji: '😑',
        title: 'ACTIVACIÓN LINFOCITO T',
        tag: 'TEMA 03',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 09',
        introduction:
          'La activación de un linfocito T virgen en los órganos linfáticos secundarios requiere tres señales coordinadas por células dendríticas maduras —reconocimiento péptido-CMH, coestimulación B7-CD28 y citocinas polarizantes— moduladas por la amplificación CD40L-CD40 y los frenos CTLA-4 y PD-1. Este tema detalla la expansión clonal impulsada por IL-2, la diferenciación en perfiles Th1, Th2, Th17, Tfh y CTL CD8+, la contracción por apoptosis y la persistencia de linfocitos de memoria sostenidos por IL-7 e IL-15. @By.homeo',
        objectives: [
          'Detallar las tres señales requeridas para la activación y diferenciación de un linfocito T virgen.',
          'Explicar la vía intracelular proximal del TCR (Lck → ZAP-70 → LAT/PLCγ1 → NFAT, NF-κB, AP-1) y el rol autocrino de IL-2.',
          'Comparar las funciones de los receptores inhibidores CTLA-4 y PD-1 frente a CD28.',
          'Caracterizar los perfiles efectores Th1, Th2, Th17 y Tfh según citoquina inductora, factor de transcripción maestro y citoquinas efectoras.',
        ],
        multipleChoice: [
          {
            id: 'at-mc-1',
            question:
              '¿Qué consecuencia ocurre cuando un linfocito T virgen recibe la señal 1 (TCR-CMH/péptido) en ausencia de señal 2 coestimuladora (CD28-B7)?',
            options: [
              'Expansión clonal acelerada hacia Th17',
              'Anergia clonal o inducción de apoptosis',
              'Diferenciación inmediata en plasmocito',
              'Activación de la vía alterna del complemento',
            ],
            correctIndex: 1,
            explanation:
              'Sin coestimulación B7-CD28, el linfocito T virgen no produce suficiente IL-2 y entra en estado de anergia (falta de respuesta funcional), mecanismo clave de tolerancia periférica.',
            conceptRef: 'ABBAS • Cap - 09 · Coestimulación T',
          },
          {
            id: 'at-mc-2',
            question:
              '¿Qué combinación corresponde correctamente al perfil efector Th17?',
            options: [
              'Inducción: IL-12 · Factor maestro: T-bet · Efectora: IFN-γ',
              'Inducción: IL-4 · Factor maestro: GATA-3 · Efectora: IL-5',
              'Inducción: TGF-β + IL-6 (e IL-23) · Factor maestro: RORγt · Efectora: IL-17 / IL-22',
              'Inducción: IL-10 · Factor maestro: Bcl-6 · Efectora: IgE',
            ],
            correctIndex: 2,
            explanation:
              'Los linfocitos Th17 se diferencian bajo TGF-β + IL-6 (estabilizados por IL-23), expresan RORγt y secretan IL-17 e IL-22 para reclutar neutrófilos y reforzar barreras frente a bacterias extracelulares y hongos.',
            conceptRef: 'ABBAS • Cap - 10 · Subpoblaciones T CD4⁺ efectoras',
          },
        ],
        oralQuestions: [
          {
            id: 'at-oral-1',
            prompt:
              'Explicá el modelo de las tres señales en la activación del linfocito T CD4⁺ y cómo CTLA-4 limita dicha respuesta.',
            expectedAnswer:
              'La señal 1 es el reconocimiento específico del complejo péptido-CMH II por el TCR/CD4; la señal 2 es la coestimulación por interacción de CD28 con B7-1/B7-2 (CD80/CD86) expresados en la CPA activada; la señal 3 corresponde a las citoquinas del microambiente que dirigen la polarización efectora (Th1, Th2, Th17, Tfh). Tras activarse, el linfocito T expresa CTLA-4, que posee mucha mayor afinidad por B7 que CD28, desplazándolo y capturando B7 por transendocitosis para frenar la activación.',
            keyCriteria: [
              'Definir señal 1 (especificidad), señal 2 (coestimulación) y señal 3 (polarización)',
              'Mencionar síntesis de IL-2 y expresión de CD25 (receptor de alta afinidad)',
              'Explicar competencia de alta afinidad de CTLA-4 por B7',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-ontogenia-b',
        emoji: '😤',
        title: 'ONTOGENIA B',
        tag: 'TEMA 03',
        era: 'ERA 1',
        difficulty: 5,
        reference: 'ABBAS • Cap - 08',
        introduction:
          'Los linfocitos B recorren una maduración ordenada desde pro-B hasta B maduro virgen IgM+ IgD+, superando el punto de control del pre-BCR dependiente de BTK y los mecanismos de tolerancia central en la médula ósea. En este tema se comparan las subpoblaciones foliculares, B-1 y de zona marginal —explicando el fundamento de las vacunas conjugadas en menores de dos años— junto a la activación T-dependiente en el centro germinal mediada por AID frente a la respuesta T-independiente. @By.homeo',
        objectives: [
          'Secuenciar el reordenamiento de cadenas pesada (μ) y ligera (κ/λ) desde pro-B hasta B inmaduro.',
          'Explicar el punto de control del pre-BCR y el fenómeno de exclusión alélica.',
          'Describir los mecanismos de tolerancia central B frente a antígenos propios multivalentes vs. solubles.',
          'Diferenciar la reacción del centro germinal (hipermutación somática, maduración de afinidad y cambio de isotipo).',
        ],
        multipleChoice: [
          {
            id: 'ob-mc-1',
            question:
              'Cuando un linfocito B inmaduro en médula ósea reconoce un antígeno propio multivalente con alta avidez, ¿cuál es el primer mecanismo de tolerancia central que suele activarse?',
            options: [
              'Edición del receptor mediante reactivación de RAG-1/RAG-2 para reordenar una nueva cadena ligera',
              'Cambio de isotipo hacia IgE',
              'Expansión clonal masiva',
              'Secreción inmediata de perforina',
            ],
            correctIndex: 0,
            explanation:
              'Antes de morir por apoptosis (deleción clonal), el linfocito B inmaduro reactiva los genes RAG para intentar un nuevo reordenamiento de cadena ligera (edición del receptor) y cambiar su especificidad.',
            conceptRef: 'ABBAS • Cap - 08 · Tolerancia central B',
          },
          {
            id: 'ob-mc-2',
            question:
              '¿Qué enzima expresada en linfocitos B activados del centro germinal es indispensable tanto para la hipermutación somática como para el cambio de isotipo?',
            options: ['TdT', 'AID (citidina desaminasa inducida por activación)', 'Telomerasa', 'Caspasa-3'],
            correctIndex: 1,
            explanation:
              'AID desamina citosinas en el ADN de las regiones variables (hipermutación somática) y regiones de cambio switch (recombinación de cambio de clase), dependiente de colaboración T CD40-CD40L.',
            conceptRef: 'ABBAS • Cap - 12 · Reacción del centro germinal',
          },
        ],
        oralQuestions: [
          {
            id: 'ob-oral-1',
            prompt:
              'Explicá qué ocurre en la médula ósea en el punto de control del pre-BCR y por qué es crucial la tirosina quinasa de Bruton (BTK).',
            expectedAnswer:
              'Tras reordenar exitosamente la cadena pesada μ, esta se asocia con la cadena ligera sustituta (VpreB y λ5) e Igα/Igβ formando el pre-BCR. Su señalización dependiente de BTK detiene el reordenamiento del otro alelo de cadena pesada (exclusión alélica), estimula proliferación de células pre-B grandes e inicia el reordenamiento de cadena ligera. Si falla BTK (agammaglobulinemia ligada al X), la maduración se bloquea en el estadio pre-B.',
            keyCriteria: [
              'Composición del pre-BCR: cadena μ + cadena ligera sustituta + Igα/Igβ',
              'Consecuencias: exclusión alélica, proliferación y paso a reordenamiento de cadena ligera',
              'Correlato clínico: mutación de BTK -> enfermedad de Bruton (ausencia de linfocitos B maduros)',
            ],
          },
        ],
      },

      // ===================== UNIDAD 02 =====================
      {
        kind: 'unit',
        id: 'inmuno-unidad-02',
        emoji: '2️⃣',
        title: 'UNIDAD 02',
        tag: 'UNIDAD 02',
        era: 'ERA 2',
        difficulty: 5,
        reference: 'ABBAS • Cap - 16',
      },
      {
        kind: 'topic',
        id: 'inmuno-bacteria',
        emoji: '🦠',
        title: 'INMUNIDAD FRENTE A BACTERIA',
        tag: 'TEMA 01',
        era: 'ERA 2',
        difficulty: 5,
        reference: 'ABBAS • Cap - 16',
        introduction:
          'La defensa antibacteriana se adapta al estilo de vida del patógeno: frente a bacterias extracelulares y sus toxinas predominan los receptores TLR, la extravasación neutrofílica, el complemento, el estallido respiratorio con NETs, los perfiles Th17 y Tfh y los anticuerpos IgM, IgG e IgA. En cambio, las bacterias intracelulares exigen el eje IL-12, Th1, IFN-γ y macrófagos M1 junto a CTL y formación de granulomas, cerrando el proceso mediante resolución activa y memoria inmunológica. @By.homeo',
        objectives: [
          'Comparar los mecanismos efectores dominantes contra bacterias extracelulares vs. intracelulares (ej. Mycobacterium tuberculosis).',
          'Explicar los mecanismos de evasión bacteriana: cápsula antifagocítica, variación antigénica y superantígenos.',
          'Relacionar la activación inmune excesiva con el shock séptico y la formación de granulomas caseificantes.',
        ],
        multipleChoice: [
          {
            id: 'bac-mc-1',
            question:
              '¿Qué perfil adaptativo es esencial para controlar infecciones por bacterias intracelulares como Mycobacterium tuberculosis?',
            options: [
              'Respuesta Th2 con producción de IgE',
              'Respuesta Th1 productora de IFN-γ que activa macrófagos infectados y CTL CD8⁺',
              'Exclusivamente IgA secretora',
              'Degranulación de eosinófilos',
            ],
            correctIndex: 1,
            explanation:
              'Las bacterias intracelulares sobreviven dentro de fagosomas; su contención requiere IFN-γ derivado de Th1 para activar la fusión fagolisosomal y la producción de NO/ROS en macrófagos.',
            conceptRef: 'ABBAS • Cap - 16 · Inmunidad frente a bacterias intracelulares',
          },
          {
            id: 'bac-mc-2',
            question:
              '¿Cuál es el mecanismo por el cual las bacterias encapsuladas (como Streptococcus pneumoniae) evaden la inmunidad innata y cómo logra controlarlas la inmunidad adaptativa?',
            options: [
              'Inhiben la fagocitosis directa y la vía alterna; se controlan mediante opsonización por anticuerpos anticapsulares (IgG) y complemento',
              'Se ocultan dentro del núcleo neuronal; se controlan solo por linfocitos NK',
              'Destruyen el timo; se controlan por histamina',
              'Bloquean HLA-DM; se controlan por basófilos',
            ],
            correctIndex: 0,
            explanation:
              'Las cápsulas ricas en polisacáridos (y ácido siálico) dificultan la fagocitosis y el depósito de C3b. Los anticuerpos específicos opsonizan la cápsula permitiendo fagocitosis eficaz por macrófagos esplénicos y neutrófilos.',
            conceptRef: 'ABBAS • Cap - 16 · Evasión de bacterias extracelulares',
          },
        ],
        oralQuestions: [
          {
            id: 'bac-oral-1',
            prompt:
              'Diferenciá la respuesta inmune frente a una bacteria extracelular encapsulada y una bacteria intracelular facultativa.',
            expectedAnswer:
              'Frente a bacterias extracelulares predominan neutrófilos, complemento (opsonización y MAC), respuestas Th17 (IL-17/IL-22) y anticuerpos neutralizantes de toxinas y opsonizantes (IgG/IgM). Frente a bacterias intracelulares predominan células NK y linfocitos Th1 productores de IFN-γ junto con linfocitos T CD8⁺, activando clásicamente macrófagos y conteniendo el foco mediante granulomas si persiste el estímulo.',
            keyCriteria: [
              'Extracelular: neutrófilos, complemento, IgG/IgM opsonizantes, Th17',
              'Intracelular: NK, eje IL-12/IFN-γ, Th1, macrófagos M1 y granuloma',
              'Mencionar al menos un mecanismo de evasión de cada grupo',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-virus',
        emoji: '🧬',
        title: 'INMUNIDAD FRENTE A VÍRUS',
        tag: 'TEMA 02',
        era: 'ERA 2',
        difficulty: 5,
        reference: 'ABBAS • Cap - 16',
        introduction:
          'Como los virus se replican dentro de las células, los anticuerpos y el complemento neutralizan el virión libre mientras las células NK y los linfocitos T citotóxicos eliminan las células infectadas. Acá se integran los sensores de ácidos nucleicos que inducen interferón tipo I y el estado antiviral, el reconocimiento de missing self y ADCC por NK, la presentación cruzada de células dendríticas hacia CD8+, los mecanismos virales de evasión y la memoria protectora ante reinfecciones. @By.homeo',
        objectives: [
          'Explicar cómo los interferones tipo I bloquean la replicación viral en células vecinas (PKR, 2′,5′-oligoadenilato sintetasa, proteínas Mx).',
          'Diferenciar el rol de los anticuerpos neutralizantes (prevención de infección) frente a los CTL CD8⁺ (erradicación de infección establecida).',
          'Describir estrategias de evasión viral: deriva y salto antigénico, latencia e inhibición de la vía CMH-I.',
        ],
        multipleChoice: [
          {
            id: 'vir-mc-1',
            question:
              '¿Qué mecanismo efector de la inmunidad innata bloquea la síntesis proteica viral e induce degradación de ARN viral en células vecinas no infectadas?',
            options: [
              'Interferones tipo I (IFN-α e IFN-β) a través de señalización JAK-STAT',
              'Histamina liberada por mastocitos',
              'Complejo de ataque a membrana C5b-9',
              'Secreción de IL-5 por eosinófilos',
            ],
            correctIndex: 0,
            explanation:
              'Los IFN tipo I inducen cientos de genes estimulados por interferón (ISG) como PKR y RNasa L, estableciendo un estado antiviral en la célula infectada y en las células vecinas.',
            conceptRef: 'ABBAS • Cap - 16 · Inmunidad innata antiviral',
          },
          {
            id: 'vir-mc-2',
            question:
              'Varios herpesvirus inhiben al transportador TAP para evitar la presentación en CMH clase I. ¿Qué célula del sistema inmune está especialmente preparada para detectar y eliminar esta evasión?',
            options: [
              'Linfocito NK',
              'Basófilo',
              'Plasmocito',
              'Eosinófilo',
            ],
            correctIndex: 0,
            explanation:
              'Al disminuir la expresión superficial de CMH clase I, la célula infectada pierde la señal inhibidora sobre los receptores KIR/NKG2A de los linfocitos NK, volviéndose blanco directo de lisis.',
            conceptRef: 'ABBAS • Cap - 16 · Evasión viral y células NK',
          },
        ],
        oralQuestions: [
          {
            id: 'vir-oral-1',
            prompt:
              'Explicá la cinética temporal de la respuesta inmune frente a una infección viral aguda desde el día 0 hasta la resolución.',
            expectedAnswer:
              'En los primeros días (0-3), sensores como TLR3/7/9 y RIG-I inducen un pico de IFN-α/β que frena la replicación viral y activa linfocitos NK para lisar células infectadas. Entre los días 5 y 10 se expanden los linfocitos T CD8⁺ citotóxicos (CTL), responsables de erradicar las células infectadas mediante perforina/granzimas y FasL, mientras que los linfocitos B producen anticuerpos neutralizantes que impiden la diseminación extracelular y confieren protección frente a reinfecciones.',
            keyCriteria: [
              'Fase temprana: IFN tipo I (estado antiviral) + pico de células NK',
              'Fase adaptativa: expansión de CTL CD8⁺ (erradicación) + anticuerpos neutralizantes',
              'Diferenciar prevención de entrada (Ac) vs. eliminación de reservorio intracelular (CTL)',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-helmintos',
        emoji: '🪱',
        title: 'INMUN. FRENTE HELMINTOS',
        tag: 'TEMA 03',
        era: 'ERA 2',
        difficulty: 5,
        reference: 'ABBAS • Cap - 16',
        introduction:
          'Debido a su gran tamaño extracelular, los helmintos no pueden fagocitarse y se combaten mediante daño externo y expulsión por moco, peristaltismo y recambio epitelial dentro de una respuesta tipo 2 iniciada por IL-25, IL-33, TSLP e ILC2. Este tema reúne la cooperación entre mastocitos, basófilos, eosinófilos citotóxicos por ADCC, linfocitos Th2 e IgE, así como la inmunomodulación por M2, Treg e IgG4 y la fibrosis granulomatosa cuando el parásito persiste, como en la esquistosomiasis. @By.homeo',
        objectives: [
          'Explicar por qué los helmintos no pueden ser fagocitados y cómo se activa la respuesta tipo 2 desde el epitelio.',
          'Asignar funciones concretas a IL-4, IL-5 e IL-13 en la defensa antihelmíntica.',
          'Describir la citotoxicidad celular dependiente de anticuerpos (ADCC) mediada por IgE y eosinófilos (proteína básica mayor).',
        ],
        multipleChoice: [
          {
            id: 'hel-mc-1',
            question:
              '¿Qué citoquina producida por linfocitos Th2 e ILC2 es el principal factor de activación, diferenciación y reclutamiento de eosinófilos frente a helmintos?',
            options: ['IL-5', 'IL-12', 'IFN-γ', 'IL-17'],
            correctIndex: 0,
            explanation:
              'La IL-5 estimula la eosinofilopoyesis medular y activa a los eosinófilos para liberar gránulos citotóxicos como la proteína básica mayor (MBP) sobre el tegumento parasitario.',
            conceptRef: 'ABBAS • Cap - 16 · Inmunidad frente a helmintos',
          },
          {
            id: 'hel-mc-2',
            question:
              '¿Qué mecanismo combina la acción de IL-4 e IL-13 a nivel intestinal para favorecer la expulsión de helmintos ("weep and sweep")?',
            options: [
              'Hiperplasia de células caliciformes con aumento de moco e incremento de la peristalsis del músculo liso',
              'Inhibición completa de la secreción mucosa y parálisis intestinal',
              'Fagocitosis directa del parásito adulto por neutrófilos',
              'Activación exclusiva de CTL CD8⁺',
            ],
            correctIndex: 0,
            explanation:
              'IL-13 e IL-4 estimulan la secreción mucosa epitelial, el recambio epitelial y la contractilidad del músculo liso intestinal para desprender y expulsar físicamente a los helmintos.',
            conceptRef: 'ABBAS • Cap - 10 y 16 · Respuesta tipo 2',
          },
        ],
        oralQuestions: [
          {
            id: 'hel-oral-1',
            prompt:
              'Integrá el rol de las alarminas, ILC2, Th2, IgE, mastocitos y eosinófilos en la inmunidad frente a helmintos.',
            expectedAnswer:
              'El daño tisular provocado por el helminto libera alarminas epiteliales (IL-25, IL-33 y TSLP) que activan ILC2 y orientan a las células dendríticas a polarizar linfocitos T vírgenes hacia Th2. La IL-4 induce el cambio de isotipo hacia IgE, que sensibiliza mastocitos y recubre al parásito; la IL-5 recluta y activa eosinófilos que destruyen el tegumento mediante ADCC y proteína básica mayor; la IL-13 promueve moco, peristalsis y activación alternativa de macrófagos (M2) para reparación tisular.',
            keyCriteria: [
              'Inicio por alarminas (TSLP, IL-25, IL-33) e ILC2',
              'Tríada de citoquinas Th2: IL-4 (IgE), IL-5 (eosinófilos), IL-13 (moco/peristalsis/M2)',
              'ADCC dependiente de IgE y liberación de proteína básica mayor',
            ],
          },
        ],
      },

      // ===================== UNIDAD 03 =====================
      {
        kind: 'unit',
        id: 'inmuno-unidad-03',
        emoji: '3️⃣',
        title: 'UNIDAD 03',
        tag: 'UNIDAD 03',
        era: 'ERA 3',
        difficulty: 5,
        reference: 'ABBAS • Cap 15–21',
      },
      {
        kind: 'topic',
        id: 'inmuno-hipersensibilidades',
        emoji: '😷',
        title: 'HIPERSENSIBILIDADES',
        tag: 'TEMA 01',
        era: 'ERA 3',
        difficulty: 5,
        reference: 'ABBAS • Cap - 19',
        introduction:
          'Las reacciones de hipersensibilidad clasifican el daño tisular inmunomediado en cuatro mecanismos bien definidos: tipo I inmediata mediada por IgE y mastocitos con fase tardía, tipo II por IgG o IgM frente a blancos fijos celulares o receptores, tipo III por depósito de inmunocomplejos circulantes y tipo IV retardada dirigida por linfocitos T. Este tema sintetiza los efectores y ejemplos clínicos clásicos de cada tipo, destacando la clave diagnóstica que separa la tipo II de la tipo III. @By.homeo',
        objectives: [
          'Diferenciar la fase de sensibilización, la fase inmediata y la fase tardía en la hipersensibilidad tipo I mediada por IgE.',
          'Distinguir los mecanismos de lesión de la hipersensibilidad tipo II (opsonización, inflamación mediada por complemento/FcR y disfunción celular sin lisis).',
          'Explicar la patogenia del depósito de complejos inmunes en la hipersensibilidad tipo III (reacción de Arthus y enfermedad del suero).',
          'Clasificar la hipersensibilidad tipo IV mediada por linfocitos T (Th1, Th17, CTL) con ejemplos clínicos como PPD y dermatitis de contacto.',
        ],
        multipleChoice: [
          {
            id: 'hip-mc-1',
            question:
              'La enfermedad de Graves (anticuerpos estimulantes del receptor de TSH) y la miastenia gravis (anticuerpos bloqueantes del receptor nicotínico) son ejemplos de:',
            options: [
              'Hipersensibilidad tipo I',
              'Hipersensibilidad tipo II con alteración funcional mediada por anticuerpos',
              'Hipersensibilidad tipo III por complejos inmunes circulantes',
              'Hipersensibilidad tipo IV mediada por CTL CD8⁺',
            ],
            correctIndex: 1,
            explanation:
              'En la hipersensibilidad tipo II los anticuerpos se dirigen contra antígenos fijos celulares o tisulares; en estos casos alteran la función fisiológica del receptor sin destruir necesariamente la célula.',
            conceptRef: 'ABBAS • Cap - 19 · Hipersensibilidad tipo II',
          },
          {
            id: 'hip-mc-2',
            question:
              'En la hipersensibilidad tipo I (anafilaxia / asma alérgica), ¿qué evento molecular dispara la degranulación inmediata de mastocitos y basófilos?',
            options: [
              'Entrecruzamiento (cross-linking) de moléculas IgE unidas a receptores FcεRI por el alérgeno multivalente',
              'Unión directa del alérgeno al CMH clase I',
              'Activación de la proteína C reactiva',
              'Liberación de perforina por células NK',
            ],
            correctIndex: 0,
            explanation:
              'Tras la sensibilización previa, la reexposición al alérgeno entrecruza al menos dos IgE fijadas a FcεRI, liberando mediadores preformados (histamina, triptasa) y neoformados (leucotrienos, prostaglandinas).',
            conceptRef: 'ABBAS • Cap - 20 · Hipersensibilidad inmediata',
          },
          {
            id: 'hip-mc-3',
            question:
              '¿Qué tipo de hipersensibilidad explica la induración cutánea a las 48–72 horas tras la prueba de la tuberculina (PPD)?',
            options: [
              'Tipo I (IgE)',
              'Tipo II (IgG antieritrocitaria)',
              'Tipo III (complejos inmunes)',
              'Tipo IV (retardada mediada por linfocitos T Th1 y macrófagos)',
            ],
            correctIndex: 3,
            explanation:
              'La reacción de hipersensibilidad retardada (DTH) involucra linfocitos T de memoria Th1 que secretan IFN-γ y reclutan macrófagos al sitio de inyección en 24–72 horas.',
            conceptRef: 'ABBAS • Cap - 19 · Hipersensibilidad tipo IV',
          },
        ],
        oralQuestions: [
          {
            id: 'hip-oral-1',
            prompt:
              'Compará la hipersensibilidad tipo II con la tipo III haciendo foco en la naturaleza del antígeno y el mecanismo de daño tisular.',
            expectedAnswer:
              'En la tipo II los anticuerpos IgG o IgM se unen a antígenos intrínsecos fijos en membranas celulares o matriz extracelular (ej. anemia hemolítica autoinmune, síndrome de Goodpasture), causando opsonización, inflamación local o disfunción de receptores. En la tipo III los anticuerpos se unen a antígenos solubles formando complejos inmunes circulantes que se depositan en vasos de pequeño calibre (glomérulos, sinovial, piel), activan complemento y reclutan neutrófilos que dañan el tejido (vasculitis, glomerulonefritis, enfermedad del suero).',
            keyCriteria: [
              'Antígeno fijo celular/tisular (Tipo II) vs. antígeno soluble formando complejos circulantes (Tipo III)',
              'Sitios típicos de depósito en Tipo III (riñón, articulaciones, vasos pequeños)',
              'Dar al menos un ejemplo clínico válido para cada tipo',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-transplante',
        emoji: '🎏',
        title: 'INMUNO • DEL TRANSPLANTE',
        tag: 'TEMA 02',
        era: 'ERA 3',
        difficulty: 5,
        reference: 'ABBAS • Cap - 17',
        introduction:
          'La inmunología del trasplante analiza los mecanismos de rechazo del injerto según su tiempo y efectores: hiperagudo en minutos a horas por anticuerpos preexistentes y complemento, agudo en días a meses por linfocitos T o anticuerpos contra el donante, y crónico en meses a años con fibrosis y engrosamiento vascular. Acá se revisan además los grupos principales de inmunosupresores —inhibidores de calcineurina, antimetabolitos, corticoides e inhibidores de mTOR— y el delicado equilibrio entre prevenir el rechazo y limitar infecciones oportunistas o neoplasias. @By.homeo',
        objectives: [
          'Diferenciar la vía directa de la vía indirecta de alorreconocimiento y su relación con el rechazo agudo y crónico.',
          'Describir los mecanismos inmunológicos y tiempos de presentación del rechazo hiperagudo, agudo y crónico.',
          'Explicar el fundamento de la compatibilidad ABO, tipificación HLA y prueba cruzada (cross-match) pretrasplante.',
        ],
        multipleChoice: [
          {
            id: 'tr-mc-1',
            question:
              'Un injerto renal sufre trombosis vascular masiva y necrosis a los pocos minutos de reestablecerse la anastomosis arterial. ¿Cuál es el mecanismo responsable?',
            options: [
              'Rechazo hiperagudo mediado por anticuerpos preformados (anti-ABO o anti-HLA) y activación del complemento',
              'Rechazo crónico por proliferación intimal',
              'Enfermedad injerto contra huésped',
              'Hipersensibilidad tipo IV por macrófagos',
            ],
            correctIndex: 0,
            explanation:
              'Los anticuerpos preformados en el receptor se unen inmediatamente al endotelio del injerto, activando complemento y coagulación con oclusión trombótica aguda.',
            conceptRef: 'ABBAS • Cap - 17 · Rechazo hiperagudo',
          },
          {
            id: 'tr-mc-2',
            question:
              'En el alorreconocimiento directo, los linfocitos T del receptor reconocen:',
            options: [
              'Moléculas de CMH alogénicas intactas expresadas directamente en las CPA del donante',
              'Péptidos del donante procesados y presentados por el CMH propio del receptor',
              'Exclusivamente anticuerpos IgE del donante',
              'Antígenos del complemento C3b',
            ],
            correctIndex: 0,
            explanation:
              'La vía directa implica el reconocimiento de CMH alogénico intacto sobre células dendríticas del donante que migran desde el injerto, explicando la intensidad del rechazo agudo temprano.',
            conceptRef: 'ABBAS • Cap - 17 · Vías de alorreconocimiento',
          },
        ],
        oralQuestions: [
          {
            id: 'tr-oral-1',
            prompt:
              'Explicá los tres patrones clásicos de rechazo de aloinjertos (hiperagudo, agudo y crónico) y cómo se previene el hiperagudo.',
            expectedAnswer:
              'El rechazo hiperagudo ocurre en minutos a horas por anticuerpos preformados anti-ABO o anti-HLA y complemento; se previene verificando compatibilidad ABO y realizando cross-match linfocitotóxico previo. El rechazo agudo aparece en días a semanas y puede ser celular (CTL CD8⁺ y Th1 por vía directa) o mediado por anticuerpos (depósito de C4d). El rechazo crónico evoluciona en meses a años con arteriosclerosis acelerada del injerto y fibrosis intersticial impulsadas por vía indirecta y aloanticuerpos.',
            keyCriteria: [
              'Hiperagudo: minutos-horas, Ac preformados, prevención con ABO + cross-match',
              'Agudo: días-semanas, celular (T) y/o humoral (C4d+)',
              'Crónico: meses-años, arteriopatía concéntrica del injerto y fibrosis',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-inmunodeficiencia',
        emoji: '🤭',
        title: 'INMUNODEFICIENCIA',
        tag: 'TEMA 02',
        era: 'ERA 3',
        difficulty: 5,
        reference: 'ABBAS • Cap - 21',
        introduction:
          'Las inmunodeficiencias se dividen en primarias de origen genético y secundarias adquiridas, mucho más frecuentes y en ocasiones reversibles, y su diagnóstico se orienta directamente por el patrón de infecciones del paciente. Este tema vincula cada falla del sistema inmune con su clínica característica: infecciones bacterianas respiratorias recurrentes en déficits de anticuerpos, virus, hongos y oportunistas en defectos de linfocitos T, abscesos y granulomas en fallas fagocíticas y susceptibilidad a Neisseria en déficits terminales del complemento C5-C9. @By.homeo',
        objectives: [
          'Relacionar el tipo de infecciones recurrentes (bacterias encapsuladas, hongos/virus oportunistas, abscesos catalasa+) con el brazo inmune defectuoso.',
          'Caracterizar inmunodeficiencias prototípicas: agammaglobulinemia de Bruton, síndrome de DiGeorge, SCID, hiper-IgM y enfermedad granulomatosa crónica.',
          'Explicar el ciclo replicativo del VIH, la pérdida progresiva de linfocitos T CD4⁺ y la evolución hacia SIDA.',
        ],
        multipleChoice: [
          {
            id: 'id-mc-1',
            question:
              'Un niño varón de 8 meses comienza con otitis y neumonías recurrentes por bacterias encapsuladas, amígdalas ausentes y recuento casi nulo de linfocitos B CD19⁺. ¿Cuál es el defecto molecular clásico?',
            options: [
              'Mutación en la tirosina quinasa de Bruton (BTK)',
              'Deleción 22q11.2 (síndrome de DiGeorge)',
              'Déficit de C5-C9',
              'Mutación en NADPH oxidasa',
            ],
            correctIndex: 0,
            explanation:
              'La agammaglobulinemia ligada al X (Bruton) por mutación de BTK impide la maduración de células pre-B a B maduras, manifestándose tras los 6 meses cuando caen los anticuerpos IgG maternos.',
            conceptRef: 'ABBAS • Cap - 21 · Inmunodeficiencias humorales',
          },
          {
            id: 'id-mc-2',
            question:
              '¿Qué correceptores de quimioquinas utiliza el VIH además de CD4 para fusionarse e ingresar a linfocitos T colaboradores y macrófagos?',
            options: ['CCR5 y CXCR4', 'CCR7 y L-selectina', 'TLR4 y CD14', 'CD28 y CTLA-4'],
            correctIndex: 0,
            explanation:
              'La glucoproteína gp120 del VIH se une primero a CD4 y luego a CCR5 (cepas R5, predominantes en la transmisión inicial) o CXCR4 (cepas X4), habilitando la fusión mediada por gp41.',
            conceptRef: 'ABBAS • Cap - 21 · Infección por VIH',
          },
        ],
        oralQuestions: [
          {
            id: 'id-oral-1',
            prompt:
              '¿Cómo orientás el diagnóstico de una inmunodeficiencia primaria según el tipo de microorganismo que causa infecciones recurrentes?',
            expectedAnswer:
              'Infecciones sinopulmonares por bacterias encapsuladas orientan a déficit humoral (linfocitos B / anticuerpos). Infecciones por virus, hongos oportunistas (Pneumocystis, Candida) y micobacterias orientan a déficit celular T o combinado (SCID, DiGeorge). Abscesos profundos por gérmenes catalasa positivos (S. aureus, Aspergillus) sugieren defecto fagocítico (enfermedad granulomatosa crónica), e infecciones recurrentes por Neisseria sugieren déficit de componentes tardíos del complemento.',
            keyCriteria: [
              'Asociar bacterias encapsuladas con inmunidad humoral',
              'Asociar oportunistas virales/fúngicos con déficit de linfocitos T',
              'Asociar catalasa positivos con fagocitos y Neisseria con MAC',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-tolerancia-autoinmunidad',
        emoji: '🤕',
        title: 'TOLERANCIA - AUTOINMUNIDAD',
        tag: 'TEMA 03',
        era: 'ERA 3',
        difficulty: 5,
        reference: 'ABBAS • Cap - 15',
        introduction:
          'La autotolerancia protege a los tejidos propios mediante mecanismos centrales en timo y médula ósea —incluidos AIRE y la edición del receptor exclusiva del linfocito B— y controles periféricos como anergia, apoptosis por Fas, frenos CTLA-4 y PD-1 y supresión por células Treg dependientes de FOXP3. En este tema se analiza cómo la interacción entre susceptibilidad genética HLA y no HLA y desencadenantes ambientales o infecciones rompe esa tolerancia dando lugar a enfermedades modelo como LES, miastenia, diabetes tipo 1, esclerosis múltiple y artritis reumatoide. @By.homeo',
        objectives: [
          'Comparar los mecanismos de tolerancia central y periférica en linfocitos T y linfocitos B.',
          'Explicar los mecanismos supresores de los linfocitos T reguladores (FoxP3⁺, CD25 alta, CTLA-4, IL-10, TGF-β).',
          'Describir los factores desencadenantes de autoinmunidad: susceptibilidad HLA, mimetismo molecular, activación por espectador y exposición de antígenos secuestrados.',
        ],
        multipleChoice: [
          {
            id: 'ta-mc-1',
            question:
              '¿Qué factor de transcripción es indispensable para el desarrollo y la función supresora de los linfocitos T reguladores (Treg)?',
            options: ['T-bet', 'FoxP3', 'RORγt', 'GATA-3'],
            correctIndex: 1,
            explanation:
              'FoxP3 gobierna el programa génico de los Treg (CD4⁺CD25⁺FoxP3⁺). Su mutación causa el síndrome autoinmune grave IPEX.',
            conceptRef: 'ABBAS • Cap - 15 · Linfocitos T reguladores',
          },
          {
            id: 'ta-mc-2',
            question:
              'La similitud estructural entre la proteína M de Streptococcus pyogenes y proteínas cardíacas humanas en la fiebre reumática ejemplifica el mecanismo de:',
            options: [
              'Mimetismo molecular',
              'Edición del receptor',
              'Presentación cruzada',
              'Exclusión alélica',
            ],
            correctIndex: 0,
            explanation:
              'En el mimetismo molecular, anticuerpos o linfocitos T inducidos contra un epítope microbiano reaccionan de forma cruzada con antígenos propios estructuralmente semejantes.',
            conceptRef: 'ABBAS • Cap - 15 · Papel de las infecciones en autoinmunidad',
          },
        ],
        oralQuestions: [
          {
            id: 'ta-oral-1',
            prompt:
              'Explicá los tres mecanismos principales de tolerancia periférica de linfocitos T y cómo actúan los Treg.',
            expectedAnswer:
              'Los tres mecanismos son: 1) Anergia funcional por reconocimiento antigénico sin coestimulación B7-CD28 o por señalización de receptores inhibidores (CTLA-4, PD-1); 2) Supresión activa por linfocitos Treg CD4⁺CD25⁺FoxP3⁺, que consumen IL-2, secretan IL-10/TGF-β y bloquean B7 en CPA mediante CTLA-4; y 3) Deleción por apoptosis mediada por vía intrínseca (Bim) o extrínseca (Fas-FasL) ante estimulación repetida por antígenos propios.',
            keyCriteria: [
              'Nombrar anergia, supresión por Treg y deleción apoptótica',
              'Detallar al menos 2 mecanismos concretos de los Treg (IL-10/TGF-β, CTLA-4, consumo de IL-2)',
              'Mencionar el eje Fas/FasL o CTLA-4/PD-1',
            ],
          },
        ],
      },
      {
        kind: 'topic',
        id: 'inmuno-tecnicas',
        emoji: '🧫',
        title: 'TECNICAS INMUNOLOGICAS',
        tag: 'TEMA 03',
        era: 'ERA 3',
        difficulty: 5,
        reference: 'ABBAS • Apéndice',
        introduction:
          'Las técnicas inmunológicas aprovechan la unión específica antígeno-anticuerpo para diagnosticar y cuantificar moléculas clínicas con precisión. Acá se diferencian la prueba de Coombs directa sobre eritrocitos sensibilizados in vivo frente a la indirecta para anticuerpos libres en suero, las variantes directa, indirecta y sándwich de ELISA según el blanco buscado y el principio del Western blotting para separar proteínas por peso molecular e identificarlas con anticuerpos. @By.homeo',
        objectives: [
          'Diferenciar la utilidad diagnóstica de ELISA indirecto (detección de anticuerpos) frente a ELISA sándwich (detección de antígenos).',
          'Interpretar histogramas y gráficos de puntos (dot plots) de citometría de flujo (FSC, SSC y marcadores fluorescentes CD).',
          'Comparar inmunofluorescencia directa vs. indirecta y su rol en enfermedades autoinmunes y biopsias.',
          'Explicar el fenómeno de prozona y la especificidad confirmatoria del Western blot.',
        ],
        multipleChoice: [
          {
            id: 'tec-mc-1',
            question:
              '¿Qué técnica permite cuantificar de forma simultánea múltiples subpoblaciones celulares (por ejemplo, recuento absoluto de linfocitos T CD4⁺ en pacientes con VIH) evaluando tamaño, granularidad y marcadores de superficie?',
            options: [
              'Citometría de flujo',
              'Inmunodifusión radial simple',
              'Aglutinación en látex',
              'Prueba de Coombs directa',
            ],
            correctIndex: 0,
            explanation:
              'La citometría de flujo analiza célula por célula mediante dispersión de luz frontal (FSC, tamaño), lateral (SSC, complejidad/granularidad) y anticuerpos monoclonales conjugados a fluorocromos.',
            conceptRef: 'ABBAS • Apéndice · Citometría de flujo',
          },
          {
            id: 'tec-mc-2',
            question:
              'Si necesitás cuantificar la concentración sérica de una citoquina específica (antígeno soluble) en la muestra de un paciente, ¿qué variante de ELISA es la más adecuada?',
            options: [
              'ELISA sándwich (de captura)',
              'Aglutinación pasiva inversa únicamente',
              'Inmunofluorescencia directa en tejido congelado',
              'Electroforesis sin anticuerpos',
            ],
            correctIndex: 0,
            explanation:
              'El ELISA sándwich inmoviliza un anticuerpo de captura específico en la placa para atrapar el antígeno soluble y luego lo revela con un segundo anticuerpo marcado con enzima dirigido a otro epítope.',
            conceptRef: 'ABBAS • Apéndice · ELISA',
          },
        ],
        oralQuestions: [
          {
            id: 'tec-oral-1',
            prompt:
              'Explicá qué parámetros mide un citómetro de flujo (FSC, SSC y fluorescencia) y cómo distinguirías linfocitos T CD4⁺ de linfocitos B en una muestra de sangre periférica.',
            expectedAnswer:
              'El FSC (forward scatter) refleja el tamaño celular y el SSC (side scatter) la granularidad interna, permitiendo acotar (gatear) la población linfocitaria separándola de monocitos y granulocitos. Luego se utilizan anticuerpos monoclonales marcados con distintos fluorocromos: los linfocitos T colaboradores serán CD3⁺CD4⁺CD19⁻, mientras que los linfocitos B serán CD3⁻CD19⁺ (o CD20⁺).',
            keyCriteria: [
              'Definir FSC (tamaño) y SSC (granularidad/complejidad)',
              'Explicar uso de anticuerpos monoclonales marcados con fluorocromos',
              'Identificar marcadores de linaje (CD3/CD4 vs. CD19/CD20)',
            ],
          },
        ],
      },
    ],
  },

  fisiologia: {
    id: 'fisiologia',
    name: 'Fisiología',
    shortDescription:
      'Programa completo de Fisiología organizado en 1° ERA, 2° ERA y 3° ERA. Seleccioná un tema para revisar los objetivos y practicar.',
    bibliography: 'Guyton & Hall · Fisiología Médica (15.ª ed.)',
    rows: FISIOLOGIA_ROWS,
  },

  bioquimica: {
    id: 'bioquimica',
    name: 'Bioquímica',
    shortDescription:
      'Programa completo de Bioquímica organizado en 1° ERA y 2° ERA. Seleccioná un tema para revisar la introducción y los objetivos.',
    bibliography: 'Harper · Bioquímica Ilustrada (29.ª ed.)',
    rows: BIOQUIMICA_ROWS,
  },
};

export function findTopicById(
  subjectId: SubjectId,
  topicId: string
): SyllabusTopicRow | undefined {
  const subject = SUBJECTS[subjectId];
  return subject.rows.find(
    (row): row is SyllabusTopicRow => row.kind === 'topic' && row.id === topicId
  );
}
