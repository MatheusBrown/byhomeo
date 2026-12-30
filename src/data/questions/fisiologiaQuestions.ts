import type { FacultyQuestion } from './facultyBank';
import { FISIOLOGIA_REPASO_1ERA_QUESTIONS } from './fisiologiaEra1Questions';
import { FISIOLOGIA_REPASO_3ERA_QUESTIONS } from './fisiologiaEra3Questions';

export const FISIOLOGIA_REPASO_2ERA_QUESTIONS: FacultyQuestion[] = [
  {
    id: 'fis-r2-q001',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q001',
      question:
        'Un adulto en reposo tiene volumen corriente de 500 ml, espacio muerto anatómico de 150 ml y frecuencia respiratoria de 12 por minuto. ¿Cuál es su ventilación alveolar?',
      options: ['6,0 L/min', '4,2 L/min', '1,8 L/min', '5,0 L/min'],
      correctIndex: 1,
      explanation:
        'Ventilación alveolar = (volumen corriente - espacio muerto) × frecuencia = (500 - 150) × 12 = 4200 ml/min (4,2 L/min). La ventilación minuto total sería 6,0 L/min, pero 1,8 L/min se pierde en el espacio muerto.',
      conceptRef: 'Ventilación alveolar y espacio muerto anatómico',
    },
  },
  {
    id: 'fis-r2-q002',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q002',
      question:
        'Respirando aire ambiente a nivel del mar (presión atmosférica 760 mmHg, presión de vapor de agua 47 mmHg), un paciente tiene PaCO2 de 40 mmHg y cociente respiratorio de 0,8. ¿Cuál es su presión alveolar de oxígeno según la ecuación del gas alveolar?',
      options: ['60 mmHg', '80 mmHg', '100 mmHg', '150 mmHg'],
      correctIndex: 2,
      explanation:
        'PAO2 = 0,21 × (760 - 47) - 40/0,8 = 150 - 50 = 100 mmHg aproximadamente. Los 150 mmHg serían la PO2 del aire inspirado humidificado, antes de restar el efecto del CO2 alveolar.',
      conceptRef: 'Ecuación del gas alveolar (PAO2)',
    },
  },
  {
    id: 'fis-r2-q003',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q003',
      question:
        'Un paciente con neumonía tiene PAO2 calculada de 110 mmHg y PaO2 de 65 mmHg. ¿Cómo se interpreta el gradiente alveolo-arterial de oxígeno?',
      options: [
        'Es de 45 mmHg y está aumentado, lo que indica alteración del intercambio gaseoso, como desequilibrio ventilación/perfusión o shunt',
        'Es de 5 mmHg y es normal, por lo que la hipoxemia se explica solo por hipoventilación',
        'Es de -45 mmHg, lo que indica hiperventilación alveolar',
        'Es de 175 mmHg, porque se suman la presión alveolar y la arterial',
      ],
      correctIndex: 0,
      explanation:
        'Gradiente A-a = PAO2 - PaO2 = 110 - 65 = 45 mmHg, muy por encima del valor normal de 5 a 15 mmHg. Un gradiente aumentado señala problema de intercambio (V/Q, shunt o difusión), no hipoventilación pura.',
      conceptRef: 'Gradiente alveolo-arterial de oxígeno (A-a)',
    },
  },
  {
    id: 'fis-r2-q004',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-relacion-vq-control',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q004',
      question:
        'En una persona de pie, ¿en qué zona del pulmón el cociente ventilación/perfusión (V/Q) es más alto y, por lo tanto, la PO2 alveolar es mayor y la PCO2 alveolar menor?',
      options: [
        'En la base, porque recibe más ventilación y más perfusión que el vértice',
        'En la zona media, donde V/Q es exactamente igual a cero',
        'En todas las zonas por igual, porque la gravedad no afecta la perfusión pulmonar',
        'En el vértice, porque la perfusión disminuye por gravedad más que la ventilación y el V/Q llega a cerca de 3',
      ],
      correctIndex: 3,
      explanation:
        'De pie, la perfusión cae hacia el vértice más que la ventilación, así que el V/Q apical es alto, cerca de 3, con PO2 alveolar alta y PCO2 baja. En la base el V/Q es bajo, cerca de 0,6.',
      conceptRef: 'Relación V/Q regional en bipedestación',
    },
  },
  {
    id: 'fis-r2-q005',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-espirograma-patologia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q005',
      question:
        'Una espirometría muestra VEF1 de 1,2 L y capacidad vital forzada de 3,0 L. ¿Cuál es el índice de Tiffeneau y qué patrón sugiere?',
      options: [
        '90%, patrón restrictivo',
        '40%, patrón obstructivo',
        '25%, patrón restrictivo',
        '250%, patrón obstructivo',
      ],
      correctIndex: 1,
      explanation:
        'Tiffeneau = VEF1/CVF = 1,2/3,0 = 0,40, es decir 40%, por debajo del 70%. Un índice reducido define patrón obstructivo, como en EPOC o asma.',
      conceptRef: 'Índice de Tiffeneau y patrón obstructivo',
    },
  },
  {
    id: 'fis-r2-q006',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-espirograma-patologia',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q006',
      question:
        'En la fibrosis pulmonar avanzada, ¿qué combinación espirométrica y de volúmenes se espera?',
      options: [
        'Capacidad pulmonar total aumentada, volumen residual aumentado e índice de Tiffeneau disminuido',
        'Capacidad pulmonar total disminuida, capacidad vital forzada disminuida e índice de Tiffeneau normal o aumentado',
        'Capacidad vital forzada normal con VEF1 muy disminuido e índice de Tiffeneau de 40%',
        'Capacidad pulmonar total normal con atrapamiento aéreo y capacidad residual funcional aumentada',
      ],
      correctIndex: 1,
      explanation:
        'La fibrosis reduce la distensibilidad y todos los volúmenes: caen la capacidad pulmonar total y la vital forzada, pero el VEF1 cae en proporción similar, así que el Tiffeneau se mantiene normal o sube. Es el patrón restrictivo.',
      conceptRef: 'Espirometría en patrón restrictivo (fibrosis pulmonar)',
    },
  },
  {
    id: 'fis-r2-q007',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q007',
      question:
        'Al inflar un pulmón aislado, un aumento de presión transpulmonar de 3 cmH2O eleva el volumen en 600 ml. ¿Cuál es la compliance pulmonar y cómo se compara con lo normal?',
      options: [
        '50 ml/cmH2O, muy disminuida',
        '100 ml/cmH2O, valor normal del sistema pulmón-tórax',
        '200 ml/cmH2O, valor normal aproximado del pulmón solo',
        '1800 ml/cmH2O, muy aumentada',
      ],
      correctIndex: 2,
      explanation:
        'Compliance = cambio de volumen / cambio de presión = 600/3 = 200 ml/cmH2O, el valor normal del pulmón solo según Guyton. El sistema pulmón-tórax combinado tiene cerca de 110 ml/cmH2O.',
      conceptRef: 'Distensibilidad (compliance) pulmonar',
    },
  },
  {
    id: 'fis-r2-q008',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q008',
      question:
        'Un recién nacido prematuro de 28 semanas presenta dificultad respiratoria con atelectasias difusas y baja compliance. ¿Cuál es el mecanismo fisiopatológico central?',
      options: [
        'Exceso de surfactante que aumenta la tensión superficial alveolar',
        'Falta de neumocitos tipo I, que son los que producen el surfactante',
        'Obstrucción bronquial por receptores beta-2 hiperactivos',
        'Déficit de surfactante de los neumocitos tipo II, con aumento de la tensión superficial y colapso alveolar según la ley de Laplace',
      ],
      correctIndex: 3,
      explanation:
        'El surfactante, producido por neumocitos tipo II, reduce la tensión superficial. Sin él, la presión de colapso de Laplace (2T/r) aumenta, los alveolos se colapsan y cae la compliance: es el síndrome de dificultad respiratoria del prematuro.',
      conceptRef: 'Surfactante pulmonar, neumocitos tipo II y ley de Laplace',
    },
  },
  {
    id: 'fis-r2-q009',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q009',
      question:
        'La sangre almacenada pierde 2,3-BPG. Si esa sangre se transfunde, ¿qué ocurre con la curva de disociación de la hemoglobina de los eritrocitos transfundidos?',
      options: [
        'Se desplaza a la izquierda: aumenta la afinidad por el O2 y se dificulta su liberación a los tejidos',
        'Se desplaza a la derecha: disminuye la afinidad y se facilita la liberación de O2',
        'No cambia, porque el 2,3-BPG solo actúa sobre la mioglobina',
        'Se vuelve lineal, perdiendo su forma sigmoidea',
      ],
      correctIndex: 0,
      explanation:
        'El 2,3-BPG desplaza la curva a la derecha; al perderse en la sangre almacenada, la curva se desplaza a la izquierda, la hemoglobina retiene el O2 con más afinidad y lo libera peor en los tejidos.',
      conceptRef: 'Curva de disociación de la oxihemoglobina y 2,3-BPG',
    },
  },
  {
    id: 'fis-r2-q010',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q010',
      question:
        'Un paciente con fiebre, acidosis y aumento de 2,3-BPG tiene una P50 de 32 mmHg, frente al valor normal cercano a 27 mmHg. ¿Qué significa ese aumento de la P50?',
      options: [
        'Mayor afinidad de la hemoglobina por el O2, con curva desplazada a la izquierda',
        'Menor afinidad de la hemoglobina por el O2, con curva desplazada a la derecha y liberación tisular facilitada',
        'Mayor concentración de hemoglobina en sangre',
        'Saturación arterial de oxígeno por encima del 100%',
      ],
      correctIndex: 1,
      explanation:
        'La P50 es la PO2 a la que la hemoglobina está saturada al 50%. Si sube a 32 mmHg, hace falta más PO2 para saturarla: la afinidad bajó y la curva se desplazó a la derecha, como ocurre con fiebre, acidosis y más 2,3-BPG.',
      conceptRef: 'P50 y desplazamiento a la derecha de la oxihemoglobina',
    },
  },
  {
    id: 'fis-r2-q011',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-relacion-vq-control',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q011',
      question:
        'En un paciente con EPOC e hipercapnia crónica, ¿por qué la respuesta ventilatoria al CO2 está atenuada?',
      options: [
        'Porque los quimiorreceptores periféricos dejan de responder al oxígeno',
        'Porque el centro neumotáxico se vuelve insensible al pH',
        'Porque la hemoglobina deja de transportar CO2 como carbaminohemoglobina',
        'Porque el bicarbonato del líquido cefalorraquídeo aumenta y normaliza el pH que detectan los quimiorreceptores centrales',
      ],
      correctIndex: 3,
      explanation:
        'Con hipercapnia crónica, el riñón y el plexo coroideo elevan el HCO3- del líquido cefalorraquídeo, el pH central se normaliza pese a la PCO2 alta y el estímulo sobre los quimiorreceptores centrales se atenúa.',
      conceptRef: 'Adaptación de quimiorreceptores centrales en hipercapnia crónica',
    },
  },
  {
    id: 'fis-r2-q012',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-relacion-vq-control',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q012',
      question:
        '¿En qué situación los quimiorreceptores periféricos de los cuerpos carotídeos se convierten en un estímulo ventilatorio importante?',
      options: [
        'Cuando la PaCO2 baja por debajo de 20 mmHg',
        'Cuando el pH arterial sube por encima de 7,60',
        'Cuando la PaO2 cae por debajo de unos 60 mmHg, donde su descarga aumenta de forma marcada',
        'Cuando la temperatura corporal desciende por debajo de 35 grados',
      ],
      correctIndex: 2,
      explanation:
        'Los cuerpos carotídeos responden poco a la hipoxia leve; su descarga crece con fuerza cuando la PaO2 baja de unos 60 mmHg, la zona empinada de la curva de disociación. Son el sensor principal de la hipoxemia.',
      conceptRef: 'Quimiorreceptores periféricos y umbral de PaO2',
    },
  },
  {
    id: 'fis-r2-q013',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-relacion-vq-control',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q013',
      question:
        'Durante una inspiración muy profunda, con volumen corriente mayor de 1 L, ¿qué reflejo ayuda a terminar la inspiración y por qué vía aferente actúa?',
      options: [
        'El reflejo de Hering-Breuer, por mecanorreceptores de bronquios y bronquiolos que viajan por el nervio vago',
        'El reflejo barorreceptor, por receptores del seno carotídeo que viajan por el glosofaríngeo',
        'El reflejo de receptores J, por fibras C que responden al edema intersticial',
        'El reflejo quimiorreceptor central, por neuronas sensibles al H+ del bulbo',
      ],
      correctIndex: 0,
      explanation:
        'La distensión pulmonar activa mecanorreceptores de adaptación lenta en bronquios y bronquiolos; la señal vagal inhibe la rampa inspiratoria y corta la inspiración. En el adulto en reposo el reflejo actúa solo con volúmenes corrientes grandes.',
      conceptRef: 'Reflejo de insuflación de Hering-Breuer',
    },
  },
  {
    id: 'fis-r2-q014',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q014',
      question:
        'Con PaCO2 de 40 mmHg y PCO2 del aire espirado mixto de 28 mmHg, ¿cuál es la fracción de espacio muerto fisiológico según la ecuación de Bohr?',
      options: [
        '30% del volumen corriente',
        '12% del volumen corriente',
        '70% del volumen corriente',
        '43% del volumen corriente',
      ],
      correctIndex: 0,
      explanation:
        'VD/VT = (PaCO2 - PECO2)/PaCO2 = (40 - 28)/40 = 0,30, es decir 30% del volumen corriente, un valor normal en reposo.',
      conceptRef: 'Ecuación de Bohr y espacio muerto fisiológico',
    },
  },
  {
    id: 'fis-r2-q015',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q015',
      question:
        'En un glomérulo, la presión hidrostática capilar es de 58 mmHg, la presión hidrostática de la cápsula de Bowman de 12 mmHg y la presión coloidosmótica capilar de 28 mmHg. ¿Cuál es la presión neta de filtración?',
      options: ['8 mmHg', '28 mmHg', '18 mmHg', '38 mmHg'],
      correctIndex: 2,
      explanation:
        'Presión neta = 58 - 12 - 28 = 18 mmHg. En condiciones típicas de Guyton es 60 - 18 - 32 = 10 mmHg; la presión de Bowman y la coloidosmótica se oponen a la filtración.',
      conceptRef: 'Fuerzas de Starling y presión neta de filtración glomerular',
    },
  },
  {
    id: 'fis-r2-q016',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q016',
      question:
        'Durante una infusión de inulina, la concentración urinaria es de 12,5 mg/ml, la plasmática de 0,1 mg/ml y el flujo urinario de 1 ml/min. ¿Cuál es el filtrado glomerular?',
      options: ['125 ml/min', '12,5 ml/min', '62,5 ml/min', '250 ml/min'],
      correctIndex: 0,
      explanation:
        'Clearance = U × V / P = 12,5 × 1 / 0,1 = 125 ml/min. Como la inulina se filtra libremente y no se reabsorbe ni se secreta, su clearance equivale al filtrado glomerular.',
      conceptRef: 'Clearance de inulina y cálculo del FG',
    },
  },
  {
    id: 'fis-r2-q017',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q017',
      question:
        'Con infusión de PAH a dosis bajas, la concentración urinaria es de 12 mg/ml, la plasmática de 0,02 mg/ml y el flujo urinario de 1 ml/min. ¿Qué parámetro se obtiene y cuál es su valor?',
      options: [
        'Filtrado glomerular de 125 ml/min',
        'Flujo sanguíneo renal de 1200 ml/min',
        'Fracción de filtrado de 0,20',
        'Flujo plasmático renal efectivo de unos 600 ml/min',
      ],
      correctIndex: 3,
      explanation:
        'Clearance de PAH = 12 × 1 / 0,02 = 600 ml/min. Como el PAH se filtra y además se secreta casi por completo, su clearance estima el flujo plasmático renal efectivo.',
      conceptRef: 'Clearance de PAH y flujo plasmático renal efectivo',
    },
  },
  {
    id: 'fis-r2-q018',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q018',
      question:
        'Un paciente tiene filtrado glomerular de 120 ml/min y flujo plasmático renal de 480 ml/min. ¿Cuál es su fracción de filtrado y qué mecanismo la explica mejor?',
      options: [
        '0,40, por vasodilatación de la arteriola aferente',
        '0,25, aumentada respecto al 0,20 normal, compatible con vasoconstricción eferente por angiotensina II',
        '0,20, exactamente el valor normal, sin cambios hemodinámicos',
        '4,0, porque la fracción de filtrado se calcula como FPR/FG',
      ],
      correctIndex: 1,
      explanation:
        'Fracción de filtrado = FG/FPR = 120/480 = 0,25, mayor que el 0,20 normal. La angiotensina II constriñe más la eferente, sostiene el FG y reduce el FPR, elevando la fracción.',
      conceptRef: 'Fracción de filtrado y efecto de la angiotensina II',
    },
  },
  {
    id: 'fis-r2-q019',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-patologias-renales',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q019',
      question:
        'Un paciente deshidratado tiene Na+ urinario de 20 mEq/L, Na+ plasmático de 140 mEq/L, creatinina urinaria de 100 mg/dl y creatinina plasmática de 1 mg/dl. ¿Cuál es la fracción de excreción de sodio y qué sugiere?',
      options: [
        '2,9%, necrosis tubular aguda',
        '14%, diuresis osmótica',
        '0,14%, riñón que conserva sodio, compatible con causa prerrenal',
        '1,4%, valor normal sin significado',
      ],
      correctIndex: 2,
      explanation:
        'FENa = (UNa × PCr)/(PNa × UCr) × 100 = (20 × 1)/(140 × 100) × 100 = 0,14%. Por debajo del 1% el riñón está ávido de sodio, típico de hipoperfusión prerrenal con túbulos íntegros.',
      conceptRef: 'Fracción de excreción de sodio (FENa) en injuria prerrenal',
    },
  },
  {
    id: 'fis-r2-q020',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-tubular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q020',
      question:
        'Un diabético tiene glucemia de 400 mg/dl y filtrado glomerular de 125 ml/min. Si el transporte máximo de glucosa es de 375 mg/min, ¿cuánta glucosa excreta por minuto?',
      options: [
        '0 mg/min, porque toda la glucosa filtrada se reabsorbe',
        '500 mg/min, porque se excreta toda la carga filtrada',
        '375 mg/min, igual al transporte máximo',
        '125 mg/min, el exceso de la carga filtrada sobre el transporte máximo',
      ],
      correctIndex: 3,
      explanation:
        'Carga filtrada = 125 ml/min × 4 mg/ml = 500 mg/min. Se reabsorbe hasta el Tm de 375 mg/min y se excretan 500 - 375 = 125 mg/min: hay glucosuria.',
      conceptRef: 'Carga filtrada, transporte máximo de glucosa (Tm) y glucosuria',
    },
  },
  {
    id: 'fis-r2-q021',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-tubular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q021',
      question:
        'Si el filtrado glomerular sube de 100 a 140 ml/min, ¿cuánto reabsorbe el túbulo proximal si el acoplamiento glomerulotubular mantiene constante la fracción reabsorbida?',
      options: [
        'Cerca de 91 ml/min, el 65% del nuevo filtrado',
        'Cerca de 65 ml/min, sin cambios pese al aumento del filtrado',
        'Cerca de 112 ml/min, el 80% del nuevo filtrado',
        'Cerca de 140 ml/min, la totalidad del filtrado',
      ],
      correctIndex: 0,
      explanation:
        'El acoplamiento glomerulotubular mantiene la reabsorción proximal en cerca del 65% del filtrado: 0,65 × 140 = 91 ml/min. Así la entrega distal no se dispara cuando sube el FG.',
      conceptRef: 'Equilibrio glomerulotubular en el túbulo proximal',
    },
  },
  {
    id: 'fis-r2-q022',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-sodio-potasio',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q022',
      question:
        'La furosemida bloquea el cotransportador Na+-K+-2Cl- de la rama ascendente gruesa. ¿Qué consecuencia directa se espera?',
      options: [
        'Aumento de la reabsorción de magnesio y calcio por vía paracelular',
        'Pérdida del gradiente eléctrico luminal positivo, con mayor excreción de Na+, Ca2+ y Mg2+ y menor capacidad de concentrar la orina',
        'Orina más concentrada por aumento del gradiente medular',
        'Retención de sodio con edema, como efecto principal',
      ],
      correctIndex: 1,
      explanation:
        'Al bloquear NKCC2 desaparece el potencial luminal positivo que impulsa la reabsorción paracelular de Ca2+ y Mg2+, y se pierde el gradiente medular: aumenta la excreción de NaCl, calcio y magnesio y baja la concentración urinaria.',
      conceptRef: 'Cotransportador NKCC2 en rama ascendente gruesa y furosemida',
    },
  },
  {
    id: 'fis-r2-q023',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-regulacion-osmolaridad',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q023',
      question:
        'En deprivación de agua, además de insertar acuaporina-2, ¿qué otro efecto de la ADH ayuda a concentrar la orina?',
      options: [
        'Disminuye la permeabilidad a la urea del colector medular interno',
        'Bloquea el cotransportador NKCC2 de la rama ascendente',
        'Estimula la secreción de aldosterona en la zona glomerulosa',
        'Aumenta la permeabilidad a la urea del túbulo colector medular interno, reforzando la hipertonicidad del intersticio',
      ],
      correctIndex: 3,
      explanation:
        'La ADH aumenta la permeabilidad a la urea en el colector medular interno; la urea reciclada aporta cerca de la mitad de la osmolaridad medular y potencia la reabsorción de agua.',
      conceptRef: 'Acción de la ADH sobre la permeabilidad a la urea y gradiente medular',
    },
  },
  {
    id: 'fis-r2-q024',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-regulacion-osmolaridad',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q024',
      question:
        'Un paciente elimina 2 ml/min de orina con osmolaridad urinaria de 600 mOsm/kg y osmolaridad plasmática de 300 mOsm/kg. ¿Cuál es su clearance de agua libre?',
      options: [
        '-2 ml/min, está reabsorbiendo agua libre y concentrando la orina',
        '+2 ml/min, está excretando agua libre y diluyendo la orina',
        '0 ml/min, orina isoosmótica con el plasma',
        '+4 ml/min, clearance osmolar positivo',
      ],
      correctIndex: 0,
      explanation:
        'Clearance osmolar = 600 × 2 / 300 = 4 ml/min. Clearance de agua libre = V - Cosm = 2 - 4 = -2 ml/min: negativo, propio de orina concentrada con ADH alta.',
      conceptRef: 'Clearance osmolar y clearance de agua libre negativo',
    },
  },
  {
    id: 'fis-r2-q025',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q025',
      question:
        'Un paciente con acidosis metabólica tiene HCO3- de 12 mEq/L y PaCO2 de 40 mmHg. Según la fórmula de Winter, ¿cómo se interpreta la PaCO2?',
      options: [
        'Es la compensación esperada, porque la PaCO2 debería ser de 40 mmHg',
        'Está baja, lo que indica alcalosis respiratoria agregada',
        'Está alta: la PaCO2 esperada es de 26 más/menos 2 mmHg, así que hay acidosis respiratoria agregada',
        'No puede interpretarse sin conocer la PaO2',
      ],
      correctIndex: 2,
      explanation:
        'Winter: PaCO2 esperada = 1,5 × 12 + 8 = 26 ± 2 mmHg. Una PaCO2 de 40 es mucho mayor: la compensación es insuficiente y coexiste acidosis respiratoria.',
      conceptRef: 'Fórmula de Winter y trastornos ácido-base mixtos',
    },
  },
  {
    id: 'fis-r2-q026',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q026',
      question:
        'Con HCO3- de 24 mEq/L y PaCO2 de 60 mmHg, ¿cuál es el pH según Henderson-Hasselbalch y qué trastorno representa?',
      options: [
        'pH 7,40, equilibrio normal',
        'pH 7,22, acidosis respiratoria aguda sin compensación renal completa',
        'pH 7,55, alcalosis respiratoria',
        'pH 6,90, acidosis metabólica grave',
      ],
      correctIndex: 1,
      explanation:
        'pH = 6,1 + log(24/(0,03 × 60)) = 6,1 + log(13,3) = 6,1 + 1,12 = 7,22. HCO3- normal con PaCO2 alta es acidosis respiratoria aguda.',
      conceptRef: 'Ecuación de Henderson-Hasselbalch y acidosis respiratoria aguda',
    },
  },
  {
    id: 'fis-r2-q027',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q027',
      question:
        'En la acidosis crónica, ¿de qué molécula obtiene el túbulo proximal el amonio que excreta y qué gana el plasma en ese proceso?',
      options: [
        'De la glutamina; por cada NH4+ excretado se genera HCO3- nuevo que pasa al plasma',
        'De la urea filtrada; el plasma pierde HCO3- en igual cantidad',
        'Del ácido úrico; el plasma gana H+ libre',
        'De la creatinina; no hay cambios en el bicarbonato plasmático',
      ],
      correctIndex: 0,
      explanation:
        'La amoniogénesis proximal metaboliza glutamina, produce NH4+ que se excreta atrapando H+ y genera HCO3- nuevo para el plasma. Es el sistema adaptable principal de excreción ácida renal.',
      conceptRef: 'Amoniogénesis renal a partir de glutamina y nuevo bicarbonato',
    },
  },
  {
    id: 'fis-r2-q028',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q028',
      question:
        'La presión arterial media de un paciente sube de 90 a 140 mmHg y el filtrado glomerular casi no cambia. ¿Qué mecanismos explican esa autorregulación renal?',
      options: [
        'Solo la acción de la ADH sobre el colector',
        'Solo el aumento de la presión oncótica capilar',
        'La dilatación eferente mediada por prostaglandinas como único mecanismo',
        'El mecanismo miogénico de la arteriola aferente y la retroalimentación tubuloglomerular, eficaces entre unos 75 y 160 mmHg',
      ],
      correctIndex: 3,
      explanation:
        'Entre unos 75 y 160 mmHg de presión arterial, el mecanismo miogénico aferente y la retroalimentación tubuloglomerular mantienen casi constantes el flujo renal y el FG.',
      conceptRef: 'Autorregulación renal: mecanismo miogénico y feedback tubuloglomerular',
    },
  },
  {
    id: 'fis-r2-q029',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q029',
      question:
        'Tras una comida grasa, la colecistoquinina contrae la vesícula biliar. ¿Qué ocurre simultáneamente con el esfínter de Oddi?',
      options: [
        'Se contrae con más fuerza para impedir la salida de bilis',
        'Se relaja, permitiendo que la bilis y el jugo pancreático lleguen al duodeno',
        'No se modifica, porque solo responde a la secretina',
        'Se cierra por acción del nervio vago',
      ],
      correctIndex: 1,
      explanation:
        'La CCK contrae la vesícula y relaja el esfínter de Oddi de forma coordinada, de modo que la bilis fluye al duodeno cuando llegan grasas y proteínas.',
      conceptRef: 'Acción coordinada de la CCK sobre vesícula y esfínter de Oddi',
    },
  },
  {
    id: 'fis-r2-q030',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q030',
      question:
        'El quimo ácido que entra al duodeno libera secretina. ¿Cuál es su acción principal sobre el páncreas?',
      options: [
        'Estimula las células acinares a secretar tripsinógeno',
        'Inhibe toda secreción pancreática',
        'Estimula la secreción ductal rica en bicarbonato que neutraliza el ácido duodenal',
        'Estimula la secreción de insulina por las células beta',
      ],
      correctIndex: 2,
      explanation:
        'La secretina actúa sobre las células ductales pancreáticas y biliares aumentando la secreción de bicarbonato, que neutraliza el quimo ácido y protege la mucosa duodenal.',
      conceptRef: 'Secretina y secreción ductal pancreática de bicarbonato',
    },
  },
  {
    id: 'fis-r2-q031',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q031',
      question:
        'Cuando el flujo salival aumenta mucho durante la masticación, ¿cómo cambia la composición de la saliva respecto a la basal?',
      options: [
        'El Na+ y el Cl- suben y la saliva se acerca a la composición del plasma, porque hay menos tiempo de modificación ductal',
        'El Na+ cae casi a cero y el K+ sube a diez veces el plasma',
        'La saliva se vuelve hipertónica respecto al plasma',
        'El bicarbonato desaparece por completo de la saliva',
      ],
      correctIndex: 0,
      explanation:
        'Con flujo alto, los conductos tienen menos tiempo para reabsorber NaCl y secretar K+, así que la saliva se parece más al plasma. En reposo es hipotónica, con Na+ y Cl- cerca de 15 mEq/L y K+ cerca de 30 mEq/L.',
      conceptRef: 'Secreción salival y modificación ductal según flujo',
    },
  },
  {
    id: 'fis-r2-q032',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-acido-clorhidrico',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q032',
      question:
        'El pepsinógeno se activa a pepsina en la luz gástrica. ¿En qué condición ocurre esa activación y cuándo se inactiva la pepsina?',
      options: [
        'A pH neutro; se inactiva solo con bilis',
        'Solo en presencia de secretina; se inactiva con gastrina',
        'A pH alcalino del duodeno; se inactiva en el estómago',
        'A pH ácido, con óptimo cerca de 1,8 a 3,5; por encima de pH 5 la pepsina se inactiva',
      ],
      correctIndex: 3,
      explanation:
        'El HCl de las células parietales convierte el pepsinógeno de las células principales en pepsina, activa a pH muy ácido. Al pasar al duodeno y subir el pH por encima de 5, la pepsina se inactiva.',
      conceptRef: 'Activación del pepsinógeno y pH óptimo de la pepsina',
    },
  },
  {
    id: 'fis-r2-q033',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q033',
      question:
        '¿Qué distingue a los movimientos de masa del colon de las contracciones haustrales?',
      options: [
        'Los de masa mezclan sin propulsar y las haustrales propulsan',
        'Los de masa son contracciones propulsivas largas, pocas veces al día y a menudo tras las comidas; las haustrales segmentan y mezclan',
        'Ambos ocurren solo durante el ayuno nocturno',
        'Los de masa ocurren en el esófago y las haustrales en el estómago',
      ],
      correctIndex: 1,
      explanation:
        'Los movimientos de masa propulsan el contenido colónico a grandes distancias, 1 a 3 veces al día, estimulados por los reflejos gastrocólico y duodenocólico. Las haustraciones son segmentarias y mezclan.',
      conceptRef: 'Motilidad colónica: movimientos de masa y haustraciones',
    },
  },
  {
    id: 'fis-r2-q034',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-higado-ictericias',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q034',
      question:
        'En una crisis hemolítica con ictericia prehepática, ¿qué hallazgo es el esperado?',
      options: [
        'Bilirrubina no conjugada elevada, sin bilirrubina en orina y heces hipercólicas por más urobilinógeno',
        'Bilirrubina conjugada elevada con coluria y acolia',
        'Coluria intensa con heces pálidas y prurito',
        'Bilirrubinuria con urobilinógeno urinario ausente',
      ],
      correctIndex: 0,
      explanation:
        'La hemólisis aumenta la bilirrubina no conjugada, que no es hidrosoluble y no pasa a la orina. Llega más pigmento al intestino, sube el urobilinógeno y las heces se oscurecen.',
      conceptRef: 'Ictericia prehepática (hemolítica)',
    },
  },
  {
    id: 'fis-r2-q035',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-presion-arterial',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r2-q035',
      question:
        'En los primeros segundos de una hemorragia aguda con caída de la presión arterial, ¿qué cambio en los barorreceptores desencadena la respuesta compensadora?',
      options: [
        'Aumenta su descarga y eso activa el parasimpático',
        'Dejan de responder porque se adaptan de inmediato',
        'Disminuye su descarga al caer el estiramiento arterial, lo que desinhibe el centro vasomotor y aumenta la actividad simpática',
        'Su descarga se vuelve rítmica con la respiración',
      ],
      correctIndex: 2,
      explanation:
        'Al caer la presión, los barorreceptores carotídeos y aórticos descargan menos; esa menor señal inhibidora desinhibe el centro vasomotor y dispara la respuesta simpática inmediata.',
      conceptRef: 'Reflejo barorreceptor en hipotensión aguda',
    },
  },
  {
    id: 'fis-r2-q036',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q036',
      question:
        'Un paciente taquipneico respira con volumen corriente de 300 ml, espacio muerto de 150 ml y frecuencia de 20 por minuto. ¿Cuál es su ventilación alveolar y por qué puede retener CO2 pese a ventilar 6 L/min en total?',
      options: [
        '6,0 L/min, porque toda la ventilación minuto llega a los alveolos',
        '1,5 L/min, porque el espacio muerto se resta dos veces',
        '4,5 L/min, valor normal que descarta retención de CO2',
        '3,0 L/min, porque la mitad de cada respiración se pierde en el espacio muerto',
      ],
      correctIndex: 3,
      explanation:
        'Ventilación alveolar = (300 - 150) × 20 = 3000 ml/min. La ventilación minuto es 6 L/min, pero con respiraciones superficiales la fracción de espacio muerto es enorme y la ventilación alveolar cae.',
      conceptRef: 'Respiración superficial y caída de la ventilación alveolar',
    },
  },
  {
    id: 'fis-r2-q037',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q037',
      question:
        'En una ciudad a gran altura la presión atmosférica es de 500 mmHg. Respirando aire ambiente, con PaCO2 de 30 mmHg y cociente respiratorio de 0,8, ¿cuál es la PAO2?',
      options: [
        '100 mmHg, igual que a nivel del mar',
        '58 mmHg aproximadamente',
        '30 mmHg, igual a la PaCO2',
        '95 mmHg, sin restar el efecto del CO2',
      ],
      correctIndex: 1,
      explanation:
        'PAO2 = 0,21 × (500 - 47) - 30/0,8 = 95 - 37,5 = 57,5, cerca de 58 mmHg. La hiperventilación que baja la PaCO2 a 30 compensa en parte la menor presión barométrica.',
      conceptRef: 'Ecuación del gas alveolar en altura',
    },
  },
  {
    id: 'fis-r2-q038',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q038',
      question:
        'Un paciente sedado hipoventila: PaO2 de 60 mmHg, PaCO2 de 70 mmHg y gradiente alveolo-arterial normal. ¿Qué conclusión es correcta?',
      options: [
        'Hay shunt intrapulmonar importante como causa principal',
        'La hipoxemia es por alteración de la difusión',
        'La hipoxemia se explica por la hipoventilación alveolar, sin necesidad de enfermedad del parénquima pulmonar',
        'El gradiente normal descarta que exista hipoxemia',
      ],
      correctIndex: 2,
      explanation:
        'En la hipoventilación pura sube la PaCO2 y baja la PAO2 según la ecuación del gas alveolar, con gradiente A-a normal. Un gradiente aumentado apuntaría a V/Q, shunt o difusión.',
      conceptRef: 'Hipoventilación alveolar pura con gradiente A-a normal',
    },
  },
  {
    id: 'fis-r2-q039',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-relacion-vq-control',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q039',
      question:
        '¿Qué diferencia a un shunt verdadero, como en una atelectasia completa, de un desequilibrio V/Q leve frente al oxígeno al 100%?',
      options: [
        'Ambos corrigen por completo la PaO2 con oxígeno al 100%',
        'El shunt corrige mejor que el desequilibrio V/Q',
        'Ninguno responde porque el oxígeno no llega a la sangre',
        'La hipoxemia por shunt responde mal al oxígeno al 100%, porque la sangre shuntada no pasa por alveolos ventilados',
      ],
      correctIndex: 3,
      explanation:
        'En el shunt, parte de la sangre venosa llega a la circulación sistémica sin oxigenarse; subir la FiO2 no la alcanza y la PaO2 mejora poco. En el desequilibrio V/Q sin shunt, el oxígeno suplementario sí corrige bien.',
      conceptRef: 'Shunt verdadero vs. desequilibrio V/Q ante O2 al 100%',
    },
  },
  {
    id: 'fis-r2-q040',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-espirograma-patologia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q040',
      question:
        'Una espirometría muestra VEF1 de 1,8 L, capacidad vital forzada de 2,0 L y capacidad pulmonar total reducida. ¿Cuál es el índice de Tiffeneau y el patrón?',
      options: [
        '90%, patrón restrictivo',
        '40%, patrón obstructivo',
        '50%, patrón mixto obligado',
        '110%, valor imposible en cualquier patrón',
      ],
      correctIndex: 0,
      explanation:
        'Tiffeneau = 1,8/2,0 = 0,90, es decir 90%, con volúmenes totales reducidos: patrón restrictivo. En la obstrucción el índice cae por debajo del 70%.',
      conceptRef: 'Cálculo de índice de Tiffeneau en patrón restrictivo',
    },
  },
  {
    id: 'fis-r2-q041',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-espirograma-patologia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q041',
      question:
        'En el enfisema con atrapamiento aéreo, ¿qué cambio de volúmenes pulmonares es característico?',
      options: [
        'Disminución del volumen residual y de la capacidad residual funcional',
        'Aumento del volumen residual y de la capacidad residual funcional, con hiperinsuflación',
        'Capacidad pulmonar total muy disminuida con Tiffeneau alto',
        'Volumen corriente igual a la capacidad vital',
      ],
      correctIndex: 1,
      explanation:
        'La pérdida de retroceso elástico y el colapso espiratorio de la vía aérea atrapan aire: suben el volumen residual y la capacidad residual funcional, con hiperinsuflación típica del enfisema.',
      conceptRef: 'Volúmenes pulmonares en enfisema e hiperinsuflación',
    },
  },
  {
    id: 'fis-r2-q042',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q042',
      question:
        'Según la ley de Poiseuille, si el radio de un bronquiolo se reduce a la mitad por broncoconstricción, ¿qué ocurre con la resistencia al flujo de ese segmento?',
      options: [
        'Se duplica',
        'Se cuadruplica',
        'Aumenta unas 16 veces',
        'No cambia si la presión se mantiene',
      ],
      correctIndex: 2,
      explanation:
        'La resistencia es inversamente proporcional al radio elevado a la cuarta potencia: (1/0,5)^4 = 16. Por eso pequeños cambios de calibre bronquial tienen efectos enormes en el asma.',
      conceptRef: 'Ley de Poiseuille y resistencia de las vías aéreas',
    },
  },
  {
    id: 'fis-r2-q043',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q043',
      question:
        'Dos alveolos de distinto tamaño están conectados entre sí. Sin surfactante, ¿qué tendería a ocurrir según la ley de Laplace?',
      options: [
        'El alveolo grande se vaciaría en el pequeño',
        'Ambos mantendrían su tamaño sin cambios',
        'El alveolo pequeño se expandiría hasta igualar al grande',
        'El alveolo pequeño, con mayor presión de colapso por su menor radio, tendería a vaciarse en el grande',
      ],
      correctIndex: 3,
      explanation:
        'Presión de colapso = 2T/r: a menor radio, mayor presión. Sin surfactante el alveolo pequeño se vacía en el grande. El surfactante se concentra más en el alveolo pequeño y estabiliza ambos.',
      conceptRef: 'Ley de Laplace y estabilidad alveolar con surfactante',
    },
  },
  {
    id: 'fis-r2-q044',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q044',
      question:
        'Con hemoglobina de 15 g/dl, saturación arterial de 98% y PaO2 de 100 mmHg, ¿cuál es el contenido arterial de oxígeno aproximado?',
      options: [
        '15 ml de O2 por dl de sangre',
        '20 ml de O2 por dl de sangre',
        '10 ml de O2 por dl de sangre',
        '0,3 ml de O2 por dl de sangre',
      ],
      correctIndex: 1,
      explanation:
        'CaO2 = 1,34 × 15 × 0,98 + 0,003 × 100 = 19,7 + 0,3 = 20 ml/dl. Casi todo el oxígeno viaja unido a la hemoglobina; el disuelto aporta solo 0,3 ml/dl.',
      conceptRef: 'Contenido arterial de oxígeno (CaO2)',
    },
  },
  {
    id: 'fis-r2-q045',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q045',
      question: '¿Qué describe el efecto Haldane?',
      options: [
        'La oxigenación de la hemoglobina en el pulmón facilita la liberación de CO2, y la desoxigenación en los tejidos facilita su captación',
        'El aumento de H+ disminuye la afinidad de la hemoglobina por el O2',
        'El 2,3-BPG aumenta la afinidad de la hemoglobina por el O2',
        'La temperatura baja desplaza la curva de la hemoglobina a la derecha',
      ],
      correctIndex: 0,
      explanation:
        'El efecto Haldane es el recíproco del Bohr: la hemoglobina desoxigenada transporta más CO2 e H+, y al oxigenarse en el pulmón libera CO2. El efecto Bohr describe el impacto del CO2 y el H+ sobre la afinidad por el O2.',
      conceptRef: 'Efecto Haldane vs. efecto Bohr',
    },
  },
  {
    id: 'fis-r2-q046',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-relacion-vq-control',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q046',
      question:
        'Una lesión que elimina el centro neumotáxico y además se seccionan ambos vagos produce ¿qué patrón respiratorio?',
      options: [
        'Apneusis: inspiraciones prolongadas con pausas en inspiración',
        'Respiración rápida y superficial permanente',
        'Apnea inmediata y definitiva',
        'Respiración normal, porque esos centros no participan en el ritmo',
      ],
      correctIndex: 0,
      explanation:
        'El centro neumotáxico y las aferencias vagales de Hering-Breuer son los dos frenos de la inspiración. Sin ambos, la rampa inspiratoria no se corta y aparece la apneusis.',
      conceptRef: 'Control protuberancial de la respiración y apneusis',
    },
  },
  {
    id: 'fis-r2-q047',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q047',
      question:
        'Un paciente asmático mejora con salbutamol inhalado y empeora con estímulos colinérgicos. ¿Qué receptores explican ambos efectos?',
      options: [
        'Beta-1 broncoconstrictor y muscarínico M3 broncodilatador',
        'Alfa-1 broncodilatador y beta-2 broncoconstrictor',
        'Beta-2 broncodilatador, vía AMPc, y muscarínico M3 broncoconstrictor',
        'Solo receptores de histamina en ambos casos',
      ],
      correctIndex: 2,
      explanation:
        'El agonista beta-2 eleva el AMPc del músculo liso bronquial y lo relaja: broncodilatación. La acetilcolina sobre receptores M3 contrae ese músculo y aumenta la secreción: broncoconstricción.',
      conceptRef: 'Control autonómico del músculo liso bronquial (beta-2 y M3)',
    },
  },
  {
    id: 'fis-r2-q048',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-mecanica-ventilatoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q048',
      question:
        'Al final de una espiración tranquila, la presión alveolar es de 0 cmH2O y la pleural de -5 cmH2O. ¿Cuál es la presión transpulmonar y qué representa?',
      options: [
        '-5 cmH2O, la presión que colapsa el pulmón',
        '0 cmH2O, porque ambas presiones se anulan',
        '5 cmH2O, pero representa solo la presión de la pared torácica',
        '5 cmH2O, la presión de distensión que mantiene el pulmón expandido contra su retroceso elástico',
      ],
      correctIndex: 3,
      explanation:
        'Presión transpulmonar = presión alveolar - presión pleural = 0 - (-5) = 5 cmH2O. Es la presión que distiende el pulmón y equilibra su tendencia al colapso en la capacidad residual funcional.',
      conceptRef: 'Presión transpulmonar y equilibrio en CRF',
    },
  },
  {
    id: 'fis-r2-q049',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-hematosis-transporte-o2',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q049',
      question: '¿Qué valores corresponden a la sangre venosa mixta en reposo?',
      options: [
        'PO2 de 100 mmHg, PCO2 de 40 mmHg y saturación de 98%',
        'PO2 de 40 mmHg, PCO2 de 45 mmHg y saturación cercana a 75%',
        'PO2 de 60 mmHg, PCO2 de 60 mmHg y saturación de 90%',
        'PO2 de 20 mmHg, PCO2 de 40 mmHg y saturación de 40%',
      ],
      correctIndex: 1,
      explanation:
        'La sangre venosa mixta, muestreada en la arteria pulmonar, tiene PO2 cerca de 40 mmHg, PCO2 cerca de 45 mmHg y saturación alrededor del 75% en reposo.',
      conceptRef: 'Gases y saturación de la sangre venosa mixta',
    },
  },
  {
    id: 'fis-r2-q050',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-tubular',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q050',
      question:
        'Una sustancia tiene clearance de 300 ml/min con filtrado glomerular de 125 ml/min. ¿Qué se concluye sobre su manejo tubular neto?',
      options: [
        'Hay secreción tubular neta, porque su clearance supera al filtrado glomerular',
        'Hay reabsorción neta completa',
        'No se filtra en el glomérulo',
        'Su manejo es idéntico al de la inulina',
      ],
      correctIndex: 0,
      explanation:
        'Si el clearance supera al FG, el túbulo agregó sustancia a la orina: secreción neta, como ocurre con el PAH. Si es menor que el FG, hay reabsorción neta.',
      conceptRef: 'Interpretación del clearance respecto al filtrado glomerular',
    },
  },
  {
    id: 'fis-r2-q051',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q051',
      question:
        'La creatinina urinaria es de 120 mg/dl, la plasmática de 1,2 mg/dl y el flujo urinario de 1 ml/min. ¿Cuál es el clearance de creatinina y su relación con el filtrado glomerular real?',
      options: [
        '10 ml/min, muy por debajo del FG real',
        '1000 ml/min, igual al flujo sanguíneo renal',
        '50 ml/min, la mitad del FG por reabsorción de creatinina',
        '100 ml/min, ligeramente mayor que el FG real porque algo de creatinina se secreta',
      ],
      correctIndex: 3,
      explanation:
        'Clearance = 120 × 1 / 1,2 = 100 ml/min. La creatinina se filtra y además se secreta en pequeña cantidad, así que su clearance sobreestima algo el FG verdadero.',
      conceptRef: 'Clearance de creatinina y secreción tubular leve',
    },
  },
  {
    id: 'fis-r2-q052',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-patologias-renales',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q052',
      question:
        'Un paciente con necrosis tubular aguda tiene Na+ urinario de 80 mEq/L, Na+ plasmático de 140 mEq/L, creatinina urinaria de 40 mg/dl y plasmática de 2 mg/dl. ¿Cuál es su FENa y qué indica?',
      options: [
        '0,14%, causa prerrenal',
        '2,9%, túbulo dañado que no reabsorbe sodio, compatible con necrosis tubular',
        '0,57%, valor normal',
        '29%, error de cálculo sin significado',
      ],
      correctIndex: 1,
      explanation:
        'FENa = (80 × 2)/(140 × 40) × 100 = 2,9%. Por encima del 2% el túbulo lesionado no conserva sodio, a diferencia de la causa prerrenal con FENa menor del 1%.',
      conceptRef: 'FENa elevada en necrosis tubular aguda',
    },
  },
  {
    id: 'fis-r2-q053',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-sodio-potasio',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q053',
      question:
        'Con filtrado glomerular de 180 L/día y Na+ plasmático de 140 mEq/L, ¿cuál es la carga filtrada diaria de sodio?',
      options: ['1400 mEq/día', '2520 mEq/día', '25200 mEq/día', '180 mEq/día'],
      correctIndex: 2,
      explanation:
        'Carga filtrada = 180 L/día × 140 mEq/L = 25200 mEq/día. El riñón reabsorbe más del 99% de esa carga; pequeñas variaciones fraccionales cambian mucho el balance de sodio.',
      conceptRef: 'Carga filtrada diaria y manejo renal de sodio',
    },
  },
  {
    id: 'fis-r2-q054',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q054',
      question:
        '¿Qué diferencia hay entre vasoconstricción aferente y eferente sobre el filtrado glomerular y el flujo plasmático renal?',
      options: [
        'La aferente baja el flujo plasmático y el FG; la eferente moderada baja el flujo plasmático pero sostiene o eleva el FG y la fracción de filtrado',
        'Ambas elevan el FG en igual medida',
        'La eferente baja el FG y la aferente lo eleva',
        'Ninguna modifica la fracción de filtrado',
      ],
      correctIndex: 0,
      explanation:
        'Constreñir la aferente reduce presión y flujo glomerular: caen FPR y FG. Constreñir la eferente reduce el FPR pero eleva la presión glomerular, sosteniendo el FG y aumentando la fracción de filtrado, como hace la angiotensina II.',
      conceptRef: 'Resistencias arteriolar aferente y eferente sobre FG y FPR',
    },
  },
  {
    id: 'fis-r2-q055',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-glomerular',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q055',
      question:
        'Si llega más NaCl a la mácula densa, ¿qué respuesta produce la retroalimentación tubuloglomerular?',
      options: [
        'Dilatación aferente y aumento del filtrado glomerular',
        'Vasoconstricción aferente mediada en parte por adenosina, con caída del filtrado glomerular',
        'Secreción inmediata de ADH',
        'Aumento de la reabsorción proximal de glucosa',
      ],
      correctIndex: 1,
      explanation:
        'La mácula densa sensa el NaCl distal; si sube, señaliza vasoconstricción de la arteriola aferente del mismo glomérulo y el FG baja. Es un brazo de la autorregulación renal.',
      conceptRef: 'Mácula densa y retroalimentación tubuloglomerular',
    },
  },
  {
    id: 'fis-r2-q056',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q056',
      question:
        'La acetazolamida inhibe la anhidrasa carbónica del túbulo proximal. ¿Qué efecto ácido-base y urinario produce?',
      options: [
        'Orina ácida con retención de bicarbonato y alcalosis metabólica',
        'Sin cambios, porque el bicarbonato no se reabsorbe en el proximal',
        'Aumento de la excreción de amonio como efecto principal',
        'Pérdida urinaria de bicarbonato con orina alcalina y tendencia a acidosis metabólica',
      ],
      correctIndex: 3,
      explanation:
        'Cerca del 80 a 90% del HCO3- filtrado se reabsorbe en el proximal gracias a la anhidrasa carbónica. Inhibirla produce bicarbonaturia, orina alcalina y acidosis metabólica hiperclorémica.',
      conceptRef: 'Reabsorción proximal de bicarbonato y anhidrasa carbónica',
    },
  },
  {
    id: 'fis-r2-q057',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-sodio-potasio',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q057',
      question:
        'La aldosterona actúa sobre las células principales del colector cortical. ¿Qué transporte estimula?',
      options: [
        'Reabsorción de K+ y secreción de Na+',
        'Secreción de agua hacia la luz tubular',
        'Reabsorción de Na+ por canales ENaC, con secreción de K+ y de H+',
        'Reabsorción de glucosa por cotransporte con sodio',
      ],
      correctIndex: 2,
      explanation:
        'La aldosterona aumenta los canales ENaC y la Na+/K+ ATPasa de la célula principal: entra Na+, se secreta K+ y se favorece la secreción de H+ por las células intercaladas.',
      conceptRef: 'Acción tubular de la aldosterona en el túbulo colector',
    },
  },
  {
    id: 'fis-r2-q058',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-regulacion-osmolaridad',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q058',
      question:
        'Un paciente con diabetes insípida central elimina 5 ml/min de orina con osmolaridad de 60 mOsm/kg y osmolaridad plasmática de 300 mOsm/kg. ¿Cuál es su clearance de agua libre?',
      options: [
        '-4 ml/min, orina concentrada',
        '+4 ml/min, excreción de agua libre por falta de ADH',
        '0 ml/min, orina isoosmótica',
        '+1 ml/min, igual al clearance osmolar',
      ],
      correctIndex: 1,
      explanation:
        'Clearance osmolar = 60 × 5 / 300 = 1 ml/min. Clearance de agua libre = 5 - 1 = +4 ml/min: positivo, el riñón pierde agua libre por ausencia de ADH.',
      conceptRef: 'Clearance de agua libre positivo y diabetes insípida',
    },
  },
  {
    id: 'fis-r2-q059',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-regulacion-osmolaridad',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q059',
      question:
        'Si la carga diaria de solutos a excretar es de 600 mOsm y la osmolaridad urinaria máxima es de 1200 mOsm/kg, ¿cuál es el volumen urinario mínimo obligatorio?',
      options: ['2 L/día', '1 L/día', '0,5 L/día', '0,25 L/día'],
      correctIndex: 2,
      explanation:
        'Volumen mínimo = 600/1200 = 0,5 L/día. Es el volumen obligatorio para excretar los solutos aun con concentración máxima; por eso la oliguria se define por debajo de unos 400 a 500 ml/día.',
      conceptRef: 'Volumen urinario obligatorio y capacidad máxima de concentración',
    },
  },
  {
    id: 'fis-r2-q060',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q060',
      question:
        'En una alcalosis metabólica con HCO3- de 36 mEq/L, ¿qué PaCO2 se espera como compensación respiratoria?',
      options: [
        '40 mmHg, sin compensación posible',
        '26 mmHg, por hiperventilación',
        '60 mmHg, igual al aumento del bicarbonato',
        'Cerca de 48 mmHg, por hipoventilación compensadora',
      ],
      correctIndex: 3,
      explanation:
        'La PaCO2 esperada sube unos 0,7 mmHg por cada 1 mEq/L que sube el HCO3-: 40 + 0,7 × 12 = 48,4 mmHg. La hipoventilación compensadora está limitada por la hipoxemia que genera.',
      conceptRef: 'Compensación respiratoria de la alcalosis metabólica',
    },
  },
  {
    id: 'fis-r2-q061',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q061',
      question:
        'Con HCO3- de 24 mEq/L y PaCO2 de 20 mmHg por hiperventilación aguda, ¿cuál es el pH según Henderson-Hasselbalch?',
      options: ['7,40', '7,22', '7,70', '6,80'],
      correctIndex: 2,
      explanation:
        'pH = 6,1 + log(24/(0,03 × 20)) = 6,1 + log(40) = 6,1 + 1,60 = 7,70. Es alcalosis respiratoria aguda, antes de la compensación renal que bajaría el HCO3-.',
      conceptRef: 'Henderson-Hasselbalch en alcalosis respiratoria aguda',
    },
  },
  {
    id: 'fis-r2-q062',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-equilibrio-acido-base',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q062',
      question:
        'Un paciente tiene Na+ de 140, Cl- de 100 y HCO3- de 15 mEq/L. ¿Cuál es su anión gap y qué sugiere?',
      options: [
        '25 mEq/L, elevado: acidosis metabólica por ácidos no medidos, como lactato o cetoácidos',
        '5 mEq/L, bajo: alcalosis metabólica',
        '12 mEq/L, normal: pérdida digestiva de bicarbonato',
        '45 mEq/L, imposible de interpretar',
      ],
      correctIndex: 0,
      explanation:
        'Anión gap = 140 - (100 + 15) = 25 mEq/L, elevado sobre el normal cercano a 12. Indica acidosis metabólica por acumulación de aniones no medidos, como lactato o cetoácidos.',
      conceptRef: 'Cálculo e interpretación del anión gap',
    },
  },
  {
    id: 'fis-r2-q063',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-funcion-tubular',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q063',
      question:
        '¿Por qué aparece glucosa en orina cuando la glucemia supera unos 200 mg/dl, aunque el transporte máximo total aún no se alcanzó?',
      options: [
        'Porque la glucosa deja de filtrarse a esa concentración',
        'Por el fenómeno de splay: las nefronas tienen Tm distintos y algunas se saturan antes que el conjunto',
        'Porque la insulina bloquea el cotransporte proximal',
        'Porque el túbulo distal secreta glucosa',
      ],
      correctIndex: 1,
      explanation:
        'El umbral renal cercano a 200 mg/dl refleja el splay: nefronas con menor Tm se saturan y pierden glucosa antes de que la carga filtrada total alcance el Tm de 375 mg/min.',
      conceptRef: 'Umbral renal de glucosa y fenómeno de splay',
    },
  },
  {
    id: 'fis-r2-q064',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q064',
      question:
        'El GIP se libera desde células K del duodeno tras la ingesta de glucosa y grasas. ¿Cuál es su función fisiológica principal?',
      options: [
        'Estimular la secreción ductal de bicarbonato pancreático',
        'Contraer la vesícula biliar',
        'Actuar como incretina: potenciar la secreción de insulina dependiente de glucosa',
        'Estimular el complejo motor migratorio del ayuno',
      ],
      correctIndex: 2,
      explanation:
        'El GIP es una incretina: potencia la liberación de insulina cuando la glucemia sube tras comer. Su efecto de frenar el vaciamiento gástrico es débil comparado con el de la CCK.',
      conceptRef: 'Hormonas gastrointestinales: GIP y efecto incretina',
    },
  },
  {
    id: 'fis-r2-q065',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q065',
      question:
        '¿Qué estímulo duodenal libera principalmente secretina y cuál libera principalmente CCK?',
      options: [
        'Ambas se liberan solo por distensión gástrica',
        'La secretina por grasas y la CCK por ácido',
        'Ambas se liberan por la llegada de bilis',
        'La secretina por el ácido del quimo y la CCK por grasas y productos de digestión proteica',
      ],
      correctIndex: 3,
      explanation:
        'El ácido duodenal libera secretina, que aporta bicarbonato; las grasas y péptidos liberan CCK, que contrae la vesícula, estimula enzimas pancreáticas y frena el vaciamiento gástrico.',
      conceptRef: 'Estímulos de liberación de secretina y CCK',
    },
  },
  {
    id: 'fis-r2-q066',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q066',
      question:
        'Un exceso de aldosterona, ¿qué efecto tiene sobre la composición de la saliva?',
      options: [
        'Aumenta el Na+ salival y baja el K+',
        'No modifica la saliva, porque actúa solo en el riñón',
        'Aumenta la secreción de bicarbonato salival como efecto principal',
        'Reduce el Na+ salival y aumenta el K+, por mayor reabsorción ductal de Na+ a cambio de K+',
      ],
      correctIndex: 3,
      explanation:
        'Los conductos salivales responden a la aldosterona como el colector renal: reabsorben más Na+ y secretan más K+, bajando el Na+ y subiendo el K+ de la saliva final.',
      conceptRef: 'Regulación ductal de la saliva por aldosterona',
    },
  },
  {
    id: 'fis-r2-q067',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-acido-clorhidrico',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q067',
      question:
        'La gastrina estimula la secreción ácida gástrica. ¿Sobre qué célula y bomba actúa en última instancia ese ácido?',
      options: [
        'Célula principal, bomba de pepsinógeno',
        'Célula mucosa superficial, canal de cloruro',
        'Célula G, bomba de bicarbonato',
        'Célula parietal, H+/K+ ATPasa que secreta H+ a la luz',
      ],
      correctIndex: 3,
      explanation:
        'La gastrina, de las células G antrales, estimula directa e indirectamente a la célula parietal, cuya H+/K+ ATPasa es el paso final de la secreción de HCl. Las células principales secretan pepsinógeno.',
      conceptRef: 'Célula parietal, gastrina y bomba H+/K+ ATPasa',
    },
  },
  {
    id: 'fis-r2-q068',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-digestion-quimica',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q068',
      question:
        '¿Qué afirmación sobre las ondas lentas del tubo digestivo es correcta?',
      options: [
        'Son contracciones fásicas que propulsan el quimo',
        'Se originan en el plexo submucoso de Meissner',
        'Las generan las células intersticiales de Cajal y fijan la frecuencia máxima de contracción: cerca de 3 por minuto en el estómago y hasta 12 por minuto en el duodeno',
        'Su frecuencia es igual en todo el tubo digestivo',
      ],
      correctIndex: 2,
      explanation:
        'Las ondas lentas son oscilaciones del potencial de membrana generadas por las células de Cajal, el ritmo eléctrico básico. Solo producen contracción si se superponen potenciales en espiga; su frecuencia varía por segmento.',
      conceptRef: 'Células intersticiales de Cajal y ondas lentas digestivas',
    },
  },
  {
    id: 'fis-r2-q069',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 2',
    topicId: 'fisio-higado-ictericias',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q069',
      question:
        'Un cálculo obstruye el colédoco. ¿Qué conjunto de hallazgos se espera?',
      options: [
        'Ictericia con coluria, acolia, prurito y riesgo de déficit de vitamina K por malabsorción de grasas',
        'Ictericia sin coluria y heces hipercólicas',
        'Ictericia con urobilinógeno urinario muy aumentado y heces oscuras',
        'Ausencia de ictericia porque la bilirrubina no conjugada no se acumula',
      ],
      correctIndex: 0,
      explanation:
        'La obstrucción biliar acumula bilirrubina conjugada hidrosoluble: coluria, acolia por falta de pigmento intestinal, prurito por sales biliares y malabsorción de vitaminas liposolubles como la vitamina K.',
      conceptRef: 'Ictericia obstructiva (colestásica)',
    },
  },
  {
    id: 'fis-r2-q070',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 1',
    topicId: 'fisio-presion-arterial',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r2-q070',
      question:
        'En la hipertensión arterial crónica, ¿por qué los barorreceptores no corrigen la presión elevada de forma permanente?',
      options: [
        'Porque dejan de existir en la pared arterial',
        'Porque se reajustan o resetean al nuevo nivel de presión y defienden ese valor más alto',
        'Porque el centro vasomotor se vuelve insensible al simpático',
        'Porque la ADH bloquea su descarga',
      ],
      correctIndex: 1,
      explanation:
        'Los barorreceptores se adaptan en días al nivel crónico de presión: se resetean y pasan a defender la presión alta como si fuera el valor normal, por lo que no corrigen la hipertensión sostenida.',
      conceptRef: 'Adaptación (reseteo) de los barorreceptores en HTA crónica',
    },
  },
];

export const FISIOLOGIA_FACULTY_QUESTIONS: FacultyQuestion[] = [
  ...FISIOLOGIA_REPASO_1ERA_QUESTIONS,
  ...FISIOLOGIA_REPASO_2ERA_QUESTIONS,
  ...FISIOLOGIA_REPASO_3ERA_QUESTIONS,
];
