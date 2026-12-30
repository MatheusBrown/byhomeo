import type { EraLabel, SyllabusRow, SyllabusTopicRow } from './subjectsData';

interface BioqTopicSeed {
  id: string;
  emoji: string;
  title: string;
  tag: SyllabusTopicRow['tag'];
  era: EraLabel;
  difficulty: 1 | 2 | 3 | 4 | 5;
  introduction: string;
  objectives: string[];
}

function makeBioqTopic(seed: BioqTopicSeed): SyllabusTopicRow {
  return {
    kind: 'topic',
    id: seed.id,
    emoji: seed.emoji,
    title: seed.title,
    tag: seed.tag,
    era: seed.era,
    difficulty: seed.difficulty,
    reference: 'HARPER • 29ª ed.',
    introduction: seed.introduction,
    objectives: seed.objectives,
    multipleChoice: [],
    oralQuestions: [],
  };
}

export const BIOQUIMICA_ROWS: SyllabusRow[] = [
  // ===================== 1° ERA =====================
  {
    kind: 'unit',
    id: 'bioq-era-01',
    emoji: '1️⃣',
    title: 'PRIMERA ERA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'HARPER • 29ª ed. · 15 temas',
  },
  makeBioqTopic({
    id: 'bioq-01-enzimas',
    emoji: '🦠',
    title: '01 - ENZIMAS',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    introduction:
      'Las enzimas aceleran las reacciones reduciendo la energía de activación sin modificar el equilibrio, con una especificidad sustentada en el sitio activo, el encaje inducido y la unión de cofactores o coenzimas para formar la holoenzima activa. Este tema integra las clases EC, los parámetros cinéticos Km, Vmax y kcat/Km, los distintos tipos de inhibición enzimática y los mecanismos de regulación alostérica, covalente, proteolítica y génica. @By.homeo',
    objectives: [
      'Explicar el papel del sitio activo, el encaje inducido, las apoenzimas, cofactores, coenzimas y grupos prostéticos.',
      'Interpretar Km, Vmax y la eficiencia catalítica kcat/Km, así como el efecto de la inhibición competitiva, no competitiva, acompetitiva e irreversible.',
      'Diferenciar la regulación alostérica, covalente por fosforilación, génica y la activación proteolítica irreversible de zimógenos.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-02-biomarcadores',
    emoji: '🤖',
    title: '02 - BIOMARCADORES',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    introduction:
      'Un biomarcador es toda característica medible de un proceso normal, patológico o de respuesta terapéutica, cuyo valor clínico en enzimas séricas no funcionales depende de su especificidad tisular y cinética de elevación. Acá se revisan las troponinas I y T, CK-MB, mioglobina y LDH en necrosis miocárdica, los perfiles hepáticos con ALT, AST, fosfatasa alcalina y GGT, y la superioridad de la lipasa frente a la amilasa en pancreatitis aguda, interpretados siempre junto a la clínica. @By.homeo',
    objectives: [
      'Identificar las causas de elevación de enzimas séricas no funcionales y la importancia de su especificidad tisular y cinética.',
      'Comparar el papel de troponina I/T, CK-MB, mioglobina y LDH en el diagnóstico y seguimiento de la necrosis miocárdica.',
      'Interpretar perfiles hepáticos (ALT, AST, cociente AST/ALT, FA y GGT) y pancreáticos (lipasa y amilasa) en contexto clínico.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-receptores',
    emoji: '📲',
    title: 'RECEPTORES',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    introduction:
      'La interacción entre un receptor y su ligando es específica, saturable, desplazable y de alta afinidad, cuantificada mediante la Kd para la afinidad y la Bmax para el número de receptores disponibles. En este tema se distinguen agonistas, antagonistas competitivos y no competitivos, las familias de receptores de superficie para ligandos polares frente a los intracelulares de ligandos lipofílicos, y los fenómenos de desensibilización, down-regulation y up-regulation. @By.homeo',
    objectives: [
      'Definir especificidad, saturabilidad, afinidad (Kd), capacidad máxima (Bmax) y los distintos tipos de agonistas y antagonistas.',
      'Clasificar los receptores de membrana (ionotrópicos, GPCR, con actividad enzimática y asociados a quinasas) y los receptores intracelulares.',
      'Explicar la desensibilización, el down-regulation ante exceso crónico de ligando y el up-regulation con riesgo de rebote ante bloqueo crónico.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-proteina-g-intro',
    emoji: '📲',
    title: 'PROTEÍNA G (INTRODUCIÓN)',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    introduction:
      'Los receptores acoplados a proteína G de siete pasos transmembrana activan proteínas G heterotriméricas αβγ en la cara citosólica mediante el intercambio de GDP por GTP en la subunidad α, cuya actividad GTPasa acelerada por RGS apaga la señal. Este tema introduce las familias Gs, Gi, Gq, G12/13, transducina y Golf, la amplificación por segundos mensajeros y su finalización, además del mecanismo de las toxinas colérica y pertussis y las enfermedades endocrinas asociadas a mutaciones de GNAS y GPCR. @By.homeo',
    objectives: [
      'Describir el ciclo de activación e inactivación de la proteína G heterotrimérica αβγ y el papel regulador de las proteínas RGS.',
      'Diferenciar los efectores principales de las familias Gs, Gi y Gq y los mecanismos que terminan la señalización.',
      'Relacionar la alteración de proteínas G con la acción de las toxinas colérica y pertussis y patologías como McCune-Albright, pseudohipoparatiroidismo y acromegalia.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-proteina-gs-gi-gq',
    emoji: '📲',
    title: 'PROTEÍNA GS, GI, GQ',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    introduction:
      'Una misma molécula señalizadora como la adrenalina o la acetilcolina puede generar efectos celulares opuestos según el receptor y el tipo de proteína G acoplada. Acá se comparan las cascadas de Gs sobre adenilil ciclasa, AMPc, PKA y CREB, la inhibición mediada por Gi y sus subunidades βγ sobre canales de K⁺ y Ca²⁺, y la activación de fosfolipasa Cβ por Gq generando IP3, DAG, Ca²⁺ y PKC, junto con los mecanismos que apagan la señal. @By.homeo',
    objectives: [
      'Secuenciar las vías de señalización de Gs (AMPc-PKA-CREB), Gi (inhibición de adenilil ciclasa y regulación de K⁺/Ca²⁺) y Gq (PLCβ, IP3, DAG, Ca²⁺ y PKC).',
      'Asociar cada familia de proteína G con sus receptores representativos (β, glucagón, TSH, ACTH, V2; M2, α2, opioides, somatostatina; α1, M1/M3, AT1, V1, H1).',
      'Enumerar los mecanismos de terminación de señal: GTPasa de α, fosfodiesterasas, fosfatasas, bombas de Ca²⁺ y desensibilización.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-tirosina-kinasa',
    emoji: '🍬',
    title: 'TIROSINA KINASA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'Los receptores tirosina quinasa unen su ligando en el exterior, sufren transautofosforilación en residuos de tirosina y reclutan proteínas con dominios SH2 y PTB para desplegar cascadas metabólicas y de crecimiento. En este tema se analiza el receptor de insulina α2β2 a través de IRS, PI3K-AKT, Ras-MAPK y PLC-γ, su contraste con el glucagón, la diferencia con la vía extrínseca JAK-STAT y la relevancia de HER2, EGFR, BCR-ABL y JAK como blancos terapéuticos. @By.homeo',
    objectives: [
      'Explicar la transautofosforilación de los RTK y el reclutamiento de adaptadores con dominios SH2 y PTB.',
      'Diferenciar la rama metabólica PI3K-AKT (PIP3, PTEN, GLUT4, GSK3, mTORC1) de la rama proliferativa Ras-Raf-MEK-ERK.',
      'Distinguir los RTK intrínsecos de la vía JAK-STAT de GH, prolactina, eritropoyetina y citocinas, e identificar blancos oncológicos e inmunomoduladores.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-via-ip3k-mapkinasa-plc',
    emoji: '🍬',
    title: 'VIA IP3K • MAPKINASA • PLC',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'A partir de la autofosforilación del receptor de insulina y el reclutamiento de IRS y adaptadores con dominios SH2 se bifurcan rutas intracelulares decisivas para el metabolismo, la proliferación y la supervivencia celular. Este tema integra la vía PI3K-PIP3-PDK1-AKT regulada por PTEN, la cascada MAPK desde Grb2-SOS hasta ERK y la hidrólisis de PIP2 en IP3 y DAG por PLC-γ y PLC-β, vinculando sus fallas con la diabetes tipo 2 y el cáncer. @By.homeo',
    objectives: [
      'Describir los efectos metabólicos y antiapoptóticos de AKT sobre GLUT-4, mTORC1, GSK3, FOXO, lipólisis y BAD, y el papel regulador de PTEN.',
      'Trazar las cascadas Grb2-SOS-Ras-Raf-MEK-ERK y PLC-γ/PLC-β con generación de IP3, liberación de Ca²⁺ y activación de PKC.',
      'Relacionar la alteración de PI3K-AKT con la resistencia insulínica y mala cicatrización en diabetes tipo 2, y las mutaciones en PIK3CA, PTEN, Ras y BRAF con el cáncer.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-bioenergetica',
    emoji: '🔋',
    title: 'BIOENERGÉTICA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'La bioenergética explica cómo el cambio de energía libre ΔG decide la espontaneidad de las reacciones celulares y por qué las reacciones endergónicas requieren acoplamiento energético, mientras las enzimas aceleran el proceso sin alterar el ΔG. Acá se revisan el papel del ATP como moneda energética intermedia, los amortiguadores fosfocreatina, adenilil quinasa y AMPK, el flujo de electrones en reacciones redox con NADH y NADPH, y las clases de enzimas oxidorreductasas. @By.homeo',
    objectives: [
      'Aplicar el criterio de ΔG para diferenciar reacciones exergónicas y endergónicas y comprender el acoplamiento energético.',
      'Explicar por qué el ATP actúa como moneda energética central y el papel de fosfocreatina, adenilil quinasa y AMPK.',
      'Diferenciar NADH de NADPH y distinguir oxidasas, deshidrogenasas, peroxidasas y oxigenasas.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-m-mitocondrial',
    emoji: '🦠',
    title: 'M. MITOCONDRIAL',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'La mitocondria produce la mayor parte del ATP celular oxidando nutrientes con el oxígeno como aceptor final, gracias a una compartimentalización precisa entre su membrana externa permeable, el espacio intermembrana, la membrana interna impermeable y la matriz. Este tema abarca sus transportadores y lanzaderas de NADH que explican el rendimiento de 30 o 32 ATP por glucosa, el control respiratorio por ADP y Ca²⁺, otras funciones mitocondriales y las bases de las enfermedades mitocondriales. @By.homeo',
    objectives: [
      'Relacionar cada compartimento mitocondrial con sus componentes y vías principales (porinas, citocromo c, cardiolipina, complejos I-IV, ATP sintasa, Krebs, β-oxidación y PDH).',
      'Explicar la necesidad de transportadores de membrana interna (ANT, piruvato, carnitina) y las lanzaderas malato-aspartato y glicerol 3-fosfato.',
      'Identificar funciones adicionales (hemo, urea, apoptosis, UCP1, esteroides) y las características de las enfermedades mitocondriales con herencia materna y heteroplasmia.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-complejo-pdh',
    emoji: '🌀',
    title: 'COMPLEJO PDH',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'El complejo piruvato deshidrogenasa reside en la matriz mitocondrial y convierte de forma irreversible el piruvato importado por MPC en acetil-CoA, CO2 y NADH, impidiendo que ese acetil-CoA regrese a glucosa. En este tema se detallan sus tres enzimas E1, E2 y E3 con sus cinco coenzimas derivadas de vitaminas del complejo B, su aporte de 5 ATP por glucosa, su regulación por PDH quinasa y fosfatasa, y la acidosis láctica y daño neurológico de su deficiencia o falta de tiamina. @By.homeo',
    objectives: [
      'Conocer la reacción irreversible del complejo PDH, sus tres subunidades enzimáticas y sus cinco coenzimas (TPP/B1, lipoato, CoA/B5, FAD/B2 y NAD⁺/B3).',
      'Explicar la regulación covalente por PDH quinasa y PDH fosfatasa, así como los efectos de insulina, Ca²⁺, acetil-CoA, NADH, ATP y ayuno.',
      'Comprender las consecuencias clínicas del déficit de PDH o tiamina y el fundamento metabólico de la dieta cetogénica.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-ciclo-acido-citrico',
    emoji: '🔋',
    title: 'CICLO ÁCIDO CITRICO',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'El ciclo del ácido cítrico ocurre en la matriz mitocondrial, tiene carácter anfibólico y constituye la vía final común de oxidación de carbohidratos, lípidos y proteínas, rindiendo 10 ATP por acetil-CoA y unos 20 ATP por glucosa. Acá se revisan sus enzimas reguladoras, la succinato deshidrogenasa como complejo II en la membrana interna, el control por ADP, Ca²⁺ y disponibilidad de NAD⁺ y FAD, las reacciones anapleróticas, las vitaminas clave y las alteraciones por inhibidores y mutaciones. @By.homeo',
    objectives: [
      'Calcular el balance de NADH, FADH2, GTP, CO2 y ATP del ciclo por acetil-CoA y por molécula de glucosa.',
      'Identificar las enzimas reguladoras (citrato sintasa, isocitrato deshidrogenasa y α-cetoglutarato deshidrogenasa) y la función dual de la succinato deshidrogenasa.',
      'Explicar el rol de las reacciones anapleróticas (piruvato carboxilasa), la exportación de citrato, los cofactores vitamínicos y los inhibidores fluoroacetato y malonato.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-cadena-respiratoria',
    emoji: '😪',
    title: 'CADENA RESPIRATÓRIA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'La cadena respiratoria se organiza en la membrana mitocondrial interna mediante los complejos I, II, III y IV junto a los transportadores móviles coenzima Q y citocromo c, culminando en la reducción del oxígeno a agua en el complejo IV. Este tema aborda el bombeo diferencial de protones que explica los 2,5 ATP del NADH frente a los 1,5 ATP del FADH2, el ciclo Q del complejo III, el control respiratorio por ADP y el efecto de inhibidores clásicos como rotenona, malonato, antimicina A, cianuro y CO. @By.homeo',
    objectives: [
      'Distinguir los complejos que bombean protones (I, III y IV) del complejo II y justificar el distinto rendimiento de NADH y FADH2.',
      'Explicar el papel del ciclo Q en el complejo III y la reducción final del oxígeno a agua en el complejo IV.',
      'Identificar los sitios de acción de rotenona, malonato, antimicina A, cianuro y CO, y las consecuencias metabólicas del bloqueo o la hipoxia.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-fosforilacao-oxidativa',
    emoji: '❎',
    title: 'FOSFORILAÇÃO OXIDATIVA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'La fosforilación oxidativa transforma la energía del gradiente de protones a través de una membrana interna impermeable en síntesis de ATP mediante el motor rotatorio de la ATP sintasa, tal como postula la teoría quimiosmótica de Mitchell. En este tema se integran la estructura Fo-F1, el rendimiento total de 32 o 30 ATP por glucosa frente a 2 en anaerobiosis, el control respiratorio por ADP, la diferencia entre inhibidores y desacoplantes y la vulnerabilidad de los tejidos de alta demanda. @By.homeo',
    objectives: [
      'Explicar la teoría quimiosmótica de Mitchell y el mecanismo rotatorio de las subunidades Fo y F1 de la ATP sintasa.',
      'Comparar el efecto sobre el consumo de O2 y el calor entre inhibidores (cianuro, oligomicina) y desacoplantes (DNP, UCP1).',
      'Relacionar el fallo de la fosforilación oxidativa con la acidosis láctica y el compromiso de cerebro, músculo, retina y corazón.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-eros-m-antioxidante',
    emoji: '🪫',
    title: "ERO's - M. ANTIOXIDANTE",
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    introduction:
      'Entre el 3 y el 5 % del oxígeno consumido a diario origina especies reactivas de oxígeno como superóxido, peróxido de hidrógeno e hidroxilo, capaces de dañar lípidos, ADN y proteínas por reacciones en cadena y mediante la reacción de Fenton. Acá se revisan las fuentes endógenas y exógenas, las defensas enzimáticas (SOD, catalasa, glutatión peroxidasa y reductasa) y dietarias, el riesgo prooxidante de megadosis y cuadros clínicos como isquemia-reperfusión, enfermedad granulomatosa crónica, déficit de G6PD y escorbuto. @By.homeo',
    objectives: [
      'Diferenciar los principales radicales libres y ERO, sus fuentes endógenas y exógenas y el mecanismo de la reacción de Fenton.',
      'Explicar las defensas antioxidantes enzimáticas (SOD, catalasa, glutatión peroxidasa con selenio y glutatión reductasa con NADPH) y nutricionales.',
      'Integrar la clínica del estrés oxidativo: isquemia-reperfusión, enfermedad granulomatosa crónica, déficit de G6PD, escorbuto y efectos paradójicos de megadosis.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-metabolismo-xenobioticos',
    emoji: '💊',
    title: 'METABOLISMO XENOBIOTICOS',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    introduction:
      'El metabolismo de xenobióticos transforma fármacos, contaminantes y carcinógenos principalmente en el hígado mediante reacciones de fase 1 catalizadas por citocromos P450, conjugaciones de fase 2 que aumentan la hidrosolubilidad y exportación por transportadores ABC de fase 3. Este tema analiza la activación de profármacos y procarcinógenos, el papel protector del glutatión frente a la toxicidad del paracetamol tratada con N-acetilcisteína, los inductores e inhibidores enzimáticos y la farmacogenética. @By.homeo',
    objectives: [
      'Distinguir las reacciones de fase 1 (citocromos P450), fase 2 (glucuronidación, sulfación, glutatión, acetilación y metilación) y fase 3 (transportadores ABC).',
      'Explicar la activación metabólica de profármacos (codeína) y procarcinógenos (benzopireno) y el rol del glutatión en la intoxicación por paracetamol.',
      'Reconocer la influencia clínica de inductores, inhibidores y polimorfismos farmacogenéticos (CYP2D6, CYP2C9, CYP2C19, NAT2, UGT1A1 y TPMT).',
    ],
  }),

  // ===================== 2° ERA =====================
  {
    kind: 'unit',
    id: 'bioq-era-02',
    emoji: '2️⃣',
    title: 'SEGUNDA ERA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'HARPER • 29ª ed. · 33 temas',
  },
  makeBioqTopic({
    id: 'bioq-01-metabolismo-hemo',
    emoji: '🤟',
    title: '01 - METABOLISMO HEMO',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'El grupo hemo está formado por protoporfirina IX y Fe²⁺ y se sintetiza mayoritariamente en la médula ósea en una ruta compartida entre mitocondria y citosol cuyo paso limitante es la ALAS dependiente de vitamina B6. En este tema se integran la regulación diferencial de ALAS1 y ALAS2, las porfirias y la inhibición por plomo, y el catabolismo del hemo en macrófagos esplénicos hacia bilirrubina indirecta, conjugación hepática por UGT1A1, secreción por MRP2 y formación intestinal de urobilinógenos. @By.homeo',
    objectives: [
      'Secuenciar la síntesis del hemo entre mitocondria y citosol y diferenciar la regulación de ALAS1 hepática y ALAS2 eritroide.',
      'Relacionar la acumulación de precursores ALA/PBG con crisis neuroviscerales, las porfirinas con fotosensibilidad y el plomo con ALA deshidratasa y ferroquelatasa.',
      'Describir el catabolismo del hemo hasta bilirrubina indirecta, conjugación por UGT1A1, secreción por MRP2 y destino intestinal.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-1-1-ictericia',
    emoji: '💛',
    title: '1.1 ICTERICIA',
    tag: 'PATOLOGÍAS',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'La hiperbilirrubinemia se define por una bilirrubina total superior a 1 mg/dL y la ictericia se vuelve visible desde 2 a 2,5 mg/dL, comenzando en las escleróticas, mientras la reacción de van den Bergh distingue la fracción directa de la indirecta. Este tema permite diferenciar las ictericias prehepática hemolítica con riesgo neonatal de kernicterus, hepática mixta con transaminasas elevadas, posthepática obstructiva con acolia, coluria y fosfatasa alcalina/GGT altas, y los trastornos hereditarios como Gilbert, Crigler-Najjar, Dubin-Johnson y Rotor. @By.homeo',
    objectives: [
      'Explicar el fundamento bioquímico de la reacción de van den Bergh para diferenciar bilirrubina directa e indirecta.',
      'Comparar el perfil de laboratorio y clínico de las ictericias prehepática, hepática y posthepática.',
      'Diferenciar los síndromes hereditarios de hiperbilirrubinemia indirecta (Gilbert y Crigler-Najjar) y directa (Dubin-Johnson y Rotor).',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-02-metabolismo-hierro',
    emoji: '⚙️',
    title: '0.2 METABOLISMO HIERO (Fe²+)',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'El organismo conserva 3 a 4 g de hierro sin una vía de excreción regulada, por lo que su homeostasis depende de la absorción duodenal regulada y del reciclaje diario de 20 a 25 mg por macrófagos a partir de eritrocitos senescentes. Acá se revisan la captación por DCytB y DMT1, el almacenamiento en ferritina y exportación por ferroportina hacia la transferrina, el control sistémico por hepcidina hepática, la regulación celular IRP/IRE y la clínica de ferropenia, anemia inflamatoria y hemocromatosis. @By.homeo',
    objectives: [
      'Describir la absorción duodenal del hierro hemo y no hemo (DCytB, DMT1, vitamina C, fitatos y calcio) y su paso a transferrina vía ferroportina.',
      'Explicar el papel de la hepcidina como freno sistémico y la regulación intracelular mediada por el sistema IRP/IRE.',
      'Diferenciar los perfiles bioquímicos de ferropenia, anemia inflamatoria y hemocromatosis (HFE).',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-carbohidratos-intro',
    emoji: '🍩',
    title: 'CARBOHIDRATOS (INTRODUCCIÓN)',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'Los carbohidratos cumplen funciones de combustible, reserva, estructura e identidad celular y se clasifican en monosacáridos, disacáridos, oligosacáridos y polisacáridos con estereoquímica específica que guía el reconocimiento enzimático. Este tema aborda la diferencia entre enlaces α digestibles y β de la fibra, la absorción intestinal exclusivamente como monosacáridos mediante SGLT1, GLUT5 y GLUT2, azúcares derivados, índice frente a carga glucémica y correlatos clínicos como intolerancia a la lactosa, grupos ABO y glucogenosis tipo I. @By.homeo',
    objectives: [
      'Clasificar los carbohidratos y reconocer aldosas, cetosas, piranosas, furanosas, anómeros α/β, epímeros y azúcares derivados.',
      'Explicar la digestión por amilasas y disacaridasas y la absorción intestinal vía SGLT1, GLUT5 y GLUT2.',
      'Distinguir índice glucémico de carga glucémica y relacionar el tema con intolerancia a la lactosa, grupos ABO y glucogenosis tipo I.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-03-sintese-secrecion-insulina',
    emoji: '🍪',
    title: '03 - SÍNTESE / SECRECIÓN INSULINA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'El manejo celular de la glucosa comienza con transportadores específicos como GLUT1, GLUT2, GLUT3, GLUT4, GLUT5 y SGLT1/SGLT2, y se coordina mediante la síntesis de insulina desde preproinsulina hasta insulina más péptido C equimolar. En este tema se recorren el mecanismo de secreción de la célula β dependiente de GLUT2, glucocinasa, ATP, canales K-ATP y Ca²⁺, los moduladores hormonales y farmacológicos, la señalización insulínica por receptor tirosina quinasa y PI3K-Akt, y la acción antagónica del glucagón en ayuno. @By.homeo',
    objectives: [
      'Diferenciar las propiedades y localización de GLUT1, GLUT2, GLUT3, GLUT4, GLUT5, SGLT1 y SGLT2.',
      'Secuenciar la síntesis de insulina con péptido C y su secreción acoplada al metabolismo de glucosa en la célula β.',
      'Contrastar los efectos de insulina (PI3K-Akt) frente al glucagón hepático (AMPc y PKA) y reconocer sus estimuladores e inhibidores.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-04-glucolise',
    emoji: '🍪',
    title: '04 - GLUCÓLISE',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'La glucólisis transcurre en el citosol de todas las células transformando glucosa en dos moléculas de piruvato con un saldo neto de 2 ATP y 2 NADH, o en lactato en anaerobiosis, antes de rendir cerca de 32 ATP por oxidación completa. Acá se analizan sus tres pasos irreversibles y regulados —hexocinasa o glucocinasa, PFK-1 como paso limitante y piruvato quinasa—, el desvío eritrocitario del 2,3-BPG, el papel de la PDH y patologías como la enfermedad de Tarui, la anemia por déficit de piruvato quinasa y la acidosis láctica. @By.homeo',
    objectives: [
      'Establecer el balance energético de la glucólisis aerobia, anaerobia y de la oxidación completa de la glucosa.',
      'Explicar la regulación de hexocinasa frente a glucocinasa, PFK-1 (AMP, ADP, fructosa-2,6-bisfosfato, ATP, citrato, H⁺) y piruvato quinasa.',
      'Integrar el desvío a 2,3-BPG en el eritrocito, la conexión irreversible vía PDH y los cuadros clínicos asociados.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-05-glucogeno-glucogenogenesis',
    emoji: '🍪',
    title: '05 - GLUCOGENO • GLUCOGENOGENESIS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'El glucógeno constituye la reserva rápida de glucosa del hígado para sostener la glucemia y del músculo para su propio trabajo al carecer de glucosa-6-fosfatasa, organizado en cadenas α-1,4 con ramificaciones α-1,6 sobre un núcleo de glucogenina. Este tema desarrolla la ruta sintética desde glucosa hasta UDP-glucosa y cadenas ramificadas con un costo de 1 ATP y 1 UTP, la regulación covalente y alostérica de la glucógeno sintasa por insulina, glucagón, adrenalina y G6P, y las glucogenosis tipos 0, I, III y IV. @By.homeo',
    objectives: [
      'Relacionar la estructura ramificada del glucógeno con su solubilidad, rapidez de movilización y distinta función hepática y muscular.',
      'Secuenciar las enzimas y el costo energético de la glucogenogénesis hasta la glucógeno sintasa y la enzima ramificante.',
      'Explicar la regulación de la glucógeno sintasa por PP1, GSK-3, PKA y G6P, e identificar las glucogenosis tipos 0, I, III y IV.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-06-gluconeogenesis',
    emoji: '🍪',
    title: '06 - GLUCONEOGÉNESIS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'La gluconeogénesis fabrica glucosa en hígado y riñón durante el ayuno bajo el control de glucagón y cortisol a partir de lactato, alanina, aminoácidos glucogénicos, glicerol y propionato, pero nunca de forma neta desde acetil-CoA de ácidos grasos pares. Este tema repasa los tres rodeos irreversibles con sus cuatro enzimas clave —piruvato carboxilasa, PEPCK, fructosa-1,6-bisfosfatasa y glucosa-6-fosfatasa—, el costo energético sostenido por la oxidación de ácidos grasos, el interruptor de la fructosa-2,6-bisfosfato y correlatos como von Gierke, alcohol en ayuno y diabetes. @By.homeo',
    objectives: [
      'Identificar los precursores gluconeogénicos y justificar por qué el acetil-CoA de ácidos grasos pares no genera glucosa neta.',
      'Describir los tres rodeos enzimáticos (PC, PEPCK, FBPasa-1 y G6Pasa), sus cofactores y su costo de 4 ATP, 2 GTP y 2 NADH.',
      'Explicar el control recíproco por fructosa-2,6-bisfosfato y relacionar la vía con enfermedad de von Gierke, hipoglucemia alcohólica y diabetes.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-07-glucogenolisis',
    emoji: '🍪',
    title: '07 - GLUCOGENÓLISIS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La glucogenólisis degrada el glucógeno citosólico en hígado y músculo durante el ayuno corto y el ejercicio mediante una vía distinta a la inversa de la síntesis, encabezada por la glucógeno fosforilasa dependiente de vitamina B6 y la enzima desramificante. Acá se explican el destino distinto de la glucosa-6-fosfato en hígado y músculo, la cascada covalente por AMPc, PKA y fosforilasa quinasa frente a la PP1 insulínica, la regulación alostérica por AMP, Ca²⁺ y glucosa, y las glucogenosis de McArdle, von Gierke, Cori y Pompe. @By.homeo',
    objectives: [
      'Describir la acción coordinada de glucógeno fosforilasa, enzima desramificante, fosfoglucomutasa y glucosa-6-fosfatasa hepática.',
      'Explicar la regulación covalente (glucagón, adrenalina, PKA, inhibidor-1, PP1) y alostérica (AMP, Ca²⁺, ATP, G6P y glucosa).',
      'Diferenciar el balance energético muscular y las glucogenosis tipos I, II, III y V.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-08-pentosas-fru-gal',
    emoji: '🍪',
    title: '08 - PENTOSAS • METABOLI → FRU/GAL',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'La vía citosólica de las pentosas no produce ATP neto, pero genera NADPH para síntesis reductora y defensa antioxidante y ribosa-5-fosfato para nucleótidos, con la G6PD como enzima limitante esencial para proteger al eritrocito frente a la hemólisis con cuerpos de Heinz. El tema integra además el metabolismo hepático de la fructosa que saltea la PFK-1 y el metabolismo de la galactosa vía GALT, diferenciando fructosuria esencial, intolerancia hereditaria a la fructosa, galactosemia clásica e intolerancia a la lactosa. @By.homeo',
    objectives: [
      'Diferenciar la fase oxidativa irreversible (G6PD, NADPH) de la fase no oxidativa reversible (transcetolasa con B1 y transaldolasa).',
      'Explicar por qué el déficit ligado al X de G6PD produce hemólisis oxidativa con cuerpos de Heinz en el eritrocito.',
      'Distinguir las vías y defectos enzimáticos de fructosa (fructoquinasa, aldolasa B) y galactosa (GALT) frente a la intolerancia a la lactosa.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-09-integracion-carbohidratos',
    emoji: '🍪',
    title: '09 - INTEGRACIÓN',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    introduction:
      'La integración del metabolismo glucídico contrapone el estado posprandial anabólico dirigido por insulina frente al ayuno catabólico comandado por glucagón, con la glucosa-6-fosfato en el cruce central de todas las vías. En este tema se resumen las enzimas marcapaso y los interruptores recíprocos entre vías opuestas, la división del trabajo entre hígado, músculo, tejido adiposo, cerebro y eritrocitos, los ciclos de Cori y glucosa-alanina, el ahorro proteico por cetonas en inanición y la desintegración metabólica de la diabetes. @By.homeo',
    objectives: [
      'Integrar el predominio de vías y enzimas marcapaso (PFK-1, PEPCK, FBPasa-1, glucógeno sintasa, fosforilasa y G6PD) en estado posprandial y ayuno.',
      'Explicar los interruptores recíprocos (fructosa-2,6-bisfosfato, AMPc/PKA/PP1 y acetil-CoA) y la función central de la G6P.',
      'Relacionar la cooperación entre órganos mediante los ciclos de Cori y glucosa-alanina con la inanición y la diabetes.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-01-lipidios-metabolismo',
    emoji: '🍕',
    title: '01 - LÍPIDIOS • METABOLISMO LIPÍDICO',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 2,
    introduction:
      'Los lípidos son moléculas hidrofóbicas solubles en solventes orgánicos cuyo metabolismo resuelve el desafío de transportarlos en medio acuoso, abarcando lípidos simples, complejos y precursores o derivados como el colesterol y los cuerpos cetónicos. Este tema presenta la reserva energética de 9 kcal/g en TAG, las diferencias estructurales entre ácidos grasos saturados, insaturados cis, trans y esenciales, el mapa general desde la digestión hasta el anabolismo y el control central por acetil-CoA y la relación insulina/glucagón. @By.homeo',
    objectives: [
      'Clasificar los lípidos según Harper y relacionar TAG, fosfolípidos y colesterol con sus funciones biológicas.',
      'Diferenciar ácidos grasos saturados, cis, trans y esenciales (linoleico ω6, α-linolénico ω3 y araquidónico para eicosanoides).',
      'Ubicar en el mapa lipídico las enzimas clave: lipasa pancreática, ATGL/HSL, CPT-I, acetil-CoA carboxilasa, DGAT y HMG-CoA reductasa.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-02-metabolismo-lipoproteinas',
    emoji: '🍕',
    title: '02 - METABOLISMO LIPOPROTEÍNAS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'Las lipoproteínas organizan un núcleo hidrofóbico de TAG y ésteres de colesterol rodeado por una monocapa anfipática con apolipoproteínas, variando inversamente en tamaño y densidad desde los quilomicrones hasta las HDL mientras los ácidos grasos libres viajan unidos a albúmina. Acá se ordenan el papel de cada apolipoproteína clave (B-48, B-100, C-II, C-III, A-I y E), las enzimas remodeladoras LPL, lipasa hepática, LCAT, CETP, ACAT y MTP, y las dislipidemias originadas por cada defecto molecular. @By.homeo',
    objectives: [
      'Comparar composición, tamaño, densidad y función de quilomicrones, VLDL, IDL, LDL y HDL.',
      'Identificar las funciones de apo B-48, B-100, C-II, C-III, A-I y E, y de las enzimas LPL, lipasa hepática, LCAT, CETP, ACAT y MTP.',
      'Asociar defectos en LPL/apo C-II, receptor de LDL, apo E, MTP, LCAT y ABCA1 con sus cuadros clínicos.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-03-quilomicrones',
    emoji: '🍕',
    title: '03 - QUILOMICRONES',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'El quilomicrón es la lipoproteína más grande y menos densa, ensamblada con apo B-48 en el enterocito para transportar TAG de la dieta y vitaminas liposolubles a través de la linfa. En este tema se siguen la digestión por lipasa pancreática y colipasa estimulada por CCK, la absorción en micelas mixtas y vía NPC1L1, la reesterificación con MGAT, DGAT, ACAT y MTP, la descarga de TAG por LPL activada por apo C-II y la captación hepática de remanentes por apo E, junto a patologías como pancreatitis tipo I, abetalipoproteinemia y esteatorrea. @By.homeo',
    objectives: [
      'Secuenciar la digestión lipídica, absorción en micelas (NPC1L1) y ensamblaje enterocitario del quilomicrón con MTP y apo B-48.',
      'Explicar la maduración linfática/plasmática con apo C-II y E, la acción de la LPL y el aclaramiento hepático de remanentes vía LRP y receptor de LDL.',
      'Reconocer las manifestaciones de los déficits de LPL/apo C-II, apo E2, MTP y de la insuficiencia pancreática o biliar.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-04-vldl-idl-ldl-aterosclerose',
    emoji: '🍕',
    title: '04 - VLDL • IDL • LDL • ATEROSCLEROSE',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La cascada VLDL-IDL-LDL comienza cuando el hígado exporta TAG en VLDL con apo B-100 para evitar el hígado graso, descarga TAG por LPL hacia IDL y culmina por acción de la lipasa hepática en LDL encargadas de entregar colesterol a través de su receptor regulado por SREBP. Este tema conecta el control intracelular de HMG-CoA reductasa, receptor de LDL y ACAT con la retención y oxidación subendotelial de partículas con apo B que inician la placa aterosclerótica, su ruptura trombótica y las dislipidemias asociadas. @By.homeo',
    objectives: [
      'Trazar la conversión secuencial de VLDL naciente a VLDL madura, IDL y LDL mediante LPL, apo C-II/C-III/E y lipasa hepática.',
      'Explicar la captación de LDL y la regulación intracelular coordinada de SREBP, HMG-CoA reductasa, receptor de LDL y ACAT.',
      'Describir la patogenia de la aterosclerosis y las dislipidemias por receptor de LDL, apo E2, VLDL elevada y lipoproteína(a).',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-05-hdl',
    emoji: '🍕',
    title: '05 - HDL',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 2,
    introduction:
      'La HDL nace en hígado e intestino como un disco con apo A-I que ejecuta el transporte inverso de colesterol desde los tejidos hacia el hígado para eliminarlo en bilis y ácidos biliares, además de servir como reservorio de apo C y apo E para quilomicrones y VLDL. Acá se revisan la carga de colesterol por ABCA1, ABCG1 y SR-B1, la maduración de HDL discoidal a HDL3 y HDL2 por LCAT, el intercambio por CETP, el riesgo cardiovascular del HDL bajo y patologías como Tangier y los déficits de LCAT y apo A-I. @By.homeo',
    objectives: [
      'Secuenciar el transporte inverso de colesterol desde preβ-HDL discoidal hasta HDL3 y HDL2 mediante ABCA1, ABCG1, LCAT y SR-B1.',
      'Explicar la interacción de CETP y lipasa hepática y el rol de la HDL como depósito de apo C-II, C-III y E.',
      'Interpretar los umbrales de riesgo del HDL bajo y los defectos moleculares de Tangier, LCAT y apo A-I.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-06-integracion-lipoproteinas',
    emoji: '🍕',
    title: '06 - INTEGRACIÓN',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'Las dos grandes entradas de lípidos al plasma —quilomicrones de la dieta con apo B-48 y VLDL hepáticas con apo B-100— convergen en la descarga por LPL activada por apo C-II, mientras IDL, LDL y HDL completan el reparto y retorno del colesterol. En este tema se integran además el acetil-CoA como encrucijada metabólica, el freno del malonil-CoA sobre CPT-I, el contraste hormonal entre insulina alta y baja, los saldos de referencia del palmitato y las consecuencias clínicas cuando esta coordinación falla. @By.homeo',
    objectives: [
      'Integrar el tránsito conjunto de quilomicrones, VLDL, IDL, LDL y HDL y el préstamo de apolipoproteínas C y E.',
      'Relacionar el acetil-CoA y el malonil-CoA con la coordinación entre lipogénesis, β-oxidación, cetogénesis y colesterogénesis.',
      'Vincular las fallas de integración con cetoacidosis, síndrome metabólico con hígado graso, hipercolesterolemia familiar e hipertrigliceridemia con pancreatitis.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-07-sintesis-tag',
    emoji: '🍕',
    title: '07 - SÍNTESIS DE TAG',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La síntesis de triacilgliceroles es un proceso de esterificación en el retículo endoplasmático liso de hígado, tejido adiposo e intestino que une ácidos grasos activados a un esqueleto de glicerol para almacenar energía densa a 9 kcal/g casi sin agua. Este tema diferencia el origen del glicerol 3-fosfato en hígado y adipocito, la activación a acil-CoA, la vía del ácido fosfatídico con DGAT como paso limitante frente a la vía intestinal del monoacilglicerol, el equilibrio lipólisis-reesterificación y el desarrollo de hígado graso. @By.homeo',
    objectives: [
      'Explicar el distinto origen del glicerol 3-fosfato en hígado (glicerol cinasa) y tejido adiposo (glucólisis y gliceroneogénesis).',
      'Secuenciar la activación a acil-CoA y la vía del ácido fosfatídico (GPAT, AGPAT, fosfatidato fosfohidrolasa y DGAT) frente a la vía intestinal (MGAT/DGAT).',
      'Relacionar la acumulación hepática de TAG con resistencia a la insulina, etanol y deficiencia de colina.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-08-lipogenese',
    emoji: '🍔',
    title: '08 - LIPOGÊNESE',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La lipogénesis sintetiza ácidos grasos de novo en el citosol de hígado y tejido adiposo cuando abundan carbohidratos e insulina, exportando acetil-CoA mitocondrial como citrato y liberándola mediante la ATP-citrato liasa. Acá se estudian la acetil-CoA carboxilasa dependiente de biotina que produce malonil-CoA e inhibe CPT-I, la síntesis de palmitato por la ácido graso sintasa con 8 acetil-CoA, 7 ATP y 14 NADPH, las fuentes de NADPH, la elongación y desaturación en el retículo endoplasmático y su vínculo con hígado graso e hipertrigliceridemia. @By.homeo',
    objectives: [
      'Explicar el transporte de acetil-CoA como citrato, la acción de ATP-citrato liasa y el origen citosólico del NADPH.',
      'Detallar la regulación alostérica y covalente de la acetil-CoA carboxilasa y el balance de síntesis de palmitato (16:0).',
      'Justificar la esencialidad de linoleico y α-linolénico y el impacto clínico de la lipogénesis crónicamente hiperactiva.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-09-lipolisis',
    emoji: '🍔',
    title: '09 - LIPOLISIS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La lipólisis hidroliza los triacilgliceroles del adipocito en tres ácidos grasos libres y un glicerol para movilizar combustible sin generar ATP directamente, mediante la secuencia ordenada de ATGL, lipasa sensible a hormona y MAG lipasa. En este tema se explica la activación por glucagón y adrenalina vía AMPc y PKA sobre perilipina y LHS frente al potente freno insulínico, el transporte de ácidos grasos con albúmina y del glicerol al hígado, el ciclo lipólisis-reesterificación y su papel inicial en la cetoacidosis diabética. @By.homeo',
    objectives: [
      'Ordenar la hidrólisis secuencial catalizada por ATGL, lipasa sensible a hormona (LHS) y MAG lipasa.',
      'Describir el control hormonal por glucagón, adrenalina (AMPc, PKA, perilipina) e insulina sobre la movilización lipídica.',
      'Diferenciar el destino metabólico de los ácidos grasos libres y del glicerol, y explicar el inicio de la cetoacidosis diabética.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-10-beta-oxidacion',
    emoji: '🍔',
    title: '10 - β-OXIDACIÓN',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'La β-oxidación transcurre en la matriz mitocondrial acortando los ácidos grasos de dos en dos carbonos para liberar acetil-CoA, tras su activación previa a acil-CoA y el ingreso mediado por el sistema de la carnitina cuya puerta reguladora CPT-I es inhibida por malonil-CoA. Este tema desarrolla las cuatro reacciones de cada vuelta, el rendimiento neto de 106 ATP para el palmitato, el destino glucogénico de los ácidos grasos de cadena impar, el inicio peroxisomal de cadenas muy largas y la hipoglucemia hipocetósica por defectos de la vía. @By.homeo',
    objectives: [
      'Describir la activación a acil-CoA, el sistema de la carnitina (CPT-I, translocasa y CPT-II) y su inhibición por malonil-CoA.',
      'Secuenciar cada vuelta de β-oxidación (oxidación, hidratación, oxidación y tiolisis) y calcular el saldo neto de 106 ATP del palmitato.',
      'Diferenciar el manejo de cadenas impares (propionil-CoA a succinil-CoA) y muy largas (peroxisomas) y reconocer la hipoglucemia hipocetósica.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-11-cetogenese',
    emoji: '🍔',
    title: '11 - CETOGENESE',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'La cetogénesis tiene lugar en la mitocondria hepática y transforma el exceso de acetil-CoA derivado de la β-oxidación en acetoacetato, β-hidroxibutirato y acetona mediante tiolasa, HMG-CoA sintasa mitocondrial como paso limitante, HMG-CoA liasa y β-hidroxibutirato deshidrogenasa. Acá se explican la regulación en tres niveles bajo una relación insulina/glucagón baja, el predominio de β-hidroxibutirato con NADH/NAD+ alto, el aliento afrutado de la acetona, la frontera entre cetosis y cetoacidosis y por qué el hígado exporta cetonas al carecer de tioforasa. @By.homeo',
    objectives: [
      'Secuenciar las enzimas de la cetogénesis mitocondrial hepática destacando la HMG-CoA sintasa como paso limitante.',
      'Analizar los tres puntos de control: lipólisis, eje CPT-I/malonil-CoA y disponibilidad de oxalacetato.',
      'Explicar por qué el hígado produce pero no utiliza cuerpos cetónicos y el papel de la insulina entre cetosis fisiológica y cetoacidosis.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-12-cetolise',
    emoji: '🍔',
    title: '12 - CETOLISE',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La cetólisis oxida los cuerpos cetónicos en la mitocondria de tejidos extrahepáticos como músculo, corazón, riñón y cerebro en ayuno prolongado, a diferencia del hígado que carece de tioforasa. En este tema se detallan sus tres pasos enzimáticos —β-hidroxibutirato deshidrogenasa, tioforasa con succinil-CoA y tiolasa—, los rendimientos netos de 21,5 ATP para β-hidroxibutirato y 19 ATP para acetoacetato, la regulación por oferta con saturación cerca de 12 mmol/L y el contraste clínico entre defectos de cetólisis y de cetogénesis. @By.homeo',
    objectives: [
      'Describir los tres pasos de la cetólisis extrahepática y el rol esencial de la tioforasa activando acetoacetato con succinil-CoA.',
      'Comparar el rendimiento energético neto del β-hidroxibutirato (21,5 ATP) y del acetoacetato (19 ATP).',
      'Diferenciar los defectos de cetólisis (cetoacidosis normoglucémica) de los defectos de cetogénesis (hipoglucemia hipocetósica).',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-13-metabolismo-colesterol',
    emoji: '🍔',
    title: '13 - METABOLISMO DE COLESTEROL',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'El colesterol proviene tanto de la dieta como de una síntesis endógena cercana a 700 mg/día en la que todos sus carbonos derivan de la acetil-CoA citosólica hasta formar mevalonato, isoprenoides, escualeno, lanosterol y colesterol. Este tema aborda la HMG-CoA reductasa como paso limitante regulado por insulina, hormona tiroidea, glucagón, SREBP y estatinas, la coordinación intracelular entre síntesis, receptores LDL, ACAT y salida a HDL, la acción de LCAT y CETP, y la eliminación exclusiva como ácidos biliares vía 7α-hidroxilasa y colesterol fecal. @By.homeo',
    objectives: [
      'Recorrer las etapas de la colesterogénesis y explicar la regulación hormonal, por SREBP y farmacológica (estatinas) de la HMG-CoA reductasa.',
      'Diferenciar los sitios de acción de ACAT, LCAT y CETP en la esterificación y transporte del colesterol.',
      'Explicar por qué el anillo esteroide no se degrada y cómo se elimina mediante ácidos biliares (7α-hidroxilasa) y circulación enterohepática.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-14-integracion-lipidica',
    emoji: '⚡',
    title: '14 - INTEGRACIÓN LIPIDICA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'La integración lipídica funciona como un interruptor metabólico comandado por la relación insulina/glucagón que decide entre almacenar triacilgliceroles cuando sobra energía o movilizarlos y oxidarlos durante el ayuno o el estrés. Acá se enlazan el transporte de lípidos por quilomicrones, VLDL, IDL, LDL y HDL, el bloqueo recíproco de CPT-I por malonil-CoA que impide fabricar y quemar grasa al mismo tiempo, la cetogénesis hepática en ayuno y las funciones del colesterol junto al riesgo aterogénico de su exceso en LDL. @By.homeo',
    objectives: [
      'Sintetizar la transición entre estado anabólico (insulina, lipogénesis, síntesis de TAG, malonil-CoA) y catabólico (glucagón, catecolaminas, lipólisis, β-oxidación y cetogénesis).',
      'Conectar el rol de quilomicrones, LPL/apo C-II, apo E, VLDL-IDL-LDL y el transporte reverso protector de la HDL.',
      'Integrar las funciones fisiológicas del colesterol con el riesgo aterogénico del exceso de LDL.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-00-metabolismo-etanol',
    emoji: '🍺',
    title: '00 - METABOLISMO DO ETANOL',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'El etanol no se almacena y se oxida principalmente en el hígado con cinética casi de orden cero a través de la alcohol deshidrogenasa citosólica y la ALDH2 mitocondrial, generando acetato y dos moléculas de NADH, además de la vía microsomal inducible MEOS/CYP2E1. Este tema explica la toxicidad del acetaldehído en el déficit de ALDH2 o bajo disulfiram, el estrés oxidativo crónico y cómo el exceso de NADH/NAD+ desencadena hígado graso reversible, hipoglucemia en ayuno, hiperlactacidemia y gota. @By.homeo',
    objectives: [
      'Comparar la vía principal ADH/ALDH2 con la vía microsomal inducible MEOS/CYP2E1 y su rol en la tolerancia y el estrés oxidativo.',
      'Explicar la toxicidad del acetaldehído en defectos de ALDH2 y tras la administración de disulfiram.',
      'Relacionar la elevada relación NADH/NAD+ con esteatosis alcohólica, hipoglucemia en ayuno, hiperlactacidemia, gota y progresión a cirrosis.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-01-metabolismo-aa',
    emoji: '💚',
    title: '01 - METABOLISMO DE A.A',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'Los aminoácidos no se almacenan sino que integran un fondo común en recambio continuo alimentado por dieta, síntesis y proteólisis, distinguiéndose nueve esenciales nutricionales y dos condicionales. En este tema se siguen la transaminación dependiente de vitamina B6 y la desaminación por glutamato deshidrogenasa, el transporte seguro de nitrógeno como alanina y glutamina hacia la urea hepática, el destino glucogénico o cetogénico de los esqueletos carbonados, la síntesis de derivados clave y cuadros como hiperamonemia, fenilcetonuria, jarabe de arce y kwashiorkor. @By.homeo',
    objectives: [
      'Identificar los aminoácidos esenciales y condicionales, así como los destinos glucogénicos, cetogénicos puros (leucina y lisina) y mixtos.',
      'Explicar la transferencia de nitrógeno por transaminación (B6), glutamato deshidrogenasa, alanina, glutamina y síntesis hepática de urea.',
      'Reconocer los derivados especializados de aminoácidos, el control por insulina, glucagón y cortisol, y los principales correlatos clínicos.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-02-ciclo-alanina',
    emoji: '💚',
    title: '02 CICLO ALANINA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'El ciclo glucosa-alanina conecta el músculo con el hígado en ayuno, ejercicio prolongado y estados catabólicos para transportar nitrógeno de forma segura y devolver glucosa a la circulación. Acá se revisan la transaminación muscular de piruvato y glutamato a alanina por la ALT dependiente de vitamina B6, su conversión hepática en glucosa por gluconeogénesis y en urea, el costo de 4 enlaces de alta energía cubierto por la oxidación hepática de ácidos grasos, su diferencia frente al ciclo de Cori y el papel complementario de la glutamina. @By.homeo',
    objectives: [
      'Secuenciar las reacciones musculares y hepáticas del ciclo glucosa-alanina catalizadas por la ALT (vitamina B6).',
      'Diferenciar el ciclo glucosa-alanina del ciclo de Cori y señalar el papel paralelo de la glutamina hacia intestino y riñón.',
      'Explicar el control hormonal por glucagón, cortisol e insulina y el costo energético asumido por el hígado.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-03-ciclo-da-urea',
    emoji: '💚',
    title: '03 • CICLO DA UREA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'El ciclo de la urea ocurre exclusivamente en el hígado repartido entre mitocondria y citosol para eliminar el amoníaco tóxico incorporando nitrógenos del NH₄⁺ y del aspartato junto al carbono del bicarbonato, con un costo de 4 enlaces fosfato de alta energía y liberación de fumarato hacia el ciclo de Krebs. Este tema ordena sus cinco enzimas desde la CPS I activada por N-acetilglutamato hasta la arginasa, explica el daño cerebral de la hiperamonemia por glutamina y edema astrocitario y distingue sus errores congénitos clave. @By.homeo',
    objectives: [
      'Ordenar las cinco enzimas del ciclo de la urea entre mitocondria (CPS I y OTC) y citosol (argininosuccinato sintetasa, liasa y arginasa).',
      'Explicar la activación alostérica de CPS I por N-acetilglutamato, el costo energético y la conexión con el ciclo de Krebs vía fumarato.',
      'Diferenciar la deficiencia de OTC, CPS I/NAGS, citrulinemia, aciduria argininosuccínica e hiperargininemia, y el mecanismo de toxicidad cerebral del amonio.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-03-nucleotidos',
    emoji: '💜',
    title: '03 • NUCLEÓTIDOS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'Los nucleótidos combinan una base púrica o pirimidínica, una pentosa y fosfato, y trascienden la estructura del ADN y ARN al sostener el metabolismo energético, la señalización por cAMP y cGMP, la activación de azúcares y lípidos y coenzimas como NAD, FAD y CoA. Este tema muestra por qué no son esenciales en la dieta y compara la síntesis coordinada de purinas sobre el PRPP hasta IMP con la síntesis de pirimidinas mediante carbamoil fosfato sintasa II citosólica hasta UMP. @By.homeo',
    objectives: [
      'Diferenciar nucleótidos de nucleósidos y enumerar sus funciones energéticas, señalizadoras, coenzimáticas y de activación metabólica.',
      'Comparar la síntesis de novo de purinas (donadores, PRPP, PRPP glutamil amidotransferasa, IMP -> AMP/GMP) y de pirimidinas (CPS II citosólica, UMP).',
      'Explicar el control coordinado mol por mol de ambas vías con el PRPP como precursor común.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-04-purinas-y-pirimidinas',
    emoji: '💜',
    title: '04 • METABOL. DE PURINAS Y PIRIMIDINAS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'El equilibrio de purinas y pirimidinas combina la síntesis de novo con vías de recuperación catalizadas por APRT y HGPRT que ahorran energía y frenan la producción nueva. Acá se contrastan el catabolismo humano de purinas hasta ácido úrico vía xantina oxidasa —responsable de la gota tratada con alopurinol— con los productos hidrosolubles de las pirimidinas, y se integran síndromes clave como Lesch-Nyhan, deficiencia de ADA, von Gierke y el mecanismo de acción de los antimetabolitos. @By.homeo',
    objectives: [
      'Explicar las vías de recuperación mediadas por APRT y HGPRT y su impacto energético y regulador.',
      'Secuenciar el catabolismo de purinas hasta ácido úrico (xantina oxidasa) frente a los metabolitos hidrosolubles de pirimidinas.',
      'Relacionar la vía con gota y alopurinol, síndrome de Lesch-Nyhan, deficiencia de ADA, von Gierke y fármacos antimetabolitos.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-05-nutricion',
    emoji: '🍜',
    title: '05 • NUTRICIÓN',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 3,
    introduction:
      'La nutrición clínica integra la digestión y absorción de macronutrientes con el balance energético y de nitrógeno, donde carbohidratos y proteínas aportan 4 kcal/g, lípidos 9 kcal/g y etanol 7 kcal/g. Este tema diferencia marasmo de kwashiorkor, repasa las deficiencias clásicas de vitaminas liposolubles e hidrosolubles, aborda el control del apetito por ghrelina, CCK, PYY, GLP-1, leptina, insulina y las neuronas NPY/AgRP y POMC/CART del núcleo arcuato, y explica la termogénesis desacoplada por UCP1 frente a la toxicidad del DNP. @By.homeo',
    objectives: [
      'Integrar los componentes del gasto energético, el valor calórico de nutrientes, el balance de nitrógeno y el contraste entre marasmo y kwashiorkor.',
      'Asociar cada vitamina liposoluble (A, D, E, K) e hidrosoluble (complejo B y C) con su síndrome carencial clásico.',
      'Explicar el control neuroendocrino del apetito a corto y largo plazo y el desacoplamiento mitocondrial de UCP1 frente al DNP.',
    ],
  }),
  makeBioqTopic({
    id: 'bioq-06-sindrome-metabolica',
    emoji: '🍜',
    title: '06 • SÍNDROME METABÓLICA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    introduction:
      'El síndrome metabólico se diagnostica con tres o más criterios entre cintura elevada, triglicéridos de 150 mg/dL o más, HDL bajo, presión de 130/85 mmHg o más y glucemia en ayunas de 100 mg/dL o más, originado en un balance energético positivo con grasa visceral inflamada y grasa ectópica. En este tema se analiza la resistencia a la insulina por bloqueo de PI3K/AKT que conduce a hiperinsulinemia y diabetes tipo 2, la dislipidemia aterogénica, sus comorbilidades asociadas y el manejo basado en pérdida de peso, actividad física y fármacos específicos. @By.homeo',
    objectives: [
      'Enumerar los cinco criterios diagnósticos del síndrome metabólico y su raíz fisiopatológica en la grasa visceral y ectópica.',
      'Explicar cómo los ácidos grasos libres y la inflamación bloquean la vía PI3K/AKT y generan hiperinsulinemia, diabetes tipo 2 y dislipidemia aterogénica.',
      'Reconocer las comorbilidades asociadas y los pilares terapéuticos no farmacológicos y farmacológicos.',
    ],
  }),
];
