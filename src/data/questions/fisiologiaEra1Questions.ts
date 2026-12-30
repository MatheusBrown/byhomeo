import type { FacultyQuestion } from './facultyBank';

export const FISIOLOGIA_REPASO_1ERA_QUESTIONS: FacultyQuestion[] = [
  // REPASO 01 — 1 ERA (Q1–Q35)
  {
    id: 'fis-r1-q001',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q001',
      question:
        'Un ventrículo izquierdo tiene un volumen diastólico final de 130 ml y un volumen sistólico final de 50 ml. Su volumen sistólico es:',
      options: ['50 ml', '70 ml', '80 ml', '180 ml'],
      correctIndex: 2,
      explanation:
        'El volumen sistólico es la diferencia entre el volumen diastólico final y el sistólico final: 130 - 50 = 80 ml.',
      conceptRef: 'Volumen sistólico',
    },
  },
  {
    id: 'fis-r1-q002',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q002',
      question: 'La precarga ventricular se define mejor como:',
      options: [
        'El grado de estiramiento de las fibras ventriculares al final de la diástole',
        'La resistencia que vence el ventrículo para eyectar la sangre',
        'La frecuencia de descarga del nodo sinoauricular',
        'La presión en la aorta durante la sístole',
      ],
      correctIndex: 0,
      explanation:
        'La precarga es el estiramiento miocárdico al final de la diástole, determinado por el volumen de llenado ventricular.',
      conceptRef: 'Precarga ventricular',
    },
  },
  {
    id: 'fis-r1-q003',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q003',
      question:
        'Un paciente con hipertensión arterial grave y no controlada presenta, de forma aguda, el siguiente cambio en la eyección ventricular:',
      options: [
        'Aumento del volumen sistólico por menor poscarga',
        'Disminución de la precarga por vasodilatación',
        'Aumento de la fracción de eyección sin cambios de presión',
        'Disminución del volumen sistólico por aumento de la poscarga',
      ],
      correctIndex: 3,
      explanation:
        'La presión arterial alta eleva la poscarga, la resistencia que el ventrículo debe vencer, y tiende a reducir el volumen eyectado.',
      conceptRef: 'Poscarga y eyección ventricular',
    },
  },
  {
    id: 'fis-r1-q004',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q004',
      question:
        'Según la ley de Frank-Starling, un mayor llenado ventricular produce una contracción más fuerte porque:',
      options: [
        'Disminuye la sensibilidad de la troponina al calcio',
        'El estiramiento de las fibras optimiza la interacción actina-miosina',
        'Se bloquean los canales lentos de calcio tipo L',
        'Aumenta la frecuencia del nodo sinoauricular',
      ],
      correctIndex: 1,
      explanation:
        'El mayor estiramiento diastólico coloca los filamentos en una longitud más favorable y aumenta la fuerza de contracción.',
      conceptRef: 'Ley de Frank-Starling',
    },
  },
  {
    id: 'fis-r1-q005',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q005',
      question:
        'La función principal del factor XIII activado en la coagulación es:',
      options: [
        'Convertir el fibrinógeno en fibrina',
        'Activar el factor X en el complejo tenasa',
        'Entrecruzar las hebras de fibrina y estabilizar el coágulo',
        'Iniciar la vía extrínseca junto al factor tisular',
      ],
      correctIndex: 2,
      explanation:
        'El factor XIIIa forma enlaces covalentes entre hebras de fibrina, haciendo el coágulo firme y resistente a la degradación.',
      conceptRef: 'Factor XIII y estabilización de fibrina',
    },
  },
  {
    id: 'fis-r1-q006',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q006',
      question:
        'Un niño forma un coágulo inicial tras una herida, pero presenta hemorragias tardías y mala cicatrización, con tiempo de protrombina y TTPa normales. El defecto más probable es:',
      options: [
        'Déficit del factor VIII',
        'Déficit del factor VII',
        'Déficit de plaquetas',
        'Déficit del factor XIII',
      ],
      correctIndex: 3,
      explanation:
        'Sin factor XIII la fibrina no se estabiliza y el coágulo se desintegra, mientras que el TP y el TTPa suelen ser normales.',
      conceptRef: 'Déficit del factor XIII',
    },
  },
  {
    id: 'fis-r1-q007',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q007',
      question:
        'El complejo tenasa intrínseco, formado por los factores IXa y VIIIa junto a fosfolípidos y calcio, tiene como función:',
      options: [
        'Activar el factor X a Xa',
        'Convertir la protrombina en trombina directamente',
        'Entrecruzar la fibrina',
        'Degradar el coágulo de fibrina',
      ],
      correctIndex: 0,
      explanation:
        'La tenasa intrínseca activa el factor X, paso clave hacia la formación de trombina y fibrina.',
      conceptRef: 'Complejo tenasa intrínseco',
    },
  },
  {
    id: 'fis-r1-q008',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q008',
      question:
        'Un niño varón con hemartrosis repetidas y hematomas profundos, con herencia ligada al cromosoma X, presenta con mayor probabilidad:',
      options: [
        'Déficit del factor XIII',
        'Déficit del factor VIII, hemofilia A',
        'Exceso de factor von Willebrand',
        'Déficit de vitamina B12',
      ],
      correctIndex: 1,
      explanation:
        'La hemofilia A se debe al déficit del factor VIII, es ligada al X y causa sangrados profundos y articulares.',
      conceptRef: 'Hemofilia A',
    },
  },
  {
    id: 'fis-r1-q009',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q009',
      question:
        'En la vía intrínseca, el factor XII activado por contacto con superficies cargadas negativamente activa directamente a:',
      options: [
        'El factor VII',
        'El factor X',
        'El factor XI',
        'El fibrinógeno',
      ],
      correctIndex: 2,
      explanation:
        'La secuencia intrínseca es XIIa, luego XIa, después IXa, que con VIIIa forma la tenasa que activa el factor X.',
      conceptRef: 'Vía intrínseca de la coagulación',
    },
  },
  {
    id: 'fis-r1-q010',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q010',
      question:
        'Cuando el nodo sinoauricular falla o se bloquea y otro grupo de células excitables asume el ritmo a menor frecuencia, se habla de:',
      options: [
        'Contracción isovolumétrica',
        'Bloqueo auriculoventricular completo',
        'Ritmo sinusal normal',
        'Marcapasos ectópico',
      ],
      correctIndex: 3,
      explanation:
        'Un foco fuera del nodo SA que asume el ritmo cuando este se suprime es un marcapasos ectópico, mecanismo de reserva del corazón.',
      conceptRef: 'Marcapasos ectópico',
    },
  },
  {
    id: 'fis-r1-q011',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-presion-arterial',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q011',
      question:
        'El péptido natriurético atrial se secreta principalmente en respuesta a:',
      options: [
        'El estiramiento de las aurículas por aumento de volumen o presión',
        'La caída de la glucemia',
        'La hipoxia tisular renal',
        'El aumento de la secreción de aldosterona',
      ],
      correctIndex: 0,
      explanation:
        'Los miocitos auriculares liberan PNA cuando la aurícula se distiende por sobrecarga de volumen o presión.',
      conceptRef: 'Péptido natriurético atrial',
    },
  },
  {
    id: 'fis-r1-q012',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-presion-arterial',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q012',
      question:
        'El efecto neto del péptido natriurético atrial sobre la presión arterial se explica porque:',
      options: [
        'Estimula la secreción de renina y la reabsorción de sodio',
        'Promueve natriuresis y diuresis e inhibe el sistema renina-angiotensina-aldosterona',
        'Contrae la arteriola aferente y reduce la filtración glomerular',
        'Aumenta la secreción de aldosterona',
      ],
      correctIndex: 1,
      explanation:
        'El PNA aumenta la excreción de sodio y agua e inhibe la renina, reduciendo el volumen sanguíneo y la presión arterial.',
      conceptRef: 'Regulación de la presión arterial por PNA',
    },
  },
  {
    id: 'fis-r1-q013',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q013',
      question: 'Durante la contracción isovolumétrica ventricular:',
      options: [
        'Las válvulas auriculoventriculares están abiertas y las semilunares cerradas',
        'Sale sangre hacia la aorta con volumen constante',
        'Ambas válvulas están cerradas, el volumen es constante y la presión sube rápidamente',
        'Entra sangre desde las aurículas y la presión cae',
      ],
      correctIndex: 2,
      explanation:
        'Con válvulas AV y semilunares cerradas no sale sangre; el ventrículo se contrae y la presión aumenta hasta abrir las semilunares.',
      conceptRef: 'Contracción isovolumétrica',
    },
  },
  {
    id: 'fis-r1-q014',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q014',
      question:
        'En la relajación isovolumétrica, inmediatamente después de la eyección:',
      options: [
        'El volumen ventricular aumenta por llenado auricular rápido',
        'La presión ventricular sube hasta superar la aórtica',
        'Se abren las válvulas semilunares',
        'El volumen se mantiene constante y la presión interna baja mucho',
      ],
      correctIndex: 3,
      explanation:
        'Con todas las válvulas cerradas, el ventrículo se relaja, el volumen no cambia y la presión cae antes del llenado auricular.',
      conceptRef: 'Relajación isovolumétrica',
    },
  },
  {
    id: 'fis-r1-q015',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-eritrocitos',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q015',
      question:
        'Un paciente con EPOC crónico e hipoxia sostenida desarrolla hematocrito elevado. El mecanismo más probable es:',
      options: [
        'Policitemia secundaria por aumento de eritropoyetina',
        'Policitemia vera por neoplasia de células madre',
        'Anemia por déficit de factor intrínseco',
        'Hemólisis por anticuerpos anti-A',
      ],
      correctIndex: 0,
      explanation:
        'La hipoxia crónica estimula la liberación de eritropoyetina y la producción de glóbulos rojos: policitemia secundaria.',
      conceptRef: 'Policitemia secundaria y eritropoyetina',
    },
  },
  {
    id: 'fis-r1-q016',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q016',
      question: 'En el electrocardiograma, el complejo QRS representa:',
      options: [
        'La repolarización auricular',
        'La despolarización ventricular, seguida del cierre de las válvulas auriculoventriculares',
        'La repolarización ventricular',
        'La despolarización del nodo sinoauricular',
      ],
      correctIndex: 1,
      explanation:
        'El QRS es la despolarización ventricular; luego comienza la contracción y se cierran las válvulas AV, iniciando la contracción isovolumétrica.',
      conceptRef: 'Complejo QRS',
    },
  },
  {
    id: 'fis-r1-q017',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q017',
      question:
        'Un paciente con hipocalcemia presenta en el ECG, de forma característica:',
      options: [
        'Onda T picuda y simétrica',
        'Intervalo QT acortado',
        'Intervalo QT prolongado por alargamiento de la meseta del potencial de acción',
        'Ausencia de onda P',
      ],
      correctIndex: 2,
      explanation:
        'La hipocalcemia prolonga la fase 2 de meseta del potencial de acción ventricular y alarga el intervalo QT; la hipercalcemia lo acorta.',
      conceptRef: 'Hipocalcemia e intervalo QT',
    },
  },
  {
    id: 'fis-r1-q018',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-eritrocitos',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q018',
      question: 'El grupo hemo de la hemoglobina está formado por:',
      options: [
        'Globina unida a hierro férrico',
        'Protoporfirina X unida a calcio',
        'Apoferritina unida a hierro',
        'Protoporfirina IX con un átomo central de hierro ferroso, Fe2+',
      ],
      correctIndex: 3,
      explanation:
        'El hemo funcional es protoporfirina IX con Fe2+ en el centro, que se une reversiblemente al oxígeno.',
      conceptRef: 'Estructura del grupo hemo',
    },
  },
  {
    id: 'fis-r1-q019',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-eritrocitos',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q019',
      question: 'La proteína que transporta el hierro en el plasma es:',
      options: [
        'La transferrina',
        'La ferritina',
        'La hemosiderina',
        'La apoferritina',
      ],
      correctIndex: 0,
      explanation:
        'La transferrina transporta el hierro en sangre; la ferritina lo almacena en el citoplasma y la hemosiderina es un depósito insoluble de exceso.',
      conceptRef: 'Metabolismo del hierro',
    },
  },
  {
    id: 'fis-r1-q020',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-esqueletico',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q020',
      question:
        'Para un esfuerzo breve e intenso, como un sprint de pocos segundos, la fuente de ATP que actúa de forma más inmediata es:',
      options: [
        'El metabolismo oxidativo de ácidos grasos',
        'La glucólisis anaeróbica',
        'La fosfocreatina',
        'La fosforilación de la miosina',
      ],
      correctIndex: 2,
      explanation:
        'El sistema fosfocreatina regenera ATP muy rápidamente, aunque solo dura segundos, ideal para esfuerzos breves e intensos.',
      conceptRef: 'Energética muscular y fosfocreatina',
    },
  },
  {
    id: 'fis-r1-q021',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-esqueletico',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q021',
      question: 'Las fibras musculares lentas tipo I se caracterizan por:',
      options: [
        'Contracción rápida, pocas mitocondrias y fatiga precoz',
        'Color blanco por escasa mioglobina',
        'Inervación por neuronas motoras grandes de descarga rápida',
        'Contracción lenta y sostenida, muchas mitocondrias y gran resistencia a la fatiga',
      ],
      correctIndex: 3,
      explanation:
        'Las fibras tipo I son rojas, ricas en mioglobina y mitocondrias, y sostienen esfuerzos prolongados como el maratón.',
      conceptRef: 'Fibras musculares tipo I',
    },
  },
  {
    id: 'fis-r1-q022',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q022',
      question:
        'La fase 2 o meseta del potencial de acción del miocito ventricular se debe principalmente a:',
      options: [
        'La entrada de Ca2+ por canales lentos tipo L',
        'La entrada rápida de Na+ por canales rápidos',
        'La salida masiva de K+',
        'La actividad de la bomba Na+/K+ ATPasa',
      ],
      correctIndex: 0,
      explanation:
        'La meseta se mantiene por la entrada lenta de Ca2+ tipo L, lo que prolonga el potencial de acción cardíaco a unos 250 ms.',
      conceptRef: 'Potencial de acción cardíaco',
    },
  },
  {
    id: 'fis-r1-q023',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q023',
      question:
        'La entrada de glucosa a la célula muscular mediante GLUT4, activado por insulina, es un ejemplo de:',
      options: [
        'Transporte activo primario',
        'Difusión facilitada, pasiva y saturable a favor del gradiente',
        'Endocitosis mediada por receptor',
        'Difusión simple a través de la bicapa sin proteínas',
      ],
      correctIndex: 1,
      explanation:
        'La difusión facilitada no consume ATP, va a favor del gradiente, usa transportadores y puede saturarse.',
      conceptRef: 'Difusión facilitada y GLUT4',
    },
  },
  {
    id: 'fis-r1-q024',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q024',
      question: 'El CO2 cruza la membrana plasmática con gran rapidez porque:',
      options: [
        'Tiene carga positiva y usa canales de sodio',
        'Se une a la transferrina plasmática',
        'Es pequeño, no polar y liposoluble, por lo que difunde directamente por la bicapa',
        'Requiere la bomba Na+/K+ ATPasa',
      ],
      correctIndex: 2,
      explanation:
        'Las moléculas lipofílicas no polares como el CO2 atraviesan la bicapa lipídica sin transportadores, a diferencia de los iones.',
      conceptRef: 'Difusión simple en membrana',
    },
  },
  {
    id: 'fis-r1-q025',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-esqueletico',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q025',
      question: 'Durante la contracción del sarcómero:',
      options: [
        'La banda A se acorta y la banda I permanece constante',
        'Los filamentos gruesos de actina se deslizan sobre la miosina',
        'La línea Z desaparece',
        'La banda I se acorta y la banda A, que contiene la miosina, permanece constante',
      ],
      correctIndex: 3,
      explanation:
        'Los filamentos finos de actina se deslizan hacia el centro; la banda I se acorta y la banda A no cambia de longitud.',
      conceptRef: 'Contracción del sarcómero',
    },
  },
  {
    id: 'fis-r1-q026',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-eritrocitos',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q026',
      question:
        'Tras una gastrectomía total, un paciente desarrolla anemia megaloblástica. La explicación y el tratamiento correctos son:',
      options: [
        'Falta el factor intrínseco de las células parietales y la vitamina B12 debe darse por vía parenteral',
        'Sobra factor intrínseco y la B12 oral se absorbe en exceso',
        'Falta la transferrina y debe darse hierro intravenoso',
        'Se pierde la ferritina gástrica y basta B12 oral',
      ],
      correctIndex: 0,
      explanation:
        'Sin estómago no hay factor intrínseco, la B12 no se absorbe en el íleon terminal y debe administrarse por vía intramuscular o endovenosa.',
      conceptRef: 'Vitamina B12 y factor intrínseco',
    },
  },
  {
    id: 'fis-r1-q027',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-leucocitos',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q027',
      question: 'Los gránulos de los mastocitos contienen, entre otras sustancias:',
      options: [
        'Insulina y glucagón',
        'Histamina y heparina',
        'Eritropoyetina y trombopoyetina',
        'Factor intrínseco y pepsina',
      ],
      correctIndex: 1,
      explanation:
        'Los mastocitos liberan histamina, que vasodilata y aumenta la permeabilidad, y heparina, anticoagulante natural.',
      conceptRef: 'Mastocitos y mediadores inflamatorios',
    },
  },
  {
    id: 'fis-r1-q028',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q028',
      question:
        'Signo de Chvostek, espasmo carpopedal de Trousseau y calambres tras una tiroidectomía sugieren:',
      options: [
        'Hipercalcemia por exceso de parathormona',
        'Hipercalemia con onda T picuda',
        'Hipocalcemia con hiperexcitabilidad de las membranas neuronales',
        'Déficit del factor VIII',
      ],
      correctIndex: 2,
      explanation:
        'El calcio extracelular bajo desestabiliza las membranas y produce tetania; tras tiroidectomía puede deberse a daño paratiroideo.',
      conceptRef: 'Hipocalcemia y excitabilidad de membrana',
    },
  },
  {
    id: 'fis-r1-q029',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-presion-arterial',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q029',
      question:
        'La presión arterial media de un paciente con presión de 140/80 mmHg es aproximadamente:',
      options: ['80 mmHg', '90 mmHg', '110 mmHg', '100 mmHg'],
      correctIndex: 3,
      explanation:
        'PAM = PAD + 1/3 (PAS - PAD) = 80 + 1/3 × 60 = 100 mmHg.',
      conceptRef: 'Presión arterial media',
    },
  },
  {
    id: 'fis-r1-q030',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-grupos-sanguineos',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q030',
      question:
        'Una persona de grupo sanguíneo B, con aglutinógeno B en sus glóbulos rojos y aglutinina anti-A en plasma, puede recibir sin reacción hemolítica sangre de donantes:',
      options: ['B y O', 'A y AB', 'Solo AB', 'A y O'],
      correctIndex: 0,
      explanation:
        'El grupo B tiene anticuerpos anti-A, por lo que solo tolera glóbulos rojos B u O, sin antígeno A.',
      conceptRef: 'Compatibilidad ABO',
    },
  },
  {
    id: 'fis-r1-q031',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q031',
      question: 'En el ECG, derivación I positiva y aVF negativa indican:',
      options: [
        'Eje normal entre 0 y +90 grados',
        'Desviación del eje a la izquierda, como en la hipertrofia ventricular izquierda por hipertensión crónica',
        'Desviación del eje a la derecha',
        'Eje indeterminado',
      ],
      correctIndex: 1,
      explanation:
        'D1 positiva con aVF negativa corresponde a eje desviado a la izquierda, frecuente en sobrecarga de presión del ventrículo izquierdo.',
      conceptRef: 'Eje eléctrico cardíaco',
    },
  },
  {
    id: 'fis-r1-q032',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q032',
      question:
        'El potencial de equilibrio de un ion, calculado con la ecuación de Nernst, es:',
      options: [
        'El potencial de reposo real de cualquier célula',
        'La suma de los potenciales de todos los iones',
        'El voltaje que equilibra exactamente la tendencia del ion a difundir, sin flujo neto',
        'La energía liberada por la bomba Na+/K+',
      ],
      correctIndex: 2,
      explanation:
        'Cuando el potencial de membrana iguala el de Nernst de un ion, su flujo neto a través de la membrana es cero.',
      conceptRef: 'Ecuación de Nernst',
    },
  },
  {
    id: 'fis-r1-q033',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q033',
      question:
        'La ecuación de Goldman-Hodgkin-Katz se diferencia de la de Nernst porque:',
      options: [
        'Considera un solo ion sin permeabilidad',
        'No tiene en cuenta las concentraciones iónicas',
        'Solo se aplica al músculo liso',
        'Considera varios iones y sus permeabilidades relativas para el potencial de reposo real',
      ],
      correctIndex: 3,
      explanation:
        'Goldman-Hodgkin-Katz integra Na+, K+ y Cl- con sus gradientes y permeabilidades, describiendo mejor el potencial de reposo.',
      conceptRef: 'Ecuación de Goldman-Hodgkin-Katz',
    },
  },
  {
    id: 'fis-r1-q034',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q034',
      question:
        'Con Na+ extracelular de unos 145 mEq/L e intracelular de 10 a 15 mEq/L, el potencial de equilibrio del sodio es aproximadamente:',
      options: ['+60 a +75 mV', '-90 mV', '-70 mV', '0 mV'],
      correctIndex: 0,
      explanation:
        'El sodio tiende a entrar a la célula; para detenerlo el interior debería ser muy positivo, cerca de +60 a +75 mV.',
      conceptRef: 'Potencial de equilibrio del sodio',
    },
  },
  {
    id: 'fis-r1-q035',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r1-q035',
      question:
        'Un ventrículo eyecta 70 ml con un volumen diastólico final de 120 ml. Su fracción de eyección es aproximadamente:',
      options: ['35 %', '45 %', '58 %', '85 %'],
      correctIndex: 2,
      explanation:
        'La fracción de eyección es volumen sistólico dividido por volumen diastólico final: 70/120, cerca del 58 %, valor normal.',
      conceptRef: 'Fracción de eyección',
    },
  },

  // REPASO 02 — 1 ERA (Q36–Q70)
  {
    id: 'fis-r1-q036',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-grupos-sanguineos',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q036',
      question:
        'Una madre Rh negativa tiene un primer hijo Rh positivo sin complicaciones, pero el segundo hijo Rh positivo nace con anemia hemolítica. La explicación es:',
      options: [
        'La madre se sensibilizó en el primer parto y en la segunda gestación sus anticuerpos anti-D atraviesan la placenta y atacan los glóbulos rojos fetales',
        'El primer hijo transfirió antígeno D a la madre de forma permanente en su médula',
        'El padre Rh negativo produjo anticuerpos anti-D',
        'La placenta del primer embarazo bloqueó todos los anticuerpos maternos',
      ],
      correctIndex: 0,
      explanation:
        'En el primer parto la madre Rh- se expone al antígeno D fetal y forma anti-D; en gestaciones siguientes esos anticuerpos cruzan la placenta y causan enfermedad hemolítica del recién nacido.',
      conceptRef: 'Incompatibilidad Rh',
    },
  },
  {
    id: 'fis-r1-q037',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-grupos-sanguineos',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q037',
      question:
        'La prevención de la sensibilización Rh en una madre Rh negativa tras el parto de un hijo Rh positivo consiste en administrar:',
      options: [
        'Concentrado de factor VIII',
        'Inmunoglobulina anti-D poco después del parto',
        'Vitamina B12 intramuscular',
        'Heparina subcutánea',
      ],
      correctIndex: 1,
      explanation:
        'La inmunoglobulina anti-D evita que la madre forme anticuerpos contra el antígeno Rh positivo.',
      conceptRef: 'Profilaxis con inmunoglobulina anti-D',
    },
  },
  {
    id: 'fis-r1-q038',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q038',
      question:
        'En la hemostasia primaria, la adhesión de las plaquetas al colágeno expuesto del vaso lesionado es mediada por:',
      options: [
        'La fibrina estabilizada',
        'El factor XIII',
        'El factor von Willebrand',
        'La trombina',
      ],
      correctIndex: 2,
      explanation:
        'El factor von Willebrand une las plaquetas al colágeno subendotelial en el primer paso del tapón plaquetario.',
      conceptRef: 'Adhesión plaquetaria y factor von Willebrand',
    },
  },
  {
    id: 'fis-r1-q039',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q039',
      question:
        'Tras adherirse, las plaquetas activadas liberan sustancias que reclutan más plaquetas y favorecen la vasoconstricción, entre ellas:',
      options: [
        'Histamina y heparina',
        'Eritropoyetina y aldosterona',
        'Insulina y glucagón',
        'ADP y tromboxano A2',
      ],
      correctIndex: 3,
      explanation:
        'El ADP y el tromboxano A2 amplifican la activación y agregación plaquetaria en el tapón primario.',
      conceptRef: 'Activación y agregación plaquetaria',
    },
  },
  {
    id: 'fis-r1-q040',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q040',
      question: 'La diferencia entre hemostasia primaria y secundaria es que:',
      options: [
        'La primaria forma el tapón plaquetario y la secundaria consolida el coágulo con fibrina',
        'La primaria produce fibrina y la secundaria solo vasoconstricción',
        'Ambas dependen exclusivamente del factor XIII',
        'La secundaria ocurre antes que la adhesión plaquetaria',
      ],
      correctIndex: 0,
      explanation:
        'Primero las plaquetas forman un tapón temporal; después la cascada de coagulación genera fibrina que lo estabiliza.',
      conceptRef: 'Hemostasia primaria y secundaria',
    },
  },
  {
    id: 'fis-r1-q041',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-eritrocitos',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q041',
      question:
        'La unidad formadora de colonias CFU-S es una célula progenitora hematopoyética que da origen a:',
      options: [
        'Solo a linfocitos T maduros',
        'Eritrocitos, granulocitos, monocitos, plaquetas y progenitores linfocíticos',
        'Solo a plaquetas',
        'Únicamente a mastocitos tisulares',
      ],
      correctIndex: 1,
      explanation:
        'La CFU-S es multipotente: genera las series mieloide y progenitores linfocíticos de la hematopoyesis.',
      conceptRef: 'Hematopoyesis y CFU-S',
    },
  },
  {
    id: 'fis-r1-q042',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q042',
      question:
        'Una onda T alta, picuda y simétrica en el ECG es característica de:',
      options: [
        'Hipocalcemia',
        'Hipercalcemia',
        'Hipercalemia',
        'Hiponatremia',
      ],
      correctIndex: 2,
      explanation:
        'El exceso de potasio extracelular acelera la repolarización ventricular y produce la onda T picuda típica de la hipercalemia.',
      conceptRef: 'Hipercalemia en el ECG',
    },
  },
  {
    id: 'fis-r1-q043',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q043',
      question:
        'Además de la onda T picuda, la hipercalemia grave puede mostrar en el ECG:',
      options: [
        'Intervalo QT muy acortado sin otros cambios',
        'Intervalo QT prolongado por meseta larga',
        'Solo desviación del eje a la izquierda',
        'Intervalo PR prolongado y complejo QRS ancho',
      ],
      correctIndex: 3,
      explanation:
        'Con potasio muy alto se enlentece la conducción: PR prolongado, QRS ancho y riesgo de arritmias graves.',
      conceptRef: 'Hipercalemia grave y conducción',
    },
  },
  {
    id: 'fis-r1-q044',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q044',
      question:
        'La vida media de las plaquetas en la circulación es de aproximadamente:',
      options: ['7 a 10 días', '120 días', '24 horas', '6 meses'],
      correctIndex: 0,
      explanation:
        'Las plaquetas circulan unos 7 a 10 días antes de ser retiradas, principalmente en el bazo.',
      conceptRef: 'Vida media plaquetaria',
    },
  },
  {
    id: 'fis-r1-q045',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q045',
      question:
        'Se habla de trombocitopenia cuando el recuento de plaquetas es menor de:',
      options: [
        '400.000 por mm3',
        '150.000 por mm3',
        '50.000 por mm3 en todos los casos',
        '1.000.000 por mm3',
      ],
      correctIndex: 1,
      explanation:
        'El rango normal aproximado es 150.000 a 400.000 por mm3; por debajo de 150.000 hay trombocitopenia.',
      conceptRef: 'Recuento plaquetario y trombocitopenia',
    },
  },
  {
    id: 'fis-r1-q046',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q046',
      question:
        'La púrpura trombocitopénica inmunitaria produce trombocitopenia por:',
      options: [
        'Disminución de la producción medular por quimioterapia',
        'Secuestro esplénico por hipertensión portal',
        'Destrucción periférica autoinmune de plaquetas',
        'Déficit de factor von Willebrand',
      ],
      correctIndex: 2,
      explanation:
        'En la PTI los anticuerpos destruyen plaquetas en la periferia, a diferencia de la aplasia medular o el secuestro esplénico.',
      conceptRef: 'Púrpura trombocitopénica inmunitaria',
    },
  },
  {
    id: 'fis-r1-q047',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q047',
      question:
        'Un paciente con cirrosis, hipertensión portal y esplenomegalia presenta trombocitopenia moderada. El mecanismo principal es:',
      options: [
        'Producción autónoma de plaquetas',
        'Destrucción por heparina',
        'Falta de eritropoyetina renal',
        'Secuestro de plaquetas en el bazo aumentado',
      ],
      correctIndex: 3,
      explanation:
        'El bazo agrandado retiene una fracción mayor de plaquetas circulantes, bajando el recuento en sangre.',
      conceptRef: 'Secuestro esplénico de plaquetas',
    },
  },
  {
    id: 'fis-r1-q048',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-hemostasia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q048',
      question:
        'La trombocitopenia inducida por heparina se clasifica entre las causas de:',
      options: [
        'Disminución de la producción medular',
        'Aumento de la destrucción o consumo periférico de plaquetas',
        'Secuestro esplénico',
        'Déficit de vitamina B12',
      ],
      correctIndex: 1,
      explanation:
        'La heparina puede desencadenar destrucción y consumo periférico de plaquetas, a diferencia de la aplasia medular o el secuestro en el bazo.',
      conceptRef: 'Trombocitopenia inducida por heparina',
    },
  },
  {
    id: 'fis-r1-q049',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-liso',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q049',
      question:
        'El músculo liso multiunitario se contrae principalmente en respuesta a:',
      options: [
        'Señales nerviosas con neurotransmisores como acetilcolina y noradrenalina',
        'Estiramiento espontáneo sin inervación',
        'Potenciales de acción del nodo sinoauricular',
        'La unión de calcio a la troponina C',
      ],
      correctIndex: 0,
      explanation:
        'El músculo liso multiunitario depende del control nervioso fino, a diferencia del unitario, más miogénico.',
      conceptRef: 'Músculo liso multiunitario',
    },
  },
  {
    id: 'fis-r1-q050',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q050',
      question: 'Un eje eléctrico cardíaco de -60 grados se interpreta como:',
      options: [
        'Eje normal',
        'Desviación patológica a la izquierda, posible en bloqueo fascicular anterior izquierdo o hipertrofia ventricular izquierda',
        'Desviación a la derecha',
        'Eje indeterminado',
      ],
      correctIndex: 1,
      explanation:
        'El eje normal va de -30 a +90 grados; valores más negativos que -30 indican desviación izquierda patológica.',
      conceptRef: 'Desviación del eje a la izquierda',
    },
  },
  {
    id: 'fis-r1-q051',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ecg',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q051',
      question:
        'El rango normal del eje eléctrico cardíaco en el plano frontal es aproximadamente:',
      options: [
        'De +90 a +180 grados',
        'De -90 a -180 grados',
        'De -30 a +90 grados',
        'Siempre exactamente 0 grados',
      ],
      correctIndex: 2,
      explanation:
        'Un eje entre -30 y +90 grados se considera normal; justo en -30 puede ser variante normal o desviación leve.',
      conceptRef: 'Rango normal del eje cardíaco',
    },
  },
  {
    id: 'fis-r1-q052',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q052',
      question:
        'Las válvulas cardíacas se abren y se cierran automáticamente según:',
      options: [
        'La frecuencia del nodo sinoauricular',
        'La contracción de los músculos papilares en cada latido',
        'La secreción de péptido natriurético atrial',
        'La diferencia de presión a ambos lados de la válvula',
      ],
      correctIndex: 3,
      explanation:
        'Si la presión aguas arriba supera la de aguas abajo la válvula se abre; cuando el gradiente se invierte, se cierra e impide el reflujo.',
      conceptRef: 'Mecánica de válvulas cardíacas',
    },
  },
  {
    id: 'fis-r1-q053',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q053',
      question:
        'Las cuerdas tendinosas y los músculos papilares de las válvulas auriculoventriculares sirven para:',
      options: [
        'Evitar que las valvas se eversen hacia las aurículas durante la sístole ventricular',
        'Abrir las válvulas semilunares',
        'Producir el complejo QRS',
        'Secretar factor von Willebrand',
      ],
      correctIndex: 0,
      explanation:
        'El aparato subvalvular ancla las valvas mitral y tricúspide y evita su prolapso hacia las aurículas al contraerse el ventrículo.',
      conceptRef: 'Músculos papilares y cuerdas tendinosas',
    },
  },
  {
    id: 'fis-r1-q054',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q054',
      question: 'En la insuficiencia mitral, el flujo retrógrado ocurre:',
      options: [
        'Durante la diástole, de la aurícula al ventrículo izquierdo',
        'Durante la sístole, del ventrículo izquierdo a la aurícula izquierda, con sobrecarga de volumen y congestión pulmonar',
        'Durante la sístole, de la aorta al ventrículo izquierdo',
        'Solo durante la contracción isovolumétrica',
      ],
      correctIndex: 1,
      explanation:
        'La válvula mitral incompetente deja regresar sangre a la aurícula izquierda en sístole, dilatándola y elevando la presión pulmonar.',
      conceptRef: 'Insuficiencia mitral',
    },
  },
  {
    id: 'fis-r1-q055',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-ciclo-cardiaco',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q055',
      question:
        'En la insuficiencia aórtica, la sangre regresa de la aorta al ventrículo izquierdo durante:',
      options: [
        'La sístole ventricular',
        'La contracción isovolumétrica',
        'La diástole, produciendo sobrecarga de volumen del ventrículo izquierdo',
        'La despolarización auricular',
      ],
      correctIndex: 2,
      explanation:
        'Con la válvula aórtica incompetente, en diástole parte de la sangre eyectada vuelve al ventrículo, que se dilata por sobrecarga de volumen.',
      conceptRef: 'Insuficiencia aórtica',
    },
  },
  {
    id: 'fis-r1-q056',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-liso',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q056',
      question:
        'En el músculo liso, la contracción se inicia cuando el complejo calcio-calmodulina activa a:',
      options: [
        'La troponina C',
        'La bomba Na+/K+ ATPasa',
        'El factor XIII',
        'La quinasa de cadena ligera de miosina, MLCK',
      ],
      correctIndex: 3,
      explanation:
        'La MLCK fosforila las cadenas ligeras de miosina y permite su unión a la actina y el puente cruzado.',
      conceptRef: 'Calmodulina y MLCK en músculo liso',
    },
  },
  {
    id: 'fis-r1-q057',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-liso',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q057',
      question: 'La secuencia correcta de la contracción del músculo liso es:',
      options: [
        'Estímulo, aumento de Ca2+ intracelular, unión a calmodulina, activación de MLCK, fosforilación de miosina y contracción',
        'Fosforilación de miosina, caída del Ca2+, unión a troponina y contracción',
        'Apertura de canales rápidos de Na+, meseta de Ca2+ y eyección',
        'Liberación de histamina, adhesión plaquetaria y fibrina',
      ],
      correctIndex: 0,
      explanation:
        'El calcio se une a la calmodulina, el complejo activa la MLCK y la miosina fosforilada interactúa con la actina.',
      conceptRef: 'Secuencia contráctil del músculo liso',
    },
  },
  {
    id: 'fis-r1-q058',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-liso',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q058',
      question: 'La relajación del músculo liso ocurre cuando:',
      options: [
        'La MLCK fosforila de nuevo la miosina',
        'La miosina fosfatasa desfosforila la miosina y cesa la interacción con la actina',
        'Aumenta el calcio intracelular de forma sostenida',
        'Se bloquea la calmodulina con heparina',
      ],
      correctIndex: 1,
      explanation:
        'Sin fosforilación de la miosina no hay unión con la actina; la fosfatasa revierte el proceso y el músculo se relaja.',
      conceptRef: 'Relajación del músculo liso',
    },
  },
  {
    id: 'fis-r1-q059',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-musculo-liso',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q059',
      question:
        'La diferencia clave de regulación entre músculo liso y esquelético es que:',
      options: [
        'Ambos usan troponina C de la misma forma',
        'El esquelético usa calmodulina y el liso troponina',
        'En el liso el calcio actúa vía calmodulina y fosforilación de miosina; en el esquelético vía troponina C y tropomiosina',
        'El liso no necesita calcio para contraerse',
      ],
      correctIndex: 2,
      explanation:
        'El músculo esquelético expone sitios de actina con calcio-troponina; el liso activa la miosina por fosforilación dependiente de calmodulina.',
      conceptRef: 'Músculo liso vs. esquelético',
    },
  },
  {
    id: 'fis-r1-q060',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q060',
      question:
        'Un paciente con frecuencia cardíaca de 72 latidos por minuto y volumen sistólico de 70 ml tiene un gasto cardíaco aproximado de:',
      options: [
        '1,0 L por minuto',
        '2,5 L por minuto',
        '10 L por minuto',
        '5,0 L por minuto',
      ],
      correctIndex: 3,
      explanation:
        'Gasto cardíaco = frecuencia por volumen sistólico = 72 × 70 ml, unos 5.040 ml por minuto, cerca de 5 L por minuto.',
      conceptRef: 'Gasto cardíaco',
    },
  },
  {
    id: 'fis-r1-q061',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-insuficiencia-cardiaca',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q061',
      question:
        'La dobutamina mejora el gasto cardíaco en el shock cardiogénico porque, vía receptores beta 1 y AMPc:',
      options: [
        'Aumenta la contractilidad y el volumen sistólico al elevar el calcio disponible en el miocito',
        'Disminuye la precarga por vasodilatación venosa exclusiva',
        'Bloquea los canales lentos de calcio tipo L',
        'Reduce la frecuencia del nodo sinoauricular a cero',
      ],
      correctIndex: 0,
      explanation:
        'La estimulación beta 1 aumenta la entrada y liberación de calcio, la fuerza de contracción y así el volumen eyectado.',
      conceptRef: 'Inotropismo positivo y shock cardiogénico',
    },
  },
  {
    id: 'fis-r1-q062',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q062',
      question: 'Los valores típicos del potencial de reposo son:',
      options: [
        'Neurona -90 mV y músculo esquelético -40 mV',
        'Neurona cerca de -65 a -70 mV y músculo cardíaco y esquelético cerca de -85 a -90 mV',
        'Todas las células exactamente -60 mV',
        'Células marcapaso del nodo SA cerca de -90 mV estables',
      ],
      correctIndex: 1,
      explanation:
        'El potencial de reposo varía por tipo celular: neuronas alrededor de -70 mV, músculo cerca de -90 mV y nodo SA menos negativo, -55 a -60 mV.',
      conceptRef: 'Potencial de reposo celular',
    },
  },
  {
    id: 'fis-r1-q063',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q063',
      question:
        'El ion más importante para el potencial de reposo es el potasio porque:',
      options: [
        'Es el ion más concentrado en el líquido extracelular',
        'Entra masivamente por canales rápidos en reposo',
        'En reposo la membrana es muy permeable al K+, que sale a favor de su gradiente y deja el interior negativo',
        'Su potencial de equilibrio es +60 mV',
      ],
      correctIndex: 2,
      explanation:
        'Los canales de fuga de K+ dominan la permeabilidad en reposo y acercan el potencial al equilibrio del potasio, cerca de -90 mV.',
      conceptRef: 'Permeabilidad al K+ y potencial de reposo',
    },
  },
  {
    id: 'fis-r1-q064',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q064',
      question:
        'Si aumenta la osmolaridad del líquido extracelular, las células:',
      options: [
        'Ganan agua y se hinchan hasta lisarse',
        'No cambian su volumen',
        'Producen más eritropoyetina',
        'Pierden agua por ósmosis, se retraen y se deshidratan',
      ],
      correctIndex: 3,
      explanation:
        'El agua sale hacia el compartimento más concentrado, con retracción celular o crenación.',
      conceptRef: 'Ósmosis y volumen celular',
    },
  },
  {
    id: 'fis-r1-q065',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q065',
      question:
        'En la hipernatremia con osmolaridad plasmática alta, las respuestas compensadoras incluyen:',
      options: [
        'Estimulación de la sed y secreción de ADH para retener agua',
        'Supresión total de la ADH y poliuria',
        'Secreción de péptido natriurético atrial como única respuesta',
        'Aumento de la excreción renal de agua libre',
      ],
      correctIndex: 0,
      explanation:
        'Los osmorreceptores hipotalámicos activan la sed y la vasopresina, que retiene agua en el riñón y corrige la osmolaridad.',
      conceptRef: 'Osmorregulación y ADH',
    },
  },
  {
    id: 'fis-r1-q066',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q066',
      question:
        'La entrada prolongada de Ca2+ por canales lentos tipo L en el miocito ventricular es importante porque:',
      options: [
        'Acorta el potencial de acción y permite tetania cardíaca',
        'Prolonga la meseta y el período refractario, evitando la tetania y permitiendo el llenado entre latidos',
        'Produce la onda T picuda de la hipercalemia',
        'Cierra las válvulas auriculoventriculares',
      ],
      correctIndex: 1,
      explanation:
        'El período refractario largo impide contracciones sostenidas y garantiza el ritmo de llenado y eyección del corazón.',
      conceptRef: 'Período refractario cardíaco',
    },
  },
  {
    id: 'fis-r1-q067',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q067',
      question:
        'El volumen diastólico final del ventrículo izquierdo aumenta cuando:',
      options: [
        'Disminuye el retorno venoso y se acorta la diástole',
        'El ventrículo se vuelve rígido y poco distensible',
        'Aumentan el retorno venoso, el tiempo de diástole y la distensibilidad ventricular',
        'Cae la presión en la aurícula izquierda',
      ],
      correctIndex: 2,
      explanation:
        'La precarga depende del retorno venoso, el tiempo de llenado, la relajación y la compliancia ventricular.',
      conceptRef: 'Determinantes de la precarga',
    },
  },
  {
    id: 'fis-r1-q068',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-eritrocitos',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q068',
      question:
        'El estímulo principal para la producción de eritropoyetina, liberada sobre todo por el riñón, es:',
      options: [
        'La hipercalcemia',
        'El aumento de la presión arterial media',
        'La caída de la glucemia',
        'La hipoxia tisular, que estabiliza el factor HIF-1 y activa su gen',
      ],
      correctIndex: 3,
      explanation:
        'Las células peritubulares renales detectan la hipoxia y secretan eritropoyetina, que estimula la médula ósea a producir eritrocitos.',
      conceptRef: 'Eritropoyetina e hipoxia',
    },
  },
  {
    id: 'fis-r1-q069',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-membrana',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q069',
      question:
        'Con K+ extracelular de unos 4 mEq/L e intracelular de unos 140 mEq/L, el potencial de equilibrio del potasio es aproximadamente:',
      options: ['-90 a -95 mV', '+60 mV', '-40 mV', '0 mV'],
      correctIndex: 0,
      explanation:
        'El potasio tiende a salir de la célula; el interior debe ser muy negativo, cerca de -90 a -95 mV, para detener su flujo neto.',
      conceptRef: 'Potencial de equilibrio del potasio',
    },
  },
  {
    id: 'fis-r1-q070',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-corazon-bomba',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r1-q070',
      question:
        'De acuerdo con la ley de Frank-Starling, el factor que determina principalmente la fuerza de contracción en respuesta al llenado es:',
      options: [
        'La poscarga arterial',
        'La precarga, es decir, el estiramiento diastólico de las fibras',
        'La frecuencia del marcapasos ectópico',
        'La osmolaridad del líquido extracelular',
      ],
      correctIndex: 1,
      explanation:
        'A mayor precarga y estiramiento, mayor fuerza de contracción y mayor volumen sistólico, dentro de límites fisiológicos.',
      conceptRef: 'Ley de Frank-Starling y precarga',
    },
  },
];
