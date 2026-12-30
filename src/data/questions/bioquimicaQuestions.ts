import type { FacultyQuestion } from './facultyBank';

/**
 * Banco real de exámenes de facultad — Bioquímica.
 * Organizado por ERA para facilitar la incorporación incremental de nuevas ERAs.
 *
 * ERA 1: 268 preguntas únicas verificadas con gabarito y explicación.
 * ERA 2: 100 preguntas únicas verificadas con gabarito y explicación (Parte 1).
 */
export const BIOQUIMICA_ERA1_QUESTIONS: FacultyQuestion[] = [
  {
    "id": "bioq-era1-q001",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q001",
      "question": "En un caso de abdomen agudo, cuál de las siguientes determinaciones NO solicitaría?",
      "options": [
        "Amilasa",
        "Fosfatasa alcalina",
        "Creatina fosfoquinasa",
        "Lipasa"
      ],
      "correctIndex": 2,
      "explanation": "En abdomen agudo se piden amilasa, lipasa y fosfatasa alcalina por páncreas y vía biliar. La creatina fosfoquinasa es marcador muscular y cardíaco, no abdominal.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q002",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q002",
      "question": "Indique el enunciado CORRECTO en relación con las vitaminas y el complejo PDH",
      "options": [
        "El pirofosfato de tiamina es la forma activa de la vitamina B1 y participa como coenzima de la del Complejo PDH.",
        "El ácido lipoico se sintetiza a partir de ácido pantoténico.",
        "La CoA-SH presenta en su estructura niacina, vitamina del complejo B.",
        "La riboflavina es una vitamina precursora del NAD, que es grupo prostético del complejo multienzimático PDH"
      ],
      "correctIndex": 0,
      "explanation": "El pirofosfato de tiamina, forma activa de la vitamina B1, es coenzima de la piruvato deshidrogenasa (E1) del complejo PDH.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q003",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q003",
      "question": "En relación con el complejo PDH y su regulación, indique el enunciado CORRECTO:",
      "options": [
        "Una disminución en la relación ATP/ADP activa PDH-fosfatasa.",
        "Se activa por fosforilación mediada por PDH-quinasa cuando los niveles de energía son bajos.",
        "Se inhibe por acumulación de piruvato.",
        "La PDH-quinasa se activa cuando aumentan los niveles de acetil-CoA."
      ],
      "correctIndex": 3,
      "explanation": "El acetil-CoA, producto de la reacción, activa alostéricamente la PDH-quinasa, que fosforila e inactiva el complejo PDH.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q004",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q004",
      "question": "Observando la siguiente reacción del Ciclo de Krebs, indique la opción INCORRECTA Acetil-CoA + Oxaloacetato→ Citrato + COA-SH (AG=-7,4 Kcal/mol)",
      "options": [
        "La cataliza la enzima citrato sintasa.",
        "Es una reacción irreversible de condensación.",
        "Es una reacción de descarboxilación oxidativa",
        "Es una reacción exergónica."
      ],
      "correctIndex": 2,
      "explanation": "La citrato sintasa condensa acetil-CoA con oxalacetato sin liberar CO2, por lo que no es una descarboxilación oxidativa.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q005",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q005",
      "question": "Indique el enunciado CORRECTO en relación con las especies reactivas del oxígeno:",
      "options": [
        "Un aumento en los niveles de anión superóxido favorece con el óxido nítrico la formación de peroxinitritos.",
        "El aumento de la actividad de la glutatión reductasa aumenta la producción de radicales libres.",
        "La acción conjunta catalasa y xantin oxidasa permiten disminuir los niveles de peróxido de hidrógeno y radical hidroxilo.",
        "Las vitaminas E y C favorecen la peroxidación lipídica dado que actúan a nivel de membranas proporcionando electrones desapareados."
      ],
      "correctIndex": 0,
      "explanation": "El anión superóxido reacciona con el óxido nítrico formando peroxinitrito, una especie reactiva muy oxidante.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q006",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q006",
      "question": "Teniendo en cuenta que la enzima X tratada con inhibidores presenta las siguientes cinéticas, indique el enunciado CORRECTO:",
      "options": [
        "La cinética de B define el carácter alostérico de la enzima.",
        "La cinética de A muestra un aumento en el valor de Km.",
        "La curva B representa la actividad enzimática en presencia de un inhibi- dor similar al sustrato.",
        "La curva A representa la cinética en presencia de un inhibidor no-competitivo."
      ],
      "correctIndex": 1,
      "explanation": "La curva A alcanza la misma Vmáx que la enzima normal pero desplazada a la derecha, patrón de inhibición competitiva con Km aumentada.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q007",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q007",
      "question": "Individuo que consulta por presentar dolor precordial de 8 horas de evolución, con diagnóstico de infarto agudo de miocardio (IAM), y se implementa terapéutica con nitratos endovenosos. Indique desde el punto de vista bioquímico cuál es el objetivo del uso de los nitratos.",
      "options": [
        "Aumentar la actividad de la adenilato ciclasa.",
        "Aumentar los eventos de fosforilación mediados por PKG.",
        "Inhibir a la fosfatasa de la cadena liviana de la miosina.",
        "Disminuir las concentraciones celulares de GMPc."
      ],
      "correctIndex": 1,
      "explanation": "Los nitratos aportan óxido nítrico, que eleva el GMPc y activa la PKG, favoreciendo la relajación del músculo liso vascular.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q008",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "ANA CLARA - 01 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q008",
      "question": "Indique cuál de los siguientes eventos se relaciona con la señalización mediada por el receptor de insulina:",
      "options": [
        "Los factores de transcripción STAT desfosforilados se dimerizan y se traslocan al núcleo, favoreciendo la transcripción de genes específicos.",
        "Por la acción directa del DAG se estimula la apertura de canales de Ca2+, que sale al citoplasma para unirse a la calmodulina.",
        "La activación de la PKB permite la inducción y activación de fosfodiesterasas e inducción de proteínas fosfatasas.",
        "La estimulación de la actividad GTPasa de la proteína Gs disminuye los niveles de AMPC, por impedir la estimulación de la adenilato ciclasa."
      ],
      "correctIndex": 2,
      "explanation": "La insulina, vía PI3K y PKB/Akt, activa fosfodiesterasas y proteínas fosfatasas, disminuyendo el AMPc y desfosforilando enzimas clave.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q009",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q009",
      "question": "Indique el enunciado CORRECTO en relación con los mecanismos de acción a través de receptores:",
      "options": [
        "El ADP se une a receptores acoplados a Gq que aumentan los niveles de calcio citosólico y favorecen la desgranulación de las plaquetas.",
        "La testosterona se une a receptores JAK-STAT que activan proteínas quinasas que regulan el crecimiento celular.",
        "El NO activa receptores acoplados a proteína Gi que inhiben la contracción del músculo liso.",
        "El glucagón se une a receptores beta-adrenérgicos desencadenando la cascada de AMPC-PKA."
      ],
      "correctIndex": 0,
      "explanation": "El ADP actúa sobre receptores P2Y1 acoplados a Gq en plaquetas, elevando el calcio citosólico y favoreciendo la desgranulación.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q010",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q010",
      "question": "Indique entre las siguientes la opción CORRECTA en relación a los receptores nicotinicos para acetilcolina:",
      "options": [
        "Provocan la hiperpolarización de la membrana por abrir canales ligando dependientes para Cl-.",
        "Son receptores sensibles al voltaje, por lo tanto, la despolarización de la membrana los abre.",
        "Favorecen la despolarización de la membrana por apertura de canales para Na* ligando dependientes.",
        "Son receptores metabolotrópicos asociados a proteína Gq, que aumentan el Ca2+ intracelular."
      ],
      "correctIndex": 2,
      "explanation": "El receptor nicotínico es un canal iónico activado por ligando que permite la entrada de Na+, despolarizando la membrana.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q011",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q011",
      "question": "Indique la opción CORRECTA en relación a las enzimas",
      "options": [
        "Disminuyen la energía de activación de una reacción química acelerando el proceso.",
        "Pueden actuar en cualquier rango de temperatura.",
        "Al presentar un sitio activo, no llegan a saturación.",
        "Las enzimas de los organismos vivos solo actúan a pH óptimo 7,4."
      ],
      "correctIndex": 0,
      "explanation": "Las enzimas aceleran las reacciones disminuyendo la energía de activación, sin modificar el equilibrio de la reacción.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q012",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q012",
      "question": "Indique la opción CORRECTA en relación a los inhibidores enzimáticos:",
      "options": [
        "Los competitivos no modifican la Vmáx de la enzima sobre la cual actúan.",
        "Los no-competitivos mejoran la afinidad de la enzima por el sustrato.",
        "Los competitivos disminuyen la Km y mantienen la Vmáx sin modificar.",
        "Los irreversibles se unen débilmente al sitio activo inactivando la enzima."
      ],
      "correctIndex": 0,
      "explanation": "El inhibidor competitivo aumenta la Km aparente pero no modifica la Vmáx, porque el exceso de sustrato lo desplaza.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q013",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q013",
      "question": "En relación con un fenómeno de isquemia tisular indique la opción CORRECTA:",
      "options": [
        "Disminuye la capacidad de reoxidación de coenzimas reducidas.",
        "Los protones no se trasportan a través de los complejos de la cadena respiratoria por falta de aceptor final.",
        "La hipoxia aumenta la generación del gradiente electroquímico.",
        "Aumenta la producción de calor."
      ],
      "correctIndex": 0,
      "explanation": "En isquemia falta oxígeno como aceptor final, por lo que las coenzimas reducidas no pueden reoxidarse en la cadena respiratoria.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q014",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q014",
      "question": "Cuál de los siguientes eventos celulares NO se produce luego de la reperfusión de un tejido isquémico?",
      "options": [
        "Desacople de la cadena respiratoria.",
        "Aumento del peróxido de hidrógeno por degradación de anión superóxido catalizado por la SOD.",
        "Producción de anión superóxido por disponibilidad de oxígeno.",
        "Aumento de la velocidad del transporte de electrones a través de la cadena respiratoria."
      ],
      "correctIndex": 3,
      "explanation": "Tras la reperfusión hay producción de superóxido y peróxido de hidrógeno con daño y desacople mitocondrial. La cadena dañada no aumenta su velocidad de transporte de electrones de forma eficaz.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q015",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q015",
      "question": "En relación a la regulación del complejo multienzimático piruvato deshidrogenasa (PDH) indique el enunciado CORRECTO:",
      "options": [
        "La PDH-fosfatasa activa a la PDH.",
        "Se inactiva por fosforilación mediada por la PDH-quinasa, que a su vez se activa en condiciones energéticas desfavorables.",
        "La PDH-quinasa se activa alostéricamente cuando disminuye la relación ATP/ADP.",
        "El acetil-CoA actúa como regulador covalente de la enzima."
      ],
      "correctIndex": 0,
      "explanation": "La PDH-fosfatasa desfosforila el complejo PDH y así lo activa, mientras que la quinasa lo inactiva.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q016",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q016",
      "question": "Ante la presencia de un inhibidor del complejo IV, como por ejemplo el cianuro, indique cómo se comportaría la cadena respiratoria:",
      "options": [
        "Aumenta el consumo de Oz para compensar la falta de ATP.",
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa.",
        "Aumenta la pérdida de calor por disminución del gradiente de H*.",
        "Se frena el flujo de electrones porque el cianuro se une a los citocromos a-a3 compitiendo con el oxígeno."
      ],
      "correctIndex": 3,
      "explanation": "El cianuro se une a los citocromos a-a3 del complejo IV compitiendo con el oxígeno y frenando el flujo de electrones.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q017",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q017",
      "question": "En relación a la acción de desacoplantes de la fosforilación oxidativa indique la opción",
      "options": [
        "La liberación de calor se debe a la alta velocidad del flujo de electrones para generar gradiente electroquímico en mitocondrias que se encuentran desacopladas.",
        "La termogenina favorece el pasaje de protones hacia la matriz mitocondria.",
        "Las mitocondrias disminuyen el consumo de O2 para compensar la falta de ATP debido al desacople.",
        "Los electrones presentes en el espacio intermembrana pasan libremente a la matriz mitocondrial liberando calor."
      ],
      "correctIndex": 1,
      "explanation": "La termogenina o UCP1 permite el retorno de protones a la matriz sin pasar por la ATP sintasa, disipando el gradiente como calor.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q018",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q018",
      "question": "Indique la opción CORRECTA en relación a las reacciones anapleróticas:",
      "options": [
        "Son de drenaje de intermediarios, como la reacción de la isocitrato deshidrogenasa.",
        "Son de reposición de intermediarios, como la conversión de piruvato a oxalacetato.",
        "Son de fuga de intermediarios, como la conversión de malato a oxalacetato.",
        "Son de reposición de intermediarios, como la conversión de citrato en ácidos grasos."
      ],
      "correctIndex": 1,
      "explanation": "Las reacciones anapleróticas reponen intermediarios del ciclo de Krebs, como la conversión de piruvato a oxalacetato por la piruvato carboxilasa.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q019",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q019",
      "question": "indique el enunciado CORRECTO en relación con las especies reactivas del oxígeno:",
      "options": [
        "La catalasa permiten disminuir los niveles de radical hidroxilo.",
        "Las vitaminas E y C favorecen la peroxidación lipídica dado que actúan a nivel de membranas proporcionando electrones desapareados.",
        "Un aumento en los niveles de anión superóxido favorece con el óxido nítrico la formación de peroxinitritos.",
        "El aumento de la actividad de la glutatión reductasa aumenta la producción de radicales libres."
      ],
      "correctIndex": 2,
      "explanation": "El anión superóxido reacciona con el óxido nítrico formando peroxinitrito, una especie reactiva muy oxidante.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q020",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q020",
      "question": "Indique el enunciado CORRECTO en relación con el metabolismo de xenobióticos:",
      "options": [
        "La glucuronización aumenta la solubilidad de xenobióticos favoreciendo su eliminación.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad del citocromo a-a3.",
        "La fosforilación es reacción de fase II que favorecen la depuración de diversas sustancias plasmáticas.",
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su depósito celular."
      ],
      "correctIndex": 0,
      "explanation": "La glucuronización es una reacción de fase II que aumenta la hidrosolubilidad del xenobiótico y favorece su eliminación.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q021",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q021",
      "question": "Teniendo en cuenta que la toxina de pertussis tiene actividad de ADP-ribosilación sobre la subunidad alfa de la proteína Gi, indique cuál será la consecuencia a nivel celular:",
      "options": [
        "Activación de PKA.",
        "Activación de la proteína G estimuladora para compensar el bloqueo de Gi.",
        "Represión de la expresión del canal para cloro (CFTR) de la membrana de las células del epitelio respiratorio.",
        "Inducción de la adenilato ciclasa acoplada a proteína G."
      ],
      "correctIndex": 0,
      "explanation": "La toxina pertussis inactiva la proteína Gi por ADP-ribosilación, desinhibiendo la adenilato ciclasa, elevando el AMPc y activando la PKA.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q022",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q022",
      "question": "Indique cuál mecanismo celular explica mejor la clínica de tos productiva del paciente:",
      "options": [
        "Ingreso de cloro a las células del epitelio respiratorio acompañado de sodio y el consiguiente arrastre de agua.",
        "Acción de la toxina sobre la región promotora del gen que codifica para el canal que saca cloro de las células del epitelio respiratorio.",
        "Unión de la toxina a su receptor y producción de lisis osmótica de las células del epitelio respiratorio.",
        "Activación de canales de cloro de la membrana apical células del epitelio respiratorio por fosforilación vía PKA."
      ],
      "correctIndex": 3,
      "explanation": "El aumento de AMPc activa la PKA, que fosforila el canal CFTR y favorece la salida de cloro y agua hacia la luz respiratoria, con secreción y tos productiva.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q023",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q023",
      "question": "La azitromicina se une reversiblemente a la subunidad 50S ribosomal, impidiendo la translocación del aminoacil- ARNt y de esta manera, inhibiendo la síntesis proteica bacteriana. Indique el enunciado",
      "options": [
        "El antibiótico aumenta la afinidad del aminoacil-ARNt y el complejo queda unido y estabilizado.",
        "A través de la unión covalente, el antibiótico bloquea la actividad de la subunidad ribosomal.",
        "El antibiótico actúa como sustrato suicida.",
        "El efecto de la azitromicina revierte cuando el antibiótico se separa de la subunidad ribosomal."
      ],
      "correctIndex": 3,
      "explanation": "La azitromicina se une de forma reversible a la subunidad 50S, por lo que su efecto cesa cuando el antibiótico se separa del ribosoma.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q024",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q024",
      "question": "Ante la situación de estrés que se produce por el proceso infeccioso, el paciente presentó niveles de adrenalina elevados en sangre. Una de las siguientes opciones explica el mecanismo de acción de la adrenalina.",
      "options": [
        "Mediante la unión al receptor beta-1, aumentan los niveles de proteínas desfosforiladas.",
        "Cuando se une al receptor beta-3, aumenta la actividad de la fosfodiesterasa de GMPc.",
        "Por estimulación de los receptores alfa-3, aumentan los niveles de AMPC.",
        "A través del receptor alfa-1, aumenta el nivel de calcio citoplasmático y la activación de PKC."
      ],
      "correctIndex": 3,
      "explanation": "El receptor alfa-1 adrenérgico se acopla a Gq, activa la fosfolipasa C y eleva el IP3, el calcio citosólico y la PKC.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q025",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q025",
      "question": "Indique la opción CORRECTA en relación a la cascada de señalización de receptores adrenérgicos.",
      "options": [
        "El AMPC producto de la señalización vía receptores beta-1, activa PKA que regula covalentemente a proteínas.",
        "Los receptores beta-2 adrenérgicos son de tipo ionotrópicos que funcionan como canales de calcio.",
        "La proteína Gs acoplada a los receptores beta presenta un sitio de unión del ATP con actividad de GTPasa.",
        "La adenilato ciclasa se inhibe covalentemente por unión de la subunidad alfa de la proteína Gi."
      ],
      "correctIndex": 0,
      "explanation": "Los receptores beta se acoplan a Gs, elevan el AMPc y activan la PKA, que regula proteínas por fosforilación covalente.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q026",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q026",
      "question": "Cuál de las siguientes opciones en relación al GMPc es la CORRECTA?:",
      "options": [
        "Se sintetiza a partir de GMP por acción de la guanilato ciclasa.",
        "Se une al complejo Ca-calmodulina activándolo.",
        "Activa a la PKA por unión reversible al sitio alostérico.",
        "Por acción de fosfodiesterasa se convierte en GMP lineal."
      ],
      "correctIndex": 3,
      "explanation": "La fosfodiesterasa hidroliza el GMPc cíclico convirtiéndolo en 5'-GMP lineal, terminando la señal.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q027",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q027",
      "question": "Indique la opción CORRECTA en relación con las características de las enzimas con estructura oligomérica:",
      "options": [
        "La presencia de moduladores negativos aumenta la afinidad de la enzima por el sustrato",
        "Los moduladores alostéricos positivos favorecen la forma tensa de la estructura cuaternaria.",
        "Exhiben cinética de tipo sigmoidea por presentar cooperativismo entre las subunidades.",
        "Cuando alcanzan el valor de Km se saturan."
      ],
      "correctIndex": 2,
      "explanation": "Las enzimas oligoméricas alostéricas muestran cooperatividad entre subunidades y cinética sigmoidea frente al sustrato.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q028",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-g-intro",
    "source": "ANA CLARA - 01 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q028",
      "question": "Indique la opción CORRECTA en relación con las cascadas de señalización celular.",
      "options": [
        "Por fosforilación de IP3 mediada por PI3K, se activa PKB.",
        "Los receptores beta-adrenérgicos son de tipo ionotrópicos, abren canales de calcio.",
        "La adenilato ciclasa se inhibe alostéricamente por unión de la subunidad alfa de la proteína G.",
        "La subunidad alfa de la proteína Gs presenta un sitio de unión de GTP y actividad de GTPasa."
      ],
      "correctIndex": 3,
      "explanation": "La subunidad alfa de Gs une GTP al activarse y su actividad GTPasa lo hidroliza a GDP, apagando la señal.",
      "conceptRef": "Proteínas G heterotriméricas y actividad GTPasa"
    }
  },
  {
    "id": "bioq-era1-q029",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q029",
      "question": "Cuál de las siguientes opciones en relación con el IP3 es la CORRECTA?:",
      "options": [
        "Activa a la PKA por unión reversible al sitio alostérico.",
        "Se genera por acción de la adenilato ciclasa a partir de ADP.",
        "Se produce mediante la activación de la PLC dependiente de Gq.",
        "Por acción de la fosfolipasa C se convierte en AMP lineal."
      ],
      "correctIndex": 2,
      "explanation": "El IP3 se genera cuando la fosfolipasa C, activada vía Gq, hidroliza el PIP2 de membrana.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q030",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q030",
      "question": "Uno de los siguientes eventos celulares NO se relaciona con el mecanismo de acción del receptor de insulina.",
      "options": [
        "Activación de la actividad GTPasa de Gs.",
        "Aumento de IP3 que conduce a un aumento en los niveles de calcio intracelular.",
        "Activación de mTOR que fosforila proteínas diana.",
        "Disminución de los niveles de AMPC por activación de fosfodiesterasas,"
      ],
      "correctIndex": 0,
      "explanation": "El receptor de insulina es una tirosina quinasa que activa PI3K, mTOR y fosfodiesterasas. No actúa activando la GTPasa de la proteína Gs.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q031",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q031",
      "question": "En relación con los cofactores enzimáticos, indique el enunciado INCORRECTO:",
      "options": [
        "Algunos cofactores se sintetizan a partir de vitaminas.",
        "Los metales pueden actuar como grupos prostéticos.",
        "Las vitaminas que se unen a un metal forman enzimas activas.",
        "Algunas vitaminas actúan como cofactores enzimáticos."
      ],
      "correctIndex": 2,
      "explanation": "Las vitaminas actúan como precursoras de coenzimas, pero no forman enzimas activas por unirse a un metal.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q032",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q032",
      "question": "Ante la presencia de un inhibidor del complejo IV de la cadena de transporte de electrones, indique cómo se comportaría la cadena respiratoria:",
      "options": [
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa.",
        "Aumenta el consumo de Oz para compensar la falta de ATP.",
        "Ante la ausencia de un aceptor de protones, se frena el flujo de electrones.",
        "Se frena la reoxidación de las coenzimas reducidas."
      ],
      "correctIndex": 3,
      "explanation": "Al bloquearse el complejo IV se frena el flujo de electrones y las coenzimas reducidas no pueden reoxidarse.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q033",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q033",
      "question": "Indique el enunciado CORRECTO en relación con el metabolismo de xenobióticos:",
      "options": [
        "La sulfatación aumenta la lipofilicidad de los xenobióticos favoreciendo su depósito celular.",
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su hidrosolubilidad.",
        "La fosforilación es reacción de fase II que favorece la depuración de diversas sustancias plasmáticas.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad del citocromo b."
      ],
      "correctIndex": 1,
      "explanation": "El citocromo P450 hidroxila los xenobióticos en fase I, aumentando su hidrosolubilidad y preparándolos para la conjugación y eliminación.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q034",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q034",
      "question": "Considerando los valores de laboratorio, indique la opción CORRECTA",
      "options": [
        "Los valores de Hb son consecuencia de la leucopenia.",
        "El valor de hematocrito se encuentra dentro de los valores de referencia para una mujer adulta",
        "Los valores de reticulocitos indican ineficacia eritropoyética.",
        "El valor del VCM se correlaciona con el recuento de plaquetas"
      ],
      "correctIndex": 2,
      "explanation": "Hay anemia con Hb y hematocrito bajos y VCM elevado, patrón macrocítico. La respuesta reticulocitaria insuficiente indica eritropoyesis ineficaz.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q035",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q035",
      "question": "Las siguientes sentencias se refieren a consecuencias celulares ante una baja presión de O2 en los tejidos, EXCEPTO:",
      "options": [
        "Aumento del gradiente electroquímico de protones en las mitocondrias de los tejidos.",
        "Aumento de la relación NADH/NAD' por enlentecimiento de la cadena de transporte de electrones.",
        "Disminución del último aceptor de electrones en la cadena respiratoria.",
        "Dificultad para la reoxidación de coenzimas reducidas en matriz mitocondrial"
      ],
      "correctIndex": 0,
      "explanation": "Con baja presión de oxígeno el gradiente electroquímico de protones disminuye, no aumenta, porque se frena la cadena respiratoria.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q036",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q036",
      "question": "Cómo se explica la astenia en la paciente? (Indique el enunciado CORRECTO)",
      "options": [
        "Por el bajo número de plaquetas y la consecuente falta de agregación plaquetaria.",
        "Por la disminución en la síntesis de ATP debido al enlentecimiento de la cadena respiratoria.",
        "Por el alto número de eritrocitos que compiten por el transporte del oxígeno",
        "Por el alto porcentaje de reticulocitos precursores de los eritrocitos circulantes"
      ],
      "correctIndex": 1,
      "explanation": "La anemia reduce el aporte de oxígeno, enlentece la cadena respiratoria y disminuye la síntesis de ATP, causando astenia.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q037",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q037",
      "question": "Indique el enunciado CORRECTO ante una baja relación NADH/NAD* mitocondrial....",
      "options": [
        "aumenta el flujo de electrones a nivel de la cadena respiratoria.",
        "aumentan los niveles de citrato por inhibición de la isocitrato DH.",
        "se activa la PDH-K.",
        "se estimula la actividad del complejo piruvato DH."
      ],
      "correctIndex": 3,
      "explanation": "Una relación NADH/NAD+ baja indica estado oxidado, desinhibe el complejo PDH y estimula su actividad.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q038",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q038",
      "question": "La paciente refiere haber consumido para adelgazar una medicación con pequeñas cantidades de hormonas tiroideas. Cuál es la consecuencia a la acción de estas hormonas considerando que actúan como desacoplante de la cadena respiratoria? (indique la opción CORRECTA):",
      "options": [
        "Se bloquea el transporte de electrones entre los complejos de la cadena respiratoria",
        "El consumo celular de oxígeno aumenta.",
        "Se acumulan protones en el espacio intermembrana.",
        "Aumenta la síntesis de ATP por incremento del flujo de electrones"
      ],
      "correctIndex": 1,
      "explanation": "Las hormonas tiroideas desacoplan la fosforilación oxidativa, por lo que aumenta el consumo de oxígeno sin aumento proporcional de ATP.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q039",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q039",
      "question": "Si las concentraciones celulares de ATP disminuyen, se generan mecanismos para contrarrestar esta situación, de las siguientes opciones es la CORRECTA?",
      "options": [
        "Se fosforila la enzima piruvato deshidrogenasa.",
        "Se estimula la enzima isocitrato deshidrogenasa.",
        "Se activa la enzima piruvato deshidrogenasa quinasa.",
        "Se acumula citrato que se deriva al citosol a través de una reacción cataplerótica"
      ],
      "correctIndex": 1,
      "explanation": "La caída de ATP y el aumento de ADP activan alostéricamente la isocitrato deshidrogenasa, acelerando el ciclo de Krebs.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q040",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q040",
      "question": "Ante esta situación de estrés, la paciente presentó niveles de adrenalina elevados en sangre, cuál de las opciones explica el mecanismo de acción de esta?",
      "options": [
        "Mediante la unión al receptor beta 2, aumenta la actividad de la adenilato ciclasa.",
        "Vía receptor beta 1, aumenta IP3 y los niveles de calcio citoplasmático.",
        "Ante la unión al receptor alfa 2 aumentan los niveles de AMPC.",
        "Por unión a su receptor con actividad de tirosina quinasa se activan proteína fosfatasas"
      ],
      "correctIndex": 0,
      "explanation": "El receptor beta-2 adrenérgico se acopla a Gs y estimula la adenilato ciclasa, elevando el AMPc.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q041",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q041",
      "question": "Indica el enunciado CORRECTO en relación con las enzimas:",
      "options": [
        "Existe una relación directamente proporcional entre la concentración de sustrato y V máxima.",
        "La V máxima Indica la velocidad a la que actúa la enzima cuando está saturada,",
        "La V máxima es igual al Km a muy bajas concentraciones de sustrato.",
        "La Km es la mitad de la V máxima."
      ],
      "correctIndex": 1,
      "explanation": "La Vmáx es la velocidad de la enzima cuando está saturada de sustrato, y la Km es la concentración de sustrato a la mitad de la Vmáx.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q042",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q042",
      "question": "Cuál de las siguientes sentencias es correcta en relación con los cofactores enzimáticos?",
      "options": [
        "Las vitaminas unidas al sitio activo de la enzima catalizan la transformación del sustrato.",
        "Los metales pueden actuar como vitaminas activas.",
        "Algunas vitaminas se sintetizan a partir de cofactores enzimáticos.",
        "Algunas vitaminas actúan como cofactores enzimáticos."
      ],
      "correctIndex": 3,
      "explanation": "Varias vitaminas del complejo B son precursoras de cofactores y coenzimas enzimáticas, como el pirofosfato de tiamina o el FAD.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q043",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q043",
      "question": "A continuación, se muestra un gráfico que corresponde a la cinética de una enzima en ausencia y presencia de un inhibidor. Indicá la opción correcta:",
      "options": [
        "La cinética de B define la unión del inhibidor a un sitio alostérico res- pecto de A.",
        "La cinética de C corresponde a la enzima con un inhibidor competitivo.",
        "A representa la cinética de la enzima en presencia de un inhibidor no- -competitivo respecto de C.",
        "B representa la actividad de la enzima en presencia de un inhibidor si- milar al sustrato."
      ],
      "correctIndex": 3,
      "explanation": "En el gráfico de Lineweaver-Burk las rectas comparten la ordenada al origen, patrón de inhibición competitiva. La curva B corresponde a un inhibidor similar al sustrato.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q044",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q044",
      "question": "En relación con los mecanismos de señalización a través del receptor de insulina, indicá la sentencia correcta:",
      "options": [
        "La activación de la cascada MAPK conduce a la activación de PKA que fosforila proteínas.",
        "Se activa PKC que regulan la actividad de factores de transcripción regulados por fosforilación.",
        "Cuando se activa el receptor, su proteína Gi intercambia GTP por GDP, se activa e inhibe a la adenilato ciclasa.",
        "Por estímulo del receptor, la célula disminuye los niveles celulares de AMPC por activación de fosfodiesterasas específicas."
      ],
      "correctIndex": 3,
      "explanation": "La insulina activa fosfodiesterasas específicas que hidrolizan el AMPc, disminuyendo sus niveles celulares.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    }
  },
  {
    "id": "bioq-era1-q045",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-g-intro",
    "source": "ANA CLARA - 01 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q045",
      "question": "Indicá la sentencia correcta en relación con los mecanismos de señalización de receptores acoplados a proteína Gs:",
      "options": [
        "El AMPC actúa como un modulador competitivo de la adenilato ciclasa.",
        "Se favorecen las respuestas génicas mediadas por CREB desfosforilado.",
        "Una disminución en la actividad de PDE de AMPC produce disminución en el estado de fosforilación de proteínas.",
        "La actividad GTPasa revierte el estado activo de la proteína Gs."
      ],
      "correctIndex": 3,
      "explanation": "La actividad GTPasa de la subunidad alfa de Gs hidroliza el GTP a GDP y revierte el estado activo de la proteína.",
      "conceptRef": "Proteínas G heterotriméricas y actividad GTPasa"
    }
  },
  {
    "id": "bioq-era1-q046",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q046",
      "question": "Cuál es una consecuencia a la activación de fosfodiesterasas celulares?",
      "options": [
        "Aumento en la liberación de calcio del retículo endoplasmático por disminución de AMPC.",
        "Aumento en la actividad de la adenilato ciclasa.",
        "Disminución en la capacidad de fosforilación por PKA.",
        "Aumento en la fosforilación de proteínas vía PKG por acción de GMPC."
      ],
      "correctIndex": 2,
      "explanation": "Las fosfodiesterasas degradan el AMPc, por lo que disminuye la activación de la PKA y la fosforilación de proteínas.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q047",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q047",
      "question": "Observando la siguiente reacción del Cido de Krebs, indicá la opción correcta: Isocitrato + NAD alfa-cetoglutarato + NADH + H+ CO2 (AG-5 Kcal/mol)",
      "options": [
        "La cataliza la enzima alfa-cetoglutarato deshidrogenasa.",
        "Es una reacción irreversible de condensación.",
        "Es una reacción endergónica.",
        "Es una reacción de descarboxilación oxidativa."
      ],
      "correctIndex": 3,
      "explanation": "La isocitrato deshidrogenasa convierte isocitrato en alfa-cetoglutarato liberando CO2 y generando NADH, una descarboxilación oxidativa.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q048",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q048",
      "question": "Cuál de las siguientes opciones es correcta en relación con el complejo PDH y su regulación?",
      "options": [
        "Se activa por fosforilación mediada por PDH-quinasa cuando los niveles de energía son bajos.",
        "Se inhibe por acumulación de piruvato.",
        "La PDH-quinasa se activa cuando disminuyen los niveles de acetil-CoA.",
        "Un aumento en los niveles de calcio mitocondrial activa la PDH-fosfatasa."
      ],
      "correctIndex": 3,
      "explanation": "El calcio mitocondrial activa la PDH-fosfatasa, que desfosforila y activa el complejo PDH.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q049",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q049",
      "question": "Cuál es la respuesta de la cadena respiratoria a la presencia de un inhibidor del complejo III de la cadena de transporte de electrones?",
      "options": [
        "La coenzima Q queda en estado reducido.",
        "Aumenta la reoxidación de las coenzimas reducidas.",
        "Aumenta el consumo de Oz para compensar la falta de ATP.",
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa."
      ],
      "correctIndex": 0,
      "explanation": "Al inhibirse el complejo III, los componentes previos de la cadena, como la coenzima Q, quedan en estado reducido.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q050",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q050",
      "question": "Cuál es la opción correcta en relación con las especies reactivas del oxígeno?",
      "options": [
        "Las vitaminas E y C favorecen la peroxidación lipídica dado que actúan a nivel de membranas proporcionando electrones desapareados.",
        "La célula mantiene bajos los niveles de glutatión reducido para evitar la formación de especies reactivas.",
        "La acción conjunta SOD y catalasa permiten disminuir los niveles de anión superóxido y peróxido de hidrógeno.",
        "El aumento de la actividad de la glutatión reductasa aumenta la producción de radicales libres."
      ],
      "correctIndex": 2,
      "explanation": "La SOD convierte el superóxido en peróxido de hidrógeno y la catalasa lo descompone en agua y oxígeno, disminuyendo ambas especies.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q051",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q051",
      "question": "Indicá la opción correcta en relación con el metabolismo de xenobióticos.",
      "options": [
        "La sulfatación aumenta la lipofilicidad de los xenobióticos, favoreciendo su depósito celular.",
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su hidrosolubilidad.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad del citocromo 65.",
        "La fosforilación es reacción de fase Il que favorecen la depuración de diversas sustancias plasmáticas."
      ],
      "correctIndex": 1,
      "explanation": "El citocromo P450 realiza reacciones de fase I, como hidroxilaciones, que aumentan la hidrosolubilidad del xenobiótico y facilitan su eliminación.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q052",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q052",
      "question": "Individuo que consulta por presentar dolor precordial de 12 horas de evolución, en el que se establece diagnóstico de Infarto agudo de miocardio (IAM), cómo esperás encontrar los niveles séricos de biomarcadores plasmáticos al momento de la consulta?",
      "options": [
        "Los niveles de Tnl disminuyen sus valores plasmáticos a rango normales.",
        "Se observa un aumento de LDH dada su localización citosólica y la lisis celular producto de la isqueria.",
        "La CPK-MB permanece en niveles elevados.",
        "Los valores de GOT alcanzan su pico máximo."
      ],
      "correctIndex": 2,
      "explanation": "A las 12 horas del IAM la CPK-MB ya está elevada y se acerca a su pico, mientras que la LDH y la GOT alcanzan sus máximos más tarde.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q053",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q053",
      "question": "Paciente que ingresa a la guardia con clínica de abdomen agudo, cuál de las siguientes determinaciones solicitarías para establecer una posible causa de la patología?",
      "options": [
        "LDH",
        "Lipasa",
        "Proteasa",
        "Fosfatasa alcalina"
      ],
      "correctIndex": 1,
      "explanation": "Ante un abdomen agudo la lipasa sérica ayuda a diagnosticar pancreatitis aguda, con mayor especificidad que otras enzimas.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q054",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q054",
      "question": "Cómo se explica la adinamia en la paciente?",
      "options": [
        "Por la plaquetopenia y la consecuente falta de agregación plaquetaria que secuestra oxígeno.",
        "Por competencia de los eritrocitos por el transporte del oxígeno versus la cadena respiratoria.",
        "Por depleción de la respuesta inmune como consecuencia de la leucopenia.",
        "Por menor actividad ATP sintasa como consecuencia de una menor actividad de la cadena respiratoria"
      ],
      "correctIndex": 3,
      "explanation": "La anemia grave reduce el aporte de oxígeno a los tejidos, disminuye la actividad de la cadena respiratoria y de la ATP sintasa, y eso produce astenia y adinamia.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q055",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q055",
      "question": "Considerando los valores de laboratorio, cuál de las siguientes definiciones es correcta?",
      "options": [
        "La anemia se define por la baja concentración de hematocrito.",
        "El valor de reticulocitos es compatible con un proceso hemolítico extramedular.",
        "El valor del VCM se encuentra dentro de los valores de referencia para edad y sexo.",
        "La anemia, leucopenia y plaquetopenia se asocian a una posible alteración en la médula ósea."
      ],
      "correctIndex": 3,
      "explanation": "Anemia con leucopenia y plaquetopenia configura una pancitopenia, que sugiere una alteración de la médula ósea, como un déficit de vitamina B12 o folato.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q056",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q056",
      "question": "Cuál de las siguientes sentencias define un evento celular como consecuencia de la baja presión de O2, en un tejido?",
      "options": [
        "Disminución en la relación NAD/NADH por enlentecimiento de la cadena de transporte de electrones.",
        "Acumulación de electrones en el espacio intermembrana con aumento del gradiente electroquímico.",
        "Acumulación del último aceptor de electrones en la cadena respiratoria.",
        "Mayor capacidad de reoxidación de coenzimas oxidadas en matriz mitocondrial."
      ],
      "correctIndex": 0,
      "explanation": "Con baja presión de oxígeno la cadena de transporte de electrones se enlentece, el NADH no se reoxida y disminuye la relación NAD/NADH.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q057",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q057",
      "question": "Cuál de los siguientes eventos celulares ocurrirá como consecuencia de la disminución en la relación acetil- COA/COA-SH a nivel mitocondrial?",
      "options": [
        "Fosforilación de la enzima piruvato deshidrogenasa.",
        "Inhibición de la enzima piruvato deshidrogenasa quinasa.",
        "Estimulación de la enzima succinato deshidrogenasa.",
        "Aumento en los niveles de NADH."
      ],
      "correctIndex": 1,
      "explanation": "El acetil-CoA activa la PDH-quinasa, de modo que al disminuir la relación acetil-CoA/CoA-SH la quinasa se inhibe y el complejo PDH permanece activo.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q058",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q058",
      "question": "Completá la siguiente frase con la sentencia correcta. Ante un aumento en la relación NADH/NAD mitocondrial....",
      "options": [
        "aumenta el flujo de protones a nivel de la cadena respiratoria.",
        "aumentan los niveles de citrato por inhibición de la isocitrato deshidrogenasa.",
        "se activa la PDH-fosfatasa.",
        "se estimula la actividad del complejo piruvato DH."
      ],
      "correctIndex": 1,
      "explanation": "El aumento de NADH inhibe la isocitrato deshidrogenasa y otras deshidrogenasas del ciclo de Krebs, favoreciendo la acumulación de citrato.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q059",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q059",
      "question": "La situación de estrés experimentada por la paciente provocó un aumento en los niveles de adrenalina en sangre. Cuál de las siguientes opciones explica el mecanismo de acción de esta hormona?",
      "options": [
        "Vía receptor beta 1, aumenta la producción de IP3 y los niveles de calcio citoplasmático.",
        "Por unión a su receptor con actividad de tirosina quinasa se activan proteínas fosfatasas.",
        "Mediante la unión al receptor beta 2, aumenta la actividad de la adenilato ciclasa.",
        "Ante la unión al receptor alfa 2, aumentan los niveles de GMPc."
      ],
      "correctIndex": 2,
      "explanation": "La adrenalina por receptores beta 2, acoplados a Gs, aumenta la actividad de la adenilato ciclasa y los niveles de AMPc.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q060",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q060",
      "question": "La paciente refiere haber consumido amital sódico, un derivado del ácido barbitúrico, como ansiolítico y sedante. Cuál es la consecuencia de la acción de este fármaco a nivel celular considerando que bloquea la transferencia de electrones desde Fe-S proteínas del complejo I a la coenzima Q?",
      "options": [
        "Aumenta la síntesis de electrones para generar un mayor bombeo de protones.",
        "Disminuye la síntesis de ATP por menor generación de gradiente de protones.",
        "Disminuye el consumo de oxígeno celular por aumento del flujo de protones.",
        "Se acumulan protones en el espacio intermembrana."
      ],
      "correctIndex": 1,
      "explanation": "El amital bloquea el complejo I, cae el bombeo de protones y el gradiente electroquímico, por lo que disminuye la síntesis de ATP.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q061",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q061",
      "question": "600.000/mm3, VCM: 75 μ3, Leucocitos: 7.500/mm3, Plaquetas: 190.000/mm3, reticulocitos: 0,8%. Cómo se explica la adinamia en la paciente?",
      "options": [
        "Por la menor capacidad de transportar electrones en las mitocondrias de las células musculares.",
        "Porque se derivan sustratos para la síntesis de hemo y, en consecuencia, se desacopla la fosforilación oxidativa.",
        "Por competencia entre eritrocitos y las células musculares por el oxígeno.",
        "Dado que existe una menor capacidad de transporte de oxígeno por el bajo porcentaje de reticulocitos."
      ],
      "correctIndex": 0,
      "explanation": "La anemia reduce el oxígeno disponible para la fosforilación oxidativa muscular, con menor transporte de electrones y menor producción de ATP, lo que explica la adinamia.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q062",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q062",
      "question": "Paciente de 31 años que se presenta a la guardia con un dolor abdominal agudo inmovilizante y refiere vómitos y diarrea con heces claras. A la revisión se observa coloración amarilla en mucosas y abdomen prominente. Cuál de los siguientes análisis no es de utilidad para establecer diagnóstico?",
      "options": [
        "Lipasa",
        "ALAT",
        "Recuento de leucocitos",
        "LDH"
      ],
      "correctIndex": 3,
      "explanation": "Lipasa, ALAT y recuento de leucocitos orientan sobre páncreas, hígado e inflamación, mientras que la LDH es inespecífica y aporta poco al diagnóstico de este cuadro.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q063",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q063",
      "question": "Cuál de las siguientes opciones es correcta en relación con los procesos de señalización celular a través de receptores intracelulares?",
      "options": [
        "En el núcleo se encuentran receptores heterodiméricos para señales liposolubles que regulan la transcripción de genes.",
        "El receptor metabolotrópico para óxido nítrico presenta actividad de quinasa y produce GMP-fosfato como segundo mensajero.",
        "Las hormonas tiroideas se unen al receptor intracelular para TSH que regula la actividad metabólica de la célula.",
        "Los receptores para hormonas esteroides al unir el ligando activan su dominio estero-ciclasa, lo que les permite unirse al elemento de respuesta del ADN."
      ],
      "correctIndex": 0,
      "explanation": "Los receptores nucleares para hormonas liposolubles forman heterodímeros que se unen a elementos de respuesta del ADN y regulan la transcripción génica.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q064",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q064",
      "question": "fosfatasa que degrada IP3?",
      "options": [
        "Inactivación de PK calcio-calmodulina dependiente.",
        "Aumento en los niveles de Ca citoplasmático.",
        "Activación de PKC.",
        "Inhibición de la PLCB."
      ],
      "correctIndex": 0,
      "explanation": "Si una fosfatasa degrada el IP3, disminuye la liberación de calcio del retículo y se inactiva la proteína quinasa dependiente de calcio-calmodulina.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q065",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q065",
      "question": "Cuál de las siguientes opciones es correcta sobre las enzimas alostéricas?",
      "options": [
        "Exhiben cinética de tipo hiperbólica por presentar cooperativismo entre las subunidades.",
        "Los moduladores alostéricos positivos favorecen la forma tensa de la estructura cuaternaria de la enzima.",
        "Presentan estructura monomérica con múltiples grupos prostéticos.",
        "El propio sustrato puede actuar como modulador alostérico."
      ],
      "correctIndex": 3,
      "explanation": "En las enzimas alostéricas el propio sustrato puede actuar como modulador homotrópico positivo, generando cinética sigmoidea por cooperatividad.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q066",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q066",
      "question": "Cuál de las siguientes opciones es una característica de los inhibidores reversibles de tipo competitivo?:",
      "options": [
        "Actúan disminuyendo la Vmáx de la enzima y mantienen la afinidad por el sustrato.",
        "Aumentan el Km de la enzima.",
        "Se unen a un sitio diferente al sitio activo y disminuyen la afinidad de la enzima por su sustrato.",
        "Se unen débilmente al sitio activo inactivando la enzima."
      ],
      "correctIndex": 1,
      "explanation": "El inhibidor competitivo se une al sitio activo, aumenta el Km aparente y no modifica la Vmáx, porque el exceso de sustrato lo desplaza.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q067",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q067",
      "question": "Teniendo en cuenta que la enzima X tratada con un inhibidor presenta las siguientes cinéticas, indique el enunciado CORRECTO:",
      "options": [
        "La cinética de B define la unión del inhibidor a un sitio alostérico respecto de A.",
        "C representa la cinética de la enzima en presencia de un inhibidor competi- tivo respecto de A.",
        "B representa la actividad de la enzima sin inhibidor.",
        "La cinética de A corresponde a la enzima con un inhibidor no-competitivo."
      ],
      "correctIndex": 1,
      "explanation": "Sin el gráfico no se puede asegurar, pero la opción más compatible es que la curva C corresponda a un inhibidor competitivo respecto de A, con aumento del Km y Vmáx conservada.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q068",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q068",
      "question": "Indique el enunciado INCORRECTO en relación con las enzimas:",
      "options": [
        "La V máxima es igual al Km a muy bajas concentraciones de sustrato.",
        "La Km es la concentración de sustrato cuando se alcanza la mitad de la V máxima.",
        "Cuando aumenta el Km de una enzima, disminuye su afinidad por el sustrato.",
        "La V máxima indica la velocidad con que actúa la enzima cuando está saturada."
      ],
      "correctIndex": 0,
      "explanation": "Es incorrecto igualar Vmáx con Km: el Km es una concentración de sustrato y la Vmáx es una velocidad a saturación.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q069",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q069",
      "question": "Indique el enunciado INCORRECTO en relación con los mecanismos de señalización de receptores acoplados a la proteína Gs:",
      "options": [
        "El AMPc actúa como un modulador alostérico de PKA.",
        "Se favorecen las respuestas génicas mediadas por CREB fosforilado.",
        "Una disminución en la actividad de PDE de AMPC produce disminución en el estado de fosforilación de proteínas.",
        "La actividad GTPasa revierte el estado activo de la proteína Gs."
      ],
      "correctIndex": 2,
      "explanation": "Es incorrecto porque al disminuir la fosfodiesterasa aumenta el AMPc y aumenta, no disminuye, la fosforilación de proteínas vía PKA.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q070",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q070",
      "question": "Cuál es una consecuencia de la inactivación de fosfodiesterasas celulares?",
      "options": [
        "Disminución en la capacidad de fosforilación por PKA.",
        "Aumento en la fosforilación de proteínas vía PKG por acción de GMPc.",
        "Aumento en la liberación de calcio del retículo endoplasmático por disminución de AMPC.",
        "Aumento en la actividad de la adenilato ciclasa."
      ],
      "correctIndex": 1,
      "explanation": "Al inactivarse las fosfodiesterasas se acumulan AMPc y GMPc, por lo que aumenta la fosforilación de proteínas mediada por PKG.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q071",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q071",
      "question": "En relación con los cofactores enzimáticos, indique el enunciado CORRECTO:",
      "options": [
        "Las vitaminas unidas al sitio activo de la enzima catalizan la transformación del sustrato.",
        "Los metales actúan como coenzimas libres, uniéndose a la enzima solo durante el proceso catalítico.",
        "Algunos cofactores se sintetizan a partir de vitaminas.",
        "Los cofactores enzimáticos son precursores de las vitaminas."
      ],
      "correctIndex": 2,
      "explanation": "Muchos cofactores y coenzimas, como NAD, FAD, CoA y pirofosfato de tiamina, se sintetizan a partir de vitaminas del complejo B.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q072",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q072",
      "question": "En un caso de un paciente con sospecha de hepatitis, cuál de las siguientes determinaciones solicitaría?",
      "options": [
        "LDH",
        "5'nucleotidasa",
        "ALAT",
        "Fosfatasa alcalina"
      ],
      "correctIndex": 2,
      "explanation": "La ALAT o ALT es la enzima más específica de lesión hepatocelular y es la determinación clave ante la sospecha de hepatitis.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q073",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q073",
      "question": "Indique el enunciado INCORRECTO en relación con las vitaminas y el complejo PDH",
      "options": [
        "La riboflavina es una vitamina precursora del FAD, que es grupo prostético del complejo multienzimático",
        "La CoA-SH presenta en su estructura niacina, vitamina del complejo B.",
        "El ácido lipoico deriva del ácido otanoico.",
        "El pirofosfato de tiamina es la forma activa de la vitamina B1."
      ],
      "correctIndex": 1,
      "explanation": "Es incorrecto porque la CoA se sintetiza a partir del ácido pantoténico, vitamina B5, mientras que la niacina es precursora del NAD.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q074",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q074",
      "question": "En relación con los mecanismos de señalización a través del receptor de insulina, indique el e",
      "options": [
        "La activación de la cascada MAPK.",
        "Se activa mTOR que regulan la actividad de factores de transcripción regulados por fosforilación.",
        "Se activa la proteína Gi que inhibe a la adenilato ciclasa.",
        "Bajo estímulo de insulina, la célula disminuye los niveles celulares de AMPC por activación de fosfodiesterasas específicas."
      ],
      "correctIndex": 2,
      "explanation": "La insulina no actúa por proteína Gi: su receptor tirosina quinasa activa vías como MAPK y PI3K-Akt-mTOR y favorece la degradación del AMPc por fosfodiesterasas.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q075",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q075",
      "question": "En relación con el complejo PDH y su regulación, indique el enunciado CORRECTO:",
      "options": [
        "Se activa por fosforilación mediada por PDH-quinasa cuando los niveles de energía son altos.",
        "Se inhibe por acumulación de piruvato.",
        "La PDH-fosfatasa se activa cuando disminuyen los niveles de acetil-CoA.",
        "Un aumento en los niveles de calcio mitocondrial activa la PDH-quinasa."
      ],
      "correctIndex": 2,
      "explanation": "La PDH-fosfatasa desfosforila y activa el complejo PDH, y se favorece cuando disminuyen acetil-CoA y NADH y aumenta el calcio mitocondrial.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q076",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q076",
      "question": "Observando la siguiente reacción del Ciclo de Krebs, indique la opción CORRECTA Succinil-CoA + GDP+ Pi → succinato + GTP + COA-SH (AG= -0,6 Kcal/mol)",
      "options": [
        "La cataliza la enzima succinil-CoA deshidrogenasa.",
        "Es una reacción de descarboxilación oxidativa.",
        "Es una reacción de fosforilación a nivel de sustrato.",
        "Es una reacción endergónica."
      ],
      "correctIndex": 2,
      "explanation": "La conversión de succinil-CoA en succinato acopla la síntesis de GTP a partir de GDP, por lo que es una fosforilación a nivel de sustrato catalizada por la succinil-CoA sintetasa.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q077",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q077",
      "question": "Ante la presencia de un inhibidor del complejo I de la cadena de transporte de electrones, indique comportaría la cadena respiratoria:",
      "options": [
        "Aumenta la reoxidación de las coenzimas reducidas.",
        "Aumenta el consumo de O2 para compensar la falta de ATP.",
        "La cadena de transporte de electrones se puede abastecer a través de la succinato DH.",
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa."
      ],
      "correctIndex": 2,
      "explanation": "Con el complejo I inhibido, los electrones pueden ingresar a la cadena por el complejo II mediante la succinato deshidrogenasa y el FADH2.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q078",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q078",
      "question": "Indique el enunciado INCORRECTO en relación con las especies reactivas del oxígeno:",
      "options": [
        "La acción conjunta SOD y catalasa y permiten disminuir los niveles de anión superóxido y peróxido de hidrógeno.",
        "Las vitaminas E y C disminuyen los fenómenos de peroxidación lipídica dado que actúan a (?) membranas secuestrando electrones desapareados.",
        "La célula mantiene altos niveles de glutatión reducido para reducir los niveles de peróxidos endógenos",
        "El aumento de la actividad de la glutatión reductasa aumenta la producción de radicales libres."
      ],
      "correctIndex": 3,
      "explanation": "Es incorrecto porque la glutatión reductasa regenera glutatión reducido usando NADPH y así disminuye, no aumenta, el daño por radicales libres.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q079",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q079",
      "question": "Individuo que consulta por presentar dolor precordial de 4horas de evolución, en el que se esta diagnóstico de infarto agudo de miocardio (IAM), cómo espera encontrar los niveles séricos de biomarcadores plasmáticos al momento de la consulta? Elija la opción INCORRECTA:",
      "options": [
        "Se observa un aumento en los niveles de Tnl.",
        "La CPK-MB aun no muestra un aumento significativo.",
        "Se observa un aumento de LDH dada su localización citosólica y la lisis celular producto de la isquemia.",
        "Hay aumento de mioglobina."
      ],
      "correctIndex": 2,
      "explanation": "Es incorrecto porque a las 4 horas la LDH todavía no aumenta de forma significativa; su elevación es tardía, a diferencia de la mioglobina y la troponina.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q080",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q080",
      "question": "Considerando los valores de laboratorio, indique el enunciado CORRECTO:",
      "options": [
        "La anemia se define por el valor disminuido del hematocrito.",
        "La anemia, leucopenia y plaquetopenia se asocian a una posible alteración en la médula ósea.",
        "El valor de reticulocitos es compatible con un proceso hemolítico extramedular.",
        "El valor del VCM define a la anemia como microcítica."
      ],
      "correctIndex": 1,
      "explanation": "La combinación de anemia, leucopenia y plaquetopenia sugiere una alteración de la médula ósea, con producción deficiente de las tres series.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q081",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q081",
      "question": "Cuál de las siguientes sentencias define un evento celular como consecuencia de la baja presión de Oz en los tejidos?",
      "options": [
        "Acumulación de electrones en el espacio intermembrana con aumento del gradiente electroquímico.",
        "Aumento del último aceptor de electrones en la cadena respiratoria.",
        "Disminución en la relación NAD'/NADH por enlentecimiento de la cadena de transporte de electrones.",
        "Mayor capacidad de reoxidación de coenzimas reducidas en matriz mitocondrial."
      ],
      "correctIndex": 2,
      "explanation": "La baja presión de oxígeno enlentece la cadena respiratoria, impide reoxidar el NADH y disminuye la relación NAD/NADH mitocondrial.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q082",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q082",
      "question": "Cómo se explica la disnea en el paciente? (Indique el enunciado CORRECTO)",
      "options": [
        "Por la plaquetopenia y la consecuente falta de agregación plaquetaria que secuestra oxígeno.",
        "Por competencia de los eritrocitos por el transporte del oxígeno versus la cadena respiratoria.",
        "Por depleción de la respuesta inmune como consecuencia de la positividad de la reacción de Coombs.",
        "Por menor actividad ATP sintasa como consecuencia de una menor actividad de la cadena respiratoria."
      ],
      "correctIndex": 3,
      "explanation": "La anemia grave limita el oxígeno para la cadena respiratoria, baja la actividad de la ATP sintasa y los tejidos no cubren su demanda energética, produciendo disnea de esfuerzo.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q083",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q083",
      "question": "El paciente refiere haber consumido 2,4 dinitrofenol, un compuesto utilizado como un\" solucionador rápido para adelgazar\". Cuál es la consecuencia a la acción de este compuesto a nivel celular considerando que actúa como un desacoplante de la fosforilación oxidativa? (indique la opción",
      "options": [
        "Aumenta la síntesis de electrones para generar un mayor bombeo de protones.",
        "Disminuye la síntesis de ATP por menor generación de gradiente de protones.",
        "Disminuye el consumo de oxígeno celular por aumento del flujo de protones..",
        "Aumenta la disipación de energía como de calor."
      ],
      "correctIndex": 3,
      "explanation": "El 2,4-dinitrofenol transporta protones a través de la membrana mitocondrial interna y disipa el gradiente como calor, desacoplando la fosforilación oxidativa.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q084",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q084",
      "question": "Cuál de los siguientes eventos celulares ocurrirá como consecuencia de un aumento en la relación acetil COA/COA-SH a nivel mitocondrial? (indique el enunciado CORRECTO)",
      "options": [
        "Fosforilación del complejo piruvato deshidrogenasa.",
        "Inhibición de la enzima piruvato deshidrogenasa quinasa.",
        "Estimulación de la enzima succinato deshidrogenasa.",
        "Aumento en los niveles de GTP."
      ],
      "correctIndex": 0,
      "explanation": "El aumento de acetil-CoA activa la PDH-quinasa, que fosforila e inactiva el complejo piruvato deshidrogenasa.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q085",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q085",
      "question": "Complete la siguiente sentencia con el enunciado CORRECTO: Ante un aumento en la relación NADH/NAD mitocondrial....",
      "options": [
        "aumenta el flujo de protones a nivel de la cadena respiratoria.",
        "aumentan los niveles de citrato por inhibición de la isocitrato DH.",
        "se activa la PDH-fosfatasa.",
        "se estimula el complejo piruvato DH."
      ],
      "correctIndex": 1,
      "explanation": "El NADH elevado inhibe la isocitrato deshidrogenasa y el complejo PDH, por lo que el citrato tiende a acumularse.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q086",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q086",
      "question": "Ante la situación de estrés el paciente presentó niveles de adrenalina elevados en sangre. Cuál de las siguientes opciones explica el mecanismo de acción de esta?",
      "options": [
        "Vía receptor beta 1, aumenta IP3 y los niveles de calcio citoplasmático.",
        "Por unión a su receptor con actividad de tirosina quinasa se activan proteína fosfatasas.",
        "Mediante la unión al receptor beta 2, aumenta la actividad de la guanilato ciclasa.",
        "Ante la unión al receptor alfa 2, disminuyen los niveles de AMPC."
      ],
      "correctIndex": 3,
      "explanation": "Los receptores alfa 2 están acoplados a Gi, inhiben la adenilato ciclasa y disminuyen los niveles celulares de AMPc.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q087",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q087",
      "question": "Cuál de las siguientes afirmaciones describe correctamente los mecanismos de regulación enzimática?",
      "options": [
        "La regulación alostérica y la modificación covalente son mecanismos idénticos, sin diferencias en velocidad ni en las moléculas involucradas.",
        "La regulación alostérica actúa rápidamente mediante efectores, la covalente modifica la enzima químicamente, y la génica regula su producción a largo plazo.",
        "La regulación génica ajusta la actividad enzimática sin modificar la estructura de la enzima ni requerir otros mecanismos.",
        "La modificación covalente no afecta la actividad enzimática, a diferencia de la alostérica y la génica que sí la modifican directamente."
      ],
      "correctIndex": 1,
      "explanation": "La regulación alostérica es rápida y por efectores, la covalente modifica químicamente la enzima y la génica regula su cantidad a largo plazo.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q088",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q088",
      "question": "Cuál de las siguientes opciones es correcta en relación con la termodinámica y los procesos metabólicos?",
      "options": [
        "Los procesos de síntesis de moléculas complejas son espontáneos, oxidativos y exergónicos.",
        "De acuerdo con los principios termodinámicos, una reacción que presenta AG positivo nunca podrá ocurrir.",
        "Las reacciones anabólicas no son espontáneas ya que presentan un AG mayor a cero.",
        "Las reacciones con AG <0 son endergónicas."
      ],
      "correctIndex": 2,
      "explanation": "Las reacciones anabólicas de síntesis son endergónicas, con ΔG mayor que cero, y solo ocurren acopladas a reacciones exergónicas como la hidrólisis de ATP.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q089",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q089",
      "question": "Cuál de las siguientes opciones es correcta sobre los procesos REDOX?",
      "options": [
        "Implican transferencia de electrones entre especies químicas, donde el agente reductor gana electrones y el agente oxidante los cede.",
        "El potencial redox es una medida de la tendencia de una especie a ceder o ganar electrones en una reacción redox.",
        "Durante una reacción redox, la diferencia en el potencial redox entre los reactivos y los productos determina la energía libre de la reacción, con un AG positivo indicando una reacción espontánea.",
        "El NAD+ es una transportador de electrones que se oxida a NADH + H* a nivel celular."
      ],
      "correctIndex": 1,
      "explanation": "El potencial redox mide la tendencia de una especie a ganar o ceder electrones, y su diferencia determina la energía libre de la reacción redox.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q090",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q090",
      "question": "Cuál es la respuesta de la cadena respiratoria a la presencia de un inhibidor del complejo IV de la cadena de transporte de electrones?",
      "options": [
        "Aumenta la pérdida de calor por disminución del gradiente de H.",
        "Aumenta el consumo de O2 para compensar la falta de ATP.",
        "Compite con el oxígeno para aceptar los electrones.",
        "Se frena porque el NADH y el FADH2 no se pueden reoxidar."
      ],
      "correctIndex": 3,
      "explanation": "Al inhibirse el complejo IV los electrones no llegan al oxígeno, la cadena se frena y el NADH y el FADH2 no pueden reoxidarse.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q091",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q091",
      "question": "Cuál es el objetivo farmacológico de la solinitrina teniendo en cuenta que se comporta como análogo del óxido nítrico?",
      "options": [
        "Aumentar la actividad de la adenilato ciclasa.",
        "Disminuir los eventos de fosforilación mediados por PKA.",
        "Aumentar las concentraciones celulares de GMPC.",
        "Estimular a la subunidad a de la proteína Gs."
      ],
      "correctIndex": 2,
      "explanation": "La nitroglicerina libera óxido nítrico, activa la guanilato ciclasa soluble y aumenta el GMPc, produciendo relajación del músculo liso vascular.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q092",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q092",
      "question": "En relación con los niveles séricos de biomarcadores plasmáticos al momento de la consulta, cuál de las siguientes opciones es correcta?",
      "options": [
        "Dado su cinética de aparición, la Tnl es útil para establecer el diagnóstico de IAM.",
        "La CPK-MB recién comienza a aumentar por lo que se puede encontrar aun en valores normales.",
        "La lisis celular por isquemia produce un rápido aumento de LDH plasmático dada su localización citosólica.",
        "Los niveles de GOT son patognomónicos del diagnóstico de un episodio isquémico."
      ],
      "correctIndex": 0,
      "explanation": "A las 12 horas la troponina I ya está elevada y es el biomarcador más específico para establecer el diagnóstico de IAM.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q093",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q093",
      "question": "Cuál de las siguientes opciones es correcta en relación con la isquemia cardíaca sufrida por el paciente?",
      "options": [
        "Las mitocondrias de los cardiocitos aumentan el flujo de electrones en la cadena respiratoria para compensar el déficit de oxígeno.",
        "El ciclo de Krebs se encuentra estimulado por el aumento de coenzimas reducidas.",
        "El aumento en la temperatura celular producto del desacople mitocondrial conduce a la muerte de la célula.",
        "En la reperfusión, la producción de radical O2 produce lipoperoxidación de membranas."
      ],
      "correctIndex": 3,
      "explanation": "En la reperfusión se generan especies reactivas del oxígeno que peroxidan los lípidos de membrana y agravan el daño del cardiocito.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q094",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q094",
      "question": "Cómo se modifica el comportamiento del ciclo de Krebs ante la ausencia de oxígeno?",
      "options": [
        "No varía, ya que no existe relación entre el ciclo y la cadena respiratoria.",
        "Se acelera por la activación de la enzima isocitrato deshidrogenasa debido al aumento de ADP.",
        "Por el acúmulo de FADH2 se estimula la enzima succinato deshidrogenasa.",
        "Se frena por aumento de las coenzimas reducidas en la matriz mitocondrial."
      ],
      "correctIndex": 3,
      "explanation": "Sin oxígeno se acumulan NADH y FADH2, que inhiben las deshidrogenasas del ciclo de Krebs y lo frenan.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q095",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q095",
      "question": "Cuál de los siguientes eventos celulares corresponde a un proceso que ocurre ante una situación de estrés oxidativo a nivel celular?",
      "options": [
        "Los flavonoides de la dieta pueden ceder electrones desapareados promoviendo la propagación de moléculas radicales.",
        "El anión superóxido desacopla la fosforilación oxidativa por inhibición de la ATP sintasa.",
        "Los niveles de glutatión reducido se mantienen a través de vías metabólicas que generen NADPH.",
        "La inducción en la síntesis de la enzima radical hidroxilo oxidasa promueve la generación de especies reactivas del oxígeno."
      ],
      "correctIndex": 2,
      "explanation": "El glutatión reducido se regenera con NADPH, aportado sobre todo por la vía de las pentosas fosfato, para neutralizar peróxidos.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q096",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q096",
      "question": "Cuál es la causa del aumento en los niveles plasmáticos de Tnl?",
      "options": [
        "Como consecuencia del mayor requerimiento de energía para la contracción muscular.",
        "Producto de la lisis celular.",
        "Como señal de estrés oxidativo.",
        "Por un aumento en la síntesis de la enzima."
      ],
      "correctIndex": 1,
      "explanation": "La troponina I plasmática aumenta porque la necrosis del cardiocito rompe la membrana y libera su contenido a la sangre.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q097",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q097",
      "question": "Se mide en el laboratorio una reacción catalizada por una enzima con y sin inhibidor, se obtiene el siguiente gráfico. Cuál de las siguientes opciones es correcta?",
      "options": [
        "La enzima con inhibidor presenta mayor afinidad por el sustrato.",
        "El inhibidor se une a un sitio diferente del sitio activo de la enzima.",
        "El valor de Km sin inhibidor es menor que en presencia del inhibidor.",
        "En presencia de inhibidor se modifica la Vmáx."
      ],
      "correctIndex": 2,
      "explanation": "Sin el gráfico no se puede asegurar, pero un inhibidor competitivo aumenta el Km aparente sin cambiar la Vmáx, por lo que el Km sin inhibidor es menor que con inhibidor.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q098",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q098",
      "question": "Cuál de las siguientes opciones define el concepto de isoenzima para la creatina quinasa?",
      "options": [
        "Presenta distinta afinidad por su sustrato, según el pH del medio en que actúa.",
        "Es un homotetrámero que presenta cooperativismo entre las subunidades.",
        "Su cinética es de tipo hiperbólica y regulable por sustancias del medio.",
        "Presenta estructura dimérica de subunidades A y B que se expresan en distintos tejidos."
      ],
      "correctIndex": 3,
      "explanation": "La creatina quinasa es un dímero de subunidades M y B cuya combinación varía según el tejido, dando isoenzimas como CK-MM, CK-MB y CK-BB.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q099",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q099",
      "question": "Cuál de las siguientes afirmaciones sobre el metabolismo mitocondrial es correcta?",
      "options": [
        "Un desacoplante de la fosforilación oxidativa produce la inhibición en el transporte de electrones.",
        "Un inhibidor del complejo III de la cadena respiratoria producirá un incremento en el gradiente electroquímico de electrones en el espacio intermembrana a nivel del complejo II.",
        "La fosforilación oxidativa depende del flujo de electrones a través de los complejos de la cadena respiratoria y la mantención del gradiente electroquímico de protones en la membrana mitocondrial",
        "Las reacciones anapleróticas del ciclo de Krebs retiran intermediarios para otras rutas metabólicas, mientras las catapleróticas los reponen, manteniendo así el equilibrio del ciclo."
      ],
      "correctIndex": 2,
      "explanation": "La fosforilación oxidativa depende del flujo de electrones por la cadena respiratoria y del gradiente electroquímico de protones que impulsa la ATP sintasa.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q100",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q100",
      "question": "En un caso de un paciente que presenta clínica de abdomen agudo, cuál de las siguientes determinaciones séricas solicitaría?",
      "options": [
        "Amilasa",
        "Fosfatasa alcalina",
        "Creatina fosfoquinasa",
        "Lipasa"
      ],
      "correctIndex": 3,
      "explanation": "Ante un abdomen agudo la lipasa sérica es la determinación más específica para diagnosticar pancreatitis aguda.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q101",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q101",
      "question": "Observando la siguiente reacción del Ciclo de Krebs, indique la opción INCORRECTA Acetil-CoA + Oxalacetato Citrato + COA-SH (AG=-7,4 Kcal/mol)",
      "options": [
        "La cataliza la enzima citrato sintasa",
        "Es una reacción irreversible de condensación.",
        "Es una reacción de descarboxilación oxidativa",
        "Es una reacción exergónica."
      ],
      "correctIndex": 2,
      "explanation": "La citrato sintasa condensa acetil-CoA con oxalacetato en una reacción exergónica e irreversible, sin descarboxilación; las descarboxilaciones oxidativas ocurren después, en isocitrato y alfa-cetoglutarato deshidrogenasas.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q102",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-g-intro",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q102",
      "question": "Indique la opción CORRECTA en relación con las cascadas de señalización celular.",
      "options": [
        "Por fosforilación de IP3 mediada por PI3K, se activa PKB.",
        "Los receptores beta-adrenérgicos son de tipo ionotrópicos, abren canales de calcio.",
        "La adenilato ciclasa se inhibe alostéricamente por unión de la subunidad alfa de la proteína Gq.",
        "La subunidad alfa de la proteína Gs presenta un sitio de unión de GTP y actividad de GTPasa."
      ],
      "correctIndex": 3,
      "explanation": "La subunidad alfa de Gs une GTP al activarse y lo hidroliza con su actividad GTPasa intrínseca, apagando la señal.",
      "conceptRef": "Proteínas G heterotriméricas y actividad GTPasa"
    }
  },
  {
    "id": "bioq-era1-q103",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q103",
      "question": "Ante la presencia de un inhibidor del complejo IV de la cadena de transporte de electrones, indique cómo se comportaría la cadena respiratoria:",
      "options": [
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa.",
        "Aumenta el consumo de O2 para compensar la falta de ATP.",
        "Ante la ausencia de un aceptor de protones, se frena el flujo de electrones.",
        "Se frena la reoxidación de las coenzimas reducidas."
      ],
      "correctIndex": 3,
      "explanation": "Al bloquearse el complejo IV no hay paso de electrones al oxígeno, la cadena se frena y NADH y FADH2 no pueden reoxidarse.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q104",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q104",
      "question": "Individuo que consulta por presentar dolor precordial de 12 horas de evolución, en el que se establece diagnóstico de infarto agudo de miocardio (IAM), cómo espera encontrar los niveles séricos de biomarcadores plasmáticos al momento de la consulta? Elija la opción CORRECTA:",
      "options": [
        "La Tnl permanece en niveles elevados.",
        "Los niveles de CPK-MB disminuyen sus valores plasmáticos a rango normal.",
        "Se observa un aumento de amilasa dada su localización citosólica y la lisis celular producto de la isquemia.",
        "Los valores de GOT alcanzan su pico máximo"
      ],
      "correctIndex": 0,
      "explanation": "A las 12 horas la troponina I ya está elevada y permanece así por días, mientras la CK-MB está cerca de su pico y no ha vuelto a valores normales.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q105",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q105",
      "question": "Complete la siguiente sentencia con el enunciado CORRECTO: Ante una baja relación NADH/NAD mitocondrial....",
      "options": [
        "aumenta el flujo de electrones a nivel de la cadena respiratoria.",
        "aumentan los niveles de citrato por inhibición de la isocitrato DH.",
        "se activa la PDH-K.",
        "se estimula la actividad del complejo piruvato DH."
      ],
      "correctIndex": 3,
      "explanation": "Una relación NADH/NAD baja indica demanda energética: inhibe la PDH quinasa y estimula el complejo piruvato deshidrogenasa para producir acetil-CoA.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q106",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q106",
      "question": "Si las concentraciones celulares de ATP disminuyen, se generan mecanismos para contrarrestar esta situación, cuál de las siguientes opciones es la CORRECTA?",
      "options": [
        "Se fosforila la enzima piruvato deshidrogenasa.",
        "Se estimula la enzima isocitrato deshidrogenasa.",
        "Se activa la enzima piruvato deshidrogenasa quinasa.",
        "Se acumula citrato que se deriva al citosol a través de una reacción cataplerótica."
      ],
      "correctIndex": 1,
      "explanation": "La disminución de ATP y el aumento de ADP activan alostéricamente a la isocitrato deshidrogenasa, acelerando el ciclo de Krebs.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q107",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q107",
      "question": "Ante esta situación de estrés, la paciente presentó niveles de adrenalina elevados en sangre. Cuál de las siguientes opciones explica el mecanismo de acción de esta?",
      "options": [
        "Mediante la unión al receptor beta 2, aumenta la actividad de la adenilato ciclasa.",
        "Vía receptor beta 1, aumenta IP3 y los niveles de calcio citoplasmático.",
        "Ante la unión al receptor alfa 2 aumentan los niveles de AMPC.",
        "Por unión a su receptor con actividad de tirosina quinasa se activan proteína fosfatasas."
      ],
      "correctIndex": 0,
      "explanation": "El receptor beta 2 es metabotrópico acoplado a Gs, por lo que la adrenalina aumenta la actividad de la adenilato ciclasa y el AMPc.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q108",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q108",
      "question": "Considerando los valores de laboratorio, indique el enunciado INCORRECTO:",
      "options": [
        "La anemia se define por la baja concentración de Hb.",
        "La anemia, leucopenia y plaquetopenia se asocian a una posible alteración en la médula ósea.",
        "El valor de reticulocitos es compatible con un proceso hemolítico extramedular.",
        "El valor del VCM define a la anemia como macrocítica."
      ],
      "correctIndex": 2,
      "explanation": "Los reticulocitos están bajos (0,5 por ciento), lo que indica producción medular insuficiente y no un proceso hemolítico, donde la reticulocitosis estaría aumentada.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q109",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q109",
      "question": "Las siguientes sentencias definen eventos celulares como consecuencia de la baja presión de O2 en los tejidos, EXCEPTO:",
      "options": [
        "Acumulación de electrones en el espacio intermembrana con aumento del gradiente electroquímico.",
        "Disminución del último aceptor de electrones en la cadena respiratoria.",
        "Disminución en la relación NAD/NADH por enlentecimiento de la cadena de transporte de electrones.",
        "Menor capacidad de reoxidación de coenzimas reducidas en matriz mitocondrial."
      ],
      "correctIndex": 0,
      "explanation": "Con poco oxígeno cae el gradiente electroquímico porque se frena el bombeo de protones; los electrones se acumulan en los transportadores de la cadena, no en el espacio intermembrana.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q110",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q110",
      "question": "Cómo se explica la adinamia en la paciente? (Indique el enunciado CORRECTO)",
      "options": [
        "Por la plaquetopenia y la consecuente falta de agregación plaquetaria que secuestra oxígeno.",
        "Por competencia de los eritrocitos por el transporte del oxígeno versus la cadena respiratoria.",
        "Por depleción de la respuesta inmune como consecuencia de la leucopenia.",
        "Por menor actividad ATP sintasa como consecuencia de una menor actividad de la cadena respiratoria."
      ],
      "correctIndex": 3,
      "explanation": "La anemia reduce el aporte de oxígeno, disminuye la actividad de la cadena respiratoria y del gradiente de protones, y con ello la síntesis de ATP por la ATP sintasa, causando adinamia.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q111",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q111",
      "question": "La paciente refiere haber consumido amital sódico, un derivado del ácido barbitúrico, como ansiolítico y sedante. Cuál es la consecuencia a la acción de este fármaco a nivel celular considerando que bloquea la transferencia de electrones desde Fe-5 proteínas del complejo I a la coenzima Q?",
      "options": [
        "Aumenta la síntesis de electrones para generar un mayor bombeo de protones.",
        "Disminuye la síntesis de ATP por menor generación de gradiente de protones.",
        "Disminuye el consumo de oxígeno celular por aumento del flujo de protones.",
        "Se acumulan protones en el espacio intermembrana."
      ],
      "correctIndex": 1,
      "explanation": "El amital bloquea el complejo I, cae el bombeo de protones y el gradiente, y por eso disminuye la síntesis de ATP.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q112",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "ANA CLARA - 01 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q112",
      "question": "Cuál de los siguientes eventos celulares ocurrirá como consecuencia de la disminución en la relación acetil- COA/COA-SH a nivel mitocondrial? (Indique el enunciado CORRECTO)",
      "options": [
        "Fosforilación de la enzima piruvato deshidrogenasa.",
        "Inhibición de la enzima piruvato deshidrogenasa quinasa.",
        "Estimulación de la enzima succinato deshidrogenasa.",
        "Aumento en los niveles de NADH."
      ],
      "correctIndex": 1,
      "explanation": "El acetil-CoA activa la PDH quinasa; si la relación acetil-CoA/CoA-SH baja, la quinasa se inhibe y la piruvato deshidrogenasa queda activa desfosforilada.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q113",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q113",
      "question": "Cómo se modifica el comportamiento del ciclo de Krebs ante la ausencia de oxígeno? (Marque la opción CORRECTA)",
      "options": [
        "No varía, ya que no existe relación entre el ciclo y la cadena respiratoria.",
        "Se frena por aumento de las coenzimas reducidas en la matriz mitocondrial.",
        "Se acelera por la activación de la enzima isocitrato deshidrogenasa debido al aumento de ADP.",
        "Por el acúmulo de FADH, se estimulan la enzima succinato deshidrogenasa."
      ],
      "correctIndex": 1,
      "explanation": "Sin oxígeno la cadena respiratoria no reoxida NADH y FADH2, las coenzimas reducidas se acumulan en la matriz e inhiben las deshidrogenasas del ciclo de Krebs.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q114",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q114",
      "question": "Indique la opción CORRECTA en relación con los inhibidores enzimáticos:",
      "options": [
        "Los competitivos no modifican la Vmáx de la enzima sobre la cual actúan.",
        "Los competitivos disminuyen la Km y mantienen la Vmáx sin modificar.",
        "Los no-competitivos mejoran la afinidad de la enzima por el sustrato.",
        "Los irreversibles se unen débilmente al sitio activo inactivando la enzima."
      ],
      "correctIndex": 0,
      "explanation": "El inhibidor competitivo compite por el sitio activo y aumenta el Km aparente, pero a sustrato saturante se alcanza la misma Vmáx.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q115",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q115",
      "question": "Ante la presencia de un inhibidor del complejo IV, como por ejemplo el cianuro, indique cómo se comportaría la cadena respiratoria:",
      "options": [
        "Aumenta el consumo de O: para compensar la falta de ATP.",
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa.",
        "Aumenta la pérdida de calor por disminución del gradiente de H.",
        "Se frena el flujo de electrones porque el cianuro se une a los citocromos a-a3 compitiendo con el oxígeno."
      ],
      "correctIndex": 3,
      "explanation": "El cianuro se une a los citocromos a-a3 del complejo IV compitiendo con el oxígeno, por lo que el flujo de electrones se detiene.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q116",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q116",
      "question": "En relación con la acción de desacoplantes de la fosforilación oxidativa Indique la opción",
      "options": [
        "La liberación de calor se debe a la alta velocidad del flujo de electrones para generar gradiente electroquímico en mitocondrias que se encuentran desacopladas.",
        "Las mitocondrias disminuyen el consumo de O2 para compensar la falta de ATP debido al desacople.",
        "La termogenina favorece el pasaje de protones hacia la matriz mitocondria.",
        "Los electrones presentes en el espacio intermembrana pasan libremente a la matriz mitocondrial liberando calor."
      ],
      "correctIndex": 2,
      "explanation": "La termogenina o UCP1 es un canal de protones de la membrana interna que los devuelve a la matriz sin pasar por la ATP sintasa, disipando el gradiente como calor.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q117",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q117",
      "question": "Indique la opción CORRECTA en relación con las reacciones anapleróticas:",
      "options": [
        "Son de drenaje de intermediarios, como la reacción de la isocitrato deshidrogenasa.",
        "Son de reposición de intermediarios, como la conversión de piruvato a oxalacetato.",
        "Son de fuga de intermediarios, como la conversión de malato a oxalacetato.",
        "Son de reposición de intermediarios, como la conversión de citrato en ácidos grasos."
      ],
      "correctIndex": 1,
      "explanation": "Las reacciones anapleróticas reponen intermediarios del ciclo, como la piruvato carboxilasa que convierte piruvato en oxalacetato.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q118",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q118",
      "question": "Indique el enunciado CORRECTO en relación con las especies reactivas del oxígeno:",
      "options": [
        "La catalasa permite disminuir los niveles de radical hidroxilo.",
        "Las vitaminas E y C favorecen la peroxidación lipídica dado que actúan a nivel de membranas proporcionando electrones desapareados.",
        "Un aumento en los niveles de anión superóxido favorece con el óxido nítrico la formación de peroxinitritos.",
        "El aumento de la actividad de la glutatión reductasa aumenta la producción de radicales libres."
      ],
      "correctIndex": 2,
      "explanation": "El anión superóxido reacciona con el óxido nítrico formando peroxinitrito, una especie reactiva muy lesiva.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q119",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q119",
      "question": "Indique el enunciado CORRECTO en relación con el metabolismo de xenobióticos:",
      "options": [
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad del citocromo a-a3.",
        "La fosforilación es reacción de fase Il que favorecen la depuración de diversas sustancias plasmáticas.",
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su depósito celular.",
        "La glucuronización aumenta la solubilidad de xenobióticos favoreciendo su eliminación."
      ],
      "correctIndex": 3,
      "explanation": "La glucuronización es una reacción de fase II que conjuga el xenobiótico con ácido glucurónico, aumenta su hidrosolubilidad y favorece su eliminación.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q120",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q120",
      "question": "Cuál es una consecuencia a la activación de fosfodiesterasas celulares?",
      "options": [
        "Disminución en la capacidad de fosforilación por PKA.",
        "Aumento en la fosforilación de proteínas vía PKG por acción de GMPc.",
        "Aumento en la liberación de calcio del retículo endoplasmático por disminución de AMPC.",
        "Aumento en la actividad de la adenilato ciclasa."
      ],
      "correctIndex": 0,
      "explanation": "Las fosfodiesterasas degradan AMPc y GMPc; al caer el AMPc disminuye la activación de la PKA y su capacidad de fosforilar proteínas.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q121",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q121",
      "question": "Indique el enunciado CORRECTO en relación con la isquemia cardiaca sufrida por el paciente:",
      "options": [
        "Las mitocondrias de los cardiocitos aumentan el flujo de electrones en la cadena respiratoria para compensar el déficit de oxígeno.",
        "El ciclo de Krebs se encuentra estimulado por el aumento de coenzimas reducidas,",
        "En la reperfusión, la producción de radical 0;\" produce lipoperoxidación de membranas.",
        "El aumento en la temperatura celular producto del desacople mitocondrial conduce a la muerte de la célula."
      ],
      "correctIndex": 2,
      "explanation": "En la reperfusión vuelve el oxígeno a una cadena respiratoria alterada y se genera anión superóxido, que inicia la lipoperoxidación de membranas.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q122",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q122",
      "question": "La solinitrina se comporta como análogo del óxido nítrico, de acuerdo con esto indique cuál es el objetivo farmacológico de este fármaco:",
      "options": [
        "Aumentar la actividad de la adenilato ciclasa.",
        "Aumentar las concentraciones celulares de GMPc.",
        "Disminuir los eventos de fosforilación mediados por PKA.",
        "Estimular a la subunidad alfa de la proteína Gs."
      ],
      "correctIndex": 1,
      "explanation": "La nitroglicerina actúa como donante de óxido nítrico, activa la guanilato ciclasa soluble y aumenta el GMPc, produciendo vasodilatación.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q123",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q123",
      "question": "Cómo espera encontrar los niveles séricos de marcadores plasmáticos al momento de la consulta? Indique el enunciado CORRECTO:",
      "options": [
        "dado su cinética de aparición, la Tnl es útil para establecer el diagnóstico de IAM.",
        "dado el tiempo de evolución, la CPK-MB recién comienza a aumentar por lo que se puede encontrar aún en valores normales.",
        "la lisis celular por isquemia produce un rápido aumento de LDH plasmático dada su localización citosólica.",
        "los niveles de GOT son patognomónicos del diagnóstico de un episodio isquémico."
      ],
      "correctIndex": 0,
      "explanation": "A las 12 horas de evolución la troponina I ya está elevada en plasma y es útil para confirmar el infarto; la CK-MB también está elevada y la LDH recién aumenta más tarde.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q124",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q124",
      "question": "La creatina quinasa presenta distintas isoenzimas. Indique la opción que define dicho concepto:",
      "options": [
        "Presenta estructura dimérica de subunidades que se expresan en distintos tejidos.",
        "Presenta distinta afinidad por su sustrato, según el pH del medio en que actúa.",
        "Es un homotetrámero que presenta cooperativismo entre las subunidades.",
        "Su cinética es de tipo hiperbólica y regulable por sustancias del medio."
      ],
      "correctIndex": 0,
      "explanation": "La creatina quinasa es un dímero de subunidades M y B cuya combinación varía según el tejido: MM en músculo, MB en miocardio y BB en cerebro.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q125",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q125",
      "question": "Entre los siguientes eventos celulares, uno corresponde a un proceso que ocurre ante una situación de estrés oxidativo a nivel celular:",
      "options": [
        "Los flavonoides de la dieta pueden ceder electrones desapareados promoviendo la propagación de moléculas radicales.",
        "El anión superóxido desacopla la fosforilación oxidativa por inhibición de la ATP sintasa.",
        "La inducción en la sintesis de la enzima radical hidroxilo oxidasa promueve la generación de especies reactivas del oxígeno.",
        "Los niveles de glutatión reducido se mantienen a través de vías metabólicas que generen NADPH."
      ],
      "correctIndex": 3,
      "explanation": "El glutatión reducido se regenera desde su forma oxidada usando NADPH, aportado por vías como la de las pentosas fosfato.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q126",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q126",
      "question": "Indique el enunciado CORRECTO en relación con la isquemia cardíaca sufrida por el paciente:",
      "options": [
        "en la reperfusión, la producción de radical O2- produce lipoperoxidación de membranas.",
        "las mitocondrias de los cardiocitos aumentan el flujo de electrones en la cadena respiratoria para compensar el déficit de oxigeno.",
        "El ciclo de Krebs se encuentra estimulado por el aumento de coenzimas reducidas.",
        "El aumento en la temperatura celular producto del desacople mitocondrial conduce a la muerte de la célula."
      ],
      "correctIndex": 0,
      "explanation": "En la reperfusión la reentrada de oxígeno genera anión superóxido y otras especies reactivas que producen lipoperoxidación de las membranas.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q127",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q127",
      "question": "Indique a qué se debe un aumento en los niveles plasmáticos de Tnl:",
      "options": [
        "Como consecuencia del mayor requerimiento de energía para la contracción muscular.",
        "Como señal de estrés oxidativo.",
        "Producto de la lisis celular.",
        "Por un aumento en la síntesis de la enzima."
      ],
      "correctIndex": 2,
      "explanation": "La troponina I es una proteína intracelular del cardiocito y aparece en plasma por la lisis celular del tejido infartado.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q128",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q128",
      "question": "Se presenta a continuación los gráficos con los parámetros cinéticos para la enzima PDE-III en relación con sus sustratos AMPc y GMPC. Indique la opción CORRECTA",
      "options": [
        "El Km de la enzima para el AMPc es mayor que para el GMPC.",
        "La Vmax de la enzima para AMPc es menor que para GMPc.",
        "El AMPC presenta mayor afinidad por la enzima que el GMPc.",
        "Ambos sustratos semisaturan a la enzima a la misma concentración."
      ],
      "correctIndex": 0,
      "explanation": "Sin el gráfico, la opción más probable es que el Km para el AMPc sea mayor que para el GMPc, sustrato por el que la PDE-III tiene mayor afinidad aunque lo hidrolice más lento.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q129",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q129",
      "question": "La creatina quinasa presenta distintas isoenzimas. Indique la opción que define dicha concepto:",
      "options": [
        "Presenta estructura dimérica de subunidades que se expresan en distintos tejidos.",
        "Presenta distinta afinidad por su sustrato, según el pH del medio en que actúa.",
        "Es un homotetrámero que presenta cooperativismo entre las subunidades.",
        "Su cinética es de tipo hiperbólica y regulable por sustancias del medio."
      ],
      "correctIndex": 0,
      "explanation": "La creatina quinasa es un dímero de subunidades M y B que se combinan de forma distinta según el tejido, originando las isoenzimas MM, MB y BB.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q130",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q130",
      "question": "Indique el enunciado CORRECTO en relación con la Isquemia cardiaca y las consecuencia mitocondriales:",
      "options": [
        "Se reoxidan las coenzimas reducidas acelerando ta velocidad del ciclo de Krebs.",
        "Aumenta la capacidad de oxidación de combustibles metabólicos.",
        "La anoxia implica ausencia de aceptor final de electrones en la cadena respiratoria.",
        "Los electrones circulan a lo largo de la cadena respiratoria para intentar generar el gradiente electroquímico."
      ],
      "correctIndex": 2,
      "explanation": "En la anoxia falta el oxígeno, aceptor final de electrones del complejo IV, por lo que la cadena respiratoria se detiene.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q131",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q131",
      "question": "Entre los siguientes eventos celulares, uno corresponde a un proceso que ocurre ante una situación de estrés oxidativo a nivel celular",
      "options": [
        "Los flavonoides de la dieta pueden ceder electrones desapareados promoviendo la propagación de moléculas radicales.",
        "El anión superóxido desacopla la fosforilación oxidativa por inhibición de la ATP sintasa.",
        "La inducción en la sintesis de la enzima radical hidroxilo oxidasa promueve la generación de especies reactivas del oxígeno.",
        "Los niveles de glutatión reducido se mantlenen a través de vías metabólicas que generen NADPH."
      ],
      "correctIndex": 3,
      "explanation": "El glutatión reducido se mantiene gracias al NADPH generado por vías metabólicas como la de las pentosas fosfato, que permite regenerarlo.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q132",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "ANA CLARA - 01 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q132",
      "question": "Indique el enunciado CORRECTO en relación con mecanismos de cascadas de señalización:",
      "options": [
        "La estimulación del intercambio del GDP por GTP de la proteina Gi, Inhibe a la adenilato ciclasa y aumenta los niveles de PKA.",
        "Por la acción directa del DAG se estimula la apertura de canales de Ca2, que sale al citoplasma para unirse a la calmodulina.",
        "La insulina a través de la activación de PKB permite la inactivación de fosfodiesterasas e inducción de proteina-fosfatasas.",
        "La fosforilación de los factores de transcripción STAT lleva a su dimerización y traslocación al núcleo, favoreciendo la transcripción de genes especificos."
      ],
      "correctIndex": 3,
      "explanation": "La fosforilación de los factores STAT por las quinasas JAK permite su dimerización y translocación al núcleo, donde activan la transcripción de genes específicos.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    }
  },
  {
    "id": "bioq-era1-q133",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q133",
      "question": "En relación con los procesos de señalización celular elija la opción CORRECTA:",
      "options": [
        "El receptor de membrana metabolotrópico para óxido nítrico presenta actividad de ciclasa y produce GMPC como segundo mensajero.",
        "En el núcleo se encuentran receptores heterodímeros para señales liposolubles que regulan la transcripción de genes.",
        "Las hormonas tiroideas (T3 y T4) se unen al receptor intracelular para TSH que regula la actividad metabólica de la tiroides.",
        "Los receptores para hormonas esteroides al unir el ligando activan su dominio guanilato ciclasa, lo que les permite unirse al elemento de respuesta del ADN."
      ],
      "correctIndex": 1,
      "explanation": "Los receptores nucleares para señales liposolubles, como los de hormonas tiroideas y retinoides, actúan como heterodímeros que regulan la transcripción génica.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q134",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q134",
      "question": "Muchos fármacos actúan como Inhibidores competitivos de enzimas claves del metabolismo celular. Al respecto indique cuál de las siguientes NO es una característica de este tipo de inhibición:",
      "options": [
        "Actúan disminuyendo la afinidad de la enzima por el sustrato, manteniendo la Vmax.",
        "Se unen débilmente al sitio activo inactivando la enzima.",
        "Presentan una estructura similar al sustrato para ser reconocido por el sitio activo.",
        "Aumenta el Km."
      ],
      "correctIndex": 1,
      "explanation": "El inhibidor competitivo se une de forma reversible al sitio activo sin inactivar la enzima; la inactivación es propia de los inhibidores irreversibles.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q135",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q135",
      "question": "Indique entre las siguientes la opción correcta en relación con los receptores ionotrópicos:",
      "options": [
        "Los de adrenalina se asocian a proteina Gq. que aumentan el Ca++ Intracelular.",
        "favorecen la despolarización de la membrana mediante la activación de bombas para Ca\".",
        "Son receptores sensibles al voltaje, por lo tanto la despolarización de la membrana los abre.",
        "Los de GABA producen la hiperpolarización de la membrana por la apertura de canales para Cl."
      ],
      "correctIndex": 3,
      "explanation": "El receptor GABA-A es ionotrópico y abre canales de cloruro, cuya entrada hiperpolariza la membrana e inhibe a la neurona.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q136",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "ANA CLARA - 01 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q136",
      "question": "Si se estimula la enzima inositol polifosfato 1-fosfatasa que degrada IP3, cuál de los siguientes eventos OCURRIRÁ?",
      "options": [
        "inactivación de PK calcio-calmodulina dependiente.",
        "Aumento en los niveles de Ca citoplasmático.",
        "Activación de PKC",
        "inhibición de la Plc."
      ],
      "correctIndex": 0,
      "explanation": "Al degradarse el IP3 disminuye la liberación de calcio del retículo, por lo que se inactivan las proteínas quinasas dependientes de calcio-calmodulina.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q137",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q137",
      "question": "Indique el enunciado CORRECTO sobre las enzimas alostéricas:",
      "options": [
        "El propio sustrato puede actuar como modulador alostérico.",
        "Exhiben cinética de tipo hiperbólica por presentar cooperativismo entre las subunidades.",
        "Los moduladores alostéricos positivos favorecen la forma tensa de la estructura cuaternaria de la enzima.",
        "Presentan estructura monomérica con múltiples grupos prostéticos."
      ],
      "correctIndex": 0,
      "explanation": "En las enzimas alostéricas el propio sustrato puede actuar como modulador homotrópico, generando cooperatividad y cinética sigmoidea.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q138",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "ANA CLARA - 01 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q138",
      "question": "Indique la opción CORRECTA:",
      "options": [
        "Los procesos de síntesis de moléculas complejas son espontáneos, oxidativos y exergónicos.",
        "En las reacciones de oxidación, el sustrato gana electrones transferidos por un cofactor reducido.",
        "Las reacciones anabólicas no son espontáneas requieren de energia, presentan un AG mayor a cero.",
        "Las reacciones con AG menor a cero son endergónicas."
      ],
      "correctIndex": 2,
      "explanation": "Las reacciones anabólicas construyen moléculas complejas, no son espontáneas, requieren aporte de energía y presentan un ΔG mayor que cero.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q139",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q139",
      "question": "Ante la presencia de un inhibidor del complejo IV, cómo se comportaría la cadena respiratoria? (Señale el enunciado CORRECTO):",
      "options": [
        "Aumenta la pérdida de calor por disminución del gradiente de H.",
        "Aumenta el consumo de Os para compensar la falta de ATP.",
        "Se frena porque el NADH y el FADH2 no puede entregar sus electrones.",
        "Compite con el oxigeno para aceptar los electrones."
      ],
      "correctIndex": 2,
      "explanation": "Al inhibirse el complejo IV los electrones no llegan al oxígeno y NADH y FADH2 quedan sin poder entregar sus electrones a la cadena.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q140",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "ANA CLARA - 01 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q140",
      "question": "Qué característica presentan los metabolitos originados en la biotransformación de los xenobióticos?",
      "options": [
        "Aumentan su lipofilicidad.",
        "Se depositan en las mucosas.",
        "Aumentan su solubilidad en agua.",
        "Aumentan su unión a proteínas transportadoras."
      ],
      "correctIndex": 2,
      "explanation": "La biotransformación convierte los xenobióticos en metabolitos más hidrosolubles, lo que facilita su excreción por orina o bilis.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q141",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "ANA CLARA - 01 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q141",
      "question": "Un individuo de 31 años es internado por presentar un dolor abdominal agudo inmovilizante, refiere haber vomitado y presentar diarrea con heces claras, Al revisarlo, el médico observa coloración amarilla en mucosas y abdomen prominente. Cuál de los siguientes análisis NO es de utilidad para establecer diagnóstico?:",
      "options": [
        "Lipasa",
        "ALAT",
        "Recuento de leucocitos",
        "LDH"
      ],
      "correctIndex": 3,
      "explanation": "Lipasa, ALAT y recuento de leucocitos orientan el diagnóstico de pancreatitis y su origen biliar; la LDH es inespecífica y no es de utilidad diagnóstica en este cuadro.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q142",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q142",
      "question": "Cuál de los siguientes eventos celulares ocurrirá como consecuencia de la disminución en la relación ATP/ADP?",
      "options": [
        "Aumento en los niveles de NAD\" mitocondriales.",
        "Estimulación de la enzima alfa-cetoglutarato deshidrogenasa.",
        "Acumulación de citrato intramitocondrial.",
        "Fosforilación del complejo PDH."
      ],
      "correctIndex": 1,
      "explanation": "La caída de la relación ATP/ADP significa aumento de ADP, que activa alostéricamente a la alfa-cetoglutarato deshidrogenasa y acelera el ciclo de Krebs.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q143",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q143",
      "question": "Cuál de las siguientes opciones en relación con el IP3 es la CORRECTA?:",
      "options": [
        "Activa a la PKA por unión reversible al sitio alostérico.",
        "Se genera por acción de la adenilato ciclasa a partir de ADP.",
        "Se produce mediante la activación de la PLC dependiente de Gq.",
        "Por acción de la fosfolipasa C se convierte en AMP lineal."
      ],
      "correctIndex": 2,
      "explanation": "El IP3 se genera por la fosfolipasa C activada vía proteína Gq, que hidroliza el PIP2 de membrana en IP3 y diacilglicerol.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q144",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q144",
      "question": "En relación con los cofactores enzimáticos, indique el enunciado INCORRECTO:",
      "options": [
        "Algunos cofactores se sintetizan a partir de vitaminas.",
        "Los metales pueden actuar como grupos prostéticos.",
        "Las vitaminas que se unen a un metal forman enzimas activas.",
        "Algunas vitaminas actúan como cofactores enzimáticos."
      ],
      "correctIndex": 2,
      "explanation": "Las vitaminas no se unen a metales para formar enzimas activas; actúan como coenzimas o precursores de cofactores, y los metales pueden ser grupos prostéticos por separado.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q145",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "ANA CLARA - 01 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q145",
      "question": "Indique el enunciado CORRECTO en relación con el metabolismo de xenobióticos:",
      "options": [
        "La sulfatación aumenta la lipofilicidad de los xenobióticos favoreciendo su depósito celular.",
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su hidrosolubilidad.",
        "La fosforilación es reacción de fase II que favorecen la depuración de diversas sustancias plasmáticas.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad del citocromo b."
      ],
      "correctIndex": 1,
      "explanation": "El citocromo P450 hidroxila los xenobióticos en la fase I para aumentar su hidrosolubilidad y preparar su conjugación y eliminación.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q146",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 46 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q146",
      "question": "Ante la presencia de un inhibidor del complejo IV, indique cuál será la consecuencia a nivel de la cadena respiratoria (Señale el enunciado CORRECTO):",
      "options": [
        "Aumenta el consumo de O2 para compensar la falta de ATP.",
        "Aumenta la pérdida de calor por disminución del gradiente de H+.",
        "Se frena porque el NADH y el FADH2 no pueden transferir electrones a la coenzima Q.",
        "El oxígeno se une al citocromo C1 del complejo III para aceptar los electrones perdiéndose un sitio de bombeo de protones al espacio intermembrana."
      ],
      "correctIndex": 2,
      "explanation": "Con el complejo IV inhibido el flujo electrónico se frena en toda la cadena y NADH y FADH2 no pueden transferir sus electrones.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q147",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "ANA CLARA - 01 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q147",
      "question": "Indique el enunciado CORRECTO en relación con la isquemia cardiaca y las consecuencia mitocondriales:",
      "options": [
        "Se reoxidan las coenzimas reducidas acelerando la velocidad del ciclo de Krebs.",
        "Aumenta la capacidad de oxidación de combustibles metabólicos.",
        "La anoxia implica ausencia de aceptor final de electrones en la cadena respiratoria.",
        "Los electrones circulan a lo largo de la cadena respiratoria para intentar generar el gradiente electroquímico"
      ],
      "correctIndex": 2,
      "explanation": "La anoxia implica ausencia de oxígeno, el aceptor final de electrones, por lo que la cadena respiratoria y la oxidación de combustibles se detienen.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q148",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "ANA CLARA - 01 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q148",
      "question": "Cómo se modifica el comportamiento del ciclo de Krebs ante la ausencia de oxigeno? (Marque la opción CORRECTA)",
      "options": [
        "No varia, ya que no existe relación entre el ciclo y la cadena respiratoria.",
        "Se frena por aumento de las coenzimas reducidas en la matriz mitocondrial.",
        "Se acelera por la activación de la enzima isocitrato deshidrogenasa debido al aumento de ADP.",
        "Por el acúmulo de FADH2 se estimulan la enzima succinato deshidrogenasa."
      ],
      "correctIndex": 1,
      "explanation": "Sin oxígeno no se reoxidan las coenzimas reducidas, que se acumulan en la matriz e inhiben el ciclo de Krebs.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q149",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "ANA CLARA - 01 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q149",
      "question": "Entre los siguientes eventos celulares, uno corresponde a un proceso que ocurre ante una situación de estrés oxidativo a nivel celular",
      "options": [
        "Los flavonoides de la dieta pueden ceder electrones desapareados promoviendo la propagación de moléculas radicales.",
        "El anión superóxido desacopla la fosforilación oxidativa por inhibición de la ATP sintasa.",
        "La inducción en la sintesis de la enzima radical hidroxilo oxidasa promueve la generación de especies reactivas del oxígeno.",
        "Los niveles de glutatión reducido se mantienen a través de vías metabólicas que generen NADPH."
      ],
      "correctIndex": 3,
      "explanation": "El glutatión reducido se regenera consumiendo NADPH, por lo que su mantenimiento depende de vías que generen NADPH como la de las pentosas fosfato.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q150",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "ANA CLARA - 01 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q150",
      "question": "En relación con los procesos de señalización celular elija la opción CORRECTA:",
      "options": [
        "El receptor de membrana metabolotrópico para óxido nitrico presenta actividad de ciclasa y produce GMPC como segundo mensajero.",
        "En el núcleo se encuentran receptores heterodiméricos para señales liposolubles que regulan la transcripción de genes.",
        "Las hormonas tiroideas (T3 y T4) se unen al receptor intracelular para TSH que regula la actividad metabólica de la tiroides.",
        "Los receptores para hormonas esteroides al unir el ligando activan su dominio guanilato ciclasa, lo que les permite unirse al elemento de respuesta del ADN."
      ],
      "correctIndex": 1,
      "explanation": "Los receptores nucleares para ligandos liposolubles actúan como heterodímeros que se unen al ADN y regulan la transcripción de genes.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q151",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q151",
      "question": "Se mide en el laboratorio una reacción catalizada por una enzima con y sin inhibidor y se obtiene el siguiente gráfico. Indique el enunciado CORRECTO:",
      "options": [
        "Dada la presencia del inhibidor, la concentración de la enzima en cada caso fue distinta",
        "Se trata de un inhibidor de tipo no competitivo",
        "El valor de Km de la enzima sin inhibidor es mayor",
        "La enzima con inhibidor presenta menor afinidad por el substrato"
      ],
      "correctIndex": 3,
      "explanation": "Un inhibidor competitivo aumenta la Km aparente sin modificar la Vmáx, lo que refleja menor afinidad de la enzima por el sustrato.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q152",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q152",
      "question": "Se dice que una enzima presenta regulación covalente cuando su actividad es modificada por el pH del medio.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. El pH modifica el estado de ionización de los residuos del sitio activo, mientras que la regulación covalente implica la unión o remoción reversible de grupos químicos como fosfatos.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q153",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q153",
      "question": "La temperatura óptima de una enzima es aquella en donde la enzima presenta menor Km.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. La temperatura óptima es aquella en la que la enzima alcanza su máxima actividad catalítica antes de comenzar a desnaturalizarse, no donde presenta menor Km.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q154",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q154",
      "question": "Si la concentración de una enzima para una reacción química se incrementa 2 veces, la constante de equilibrio de la reacción disminuye a la mitad.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. Las enzimas aceleran la velocidad para alcanzar el equilibrio, pero no modifican la constante de equilibrio (Keq) ni el ΔG de la reacción.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q155",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q155",
      "question": "Indique la opción INCORRECTA en relación con el sitio activo de una enzima:",
      "options": [
        "Es el sitio donde ocurre la actividad catalítica.",
        "Presenta un sitio específico de unión del sustrato.",
        "Es el lugar a donde se unen los inhibidores de tipo competitivos.",
        "Está directamente involucrado a la unión de los moduladores alostéricos."
      ],
      "correctIndex": 3,
      "explanation": "Los moduladores alostéricos se unen a un sitio regulador distinto del sitio activo; en el sitio activo se unen el sustrato y los inhibidores competitivos.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q156",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q156",
      "question": "Superada la temperatura óptima, la actividad enzimática disminuye por desnaturalización proteica.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. Al superar la temperatura óptima, el aumento de energía térmica rompe interacciones débiles y desnaturaliza la enzima, disminuyendo su actividad.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q157",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q157",
      "question": "Una coenzima es una molécula orgánica fundamental para mantener la estructura de una enzima.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. Las coenzimas son moléculas orgánicas no proteicas que participan en la catálisis transfiriendo grupos químicos o electrones, no mantienen la estructura de la enzima.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q158",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q158",
      "question": "Indique cuál de los valores corresponde a la Km de una enzima cuyos datos cinéticos figuran en el siguiente gráfico:",
      "options": [
        "2",
        "0,5",
        "4",
        "0,25"
      ],
      "correctIndex": 1,
      "explanation": "La Km es la concentración de sustrato a la cual la enzima alcanza la mitad de su velocidad máxima (Vmáx/2), que en el gráfico de referencia corresponde a 0,5.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q159",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q159",
      "question": "Hablamos de zimógenos cuando una enzima inactiva se convierte en activa por ruptura proteolítica específica.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. Los zimógenos o proenzimas son precursores inactivos que se convierten en enzimas activas mediante una ruptura proteolítica específica.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q160",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q160",
      "question": "Indique cuál de los valores corresponde a la Vmax de una enzima cuyos datos cinéticos figuran en el siguiente gráfico:",
      "options": [
        "4",
        "0,5",
        "1",
        "0,25"
      ],
      "correctIndex": 0,
      "explanation": "La Vmáx representa la velocidad límite alcanzada cuando la enzima está saturada de sustrato, igual a 4 en el gráfico cinético de referencia.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q161",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q161",
      "question": "Cuando se estimula receptores alfa1 adrenérgicos aumenta el estado de fosforilación de proteínas dependientes de PKC.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. Los receptores alfa-1 adrenérgicos se acoplan a Gq, activan la fosfolipasa C y generan DAG e IP3, elevando el calcio citosólico y la fosforilación por PKC.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q162",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q162",
      "question": "Bajo estímulo de insulina, la célula aumenta los niveles celulares de AMPc por activación de fosfodiesterasas específicas.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. Al activar fosfodiesterasas específicas, la insulina promueve la hidrólisis del AMPc y disminuye, no aumenta, sus niveles intracelulares.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    }
  },
  {
    "id": "bioq-era1-q163",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q163",
      "question": "La activación del receptor de insulina activa quinasas activadas por mitógenos (MAPK) que regulan la actividad de factores de transcripción regulados por fosforilación.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. La activación del receptor de insulina desencadena la vía Ras-MAPK, que fosforila y regula factores de transcripción vinculados al crecimiento celular.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q164",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q164",
      "question": "Indique el enunciado INCORRECTO:",
      "options": [
        "Los receptores intracelulares regulan la expresión génica",
        "La proteína G produce GMPc",
        "Los receptores de membrana pueden ser canales iónicos.",
        "El AMPc activa PKA."
      ],
      "correctIndex": 1,
      "explanation": "Las proteínas G heterotriméricas modulan enzimas efectoras como la adenilato ciclasa o la fosfolipasa C, pero no producen GMPc (sintetizado por la guanilato ciclasa).",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q165",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q165",
      "question": "Indique el enunciado CORRECTO en relación al inositol 3P (IP3):",
      "options": [
        "Activa a la PKC que fosforila proteínas.",
        "Activa a la PDE disminuyendo el AMPc citoplasmáticos.",
        "Inhibe a la adenilato ciclasa a través de la activación de la proteína Gi.",
        "Aumenta los niveles de Ca2+ citosólicos."
      ],
      "correctIndex": 3,
      "explanation": "El inositol trifosfato (IP3) se une a receptores canal de Ca²⁺ en el retículo endoplasmático, promoviendo la salida de calcio y el aumento de sus niveles citosólicos.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q166",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q166",
      "question": "La activación de receptores acoplados a proteína Gs aumenta los niveles de fosforilación de CREB.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. Los receptores acoplados a Gs activan la adenilato ciclasa, elevan el AMPc y activan la PKA, que fosforila al factor de transcripción CREB en el núcleo.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q167",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q167",
      "question": "Indique el enunciado CORRECTO:",
      "options": [
        "La adrenalina vía receptor beta, genera GMPc como segundo mensajero.",
        "Distintas hormonas pueden reconocer un mismo receptor de membrana.",
        "El óxido nítrico (NO) es una molécula liposoluble que activa a guanilato ciclasa citosólica.",
        "La insulina se une a receptores acoplados a Gi produciendo como respuesta una disminución en los niveles de AMPc."
      ],
      "correctIndex": 2,
      "explanation": "El óxido nítrico (NO) es una molécula liposoluble que difunde a través de la membrana y activa la guanilato ciclasa citosólica, elevando el GMPc.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q168",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-g-intro",
    "source": "CHOICES ERA 1 BIOQ · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q168",
      "question": "La activación de proteína Gq estimula la fosfolipasa A2 que hidroliza el GTP unido a la subunidad alfa de la proteína Gq permitiendo la vuelta al estado basal.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. La proteína Gq estimula la fosfolipasa C (no la fosfolipasa A2), y la hidrólisis del GTP para retornar al estado basal depende de la actividad GTPasa intrínseca de la subunidad alfa.",
      "conceptRef": "Proteínas G heterotriméricas y actividad GTPasa"
    }
  },
  {
    "id": "bioq-era1-q169",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q169",
      "question": "La unión de insulina a su receptor produce la activación de fosfolipasa C gamma con aumento en los niveles de calcio intracelular.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. El receptor de insulina con actividad tirosina quinasa puede activar a la fosfolipasa C gamma, generando IP3 y elevando los niveles de calcio intracelular.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q170",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q170",
      "question": "Indique el enunciado CORRECTO en relación con el diacilglicerol (DAG):",
      "options": [
        "Se une a receptores inotrópicos de membrana del retículo endoplasmático permitiendo la salida de calcio de reservorios celulares.",
        "Se genera por hidrólisis del fosfatidil-inositol-difosfato (PIP2).",
        "Activa receptores para hormonas esteroides.",
        "Aumenta sus niveles celulares por estímulo de receptores acoplados a proteína Gs."
      ],
      "correctIndex": 1,
      "explanation": "El diacilglicerol (DAG) se produce junto con el IP3 cuando la fosfolipasa C hidroliza el fosfatidil-inositol-difosfato (PIP2) de la membrana plasmática.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q171",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "CHOICES ERA 1 BIOQ · pregunta 21 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q171",
      "question": "Las monooxigenasas son enzimas que catalizan la incorporación de un grupo hidroxilo a un sustrato a partir del oxígeno molecular y la generación de agua.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. Las monooxigenasas (como el sistema citocromo P450) incorporan un átomo de oxígeno molecular como grupo hidroxilo en el sustrato y reducen el otro a agua.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q172",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 22 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q172",
      "question": "Existen en las vías metabólicas, reacciones prácticamente irreversibles desde el punto de vista termodinámico y que a menudo son sitios de control y regulación metabólica.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. Las reacciones con ΔG muy negativo son prácticamente irreversibles en condiciones fisiológicas y suelen actuar como sitios clave de control metabólico.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q173",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 23 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q173",
      "question": "La variación de energía libre de una reacción se refiere a: Marca el enunciado CORRECTO.",
      "options": [
        "La diferencia de energía entre el estado inicial y de transición.",
        "La diferencia entre la energía libre de los productos y la de los reactivos.",
        "El grado de desorden al cual llega el sistema.",
        "La energía necesaria para que se produzcan los choques entre los sustratos."
      ],
      "correctIndex": 1,
      "explanation": "La variación de energía libre (ΔG) corresponde a la diferencia entre la energía libre de los productos y la de los reactivos, determinando la espontaneidad del proceso.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q174",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 24 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q174",
      "question": "La síntesis de proteínas presenta un ΔG positivo por tratarse de una vía anabólica endergónica.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. La síntesis de proteínas es una vía anabólica y endergónica con ΔG positivo, por lo que requiere acoplarse a la hidrólisis de nucleótidos de alta energía.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q175",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 25 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q175",
      "question": "Dada la reacción: ½ O2 + NADH + H+ --> H2O + NAD+. Indique el enunciado CORRECTO:",
      "options": [
        "el oxígeno se oxidó y la coenzima captó electrones.",
        "el oxígeno captó electrones y la coenzima los cedió.",
        "el oxígeno y la coenzima se oxidaron.",
        "el oxígeno y la coenzima perdieron electrones."
      ],
      "correctIndex": 1,
      "explanation": "En esta reacción redox el NADH se oxida cediendo electrones para pasar a NAD⁺, mientras que el oxígeno los capta y se reduce formando agua.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q176",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 26 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q176",
      "question": "Indique el enunciado CORRECTO:",
      "options": [
        "Las vías de síntesis son reductivas para lo cual requieren de coenzimas reducidas.",
        "Las vías catabólicas presentan un ΔG negativo porque la energía de los sustratos es menor que la energía de los productos.",
        "Las vías exergónicas son las que generan coenzimas oxidadas.",
        "Las vías anabólicas son endergónicas, por ello generan ATP."
      ],
      "correctIndex": 0,
      "explanation": "Las vías anabólicas o de síntesis son reductivas y endergónicas, por lo que requieren coenzimas reducidas (como NADPH) y aporte energético.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q177",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 27 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q177",
      "question": "A nivel celular, el acople de reacciones endergónicas, favorables desde el punto de vista termodinámico, a reacciones exergónicas, desfavorables termodinámicamente, permite disminuir la entropía del sistema y en consecuencia, que la reacción ocurra en el sentido adecuado para la célula.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. El enunciado invierte los términos: las reacciones exergónicas son termodinámicamente favorables y se acoplan para impulsar reacciones endergónicas desfavorables.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q178",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-m-mitocondrial",
    "source": "CHOICES ERA 1 BIOQ · pregunta 28 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q178",
      "question": "El acetil-CoA es un intermediario final común de vías oxidativas y exergónicas",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. El acetil-CoA es el intermediario común en el que convergen las vías catabólicas oxidativas de glúcidos, lípidos y aminoácidos antes de ingresar al ciclo de Krebs.",
      "conceptRef": "Metabolismo mitocondrial integrador"
    }
  },
  {
    "id": "bioq-era1-q179",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 29 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q179",
      "question": "En todos los casos, para una vía metabólica determinada, su mecanismo de regulación es por modulación covalente de la enzima clave.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. Las vías metabólicas pueden regularse por mecanismos alostéricos, covalentes, disponibilidad de sustratos o regulación génica, no exclusivamente por modulación covalente.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q180",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "CHOICES ERA 1 BIOQ · pregunta 30 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q180",
      "question": "La descarboxilación oxidativa del piruvato requiere, de las siguientes vitaminas y cofactores. Indique la opción CORRECTA:",
      "options": [
        "Tiamina, ácido lipoico, ascorbato, folato y piridoxina.",
        "Ácido lipoico, ascorbato, ácido pantoténico, tiamina y piridoxina.",
        "Ácido pantoténico, niacina, tocoferol, tiamina y biotina.",
        "Riboflavina, niacina, tiamina, ácido lipoico y ácido pantoténico."
      ],
      "correctIndex": 3,
      "explanation": "El complejo PDH utiliza cinco cofactores derivados de tiamina (TPP), ácido lipoico, ácido pantoténico (CoA), riboflavina (FAD) y niacina (NAD⁺).",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q181",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 31 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q181",
      "question": "Qué implica un proceso oxidativo? (Señale el enunciado CORRECTO)",
      "options": [
        "Ganancia de hidrógenos",
        "Pérdida de agua",
        "Pérdida de oxígeno",
        "Pérdida de electrones"
      ],
      "correctIndex": 3,
      "explanation": "Un proceso oxidativo implica la pérdida de electrones por parte de un sustrato, generalmente acompañada de pérdida de hidrógenos.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q182",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 32 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q182",
      "question": "Señale el enunciado CORRECTO. Por cada acetil-CoA que ingresa al CK se observa:",
      "options": [
        "Gasto de 1 ATP, 1 CO2 y 1 NADH + H+",
        "Obtención de 3 NADH + H+, 1 GTP, 1 FADH2 y 2 CO2",
        "Obtención de 3 FADH2, 1 ATP, 1 NADH y 2 CO2",
        "Consumo de 3 NADH + H+ y 1 GTP y ganancia de 2 CO2 y 1 FADH2"
      ],
      "correctIndex": 1,
      "explanation": "Por cada molécula de acetil-CoA oxidada completamente en el ciclo de Krebs se obtienen 3 NADH + H⁺, 1 FADH2, 1 GTP y 2 moléculas de CO2.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q183",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "CHOICES ERA 1 BIOQ · pregunta 33 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q183",
      "question": "Cuál de las siguientes opciones con relación al complejo multienzimático PDH es CORRECTA:",
      "options": [
        "Cataliza una reacción cataplerótica para abastecimiento del CK",
        "Un incremento en la relación ATP/ADP activa a la PDH quinasa aumentando la capacidad catalítica del complejo PDH",
        "La acumulación del acetil-CoA produce inhibición competitiva de la enzima y activación de la PDH fosfatasa para inactivar al complejo.",
        "En hepatocitos, en post ingesta, el complejo PDH presenta mayor actividad catalítica por activación vía PDH-fosfatasa"
      ],
      "correctIndex": 3,
      "explanation": "En hepatocitos en estado postprandial, la insulina estimula la PDH-fosfatasa, que desfosforila y activa el complejo PDH para oxidar el piruvato a acetil-CoA.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q184",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 34 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q184",
      "question": "Cuál es la consecuencia de la transferencia de electrones desde las coenzimas reducidas hacia el oxígeno a través de la cadena respiratoria? Indique la opción CORRECTA.",
      "options": [
        "Activar mediante un cambio conformacional al complejo de la ATP sintetasa.",
        "Generar un gradiente electroquímico a ambos lados de la membrana mitocondrial interna.",
        "Oxidar al oxígeno para formar ATP.",
        "Bombear protones desde el espacio intermembrana hacia la matriz mitocondrial interna."
      ],
      "correctIndex": 1,
      "explanation": "La transferencia de electrones a lo largo de la cadena respiratoria impulsa el bombeo de protones y genera un gradiente electroquímico a ambos lados de la membrana mitocondrial interna.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q185",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 35 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q185",
      "question": "Una mitocondria desacoplada aumenta la disipación de la energía como calor.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. En una mitocondria desacoplada los protones retornan a la matriz sin atravesar la ATP sintasa, disipando la energía del gradiente como calor.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q186",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 36 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q186",
      "question": "Cuando aumenta la relación NADH/NAD el CK disminuye su velocidad por efecto inhibitorio sobre la isocitrato deshidrogenasa.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. El incremento en la relación NADH/NAD⁺ inhibe alostéricamente a la isocitrato deshidrogenasa y otras enzimas del ciclo de Krebs, disminuyendo su velocidad.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q187",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 37 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q187",
      "question": "Un inhibidor del complejo III de la cadena respiratoria producirá un incremento en el gradiente electroquímico de electrones en el espacio intermembrana para compensar la pérdida del flujo electrónico desde el complejo I.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. Un inhibidor del complejo III bloquea el transporte de electrones y el bombeo de protones, haciendo disminuir el gradiente electroquímico en lugar de incrementarlo.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q188",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 38 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q188",
      "question": "El alfa-cetoglutarato es un intermediario del CK que participa de reacciones anapleróticas y catapleróticas del ciclo.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "Verdadero. El alfa-cetoglutarato participa tanto en reacciones anapleróticas (ingreso desde glutamato) como catapleróticas (salida hacia síntesis de aminoácidos).",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q189",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 39 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q189",
      "question": "La obtención de FADH2 a nivel de la succinato deshidrogenasa implica una reacción de fosforilación a nivel de sustrato.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 1,
      "explanation": "Falso. La succinato deshidrogenasa cataliza una óxido-reducción ligada a FAD; la fosforilación a nivel de sustrato del ciclo ocurre en la reacción de la succinil-CoA sintetasa.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q190",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 40 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q190",
      "question": "Indique el enunciado CORRECTO:",
      "options": [
        "Las reacciones con ΔG mayor a cero son espontáneas.",
        "Los procesos biosintéticos son espontáneos, oxidativos y exergónicos.",
        "Las reacciones anabólicas no son espontáneas requieren de energía, presentan un ΔG mayor a cero.",
        "En las reacciones de oxidación, el sustrato gana electrones transferidos por un cofactor reducido."
      ],
      "correctIndex": 2,
      "explanation": "Las reacciones anabólicas no son espontáneas, requieren energía y presentan un ΔG mayor que cero; las espontáneas tienen ΔG menor que cero.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q191",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 42 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q191",
      "question": "Cuál de los siguientes eventos celulares se produce luego de la reperfusión con oxígeno de un tejido que estuvo sometido a una isquemia?",
      "options": [
        "Disminución de la producción de peróxido de hidrógeno por inhibición de la enzima SOD.",
        "Desacople de la cadena respiratoria por formación de radicales libres y peróxido de hidrógeno.",
        "Aumento de la formación de radicales libres de oxígeno.",
        "Disminución de la producción de anión superóxido por aumento en la concentración de O2."
      ],
      "correctIndex": 2,
      "explanation": "La reperfusión reintroduce oxígeno sobre una cadena respiratoria alterada, generando un aumento brusco en la formación de radicales libres de oxígeno.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q192",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "CHOICES ERA 1 BIOQ · pregunta 43 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q192",
      "question": "Indique el enunciado INCORRECTO en relación con el metabolismo de xenobióticos:",
      "options": [
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su solubilidad.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad citocromo P450",
        "La metilación y la acetilación son reacciones de fase II que favorecen la depuración de diversas sustancias plasmáticas.",
        "La conjugación con ácido glucorónico aumenta la lipofilicidad de xenobióticos favoreciendo su depósito celular."
      ],
      "correctIndex": 3,
      "explanation": "La conjugación con ácido glucurónico es una reacción de fase II que aumenta la hidrosolubilidad y facilita la excreción, no la lipofilicidad ni el depósito celular.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q193",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 44 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q193",
      "question": "Cuál es la causa del aumento en los niveles plasmáticos de CK-MB en un individuo que experimenta un IAM:",
      "options": [
        "Producto de la lisis celular.",
        "Como consecuencia del mayor requerimiento de energía para la contracción muscular.",
        "Por un aumento en la síntesis de la enzima.",
        "Como señal de estrés oxidativo."
      ],
      "correctIndex": 0,
      "explanation": "La necrosis isquémica de los cardiocitos rompe su membrana plasmática y libera enzimas intracelulares como la CK-MB hacia la sangre.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q194",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 45 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q194",
      "question": "Si se inhibe la enzima inositol polifosfato 1-fosfatasa que degrada inositol-3 fosfato (IP3), cuál de los siguientes eventos NO será observado a nivel celular:",
      "options": [
        "Aumento de proteínas fosforiladas por PKC.",
        "Inhibición de la Fosfolipasa C.",
        "Aumento en los niveles de complejos calcio-calmodulina citoplasmáticos.",
        "Aumento en la actividad de PK calcio-calmodulina dependientes."
      ],
      "correctIndex": 1,
      "explanation": "Al inhibirse la degradación del IP3, este se acumula, libera Ca2+ y aumenta la actividad de PKC y de quinasas dependientes de calcio-calmodulina. La fosfolipasa C no se inhibe por este mecanismo.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q195",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 47 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q195",
      "question": "Analice el siguiente párrafo e indique que mecanismo de regulación enzimática se pone en evidencia: “…durante el ayuno en sangre aumentan los niveles de glucagón, glucocorticoides y adrenalina, observándose un aumento de las vías metabólicas hepáticas involucradas en la restitución de glucosa a la sangre. En el citoplasma de los hepatocitos se observa aumento del ARN mensajero de las enzimas piruvato carboxilasa, PEPCK, fructosa-6- fosfatasa y glucosa-6- fosfato fosfatasa involucradas en la síntesis de glucosa…”.",
      "options": [
        "regulación alostérica",
        "zimógenos",
        "regulación génica",
        "regulación por modificación covalente"
      ],
      "correctIndex": 2,
      "explanation": "El incremento de los niveles de ARN mensajero de enzimas gluconeogénicas evidencia regulación génica por inducción de la transcripción.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q196",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 48 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q196",
      "question": "En relación con los mecanismos de señalización a través del receptor de insulina, indique el enunciado",
      "options": [
        "La activación de PKB induce la expresión de proteína Gi que inhibe adenilato ciclasa.",
        "La activación del sustrato del receptor de insulina (SRI) activa PKA que fosforila proteínas.",
        "Bajo estímulo de insulina, la célula aumenta los niveles celulares de AMPc por activación de fosfodiesterasas específicas.",
        "La activación del receptor activa quinasas activadas por mitógenos (MAPK) que regulan la actividad de factores de transcripción regulados por fosforilación."
      ],
      "correctIndex": 3,
      "explanation": "El receptor de insulina activa la vía Ras-MAPK, que fosforila y regula factores de transcripción, además de la vía PI3K-PKB.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q197",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 49 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q197",
      "question": "Cómo se modifica la velocidad del ciclo de Krebs en presencia de un desacoplante de la fosforilación oxidativa (Señale la opción CORRECTA)",
      "options": [
        "No varía, ya que el ciclo debe mantener siempre la misma actividad.",
        "Se frena por aumento de las coenzimas reducidas en la matriz mitocondrial.",
        "Aumenta su velocidad porque el acúmulo de FADH2 estimula la enzima succinato deshidrogenasa.",
        "Se acelera por la estimulo de la enzima isocitrato deshidrogenasa debido al aumento de ADP."
      ],
      "correctIndex": 3,
      "explanation": "El desacoplante disipa el gradiente de protones, baja el ATP y sube el ADP, lo que estimula la isocitrato deshidrogenasa y acelera el ciclo de Krebs.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q198",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 50 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q198",
      "question": "Indique el enunciado INCORRECTO en relación con la respuesta metabólica de un cardiocito que experimenta hipoxia por isquemia:",
      "options": [
        "Se produce una inhibición e inactivación del complejo PDH.",
        "La acumulación de coenzimas reducidas produce inhibición del ciclo de Krebs.",
        "Las mitocondrias de los cardiocitos aumentan el flujo de electrones en la cadena respiratoria para compensar el déficit de oxígeno.",
        "La producción del radical O2•– como consecuencia del enlentecimiento en el transporte electrónico produce lipoperoxidación de membranas."
      ],
      "correctIndex": 2,
      "explanation": "En la hipoxia falta el aceptor final de electrones, por lo que el flujo de la cadena respiratoria se enlentece y no puede aumentar para compensar.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q199",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 51 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q199",
      "question": "La creatina quinasa presenta distintas isoenzimas. Indique la opción que define dicho concepto:",
      "options": [
        "Se sintetizan en forma inactiva y se convierten en activa por ruptura proteolítica.",
        "Catalizan la misma reacción química, pero presentan distintas estructuras moleculares.",
        "Pueden modificar su actividad por el agregado grupos fosfato.",
        "Pueden modificar su actividad por efecto de distintas sustancias a nivel de sitios que no corresponden al centro activo."
      ],
      "correctIndex": 1,
      "explanation": "Las isoenzimas son formas molecularmente distintas de una enzima que catalizan la misma reacción química, con diferente distribución tisular y propiedades cinéticas.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q200",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 52 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q200",
      "question": "Uno de los siguientes eventos celulares NO se relaciona con el mecanismo de acción del receptor de insulina.",
      "options": [
        "Inducción de proteína fosfatasas que desfosforilan proteínas diana.",
        "Activación del sustrato del receptor de insulina (SRI) que activa PKA y fosforila proteínas diana.",
        "Disminución de los niveles de AMPc por activación de fosfodiesterasas.",
        "Activación de fosfolipasa C gamma que conduce a un aumento en los niveles de calcio intracelular."
      ],
      "correctIndex": 1,
      "explanation": "El receptor de insulina no activa la PKA; por el contrario, disminuye el AMPc mediante fosfodiesterasas y señaliza principalmente por PI3K/PKB y MAPK.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    }
  },
  {
    "id": "bioq-era1-q201",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 53 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q201",
      "question": "En un individuo que consulta por presentar dolor precordial de 7 horas de evolución, en el que se establece diagnóstico de infarto agudo de miocardio (IAM), y se implementa terapéutica con amrinona, un fármaco que se comporta inhibidor de la fosfodiesterasa III (PDE-III), indique desde el punto de vista bioquímico cuál es el objetivo de su uso como tratamiento:",
      "options": [
        "Inhibir a la subunidad alfa de la proteína Gs.",
        "Disminuir los eventos de fosforilación mediados por PKA.",
        "Mantener las concentraciones celulares de GMPc",
        "Aumentar la actividad de la adenilato ciclasa."
      ],
      "correctIndex": 2,
      "explanation": "La amrinona inhibe la PDE-III, enzima que hidroliza nucleótidos cíclicos, por lo que mantiene las concentraciones celulares de GMPc y de AMPc.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q202",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 54 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q202",
      "question": "Se presenta a continuación los gráficos con los parámetros cinéticos para la enzima PDE-III en relación con sus sustratos AMPc y GMPc. A partir deI análisis de los mismos señale la opción CORRECTA:",
      "options": [
        "El Km de la enzima para el AMPc es menor que para el GMPc",
        "El AMPc presenta mayor afinidad por la enzima que el GMPc",
        "Ambos sustratos semisaturan a la enzima a la misma concentración.",
        "La Vmax de la enzima para AMPc es mayor que para GMPc"
      ],
      "correctIndex": 3,
      "explanation": "La PDE-III hidroliza AMPc con mayor Vmax que GMPc, aunque el GMPc tiene mayor afinidad por la enzima y actúa como inhibidor competitivo.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q203",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 55 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q203",
      "question": "En un individuo que consulta por presentar dolor precordial de 7 horas de evolución, en el que se establece diagnóstico de infarto agudo de miocardio (IAM), cómo espera encontrar los niveles séricos de biomarcadores plasmáticos al momento de la consulta? Elija la opción CORRECTA:",
      "options": [
        "dado su cinética de aparición, la TnI aun no alcanza su umbral plasmático para establecer el diagnóstico de IAM.",
        "la cinética temprana de GOT brinda especificidad de un episodio isquémico.",
        "la lisis celular por isquemia produce un rápido aumento de LDH plasmático dada su localización citosólica.",
        "la CPK-MB ya alcanza niveles elevados como para ser un biomarcador útil en el diagnóstico de la patología."
      ],
      "correctIndex": 3,
      "explanation": "A las 7 horas de evolución de un infarto agudo de miocardio, la CPK-MB ya alcanza niveles elevados en plasma y resulta un biomarcador útil para el diagnóstico.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q204",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-m-mitocondrial",
    "source": "CHOICES ERA 1 BIOQ · pregunta 56 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q204",
      "question": "Indique el enunciado INCORRECTO:",
      "options": [
        "Cuando se bombean protones desde el espacio intermembrana hacia la matriz mitocondrial se genera un gradiente químico que puede ser utilizado para la síntesis de ATP.",
        "El carácter anfibólico del ciclo de Krebs hace referencia al ingreso o egreso de intermediarios de la vía para ser utilizados para el reabastecimiento o como precursores biosintéticos, respectivamente.",
        "La fosforilación oxidativa es el proceso a través del cual la célula obtiene energía en condiciones aeróbicas.",
        "Dado que el ciclo de Krebs es una vía asociada a la generación de energía celular, su velocidad se regula según la relación ATP/ADP y NADH/NAD+."
      ],
      "correctIndex": 0,
      "explanation": "El gradiente se genera bombeando protones desde la matriz hacia el espacio intermembrana; su regreso a la matriz es lo que impulsa la síntesis de ATP.",
      "conceptRef": "Metabolismo mitocondrial integrador"
    }
  },
  {
    "id": "bioq-era1-q205",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 57 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q205",
      "question": "Teniendo en cuenta que la patogenia del cólera es mediada por la toxina liberada por el Vibrio cholerae con actividad de ADP-ribosilación y que su acción produce una modificación covalente de la subunidad alfa de la proteína G estimuladora (Gsalfa), indique cuál será la consecuencia a nivel celular:",
      "options": [
        "Aumenta la actividad de Gi que inhibe adenilato ciclasa para compensar los efectos Gs.",
        "La PKA permanece en estado activo, activando por fosforilación al canal de cloruro de la membrana apical de los enterocitos.",
        "Se estimula la actividad GTPasa de la Gsalfa, aumentando el recambio de Gs y su actividad biológica.",
        "La subunidad Gsalfa se une la fosfodiesterasa de AMPc y conduce a la hidrólisis del segundo mensajero y pérdida del estado fosforilado de proteínas canal de membrana."
      ],
      "correctIndex": 1,
      "explanation": "La toxina del cólera ADP-ribosila Gs alfa e impide su actividad GTPasa, con lo que la adenilato ciclasa y la PKA quedan activas y fosforilan el canal de cloruro apical, causando secreción de Cl- y agua.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q206",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 58 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q206",
      "question": "Cuál de las siguientes propiedades define más exactamente el carácter de grupo prostético de una enzima y lo diferencia de las otras clases de cofactores?",
      "options": [
        "Posee una estructura química muy distinta a los sustratos.",
        "No experimenta ninguna transformación química durante la reacción.",
        "Cumple todo su ciclo catalítico sin separarse en ningún momento de la enzima.",
        "En caso de experimentar transformaciones químicas durante la reacción, se libera y es regenerado por otra reacción acoplada."
      ],
      "correctIndex": 2,
      "explanation": "Un grupo prostético permanece fuertemente unido a la enzima (con frecuencia de modo covalente) y cumple todo su ciclo catalítico sin separarse de ella.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q207",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 59 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q207",
      "question": "La rosuvastatina es un fármaco inhibidor de la síntesis de colesterol que actúa de manera competitiva sobre la reacción catalizada por la enzima clave de la vía metabólica (HMG-CoA reductasa) HMG-CoA + 2 NADPH + H+ → ácido mevalónico + 2 NADP+ + CoA-SH. En consecuencia, indique cuál de los siguientes efectos ocurre en presencia de rosuvastatina:",
      "options": [
        "Al aumentar la concentración de HMG-CoA, se pierde el efecto inhibitorio y los tejidos con alto requerimiento de colesterol mantienen su funcionalidad.",
        "La unión de la rosuvastatina a los sitios alostéricos impide la correcta unión del sustrato al centro activo disminuyendo la actividad de la HMG-CoA reductasa.",
        "En presencia del fármaco, la enzima disminuye su Km y en consecuencia, pierde afinidad por el sustrato lográndose el efecto deseado.",
        "Al modificar el grado de saturación de la enzima, la reacción transcurre con una disminución de la velocidad máxima."
      ],
      "correctIndex": 0,
      "explanation": "Por tratarse de un inhibidor competitivo, el aumento en la concentración del sustrato (HMG-CoA) desplaza a la rosuvastatina del sitio activo y revierte la inhibición.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q208",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 60 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q208",
      "question": "Joven de 18 años que consulta por falta de aire (disnea), con palidez de piel y mucosas y astenia. Al examen físico se la nota pálida en piel y mucosas. Se presentan los resultados de los análisis al momento de la consulta: Hto: 27%, Hb: 9 g/dl, Eritrocitos: 2.450.000/mm3, VCM: 105 μ3, Leucocitos: 3.500/mm3, Plaquetas: 90.000/mm3, reticulocitos: 0,5%. Cómo se explica la astenia en la paciente?",
      "options": [
        "El desacople de la fosforilación oxidativa para derivar sustratos a la síntesis de hemo.",
        "La baja síntesis de ATP por enlentecimiento de la cadena de transporte de electrones.",
        "El bajo porcentaje de reticulocitos precursores de GR.",
        "El alto número de eritrocitos que compiten por el transporte del oxígeno."
      ],
      "correctIndex": 1,
      "explanation": "La anemia reduce la disponibilidad de oxígeno para los tejidos, enlenteciendo la cadena de transporte de electrones y disminuyendo la síntesis de ATP, lo que provoca astenia.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q209",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 61 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q209",
      "question": "Cuál de las siguientes situaciones es un ejemplo de un proceso que ocurre ante una situación de estrés oxidativo a nivel celular?",
      "options": [
        "El anión superóxido favorece el transporte de electrones a nivel de la cadena respiratoria, pero desacopla la fosforilación oxidativa con la consiguiente disminución energética.",
        "Los alfa-tocoferoles actúan libres a nivel citoplasmático para evitar la propagación de moléculas radicales entre compartimentos celulares.",
        "Se requiere la actividad de vías metabólicas que generen NADPH para mantener los niveles citosólicos del glutatión reducido.",
        "Se reprime la síntesis de SOD y catalasa para evitar la generación de una fuente extra de especies reactivas del oxígeno."
      ],
      "correctIndex": 2,
      "explanation": "Mantener el glutatión en estado reducido frente al estrés oxidativo exige el aporte continuo de NADPH proveniente de vías como la de las pentosas fosfato.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q210",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 62 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q210",
      "question": "Indique el enunciado INCORRECTO en relación con las enzimas alostéricas:",
      "options": [
        "Exhiben cinética de tipo sigmoidea por presentar cooperativismo entre las subunidades.",
        "Los moduladores alostérico positivos favorecen la forma relajada de la estructura cuaternaria de la enzima.",
        "Presentan estructura oligomérica con interacciones fuertes entre las subunidades.",
        "El propio sustrato puede actuar como modulador alostérico"
      ],
      "correctIndex": 2,
      "explanation": "Las enzimas alostéricas oligoméricas mantienen sus subunidades unidas mediante interacciones débiles no covalentes que permiten las transiciones conformacionales entre los estados T y R.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q211",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 63 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q211",
      "question": "Las células normalmente producen especies reactivas del O2. Indique el enunciado CORRECTO:",
      "options": [
        "Las vitaminas E y C promueven la peroxidación lipídica dado que actúan a nivel de membranas aceptando electrones desapareados.",
        "El aumento de la actividad de la glutatión peroxidasa aumenta la producción de radicales libres.",
        "Uno de los mecanismo celulares para disminuir los niveles de anión superóxido es a través de la unión a óxido nítrico para formar peroxinitritos que se eliminan por orina.",
        "La acción conjunta superóxido dismutasa y catalasa permiten disminuir los niveles de anión superóxido y peróxido de hidrógeno."
      ],
      "correctIndex": 3,
      "explanation": "La superóxido dismutasa convierte el anión superóxido en peróxido de hidrógeno y la catalasa lo descompone en agua y oxígeno.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q212",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 64 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q212",
      "question": "En relación con los mecanismos de señalización de receptores acoplados a proteína Gs, indique el enunciado CORRECTO:",
      "options": [
        "Un aumento en la actividad de fosfodiesterasa de AMPc genera un aumento en el estado de fosforilación de proteínas.",
        "La activación de receptores acoplados a proteína Gs aumenta los niveles de fosforilación de CREB.",
        "El AMPc actúa como un modulador competitivo de PKA.",
        "El AMPc interactúa con el complejo hormona-receptor favoreciendo la disociación de la hormona."
      ],
      "correctIndex": 1,
      "explanation": "La proteína Gs activa la adenilato ciclasa, sube el AMPc y la PKA fosforila a CREB, favoreciendo la transcripción génica.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q213",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 65 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q213",
      "question": "Cuál de las siguientes sentencias define el concepto de isoenzimas?",
      "options": [
        "Presentan distintas estructuras moleculares que se expresan en distintos tejidos.",
        "Su cinética es de tipo hiperbólica y regulable por sustancias del medio.",
        "Se activan por clivaje proteolítico.",
        "Presenta distinta afinidad por su sustrato, según el pH del medio en que actúa."
      ],
      "correctIndex": 0,
      "explanation": "Las isoenzimas poseen distintas estructuras moleculares, catalizan la misma reacción química y se expresan diferencialmente en distintos tejidos.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q214",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 66 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q214",
      "question": "Elija la opción INCORRECTA:",
      "options": [
        "La estimulación del intercambio del GDP por GTP de la proteína Gi, inhibe a la adenilato ciclasa y disminuye la actividad PKA.",
        "La fosforilación de las proteinas STAT lleva a su dimerización y traslocación al núcleo, favoreciendo la transcripción de genes específicos.",
        "La insulina a través de la activación de mTOR regula vía FOXO-1, la actividad génica.",
        "Por la acción directa del DAG se estimula la apertura de canales de Ca2+, que sale al citoplasma para unirse a la calmodulina."
      ],
      "correctIndex": 3,
      "explanation": "El IP3 (y no el DAG) estimula la apertura de canales de Ca²⁺ del retículo endoplasmático; el DAG permanece en membrana para activar la PKC.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q215",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-tirosina-kinasa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 67 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q215",
      "question": "En relación con los mecanismos de señalización indique la opción INCORRECTA:",
      "options": [
        "Bajo estímulo de insulina, la célula aumenta los niveles celulares de AMPc por activación de fosfodiesterasas.",
        "La activación del sustrato del receptor de insulina activa PI3K que fosforila PIP2.",
        "La activación de PKB induce la expresión de proteínas fosfatasas.",
        "La activación del receptor de insulina activa quinasas activadas por mitógenos (MAPK) que regulan la actividad de factores de transcripción regulados por fosforilación."
      ],
      "correctIndex": 0,
      "explanation": "Bajo estímulo de insulina se activan fosfodiesterasas que degradan el AMPc, por lo que sus niveles celulares disminuyen en lugar de aumentar.",
      "conceptRef": "Receptores tirosina quinasa, insulina y JAK-STAT"
    }
  },
  {
    "id": "bioq-era1-q216",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 68 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q216",
      "question": "Cuál de las siguientes opciones explica el mecanismo de acción de la adrenalina?",
      "options": [
        "Ante la unión al receptor alfa 2 adrenérgico, aumentan los niveles de AMPc.",
        "Por unión a su receptor con actividad de tirosina quinasa se activan proteína fosfatasas.",
        "Vía receptor alfa 1 adrenérgico, aumenta IP3 y los niveles de calcio citoplasmático.",
        "Mediante la unión al receptor alfa 3, aumenta la actividad de la adenilato ciclasa."
      ],
      "correctIndex": 2,
      "explanation": "El receptor alfa 1 adrenérgico se acopla a Gq, activa la fosfolipasa C y aumenta IP3, DAG y el calcio citosólico.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q217",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 69 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q217",
      "question": "Indique el enunciado CORRECTO en relación con las especies reactivas del O2 (ERO):",
      "options": [
        "Las vitaminas E y C protegen de los fenómenos de lipoperoxidación de membranas.",
        "El aumento de la actividad de la glutatión peroxidasa aumenta la producción de radicales libre.",
        "La coenzima Q, a nivel de la cadena de transporte de electrones, secuestra ERO evitando su toxicidad.",
        "La enzimas antioxidantes, como la catalasa y la xantino oxidasa, permiten mantener los niveles de ERO bajos."
      ],
      "correctIndex": 0,
      "explanation": "Las vitaminas E y C son antioxidantes que protegen las membranas de la lipoperoxidación al neutralizar radicales libres.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q218",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 90 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q218",
      "question": "000/mm3, Reticulocitos: 0,5%, Prueba de Coombs: negativa",
      "options": [
        "El valor del VCM se correlaciona con el recuento de plaquetas.",
        "Los valores de Hb son consecuencia de la leucopenia.",
        "El valor de hematocrito se encuentra dentro de los valores de referencia para una mujer adulta.",
        "Los valores de reticulocitos son compatibles con una etiología a nivel de la médula ósea."
      ],
      "correctIndex": 3,
      "explanation": "Un recuento de reticulocitos bajo en una anemia indica producción medular insuficiente, es decir, una etiología a nivel de la médula ósea.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q219",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 71 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q219",
      "question": "En relación a las enzimas indique la opción CORRECTA:",
      "options": [
        "La energía de activación es la energía procedente de la unión enzima-sustrato.",
        "Una coenzima es un péptido que acelera la acción catalítica de una enzima.",
        "Si la concentración de una enzima para una reacción química se incrementa 2 veces, la constante de equilibrio no se modifica.",
        "Los moduladores alostérico positivos de las enzimas favorecen la forma tensa de la estructura cuaternaria."
      ],
      "correctIndex": 2,
      "explanation": "Las enzimas aceleran la reacción sin modificar la constante de equilibrio ni el ΔG, por lo que duplicar su concentración no cambia la Keq.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q220",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 72 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q220",
      "question": "Indique el enunciado CORRECTO en relación con los mecanismos de cascadas de señalización:",
      "options": [
        "El receptor metabolotrópico para óxido nítrico (NO) presenta actividad de ciclasa y produce NOc como segundo mensajero.",
        "Las hormonas tiroideas (T3 y T4) se unen al receptor intracelular para TSH que regula la actividad metabólica de la tiroides.",
        "En el núcleo se encuentran receptores heterodiméricos para señales liposolubles que regulan la transcripción de genes.",
        "Los receptores para hormonas esteroides al unir el ligando disocian a la proteína HSP90 y dimerizan para activar a la proteína Ge y unirse al elemento de respuesta del ADN."
      ],
      "correctIndex": 2,
      "explanation": "Las señales liposolubles como las hormonas tiroideas actúan sobre receptores nucleares heterodiméricos que se unen al ADN y regulan la transcripción de genes.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q221",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 73 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q221",
      "question": "El antibiótico tetraciclina presenta actividad bacteriostática al unirse en forma reversible a la subunidad 30S del ribosoma bacteriano, impidiendo la unión del aminoacil-ARN. Indique qué tipo de inhibición produce:",
      "options": [
        "Competitiva",
        "Suicida",
        "No-competitiva",
        "Alostérica"
      ],
      "correctIndex": 0,
      "explanation": "Al unirse reversiblemente a la subunidad 30S en el sitio de unión del aminoacil-ARNt, la tetraciclina actúa mediante inhibición de tipo competitiva.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q222",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 74 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q222",
      "question": "El ciclo de Krebs genera intermediarios para vías anabólicas. Indique cuál es un punto de fuga:",
      "options": [
        "La conversión de isocitrato en alfa-cetoglutarato.",
        "La conversión de oxalacetato en aminoácidos.",
        "La conversión de piruvato a oxalacetato.",
        "La acumulación de citrato por bajos niveles de ATP."
      ],
      "correctIndex": 1,
      "explanation": "La derivación de oxalacetato hacia la síntesis de aminoácidos retira un intermediario del ciclo de Krebs, constituyendo un punto de fuga o reacción cataplerótica.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q223",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 75 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q223",
      "question": "Teniendo en cuenta que la patogenia de la tos convulsa es mediada, en parte, por la toxina liberada por Bordetella pertussis con actividad de ADP-ribosilación sobre la subunidad alfa de la proteína Gs, indique cuál será su consecuencia a nivel celular:",
      "options": [
        "Se estimula la actividad GTPasa de la Gsalfa, permaneciendo Gs en estado activo.",
        "La PKA permanece en estado activo manteniendo el estado fosforilado de canales de membrana apical para cloro.",
        "La subunidad Gsalfa se une la fosfodiesterasa de AMPc y conduce a la hidrólisis del segundo mensajero.",
        "Aumenta la actividad de Gi que inhibe adenilato ciclasa."
      ],
      "correctIndex": 1,
      "explanation": "El aumento sostenido de AMPc mantiene activa a la PKA, que fosforila y mantiene abiertos los canales de cloro de la membrana apical del epitelio respiratorio.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q224",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 76 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q224",
      "question": "Cuál es la consecuencia a la acción de las hormonas tiroideas considerando que actúan como desacoplante de la cadena respiratoria? (indique la opción CORRECTA):",
      "options": [
        "Se bloquea el transporte de electrones entre los complejos de la cadena respiratoria.",
        "Aumenta el consumo celular de oxígeno.",
        "Aumenta la síntesis de ATP por incremento del flujo de electrones.",
        "Se acumulan protones en el espacio intermembrana."
      ],
      "correctIndex": 1,
      "explanation": "Al actuar como desacoplantes, las hormonas tiroideas disipan el gradiente de protones y aceleran la cadena respiratoria, aumentando el consumo celular de oxígeno.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q225",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "CHOICES ERA 1 BIOQ · pregunta 77 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q225",
      "question": "En relación a los procesos de biotransformación elija la opción CORRECTA:",
      "options": [
        "La fosforilación es una reacción de fase I que favorecen la depuración de diversas sustancias plasmáticas.",
        "El citocromo P450 hidroxila a los xenobióticos para disminuir su solubilidad y permitir su exclusión celular.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad citocromo P450.",
        "La conjugación con ácido glucorónico aumenta la lipofilicidad de xenobióticos."
      ],
      "correctIndex": 2,
      "explanation": "En ciertos casos, la hidroxilación mediada por citocromo P450 puede bioactivar profármacos o procarcinógenos, incrementando la actividad biológica de algunos xenobióticos.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q226",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "CHOICES ERA 1 BIOQ · pregunta 78 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q226",
      "question": "En relación al complejo PDH indique la opción INCORRECTA:",
      "options": [
        "El NADH, como producto de la reacción de descarboxilación del piruvato puede reoxidarse en la cadena de transporte de electrones mitocondrial.",
        "La riboflavina es una vitamina precursora del FAD, que es grupo prostético del complejo multienzimático PDH.",
        "PPT es la forma activa de la vitamina B1 y participa como coenzima del Complejo PDH.",
        "La CoA-SH presenta en su estructura niacina, vitamina del complejo B."
      ],
      "correctIndex": 3,
      "explanation": "La coenzima A (CoA-SH) deriva del ácido pantoténico (vitamina B5), mientras que la niacina (vitamina B3) forma parte del NAD⁺.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q227",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 79 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q227",
      "question": "Ante la presencia de un inhibidor del complejo IV, como el cianuro, indique como se comportaría la cadena respiratoria:",
      "options": [
        "Aumenta el consumo de O2 para compensar la falta de ATP.",
        "Se frena el flujo de electrones.",
        "Se frena la reoxidación de las coenzimas porque el cianuro presenta un potencial redox bajo.",
        "Se desacopla la cadena respiratoria de la fosforilación oxidativa."
      ],
      "correctIndex": 1,
      "explanation": "El cianuro bloquea el complejo IV e impide la transferencia de electrones al oxígeno, por lo que se frena el flujo de la cadena respiratoria.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q228",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 81 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q228",
      "question": "Si se estimula la enzima inositol polifosfato 1-fosfatasa que degrada IP3, cuál de los siguientes eventos será observado a nivel celular:",
      "options": [
        "Sobreactivación de PKC.",
        "Activación de PK calcio-calmodulina dependiente.",
        "Inhibición de la PLc.",
        "Disminución en los niveles de Ca2+ citoplasmático."
      ],
      "correctIndex": 3,
      "explanation": "Al estimular la degradación del IP3 disminuye la salida de calcio del retículo endoplasmático y descienden los niveles de Ca²⁺ citoplasmático.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q229",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 82 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q229",
      "question": "En relación con el ciclo de Krebs elija la opción CORRECTA:",
      "options": [
        "Cuando aumenta la relación ADP/ATP en la matriz mitocondrial, la velocidad del ciclo disminuye por inhibición de la enzima isocitrato deshidrogenasa.",
        "Por cada alfa-cetoglutarato que ingresa al ciclo y se oxida a completamente, se forman 2 NADH, 1 FADH2, 1 GTP.",
        "El acetil-CoA como intermediario del ciclo, puede provenir de la descarboxilación oxidativa del piruvato.",
        "El succinato es un intermediario que participa de reacciones anapleróticas y catapleróticas del ciclo."
      ],
      "correctIndex": 1,
      "explanation": "La oxidación del alfa-cetoglutarato hasta oxalacetato genera NADH en la alfa-cetoglutarato deshidrogenasa y en la malato deshidrogenasa, FADH2 en la succinato deshidrogenasa y GTP en la succinil-CoA sintetasa.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q230",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 83 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q230",
      "question": "De acuerdo al gráfico, teniendo en cuenta que la enzima X tratada con inhibidores presenta la siguiente cinética, indique la opción CORRECTA:",
      "options": [
        "La cinética de C corresponde a una enzima alostérica, oligomérica que modifica su afinidad por moduladores.",
        "La cinética de C representa la actividad de la enzima en presencia de un inhibidor no competitivo respecto de B.",
        "La cinética de A representa la actividad enzimática cuando se desplaza un inhibidor competitivo respecto de B.",
        "La cinética de A representa la actividad de la enzima en presencia de un inhibidor no competitivo respecto de C."
      ],
      "correctIndex": 0,
      "explanation": "La curva sigmoidea corresponde a una enzima alostérica oligomérica cuya afinidad por el sustrato es modulada por efectores.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q231",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 84 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q231",
      "question": "Las siguientes sentencias se refieren a consecuencias celulares ante una baja presión de O2 a nivel tisular, EXCEPTO:",
      "options": [
        "Aumento del gradiente electroquímico de protones mitocondrial.",
        "Aumento de la relación NADH/NAD+ por enlentecimiento de la cadena de transporte de electrones.",
        "Menor capacidad para la reoxidación de coenzimas reducidas en matriz mitocondrial.",
        "Disminución del último aceptor de electrones en la cadena respiratoria."
      ],
      "correctIndex": 0,
      "explanation": "Con baja presión de oxígeno en los tejidos se frena la cadena respiratoria y disminuye el bombeo de protones, por lo que el gradiente electroquímico cae en lugar de aumentar.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q232",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 85 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q232",
      "question": "Cómo se explica la astenia en un individuo que presenta los siguientes parámetros de laboratorio? Hto: 20%, Hb: 6,5 g/dl, Eritrocitos: 2.350.000/mm3, VCM: 87 μ3, Leucocitos: 9.500/mm3, Plaquetas: 85.000/mm3",
      "options": [
        "Por la trasvasación de eritrocitos al compartimento extraceluar.",
        "Por la plaquetopenia y consecuente falta de agregación plaquetaria.",
        "Por el aumento en la fracción sérica del hematocrito.",
        "Por el menor transporte de oxígeno y la consecuente disminución en la síntesis de ATP."
      ],
      "correctIndex": 3,
      "explanation": "La anemia severa reduce el transporte de oxígeno a los tejidos y limita la fosforilación oxidativa, disminuyendo la síntesis de ATP y causando astenia.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q233",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 86 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q233",
      "question": "Cuál de las siguientes características define a un grupo prostético?",
      "options": [
        "Se requiere para la actividad de todas las enzimas.",
        "Se encuentra unido covalentemente a la enzima.",
        "Es una vitamina unida a la enzima.",
        "Intervienen en la regulación enzimática."
      ],
      "correctIndex": 1,
      "explanation": "Un grupo prostético es un cofactor que se encuentra unido fuertemente (o covalentemente) a la enzima durante todo su ciclo catalítico.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q234",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 87 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q234",
      "question": "Elija la opción CORRECTA:",
      "options": [
        "En las patologías agudas los aumentos de enzimas en plasma son menos pronunciados que las crónicas.",
        "La determinación de lipasa permite establecer diagnóstico de patologías adiposas.",
        "El aumento de LDH total en plasma no es suficiente para hacer un diagnóstico.",
        "Las aminotransferasas son específicas de un solo órgano."
      ],
      "correctIndex": 2,
      "explanation": "La LDH está presente en numerosos tejidos, por lo que un aumento de la LDH total en plasma es inespecífico y no basta por sí solo para establecer un diagnóstico.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q235",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-complejo-pdh",
    "source": "CHOICES ERA 1 BIOQ · pregunta 88 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q235",
      "question": "Elija la opción CORRECTA. Una baja relación NADH/NAD+ mitocondrial puede:",
      "options": [
        "Aumentar los niveles de citrato por inhibición de la isocitrato DH.",
        "Aumentar el flujo de electrones a nivel de la cadena respiratoria.",
        "Inactivar la PDH quinasa.",
        "Inhibir la actividad del complejo enzimático piruvato DH."
      ],
      "correctIndex": 2,
      "explanation": "Una baja relación NADH/NAD+ deja de activar a la PDH quinasa, por lo que la PDH permanece desfosforilada y activa.",
      "conceptRef": "Complejo piruvato deshidrogenasa (PDH)"
    }
  },
  {
    "id": "bioq-era1-q236",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 89 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q236",
      "question": "De acuerdo a la siguiente reacción del Ciclo de Krebs, indique la opción CORRECTA Alfa-cetoglutarato + NAD+ +CoA-SH → Succinil-CoA + CO2 + NADH + H+",
      "options": [
        "Es una reacción cataplerótica.",
        "La cataliza la enzima succinil-CoA deshidrogenasa.",
        "Es una reacción de descarboxilación oxidativa.",
        "Es una reacción endergónica con ΔG positivo."
      ],
      "correctIndex": 2,
      "explanation": "La alfa-cetoglutarato deshidrogenasa realiza una descarboxilación oxidativa, liberando CO2 y generando NADH y succinil-CoA.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q237",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 90 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q237",
      "question": "Indique desde el punto de vista bioquímico cuál es el objetivo del uso de los nitratos en un paciente con infarto agudo de miocardio.",
      "options": [
        "Inhibir a la fosfatasa de la cadena liviana de la miosina.",
        "Aumentar la actividad de la adenilato ciclasa.",
        "Disminuir las concentraciones celulares de GMPc.",
        "Aumentar los eventos de fosforilación mediados por PKG."
      ],
      "correctIndex": 3,
      "explanation": "Los nitratos liberan NO, activan la guanilato ciclasa, sube el GMPc y la PKG fosforila proteínas que producen vasodilatación.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q238",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 91 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q238",
      "question": "Indique la opción INCORRECTA en relación con inhibidores y desacoplantes de la fosforilación oxidativa:",
      "options": [
        "Al usar un inhibidor del sitio 1 se detiene la cadena respiratoria y la síntesis de ATP",
        "Un desacoplante protoforético impide la síntesis de ATP y produce una aceleración del consumo de oxígeno.",
        "El cianuro es muy tóxico porque impide la respiración celular",
        "La prencia de un inhibidor del sitio 2 frena el consumo de oxígeno y la formación de gradiente electroquímico de protones."
      ],
      "correctIndex": 0,
      "explanation": "Un inhibidor del complejo I bloquea la oxidación del NADH, pero los electrones del FADH2 aún pueden ingresar por el complejo II, por lo que la cadena y la síntesis de ATP no se detienen por completo.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q239",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 92 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q239",
      "question": "Indique la opción CORRECTA en relación a la ATP sintasa:",
      "options": [
        "La ATP-asa está constituida por dos estructuras proteicas, una F1 colocada sobre la membrana interna y otra, F0 que actúa como receptor de H+.",
        "El oxígeno se encuentra siempre disponible para recibir electrones y desactivar la ATP sintasa, la cadena respiratoria se detendrá y la quimiosmosis no sintetiza ATP",
        "El pasaje de protones a través de la subunidad Fo produce cambios conformacionales en F1 que permiten la síntesis de ATP.",
        "Cuando fluyen por el gradiente de regreso hacia la matriz mitocondrial, los H+, cierran un canal proteico de una enzima llamada ATP-sintasa."
      ],
      "correctIndex": 2,
      "explanation": "El paso de protones por la subunidad Fo hace rotar el complejo y produce cambios conformacionales en F1 que permiten unir ADP y Pi y liberar ATP.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q240",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 93 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q240",
      "question": "Entre los siguientes eventos celulares, uno corresponde a un proceso que ocurre ante una situación de estrés oxidativo a nivel celular",
      "options": [
        "La inducción en la síntesis de la enzima radical hidroxilo oxidasa promueve la generación de especies reactivas del oxígeno.",
        "Los flavonoides de la dieta pueden ceder electrones desapareados promoviendo la propagación de moléculas radicales.",
        "El anión superóxido desacopla la fosforilación oxidativa por inhibición de la ATP sintasa.",
        "Los niveles de glutatión reducido se mantienen a través de vías metabólicas que generen NADPH"
      ],
      "correctIndex": 3,
      "explanation": "El glutatión reducido se regenera desde su forma oxidada usando NADPH, generado por vías como la de las pentosas fosfato.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q241",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 94 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q241",
      "question": "Indique cuál de los siguientes efectos ocurre en presencia de un inhibidor de tipo suicida de una enzima:",
      "options": [
        "La formación de un estado de transición de alta afinidad no permite la formación del producto.",
        "Como no modifica el grado de saturación de la enzima, la reacción transcurre a velocidad máxima.",
        "La unión del inhibidor al centro alostérico impide la correcta unión del sustrato disminuyendo la actividad de la enzima.",
        "En presencia del inhibidor la enzima disminuye el Km y en consecuencia, pierde afinidad por el sustrato."
      ],
      "correctIndex": 0,
      "explanation": "Un inhibidor suicida es procesado por la enzima y forma un intermediario de alta afinidad que la inactiva de forma irreversible, sin formar producto.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q242",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-g-intro",
    "source": "CHOICES ERA 1 BIOQ · pregunta 95 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q242",
      "question": "Indique el enunciado CORRECTO em relación con los mecanismos de señalización de receptores acoplados a proteína Gs:",
      "options": [
        "Una disminución en la actividad de PDE de AMPc produce disminución en el estado de fosforilación de proteínas.",
        "Se favorecen las respuestas génicas mediadas por CREB desfosforilado.",
        "La actividad GTPasa revierte el estado activo de la proteína Gs.",
        "El AMPc actúa como un modulador competitivo de la adenilato ciclasa."
      ],
      "correctIndex": 2,
      "explanation": "La actividad GTPasa intrínseca de Gs alfa hidroliza el GTP a GDP y revierte el estado activo de la proteína.",
      "conceptRef": "Proteínas G heterotriméricas y actividad GTPasa"
    }
  },
  {
    "id": "bioq-era1-q243",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 96 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q243",
      "question": "Indique el enunciado CORRECTO en relación a la acción de un desacoplante de la fosforilación oxidativa:",
      "options": [
        "Aumenta la conversión de calor en ATP.",
        "Aumenta la re-oxidación de NAD+",
        "Aumenta la producción de oxígeno celular.",
        "Aumenta la producción de CO2"
      ],
      "correctIndex": 3,
      "explanation": "El desacoplante acelera la cadena respiratoria y el ciclo de Krebs, por lo que aumenta el consumo de oxígeno y la producción de CO2, disipando la energía como calor.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q244",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 97 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q244",
      "question": "Cuál será la consecuencia a la acción de un inhibidor del complejo III de la cadena respiratoria?",
      "options": [
        "Aumenta el consumo de O para compensar la falta de ATP.",
        "Aumenta la pérdida de calor por disminución del gradiente de H.",
        "El oxígeno se une al complejo I para aceptar los electrones recuperándose un sitio de bombeo de protones al espacio intermembrana.",
        "La Coenzima Q reducida no puede ceder electrones."
      ],
      "correctIndex": 3,
      "explanation": "Al inhibirse el complejo III, la coenzima Q reducida no puede ceder sus electrones al citocromo c y se frena la cadena.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q245",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 98 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q245",
      "question": "Ante la presencia de acetil-CoA, cómo es el funcionamiento del ciclo de Krebs? Indique la opción",
      "options": [
        "Los carbonos eliminados como CO2 en cada vuelta del ciclo no derivan del acetil– CoA recién incorporado.",
        "El ciclo de Krebs es un circuito cerrado en el que el acetil-CoA no se puede unir a la última molécula utilizada en el primer paso.",
        "No puede aportar coenzimas reducidas a la cadena respiratoria por exceso de acetil- CoA y no se acopla la fosforilación por lo que no genera ATP.",
        "La degradación de acetil-CoA es incompleta y se incorporan en forma parcial al citrato que no es fácil de degradar."
      ],
      "correctIndex": 0,
      "explanation": "Los dos CO2 liberados en cada vuelta provienen de los carbonos del oxalacetato, no de los del acetil-CoA recién incorporado, que se pierden en vueltas posteriores.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q246",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-fosforilacao-oxidativa",
    "source": "CHOICES ERA 1 BIOQ · pregunta 99 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q246",
      "question": "Cuál de los siguientes eventos NO es consecuencia de la presencia de un desacoplante de la fosforilación oxidativa?",
      "options": [
        "El ciclo de Krebs no responde ya que debe mantener siempre la misma actividad.",
        "El ciclo de Krebs aumenta su velocidad por aumento en la reoxidadión de NADH.",
        "Aumenta la disipación de calor.",
        "Disminuye la relación ATP/ADP."
      ],
      "correctIndex": 0,
      "explanation": "El ciclo de Krebs sí responde al desacoplante: aumenta su velocidad por la mayor reoxidación del NADH y la caída de la relación ATP/ADP.",
      "conceptRef": "Fosforilación oxidativa, ATP sintasa y desacoplantes"
    }
  },
  {
    "id": "bioq-era1-q247",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 100 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q247",
      "question": "Mujer de 55 años que consulta por falta de aire (disnea), con palidez de piel y mucosas, astenia y adinamia. Se presentan los resultados de los análisis al momento de la consulta: Hto: 27%, Hb: 9 g/dl, Eritrocitos: 3.600.000/mm, VCM: 75 μ, Leucocitos: 7.500/mm, Plaquetas:190.000/mm, reticulocitos: 0,7%. Cómo se explica la adinamia en la paciente?",
      "options": [
        "Dado que existe una menor capacidad de transporte de oxígeno por el bajo porcentaje de reticulocitos.",
        "Por la menor capacidad de transporte de electrones en las mitocondrias de las células musculares.",
        "Porque se derivan sustratos para la síntesis de hemo y en consecuencia, se desacopla la fosforilación oxidativa.",
        "Por competencia entre eritrocitos y las células musculares por el oxígeno."
      ],
      "correctIndex": 1,
      "explanation": "La anemia disminuye el aporte de oxígeno a las mitocondrias musculares, reduciendo la capacidad de transporte de electrones y la producción de ATP, lo que explica la adinamia.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q248",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 101 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q248",
      "question": "Indique cuál será la consecuencia a nivel celular si se ADP-ribosila la subunidad alfa de la proteína Gi:",
      "options": [
        "Aumentan el estado de fosforilación vía PKA.",
        "Se estimula la actividad GTPasa de la Gi alfa, aumentando el recambio de Gi y su actividad biológica.",
        "Aumenta la actividad de Gi que inhibe adenilato ciclasa.",
        "La subunidad Gi alfa activa la PDE de AMPc y conduce a la hidrólisis del segundo mensajero"
      ],
      "correctIndex": 0,
      "explanation": "La ADP-ribosilación de Gi alfa la inactiva, deja de inhibirse la adenilato ciclasa, sube el AMPc y aumenta la fosforilación mediada por PKA.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q249",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "CHOICES ERA 1 BIOQ · pregunta 102 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q249",
      "question": "Indique el enunciado CORRECTO en relación con el metabolismo de xenobióticos:",
      "options": [
        "La sulfatación aumenta la lipofilicidad de xenobióticos favoreciendo su depósito celular.",
        "La fosforilación es una reacción de fase II que favorecen la depuración de diversas sustancias plasmáticas.",
        "Se puede incrementar la actividad de algunos xenobióticos mediante la actividad del citocromo b.",
        "Por acción de citocromo P450 se hidroxila a los xenobióticos con el fin de aumentar su hidrosolubilidad."
      ],
      "correctIndex": 3,
      "explanation": "El citocromo P450 hidroxila los xenobióticos en la fase I para aumentar su hidrosolubilidad y facilitar su conjugación y excreción.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q250",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 103 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q250",
      "question": "Indique el enunciado CORRECTO en relación con las enzimas:",
      "options": [
        "La Km es la mitad de la V máxima.",
        "La V máxima indica la velocidad con que actúa la enzima cuando está saturada.",
        "La V máxima es igual al Km a muy bajas concentraciones de sustrato.",
        "Existe una relación directamente proporcional entre la concentración de sustrato y V máxima."
      ],
      "correctIndex": 1,
      "explanation": "La Vmax es la velocidad de la enzima cuando está saturada de sustrato, y la Km es la concentración de sustrato a la que la velocidad es la mitad de la Vmax.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q251",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 104 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q251",
      "question": "La enzima dihidrofolato sintetasa bacteriana cataliza la síntesis de ácido fólico a partir de ácido para-aminomenzoico (PABA). Cuando a un cultivo de bacterias se le agrega sulfanilamida, una sustancia común a estructura química análoga al PABA, se obsérvala muerte de las mismas. De acuerdo a esto, la sulfanilamida actúa como:",
      "options": [
        "un zimógeno enzimático.",
        "un represor génico de la enzima.",
        "un inhibidor alostérico de la enzima.",
        "un inhibidor competitivo de la enzima"
      ],
      "correctIndex": 3,
      "explanation": "La sulfanilamida es un análogo estructural del PABA y compite con él por el sitio activo de la enzima, actuando como inhibidor competitivo.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q252",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-receptores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 105 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q252",
      "question": "Indique la opción INCORRECTA respecto de la formación de un segundo mensajero que aumenta como consecuencia de la acción del NO sobre las células de la musculatura lisa vascular.",
      "options": [
        "Al activar la guanilto ciclasa, aumenta la generación de GMPc y aumenta la interacción con la PKG.",
        "El NO se une a la enzima guanilato ciclasa y la activa catalizando la formación de GMPc induciendo la vasodilatación.",
        "El NO funciona principalmente a través de receptores diana y en altas concentraciones actúa sobre la guanilato ciclasa y activa la vasoconstricción.",
        "El NO al activar la guanilato ciclasa soluble, incrementa la concentración de GMPc celular y reduce la cantidad de Ca intracelular permitiendo la relajación muscular"
      ],
      "correctIndex": 2,
      "explanation": "El NO activa la guanilato ciclasa soluble, aumenta el GMPc y produce vasodilatación, no vasoconstricción.",
      "conceptRef": "Receptores celulares y señalización por NO/GMPc"
    }
  },
  {
    "id": "bioq-era1-q253",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-ciclo-acido-citrico",
    "source": "CHOICES ERA 1 BIOQ · pregunta 107 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q253",
      "question": "Cuál de los siguientes eventos celulares ocurrirá como consecuencia de la disminución en la relación ATP/ADP?",
      "options": [
        "Acumulación de citrato intramitocondrial.",
        "Aumento en los niveles de NAD+ mitocondriales.",
        "Fosforilación del complejo PDH.",
        "Estimulación de la enzima alfa-cetoglutarato deshidrogenasa"
      ],
      "correctIndex": 3,
      "explanation": "La caída de la relación ATP/ADP eleva el ADP, que activa alostéricamente a la alfa-cetoglutarato deshidrogenasa y acelera el ciclo de Krebs.",
      "conceptRef": "Ciclo de Krebs, regulación y anaplerosis"
    }
  },
  {
    "id": "bioq-era1-q254",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 109 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q254",
      "question": "De acuerdo al gráfico, teniendo en cuenta que la enzima X tratada con inhibidores presenta la siguiente cinética, indique la opción CORRECTA:",
      "options": [
        "La cinética de B corresponde a una enzima alostérica, oligomérica que modifica su afinidad por moduladores.",
        "La cinética de C representa la actividad de la enzima en presencia de un inhibidor competitivo respecto de A.",
        "La cinética de C representa la actividad enzimática cuando se desplaza un inhibidor no competitivo respecto de B.",
        "La cinética de A representa la actividad de la enzima en presencia de un inhibidor competitivo respecto de B."
      ],
      "correctIndex": 0,
      "explanation": "La curva sigmoidea corresponde a una enzima alostérica oligomérica cuya afinidad por el sustrato es modulada por efectores.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    },
    "needsGraphReview": true
  },
  {
    "id": "bioq-era1-q255",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-m-mitocondrial",
    "source": "CHOICES ERA 1 BIOQ · pregunta 110 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q255",
      "question": "Indique el enunciado INCORRECTO en relación al metabolismo mitocondrial:",
      "options": [
        "El carácter anfibólico del ciclo de Krebs hace referencia al ingreso o egreso de intermediarios de la vía para ser utilizados para el reabastecimiento o como precursores biosintéticos, respectivamente.",
        "El ciclo de Krebs mantiene su velocidad constante ya que es una vía necesaria para la generación de energía.",
        "El bombeo de protones desde la matriz hacia el espacio intermembrana genera un gradiente químico que puede ser utilizado parala síntesis de ATP.",
        "La fosforilación oxidativa es el proceso a través del cual la célula obtiene energía en condiciones aeróbicas."
      ],
      "correctIndex": 1,
      "explanation": "La velocidad del ciclo de Krebs no es constante: se regula según la relación ATP/ADP y NADH/NAD+ y la disponibilidad de sustratos.",
      "conceptRef": "Metabolismo mitocondrial integrador"
    }
  },
  {
    "id": "bioq-era1-q256",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 111 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q256",
      "question": "Si se inactiva la enzima inositol polifosfato 1-fosfatasa que degrada inositol-3 fosfato (IP3), cuál de los siguientes eventos será observado a nivel celular:",
      "options": [
        "Aumento de proteínas fosforiladas por PKB.",
        "Disminución en la actividad de PKC.",
        "Aumento en los niveles de complejos calcio-calmodulina citoplasmáticos.",
        "Inhibición de la Fosfolipasa A2."
      ],
      "correctIndex": 2,
      "explanation": "Al no degradarse el IP3, este se acumula, libera Ca2+ del retículo y aumentan los complejos calcio-calmodulina citoplasmáticos.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q257",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-bioenergetica",
    "source": "CHOICES ERA 1 BIOQ · pregunta 112 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q257",
      "question": "Indique el enunciado CORRECTO en relación a las siguientes sentencias:",
      "options": [
        "Las reacciones catabólicas presentan un ΔG mayor a cero.",
        "Los procesos de síntesis son espontáneos, reductivos y endergónicos.",
        "Em las reacciones de oxidación, el sustrato pierde electrones transferidos a un cofactor oxidado.",
        "El valor del potencial redox predice si una reacción es exotérmica."
      ],
      "correctIndex": 2,
      "explanation": "En una oxidación el sustrato pierde electrones, que son transferidos a un cofactor oxidado que se reduce.",
      "conceptRef": "Bioenergética, termodinámica y procesos REDOX"
    }
  },
  {
    "id": "bioq-era1-q258",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 113 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q258",
      "question": "Indique el enunciado CORRECTO en relación a las especies reactivas del oxígeno:",
      "options": [
        "Un aumento en los niveles de anión superóxido junto con el óxido nítrico favorecen la formación de peroxinitritos.",
        "Las vitaminas E y C favorece la peroxidación lipídica dado que actúan a nivel de membranas proporcionando electrones desapareados.",
        "El aumento de la actividad de la glutatión reductasa aumenta la producción de radicales libres.",
        "La acción conjunta catalasa y xantin oxidasa permiten disminuirlos niveles de peróxido de hidrógeno y radical hidroxilo."
      ],
      "correctIndex": 0,
      "explanation": "El anión superóxido reacciona con el óxido nítrico formando peroxinitritos, especies muy reactivas y dañinas.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q259",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-02-biomarcadores",
    "source": "CHOICES ERA 1 BIOQ · pregunta 114 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q259",
      "question": "Individuo con dolor precordial de 12 horas de evolución y diagnóstico de infarto agudo de miocárdio (IAM). Cómo espera encontrar los niveles séricos de biomarcadores plasmáticos al momento de la consulta? Elija la opción CORRECTA:",
      "options": [
        "La CPK-MB disminuyó sus valores plasmáticos a rango normales.",
        "La GOT alcanza su pico máximo.",
        "la TnI permanece en niveles elevados.",
        "aumento de amilasa dada su localización citosólica y la lisis celular producto de la isquemia"
      ],
      "correctIndex": 2,
      "explanation": "A las 12 horas del infarto la troponina I ya está elevada y permanece así durante días, mientras la CPK-MB está en su pico y la GOT aún no alcanzó el máximo.",
      "conceptRef": "Biomarcadores séricos y laboratorio clínico"
    }
  },
  {
    "id": "bioq-era1-q260",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 115 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q260",
      "question": "Cuál de los siguientes eventos celulares se produce luego de la reperfusión con oxígeno de un tejido que estuvo sometido a una isquemia?",
      "options": [
        "Inhibición de la fosforilación oxidativa.",
        "Disminución en la producción de especies reactivas del oxígeno.",
        "Inhibición de la enzima catalasa.",
        "Aumento en la reoxidación de NADH."
      ],
      "correctIndex": 3,
      "explanation": "Al reperfundir con oxígeno se reactiva la cadena respiratoria y aumenta la reoxidación del NADH acumulado durante la isquemia.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q261",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-proteina-gs-gi-gq",
    "source": "CHOICES ERA 1 BIOQ · pregunta 116 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q261",
      "question": "Indique el enunciado CORRECTO en relación con los mecanismos de acción a través de receptores:",
      "options": [
        "El glucagón se une a receptores beta-adrenérgicos desencadenando la cascada de AMPc-PKA.",
        "El NO activa receptores acoplados a proteína Gi que inhiben la contracción del músculo liso.",
        "La adrenalina se une a receptores alfa 1 acoplados a Gq que aumentan los niveles de calcio citosólico.",
        "La testosterona se une a receptores JAK-STAT que activan proteínas quinasas que regulan el crecimiento celular."
      ],
      "correctIndex": 2,
      "explanation": "La adrenalina sobre receptores alfa 1 acoplados a Gq activa la fosfolipasa C y aumenta IP3 y el calcio citosólico.",
      "conceptRef": "Vías Gs, Gi y Gq · AMPc, PKA y fosfodiesterasas"
    }
  },
  {
    "id": "bioq-era1-q262",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 117 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q262",
      "question": "Complete la frase: Si la concentración de una enzima para una reacción química disminuye 2 veces, el ΔG de la reacción....",
      "options": [
        "Disminuye a la mitad.",
        "Cambia en forma inversamente proporcional a la concentración de la enzima.",
        "No varía.",
        "Aumenta hasta el momento de la saturación."
      ],
      "correctIndex": 2,
      "explanation": "La concentración de enzima modifica la velocidad de la reacción, pero no el ΔG ni la constante de equilibrio.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  },
  {
    "id": "bioq-era1-q263",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-cadena-respiratoria",
    "source": "CHOICES ERA 1 BIOQ · pregunta 118 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q263",
      "question": "Cuál será la consecuencia a la acción de un inhibidor del complejo I de la cadena respiratoria?",
      "options": [
        "El NADH no se puede reooxidar pero el FADH2 puede transferir electrones a la coenzima Q.",
        "Aumenta la pérdida de calor por disminución del gradiente de H",
        "Aumenta el consumo de O para compensar la falta de ATP.",
        "El oxígeno se une al complejo I para aceptar los electrones recuperándose un sitio de bombeo de protones al espacio intermembrana."
      ],
      "correctIndex": 0,
      "explanation": "Al inhibirse el complejo I se frena la reoxidación del NADH, pero el FADH2 puede seguir transfiriendo electrones a la coenzima Q a través del complejo II.",
      "conceptRef": "Cadena respiratoria y transporte de electrones"
    }
  },
  {
    "id": "bioq-era1-q264",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-m-mitocondrial",
    "source": "CHOICES ERA 1 BIOQ · pregunta 119 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q264",
      "question": "Indique el enunciado CORRECTO en relación al metabolismo mitocondrial:",
      "options": [
        "La fosforilación oxidativa es el proceso a través del cual la célula obtiene energía en condiciones anaeróbicas.",
        "El ciclo de Krebs mantiene su velocidad constante ya que es una vía necesaria para la generación de energía.",
        "El bombeo de protones desde el espacio intermembrana hacia la matriz genera un gradiente químico que puede ser utilizado para la síntesis de ATP.",
        "El carácter anfibólico del ciclo de Krebs hace referencia al ingreso o egreso de intermediarios de la vía para ser utilizados para el reabastecimiento o como precursores biosintéticos, respectivamente."
      ],
      "correctIndex": 3,
      "explanation": "El ciclo de Krebs es anfibólico porque combina el catabolismo oxidativo con el ingreso (anaplerosis) y egreso (cataplerosis) de intermediarios para vías biosintéticas.",
      "conceptRef": "Metabolismo mitocondrial integrador"
    }
  },
  {
    "id": "bioq-era1-q265",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-eros-m-antioxidante",
    "source": "CHOICES ERA 1 BIOQ · pregunta 120 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q265",
      "question": "Al respecto indique el enunciado CORRECTO en relación a las especies reactivas del oxígeno:",
      "options": [
        "Las vitaminas E y C protegen de la peroxidación lipídica dado que actúan a nivel de membranas aceptando electrones desapareados.",
        "La disminución en los niveles de anión superóxido es a través de la unión a óxido nítrico para formar peroxinitritos que se eliminan por orina.",
        "El aumento de la actividad de la glutatión peroxidasa aumenta la producción de radicales libres.",
        "La acción conjunta superóxido dismutasa y xantina oxidasa permiten disminuir los niveles de anión superóxido y peróxido de hidrógeno."
      ],
      "correctIndex": 0,
      "explanation": "Las vitaminas E y C son antioxidantes que actúan a nivel de membranas neutralizando electrones desapareados y protegiendo frente a la lipoperoxidación.",
      "conceptRef": "Especies reactivas del oxígeno y defensas antioxidantes"
    }
  },
  {
    "id": "bioq-era1-q266",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-via-ip3k-mapkinasa-plc",
    "source": "CHOICES ERA 1 BIOQ · pregunta 121 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q266",
      "question": "Cuál de los siguientes eventos se relaciona con el mecanismo de acción de la insulina:",
      "options": [
        "El SRI inhibe la actividad de PDE.",
        "PKB regula la actividad de mTOR.",
        "PI3K fosforila IP3.",
        "El SRI se activa por fosforilación en residuos de serina."
      ],
      "correctIndex": 1,
      "explanation": "La insulina señaliza por la vía PI3K-PKB/Akt, y la PKB activada regula la actividad de mTOR para promover procesos anabólicos y síntesis proteica.",
      "conceptRef": "Vías PI3K/PKB, MAPK y PLC/IP3/DAG/Ca²⁺"
    }
  },
  {
    "id": "bioq-era1-q267",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-metabolismo-xenobioticos",
    "source": "CHOICES ERA 1 BIOQ · pregunta 122 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q267",
      "question": "Qué característica presentan los metabolitos originados en la biotransformación de los xenobióticos?",
      "options": [
        "Disminuyen su solubilidad en agua",
        "Disminuyen su lipofilicidad",
        "Incrementan su circulación enterohepática",
        "Aumentan su unión a proteínas"
      ],
      "correctIndex": 1,
      "explanation": "La biotransformación vuelve a los xenobióticos más polares e hidrosolubles, disminuyendo su lipofilicidad para favorecer su eliminación renal o biliar.",
      "conceptRef": "Metabolismo de xenobióticos · Fase I y Fase II"
    }
  },
  {
    "id": "bioq-era1-q268",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 1",
    "topicId": "bioq-01-enzimas",
    "source": "CHOICES ERA 1 BIOQ · pregunta 123 de la carpeta Choices",
    "data": {
      "id": "bioq-era1-q268",
      "question": "Cuál es el mecanismo de regulación enzimática que se pone en evidencia cuando disminuyen los niveles de ARN mensajero citoplasmáticos que codifican para una enzima?",
      "options": [
        "Por alosterismo",
        "Por modificación covalente",
        "Por represión génica",
        "Por zimógenos"
      ],
      "correctIndex": 2,
      "explanation": "La caída en los niveles citoplasmáticos de ARNm que codifican una enzima refleja una menor transcripción génica, mecanismo conocido como represión génica.",
      "conceptRef": "Enzimas, cinética y regulación enzimática"
    }
  }
];

export const BIOQUIMICA_ERA2_QUESTIONS: FacultyQuestion[] = [
  {
    "id": "bioq-era2-q001",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-glucolise",
    "source": "Practica de examen · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q001",
      "question": "En presencia de insulina, la enzima fosfofructoquinasa II (FFK-II) hepática:",
      "options": [
        "Se encuentra fosforilada y aumenta la actividad fosfatasa.",
        "Se encuentra desfosforilada y aumenta la producción de fructosa-2,6-bisfosfato.",
        "Se encuentra fosforilada y disminuye la glucólisis.",
        "Se encuentra desfosforilada y degrada fructosa-2,6-bisfosfato."
      ],
      "correctIndex": 1,
      "explanation": "La insulina activa fosfatasas que desfosforilan la enzima bifuncional FFK-II/FBPasa-2 en el hígado, activando su dominio quinasa y elevando la fructosa-2,6-bisfosfato, potente activador de la glucólisis.",
      "conceptRef": "Regulación de FFK-II / F-2,6-BP"
    }
  },
  {
    "id": "bioq-era2-q002",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Practica de examen · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q002",
      "question": "Cuál de las siguientes afirmaciones sobre la gluconeogénesis hepática es CORRECTA?",
      "options": [
        "Se encuentra estimulada por la insulina durante el estado postprandial.",
        "Se encuentra inhibida durante el ayuno prolongado.",
        "Permite mantener la glucemia durante el ayuno.",
        "Ocurre exclusivamente a partir de ácidos grasos."
      ],
      "correctIndex": 2,
      "explanation": "Durante el ayuno el hígado sintetiza glucosa de novo a partir de lactato, glicerol y aminoácidos glucogénicos para sostener la glucemia y abastecer a tejidos glucodependientes.",
      "conceptRef": "Gluconeogénesis hepática"
    }
  },
  {
    "id": "bioq-era2-q003",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Practica de examen · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q003",
      "question": "La inhibición de PEPCK por acción de la insulina tiene como consecuencia:",
      "options": [
        "Aumento de la gluconeogénesis.",
        "Disminución de la gluconeogénesis.",
        "Aumento de la glucogenólisis hepática.",
        "Aumento de la cetogénesis."
      ],
      "correctIndex": 1,
      "explanation": "La PEPCK es una enzima clave de la gluconeogénesis; su represión por insulina reduce la síntesis hepática de glucosa en el estado postprandial.",
      "conceptRef": "Regulación de PEPCK"
    }
  },
  {
    "id": "bioq-era2-q004",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-07-glucogenolisis",
    "source": "Practica de examen · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q004",
      "question": "Cuál de las siguientes afirmaciones sobre el metabolismo del glucógeno muscular es CORRECTA?",
      "options": [
        "La glucógeno fosforilasa se activa por aumento de AMP.",
        "La glucógeno sintetasa se activa por fosforilación mediada por GSK-3.",
        "El glucagón estimula directamente la glucogenólisis muscular.",
        "La glucogenogénesis se activa durante el ayuno."
      ],
      "correctIndex": 0,
      "explanation": "En el músculo esquelético el AMP activa alostéricamente a la glucógeno fosforilasa durante la contracción, estimulando la glucogenólisis para obtener energía local.",
      "conceptRef": "Glucogenólisis muscular"
    }
  },
  {
    "id": "bioq-era2-q005",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-07-glucogenolisis",
    "source": "Practica de examen · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q005",
      "question": "Cuál de las siguientes afirmaciones sobre el glucógeno muscular es INCORRECTA?",
      "options": [
        "Puede ser utilizado como fuente de energía durante la contracción muscular.",
        "La glucógeno fosforilasa participa en su degradación.",
        "El músculo puede liberar glucosa libre a la sangre gracias a la glucosa-6-fosfatasa.",
        "El AMP puede estimular la actividad de la glucógeno fosforilasa."
      ],
      "correctIndex": 2,
      "explanation": "El músculo esquelético carece de glucosa-6-fosfatasa, por lo que no puede exportar glucosa libre a la sangre y utiliza su glucógeno exclusivamente como combustible propio.",
      "conceptRef": "Glucógeno muscular y G6Pasa"
    }
  },
  {
    "id": "bioq-era2-q006",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-carbohidratos-intro",
    "source": "Practica de examen · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q006",
      "question": "La expresión de GLUT-2 en el hepatocito permite:",
      "options": [
        "Un transporte de glucosa independiente de la concentración sanguínea.",
        "Facilitar el intercambio de glucosa según el gradiente de concentración.",
        "Transportar glucosa exclusivamente durante la hipoglucemia.",
        "Impedir el ingreso de glucosa al hepatocito durante el estado postprandial."
      ],
      "correctIndex": 1,
      "explanation": "GLUT-2 es un transportador bidireccional de baja afinidad (Km alta) y alta capacidad, que permite captar glucosa en el postprandio y liberarla a la sangre durante el ayuno.",
      "conceptRef": "Transportador GLUT-2 hepático"
    }
  },
  {
    "id": "bioq-era2-q007",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Practica de examen · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q007",
      "question": "En la glándula mamaria durante la lactancia, la vía de las pentosas es importante porque:",
      "options": [
        "Produce NADPH utilizado en la síntesis de ácidos grasos.",
        "Produce ATP para la contracción muscular.",
        "Produce NADH para la cadena respiratoria.",
        "Produce cuerpos cetónicos para la leche."
      ],
      "correctIndex": 0,
      "explanation": "La fase oxidativa de la vía de las pentosas fosfato genera NADPH, cofactor reductor indispensable para la lipogénesis de novo en la glándula mamaria lactante.",
      "conceptRef": "Vía de las pentosas y NADPH"
    }
  },
  {
    "id": "bioq-era2-q008",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-09-integracion-carbohidratos",
    "source": "Practica de examen · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q008",
      "question": "Cuál de las siguientes situaciones metabólicas es compatible con el ayuno?",
      "options": [
        "Aumento de la glucólisis hepática.",
        "Aumento de la gluconeogénesis hepática.",
        "Aumento de la síntesis de glucógeno hepático.",
        "Aumento de la secreción de insulina."
      ],
      "correctIndex": 1,
      "explanation": "En ayuno predomina el glucagón sobre la insulina, estimulando la glucogenólisis inicial y la gluconeogénesis hepática para mantener la glucemia.",
      "conceptRef": "Metabolismo en ayuno"
    }
  },
  {
    "id": "bioq-era2-q009",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Practica de examen · pregunta 23 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q009",
      "question": "Cuál de las siguientes afirmaciones sobre la fructosa es CORRECTA según el enfoque de los exámenes?",
      "options": [
        "La fructoquinasa hepática participa en su metabolismo.",
        "La fructosa se transforma directamente en glucógeno sin intermediarios.",
        "La fructosa no puede ser metabolizada por el hígado.",
        "La fructosa ingresa a la sangre exclusivamente como disacárido."
      ],
      "correctIndex": 0,
      "explanation": "En el hígado la fructoquinasa fosforila la fructosa a fructosa-1-fosfato, permitiendo su ingreso rápido a la vía glucolítica sorteando el punto de control de la PFK-1.",
      "conceptRef": "Metabolismo de la fructosa"
    }
  },
  {
    "id": "bioq-era2-q010",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Practica de examen · pregunta 26 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q010",
      "question": "En una situación de aumento de insulina, cuál de las siguientes enzimas hepáticas disminuye su actividad?",
      "options": [
        "Glucoquinasa.",
        "Piruvato quinasa.",
        "Fosfofructoquinasa I.",
        "PEPCK."
      ],
      "correctIndex": 3,
      "explanation": "La insulina induce enzimas glucolíticas (glucoquinasa, PFK-1, piruvato quinasa) y reprime la expresión de la PEPCK, disminuyendo la gluconeogénesis hepática.",
      "conceptRef": "Regulación hormonal de PEPCK"
    }
  },
  {
    "id": "bioq-era2-q011",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-glucolise",
    "source": "Practica de examen · pregunta 28 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q011",
      "question": "En el músculo esquelético durante el reposo, una alta relación ATP/ADP:",
      "options": [
        "Estimula la glucólisis.",
        "Favorece la inhibición de la glucólisis.",
        "Activa la PFK-I.",
        "Aumenta la producción de lactato."
      ],
      "correctIndex": 1,
      "explanation": "En reposo la alta concentración de ATP y citrato inhibe alostéricamente a la fosfofructoquinasa-1 (PFK-1), frenando el flujo glucolítico muscular.",
      "conceptRef": "Regulación de la glucólisis muscular"
    }
  },
  {
    "id": "bioq-era2-q012",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-quilomicrones",
    "source": "Practica de examen · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q012",
      "question": "Cuál es la principal función de los quilomicrones?",
      "options": [
        "Transportar colesterol desde los tejidos hacia el hígado",
        "Transportar TAG dietarios desde el intestino hacia los tejidos",
        "Transportar TAG endógenos desde el hígado hacia los tejidos",
        "Transportar ácidos grasos libres unidos a albúmina"
      ],
      "correctIndex": 1,
      "explanation": "Los quilomicrones se ensamblan en los enterocitos con Apo B-48 para transportar los triacilgliceroles exógenos de la dieta desde el intestino hacia los tejidos periféricos.",
      "conceptRef": "Función de los quilomicrones"
    }
  },
  {
    "id": "bioq-era2-q013",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-02-metabolismo-lipoproteinas",
    "source": "Practica de examen · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q013",
      "question": "Dónde se sintetiza principalmente la lipoproteína lipasa (LPL)?",
      "options": [
        "Hepatocitos",
        "Enterocitos",
        "Células endoteliales de los capilares",
        "Adipocitos exclusivamente"
      ],
      "correctIndex": 2,
      "explanation": "La LPL actúa anclada en la superficie luminal de las células endoteliales de los capilares (tejido adiposo, músculo esquelético y cardíaco), donde hidroliza los TAG de quilomicrones y VLDL.",
      "conceptRef": "Lipoproteína lipasa (LPL)"
    }
  },
  {
    "id": "bioq-era2-q014",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-quilomicrones",
    "source": "Practica de examen · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q014",
      "question": "Qué apolipoproteína permite que el hígado reconozca y capte los remanentes de quilomicrones?",
      "options": [
        "Apo A-I",
        "Apo B-48",
        "Apo E",
        "Apo C-II"
      ],
      "correctIndex": 2,
      "explanation": "Los remanentes de quilomicrones conservan Apo E en su superficie, ligando reconocido por los receptores hepáticos (LRP1 y receptor de LDL) para su depuración.",
      "conceptRef": "Remanentes de quilomicrones y Apo E"
    }
  },
  {
    "id": "bioq-era2-q015",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-vldl-idl-ldl-aterosclerose",
    "source": "Practica de examen · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q015",
      "question": "Cuál es la apolipoproteína estructural característica de las VLDL?",
      "options": [
        "Apo B-48",
        "Apo B-100",
        "Apo A-I",
        "Apo C-II"
      ],
      "correctIndex": 1,
      "explanation": "Las VLDL se sintetizan en el hígado con una molécula estructural de Apo B-100, que permanece en la partícula durante su conversión a IDL y LDL.",
      "conceptRef": "Apolipoproteína B-100 en VLDL"
    }
  },
  {
    "id": "bioq-era2-q016",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-vldl-idl-ldl-aterosclerose",
    "source": "Practica de examen · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q016",
      "question": "La LDL tiene como función principal:",
      "options": [
        "Transportar TAG dietarios",
        "Transportar colesterol hacia los tejidos periféricos",
        "Transportar colesterol desde los tejidos hacia el hígado",
        "Transportar ácidos grasos desde el tejido adiposo"
      ],
      "correctIndex": 1,
      "explanation": "Las LDL son las principales transportadoras de colesterol en plasma y lo suministran a los tejidos periféricos y al hígado mediante endocitosis mediada por el receptor de LDL.",
      "conceptRef": "Función de la LDL"
    }
  },
  {
    "id": "bioq-era2-q017",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-hdl",
    "source": "Practica de examen · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q017",
      "question": "Cuál de las siguientes lipoproteínas participa principalmente en el transporte reverso del colesterol?",
      "options": [
        "LDL",
        "VLDL",
        "HDL",
        "Quilomicrón"
      ],
      "correctIndex": 2,
      "explanation": "Las HDL recogen el exceso de colesterol de los tejidos periféricos y lo transportan de regreso al hígado para su excreción biliar o reutilización.",
      "conceptRef": "Transporte reverso de colesterol (HDL)"
    }
  },
  {
    "id": "bioq-era2-q018",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-hdl",
    "source": "Practica de examen · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q018",
      "question": "Qué transportador facilita la salida de colesterol desde las células periféricas hacia HDL?",
      "options": [
        "GLUT4",
        "ABCA1",
        "LDLR",
        "CPT-I"
      ],
      "correctIndex": 1,
      "explanation": "El transportador de membrana ABCA1 transfiere colesterol libre y fosfolípidos desde las células periféricas hacia la Apo A-I pobre en lípidos para formar HDL naciente.",
      "conceptRef": "Transportador ABCA1 y HDL"
    }
  },
  {
    "id": "bioq-era2-q019",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-09-lipolisis",
    "source": "Practica de examen · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q019",
      "question": "Qué enzimas participan en la movilización de TAG del tejido adiposo?",
      "options": [
        "LPL y LCAT",
        "HSL y ATGL",
        "HMG-CoA reductasa y LCAT",
        "Acetil-CoA carboxilasa y FAS"
      ],
      "correctIndex": 1,
      "explanation": "La lipólisis intracelular de los triacilgliceroles del adipocito es catalizada secuencialmente por la triglicérido lipasa adiposa (ATGL), la lipasa sensible a hormonas (HSL) y la monoglicérido lipasa.",
      "conceptRef": "Lipólisis adiposa (HSL y ATGL)"
    }
  },
  {
    "id": "bioq-era2-q020",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-10-beta-oxidacion",
    "source": "Practica de examen · pregunta 23 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q020",
      "question": "Cuál es la función de la carnitina en el metabolismo de los ácidos grasos?",
      "options": [
        "Activar la síntesis de TAG",
        "Transportar ácidos grasos de cadena larga hacia la matriz mitocondrial",
        "Transportar colesterol al hígado",
        "Activar la LPL"
      ],
      "correctIndex": 1,
      "explanation": "La lanzadera de carnitina (CPT-I, translocasa y CPT-II) permite el paso de los acil-CoA de cadena larga a través de la membrana mitocondrial interna hacia la matriz para su β-oxidación.",
      "conceptRef": "Sistema carnitina y β-oxidación"
    }
  },
  {
    "id": "bioq-era2-q021",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-lipogenese",
    "source": "Practica de examen · pregunta 26 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q021",
      "question": "La enzima reguladora principal de la síntesis de ácidos grasos es:",
      "options": [
        "HMG-CoA reductasa",
        "Acetil-CoA carboxilasa",
        "LPL",
        "HSL"
      ],
      "correctIndex": 1,
      "explanation": "La acetil-CoA carboxilasa (ACC) cataliza la formación de malonil-CoA, paso limitante y principal punto de regulación alostérica, covalente y génica de la lipogénesis.",
      "conceptRef": "Acetil-CoA carboxilasa"
    }
  },
  {
    "id": "bioq-era2-q022",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-vldl-idl-ldl-aterosclerose",
    "source": "Practica de examen · pregunta 29 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q022",
      "question": "En una persona con hipertrigliceridemia, qué lipoproteína estaría principalmente aumentada si el problema es el transporte de TAG endógenos?",
      "options": [
        "VLDL",
        "HDL",
        "LDL exclusivamente",
        "Quilomicrones exclusivamente"
      ],
      "correctIndex": 0,
      "explanation": "Las VLDL transportan los triacilgliceroles sintetizados endógenamente en el hígado, por lo que su exceso o menor depuración eleva los triglicéridos plasmáticos en ayunas.",
      "conceptRef": "VLDL e hipertrigliceridemia"
    }
  },
  {
    "id": "bioq-era2-q023",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q023",
      "question": "Cuál de las siguientes situaciones metabólicas NO SERÍA compatible que ocurran en un paciente que presenta una insuficiencia hepática?",
      "options": [
        "Ictericia a predominio de bilirrubina directa que se filtra por orina.",
        "Hiperuricemia por aumento en la fijación de amoníaco a nivel hepático.",
        "Hipoglucemia por menor capacidad de beta-oxidación hepática y menor actividad gluconeogénica.",
        "Disminución de alfa-cetoglutarato mitocondrial por desvío a la síntesis de glutamato en SNC y compromiso energético neuronal."
      ],
      "correctIndex": 1,
      "explanation": "En la insuficiencia hepática falla la síntesis de urea y se acumula amoníaco; no hay aumento de la fijación hepática de amoníaco que cause hiperuricemia.",
      "conceptRef": "Insuficiencia hepática y ciclo de la urea"
    }
  },
  {
    "id": "bioq-era2-q024",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-vldl-idl-ldl-aterosclerose",
    "source": "Preguntero Bioq 2 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q024",
      "question": "Teniendo en cuenta que los fibratos aumentan la expresión de LPL y apo AI y reduce la expresión de apo CIII, cuál sería el objetivo terapéutico desde el punto de vista bioquímico para indicar el uso de estos fármacos? Indique la opción INCORRECTA.",
      "options": [
        "Aumentar la síntesis de HDL.",
        "Inhibir la síntesis de VLDL.",
        "Disminuir la formación de LDL grandes y poco densas.",
        "Aumentar la lipólisis de lipoproteínas ricas en TAG."
      ],
      "correctIndex": 2,
      "explanation": "Los fibratos desplazan el perfil de LDL desde partículas pequeñas y densas hacia partículas grandes y menos densas, por lo que disminuir las LDL grandes no es el objetivo.",
      "conceptRef": "Fibratos y perfil lipoproteico"
    }
  },
  {
    "id": "bioq-era2-q025",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-09-lipolisis",
    "source": "Preguntero Bioq 2 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q025",
      "question": "Los pacientes DBT-1 disminuyen fácilmente de peso cuando están descompensados debido a: (indique el enunciado CORRECTO)",
      "options": [
        "Activación de la HMG-CoA reductasa y derivación de ácidos grasos a la síntesis de colesterol.",
        "Estimulación de la LHS del tejido adiposo por pérdida de actividad anti-lipolítica por deficiencia de insulina.",
        "Falta de activación de la glucógeno sintetasa en tejido hepático con aumento de la glucosa plasmática.",
        "Inhibición de la carnitina acil-transferasa I en mitocondria muscular y derivación plasmática de los ácidos grasos."
      ],
      "correctIndex": 1,
      "explanation": "Sin insulina se pierde el efecto antilipolítico y se activa la lipasa sensible a hormonas, con lipólisis, pérdida de masa adiposa y de peso.",
      "conceptRef": "Lipólisis en DBT-1 descompensada"
    }
  },
  {
    "id": "bioq-era2-q026",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q026",
      "question": "Cuál de los siguientes enunciados se refiere a un mecanismo de regulación de los niveles energéticos del individuo luego de una ingesta completa?",
      "options": [
        "Estímulo del área lateral hipotalámica por oxitocina.",
        "Estímulo de las vías anorexígenas por aumento en la producción de neuropéptido Y (NPY).",
        "Síntesis de alfa-MSH y CART hipotalámicos por estímulo de leptina.",
        "Estímulo de los sistemas desacoplantes mitocondriales en músculo y tejido adiposo por acción de la CCK."
      ],
      "correctIndex": 2,
      "explanation": "Tras la ingesta, la leptina estimula neuronas POMC/CART hipotalámicas, con producción de alfa-MSH y efecto anorexígeno.",
      "conceptRef": "Regulación hipotalámica del apetito"
    }
  },
  {
    "id": "bioq-era2-q027",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-integracion-lipoproteinas",
    "source": "Preguntero Bioq 2 · pregunta 13 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q027",
      "question": "Indique el enunciado CORRECTO en relación con los perfiles lipídicos que se corresponden a una situación post-ingesta:",
      "options": [
        "Aumento de ácidos grasos libres circulantes unidos a albúmina.",
        "Aumento en el ingreso de VLDL a tejidos periféricos para abastecimiento de TAG.",
        "Disminución de los QM por activación de la LPL-1.",
        "Aumento del transporte de HDL a tejidos extrahepáticos por activación de la LCAT."
      ],
      "correctIndex": 1,
      "explanation": "En el postprandio la insulina activa la lipoproteína lipasa periférica y las lipoproteínas ricas en TAG, incluidas las VLDL, entregan ácidos grasos a los tejidos.",
      "conceptRef": "Perfil lipídico postprandial"
    }
  },
  {
    "id": "bioq-era2-q028",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-sindrome-metabolica",
    "source": "Preguntero Bioq 2 · pregunta 16 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q028",
      "question": "En un individuo con insulinorresistencia es esperable encontrar las siguientes alteraciones metabólicas, EXCEPTO:",
      "options": [
        "Aumento en la HDL por incremento en la exportación de colesterol de la membrana celular vía transportador ABC-A1.",
        "Hiperglucemia por incremento en la gluconeogénesis por falta de represión de la PEPCK.",
        "Aumento en concentración plasmática de ácidos grasos libres que en el hígado se derivan a la síntesis de TAG.",
        "Disminución en la traslocación de GLUT-4 en adipocitos y músculo esquelético en reposo."
      ],
      "correctIndex": 0,
      "explanation": "La insulinorresistencia se asocia a HDL baja, no a aumento de HDL, junto con hipertrigliceridemia e hiperglucemia.",
      "conceptRef": "Insulinorresistencia y dislipidemia"
    }
  },
  {
    "id": "bioq-era2-q029",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-07-glucogenolisis",
    "source": "Preguntero Bioq 2 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q029",
      "question": "Cuál de las siguientes opciones en relación con el metabolismo del glucógeno hepático es INCORRECTA?",
      "options": [
        "La glucogenogénesis se realiza cuando los niveles de insulina aumentan en post-ingesta.",
        "La enzima glucógeno fosforilasa se encuentra inhibida durante los períodos de ayuno por aumento de AMP.",
        "La glucogenólisis genera glucosa libre, ante la acción del sistema desramificante.",
        "La glucogenólisis se activa durante el ayuno vía glucagón por fosforilación sobre la enzima clave."
      ],
      "correctIndex": 1,
      "explanation": "En ayuno la glucógeno fosforilasa hepática se activa por glucagón y fosforilación; el AMP también la activa, no la inhibe.",
      "conceptRef": "Regulación del glucógeno hepático"
    }
  },
  {
    "id": "bioq-era2-q030",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 24 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q030",
      "question": "En relación con las vitaminas, indique el enunciado CORRECTO:",
      "options": [
        "La carencia de vitamina B6 puede asociarse a trastornos neurológicos porque es cofactor de las descarboxilasas requeridas para la síntesis de neurotransmisores.",
        "El ácido ascórbico actúa sobre los radicales tocoferoles permitiendo la regeneración de vitamina D a nivel de la membrana plasmática.",
        "La tiamina funciona acoplada al folato y su déficit impide la normal actividad del tetrahidrofolato.",
        "1,25-dihidrocolecalciferol, la forma activa de la vitamina A, participa en la regulación del metabolismo fosfocálcico."
      ],
      "correctIndex": 0,
      "explanation": "El piridoxal fosfato, forma activa de la vitamina B6, es cofactor de descarboxilasas de aminoácidos que sintetizan neurotransmisores como GABA y serotonina.",
      "conceptRef": "Vitamina B6 y neurotransmisores"
    }
  },
  {
    "id": "bioq-era2-q031",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 26 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q031",
      "question": "Las formas activas de las enzimas que digieren los alimentos se encuentran… EXCEPTO:",
      "options": [
        "en forma soluble en la luz estomacal.",
        "unidas a la superficie luminar de la membrana plasmática de enterocitos.",
        "en los gránulos de zimógenos de las células exócrinas pancreáticas.",
        "disueltas en la fase luminal intestinal."
      ],
      "correctIndex": 2,
      "explanation": "En los gránulos de zimógeno las enzimas están como precursores inactivos, no en su forma activa.",
      "conceptRef": "Zimógenos pancreáticos"
    }
  },
  {
    "id": "bioq-era2-q032",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-sindrome-metabolica",
    "source": "Preguntero Bioq 2 · pregunta 29 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q032",
      "question": "La descompensación aguda que puede ocurrir en un individuo con diabetes tipo 2 se debe a: (indique el enunciado CORRECTO)",
      "options": [
        "Una mayor tasa cetogénica con aumento de cuerpos cetónicos que provocan una disminución del pH sanguíneo.",
        "El aumento de la glucosa sanguínea debido a una sobreactividad de la vía gluconeogénica como consecuencia de la resistencia a la insulina a nivel hepático.",
        "Un incremento en la concentración de ácidos grasos plasmáticos que provoca resistencia a la insulina a nivel del sistema nervioso central.",
        "La hipertrigliceridemia provocada por la falta de inducción génica de la LPL-1 del tejido adiposo."
      ],
      "correctIndex": 1,
      "explanation": "En la diabetes tipo 2 la descompensación aguda típica es hiperglucemia marcada por resistencia hepática a la insulina y gluconeogénesis no reprimida.",
      "conceptRef": "Descompensación en DBT-2"
    }
  },
  {
    "id": "bioq-era2-q033",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 33 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q033",
      "question": "Indique la opción CORRECTA en relación con el NH₃:",
      "options": [
        "Se fija como urea, sustancia hidrosoluble sintetizada en el hígado, que se excreta por la orina.",
        "Es una molécula no-polar por eso atraviesa la barrera hematoencefálica y se absorbe a nivel intestinal.",
        "Se fija al oxalacetato dando glutamato lo cual sustrae intermediarios al ciclo de Krebs.",
        "Se elimina como NH₃ volátil en la orina."
      ],
      "correctIndex": 0,
      "explanation": "El amoníaco se detoxifica en el hígado como urea hidrosoluble, que luego se excreta por la orina.",
      "conceptRef": "Detoxificación de amoníaco (urea)"
    }
  },
  {
    "id": "bioq-era2-q034",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-1-1-ictericia",
    "source": "Preguntero Bioq 2 · pregunta 37 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q034",
      "question": "Respecto de un individuo que presenta ictericia, elija la opción CORRECTA:",
      "options": [
        "La bilirrubina es conjugada a diglucurónido de bilirrubina por el sistema reticuloendotelial.",
        "La bilirrubina no conjugada filtra por orina dándole un color característico.",
        "La bilirrubina libre se deposita en piel y mucosas.",
        "Presenta valores de bilirrubina total menores a 2 mg/dl."
      ],
      "correctIndex": 2,
      "explanation": "La bilirrubina libre o no conjugada, liposoluble, se deposita en piel y mucosas produciendo la coloración ictérica.",
      "conceptRef": "Bilirrubina e ictericia"
    }
  },
  {
    "id": "bioq-era2-q035",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Preguntero Bioq 2 · pregunta 40 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q035",
      "question": "Indique la relación CORRECTA entre célula y función de la vía de las pentosas:",
      "options": [
        "En el hepatocito, producir NADH para generar ATP.",
        "En el glóbulo rojo, generar pentosas para síntesis de nucleótidos.",
        "En el adipocito, oxidar glucosa para producir NADPH para beta-oxidación.",
        "En las células de la médula ósea, producir ribosa 5P para la síntesis de nucleótidos."
      ],
      "correctIndex": 3,
      "explanation": "Las células proliferativas de la médula ósea usan la vía de las pentosas para obtener ribosa 5-fosfato para sintetizar nucleótidos.",
      "conceptRef": "Ribosa-5P en células proliferativas"
    }
  },
  {
    "id": "bioq-era2-q036",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-hdl",
    "source": "Preguntero Bioq 2 · pregunta 3 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q036",
      "question": "Cuál es enunciado CORRECTO sobre el metabolismo de las lipoproteínas?",
      "options": [
        "Las VLDL interaccionan con la lipasa hormono sensible para la degradación de sus triacilglicéridos.",
        "Las HDL se unen a receptores SRB1 en tejidos esteroidogénicos y pueden ser suministro de colesterol para la síntesis de hormonas esteroides.",
        "La apo A1 se une a los transportadores ABC-A1 que transfieren colesterol libre de la membrana celular a la LDL.",
        "Los receptores para apo B48 permiten el metabolismo de quilomicrones en tejido adiposo en condición post-prandial."
      ],
      "correctIndex": 1,
      "explanation": "Las HDL entregan ésteres de colesterol vía receptor SR-B1 a tejidos esteroidogénicos para la síntesis de hormonas esteroideas.",
      "conceptRef": "HDL y receptor SR-B1"
    }
  },
  {
    "id": "bioq-era2-q037",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-metabolismo-aa",
    "source": "Preguntero Bioq 2 · pregunta 6 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q037",
      "question": "Cuál de las siguientes situaciones metabólicas SERÍA compatible que ocurra en un paciente que presenta una insuficiencia hepática?",
      "options": [
        "Disminución de alfa-cetoglutarato mitocondrial por desvío a la síntesis de glutamato en SNC y compromiso energético neuronal.",
        "Hiperuricemia por aumento en la fijación de amoníaco a nivel hepático.",
        "Ictericia a predominio de urobilinógeno.",
        "Hiperglucemia por mayor capacidad de beta-oxidación y actividad gluconeogénica."
      ],
      "correctIndex": 0,
      "explanation": "En la insuficiencia hepática el amoníaco se fija en el cerebro formando glutamato y glutamina a expensas de alfa-cetoglutarato, comprometiendo el ciclo de Krebs neuronal.",
      "conceptRef": "Hiperamonemia y metabolismo cerebral"
    }
  },
  {
    "id": "bioq-era2-q038",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-purinas-y-pirimidinas",
    "source": "Preguntero Bioq 2 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q038",
      "question": "Indique la opción INCORRECTA en relación con el metabolismo de nucleótidos:",
      "options": [
        "La actividad xantino oxidasa genera especies reactivas del oxígeno.",
        "El ácido úrico es el producto del catabolismo de las bases púricas.",
        "Los nucleótidos se sintetizan a partir de una base intermediaria, la hipoxantina.",
        "La síntesis de dTMP es catalizada por la timidilato sintasa, que utiliza tetrahidrofolato como cofactor."
      ],
      "correctIndex": 2,
      "explanation": "Las purinas se construyen sobre ribosa 5-fosfato hasta IMP y las pirimidinas desde carbamil fosfato y aspartato; la hipoxantina no es base intermediaria común.",
      "conceptRef": "Síntesis de novo de purinas"
    }
  },
  {
    "id": "bioq-era2-q039",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Preguntero Bioq 2 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q039",
      "question": "Indique la relación CORRECTA entre célula y función de la vía de las pentosas.",
      "options": [
        "En el hepatocito, producir NADPH que se utiliza como cofactor de la ácido graso sintetasa.",
        "En el adipocito, oxidar a la glucosa para producir NADPH necesario para la beta oxidación de ácidos grasos.",
        "En el glóbulo rojo, generar pentosas para síntesis de nucleótidos necesarios en la síntesis de ácidos nucleicos.",
        "En las células de la médula ósea, producir NADH para ser reoxidado en la cadena respiratoria y generar ATP."
      ],
      "correctIndex": 0,
      "explanation": "En el hepatocito la vía de las pentosas aporta el NADPH necesario para la síntesis de ácidos grasos y colesterol.",
      "conceptRef": "NADPH hepático y lipogénesis"
    }
  },
  {
    "id": "bioq-era2-q040",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Preguntero Bioq 2 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q040",
      "question": "Cuando aumenta el nivel de glucagón en la sangre, cuál de las siguientes actividades enzimáticas hepáticas aumenta?",
      "options": [
        "Piruvato quinasa",
        "FFK-I",
        "Glucoquinasa",
        "PEPCK"
      ],
      "correctIndex": 3,
      "explanation": "El glucagón induce la PEPCK hepática y aumenta la gluconeogénesis, mientras inhibe enzimas glucolíticas como la piruvato quinasa.",
      "conceptRef": "Inducción de PEPCK por glucagón"
    }
  },
  {
    "id": "bioq-era2-q041",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-1-1-ictericia",
    "source": "Preguntero Bioq 2 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q041",
      "question": "En relación con el análisis de orina, indique el enunciado CORRECTO:",
      "options": [
        "La densidad de la orina es un reflejo de la cantidad de solutos que contiene.",
        "El análisis del sedimento urinario permite confirmar la presencia de bilirrubina conjugada.",
        "La bacteriuria abundante siempre representa una infección urinaria.",
        "Hemoglobinuria y hematuria son sinónimos indicativos de pérdida de sangre en orina."
      ],
      "correctIndex": 0,
      "explanation": "La densidad urinaria refleja la concentración de solutos disueltos en la orina.",
      "conceptRef": "Análisis de orina y densidad"
    }
  },
  {
    "id": "bioq-era2-q042",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-vldl-idl-ldl-aterosclerose",
    "source": "Preguntero Bioq 2 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q042",
      "question": "Cuál de las siguientes afirmaciones podría justificar la hipercolesterolemia en un paciente con glucemia en ayunas de 120 mg/dl, sobrepeso de 15 kilos y antecedentes de madre diabética tipo 2?",
      "options": [
        "La hipertrigliceridemia siempre se acompaña de hipercolesterolemia.",
        "Mayor actividad de HMG-CoA liasa.",
        "Glucosilación de apo B100.",
        "Ausencia de apo CII."
      ],
      "correctIndex": 2,
      "explanation": "La glucosilación de la apo B100 en la insulinorresistencia dificulta la captación hepática de LDL y favorece la hipercolesterolemia.",
      "conceptRef": "Glucosilación de Apo B-100 y LDL"
    }
  },
  {
    "id": "bioq-era2-q043",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-11-cetogenese",
    "source": "Preguntero Bioq 2 · pregunta 25 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q043",
      "question": "Cuál de los siguientes datos de laboratorio son compatibles con cetoacidosis diabética?",
      "options": [
        "Glucemia: 350 mg/dl; pH 7,15; Na 128 mEq/l; Leucocitos 15.000/mm³; cetonemia positiva.",
        "Glucemia: 200 mg/dl; pH 7,35; Na 140 mEq/l; Leucocitos 17.000/mm³; cetonemia negativa.",
        "Glucemia: 120 mg/dl; pH 7,40; Na 135 mEq/l; Leucocitos 9.000/mm³; cetonemia positiva.",
        "Glucemia: 90 mg/dl; pH 7,2; Na 140 mEq/l; Leucocitos 3.000/mm³; cetonemia positiva."
      ],
      "correctIndex": 0,
      "explanation": "Hiperglucemia marcada, acidosis con pH bajo y cetonemia positiva son el patrón clásico de la cetoacidosis diabética.",
      "conceptRef": "Cetoacidosis diabética"
    }
  },
  {
    "id": "bioq-era2-q044",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-nucleotidos",
    "source": "Preguntero Bioq 2 · pregunta 28 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q044",
      "question": "Cuál es el fundamento bioquímico del uso de inhibidores de la dihidrofolato reductasa en el tratamiento oncológico?",
      "options": [
        "Impedir la conversión de dUMP a dTMP.",
        "Aumentar la síntesis de nucleótidos de purina.",
        "Las células con alta tasa de replicación son poco sensibles a este compuesto.",
        "Bloquear la reconversión de bases púricas en pirimidínicas."
      ],
      "correctIndex": 0,
      "explanation": "Al bloquear la dihidrofolato reductasa cae el tetrahidrofolato y se impide la síntesis de dTMP desde dUMP, frenando la replicación del ADN.",
      "conceptRef": "Dihidrofolato reductasa y dTMP"
    }
  },
  {
    "id": "bioq-era2-q045",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Preguntero Bioq 2 · pregunta 32 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q045",
      "question": "Cuál de las siguientes enzimas aumenta su actividad en ayuno?",
      "options": [
        "Piruvato quinasa",
        "Glucoquinasa",
        "PEPCK",
        "FFK-I"
      ],
      "correctIndex": 2,
      "explanation": "En ayuno el glucagón induce la PEPCK hepática para sostener la gluconeogénesis.",
      "conceptRef": "PEPCK en ayuno"
    }
  },
  {
    "id": "bioq-era2-q046",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 36 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q046",
      "question": "Cuál es la opción CORRECTA en relación con el proceso digestivo?",
      "options": [
        "La enteropeptidasa activa el pepsinógeno.",
        "La lipasa pancreática actúa sobre micelas.",
        "Las inmunoglobulinas atraviesan el enterocito mediante endocitosis.",
        "Los ácidos grasos de cadena corta requieren transporte vía quilomicrones."
      ],
      "correctIndex": 2,
      "explanation": "Las inmunoglobulinas pueden atravesar el enterocito por endocitosis y transcitosis, mecanismo importante en el neonato.",
      "conceptRef": "Absorción intestinal neonatal"
    }
  },
  {
    "id": "bioq-era2-q047",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-carbohidratos-intro",
    "source": "Preguntero Bioq 2 · pregunta 38 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q047",
      "question": "Qué se absorbe mediante transporte activo acoplado a sodio?",
      "options": [
        "Glucosa",
        "Ácidos grasos",
        "Vitaminas liposolubles",
        "Colesterol"
      ],
      "correctIndex": 0,
      "explanation": "La glucosa se absorbe por cotransporte con sodio mediante SGLT1 en el borde en cepillo del enterocito.",
      "conceptRef": "Absorción de glucosa (SGLT1)"
    }
  },
  {
    "id": "bioq-era2-q048",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 1 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q048",
      "question": "En relación con el proceso digestivo y absortivo, seleccione el enunciado INCORRECTO:",
      "options": [
        "El tripsinógeno se activa a tripsina por acción de la enteropeptidasa duodenal y la propia tripsina formada.",
        "Los AG de cadena corta y media pasan directamente a circulación sin tener que metabolizarse vía quilomicrones.",
        "La fibra es un combustible utilizado por los enterocitos durante la fase digestiva.",
        "Los neonatos expresan en la membrana de enterocitos el receptor poli-Ig que le permite la absorción directa de inmunoglobulinas en forma completa."
      ],
      "correctIndex": 2,
      "explanation": "El combustible preferido del enterocito es la glutamina; el butirato alimenta sobre todo a los colonocitos.",
      "conceptRef": "Digestión y metabolismo del enterocito"
    }
  },
  {
    "id": "bioq-era2-q049",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-10-beta-oxidacion",
    "source": "Preguntero Bioq 2 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q049",
      "question": "Indique la opción CORRECTA:",
      "options": [
        "La síntesis de glucosa en hepatocitos en ayuno requiere de la transferencia de malato desde el citosol a la mitocondria para generar oxalacetato intramitocondrial.",
        "En ayuno, la hexoquinasa muscular se trasloca al núcleo para evitar un metabolismo de la glucosa en exceso.",
        "El ciclo de Cori involucra la síntesis de lactato en el hepatocito a partir del metabolismo del piruvato de origen muscular.",
        "En el músculo esquelético en reposo, la beta-oxidación mantiene el estado energético basal."
      ],
      "correctIndex": 3,
      "explanation": "El músculo esquelético en reposo obtiene gran parte de su energía de la beta-oxidación de ácidos grasos.",
      "conceptRef": "Beta-oxidación muscular en reposo"
    }
  },
  {
    "id": "bioq-era2-q050",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-glucolise",
    "source": "Preguntero Bioq 2 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q050",
      "question": "Complete la frase con la sentencia CORRECTA: En el músculo esquelético en actividad intensa anaeróbica...",
      "options": [
        "Los GLUT-4 se encuentra inhibidos por glucagón, impidiendo el ingreso de glucosa.",
        "La lanzadera del malato deriva NADH a la mitocondria para reoxidarse generando 2,5 ATP.",
        "La glucógeno fosforilasa está fosforilada y en consecuencia no hay glucogenolisis que aporte sustrato de la vía.",
        "La PDH se encuentra inhibida, no permitiendo la descarboxilación oxidativa del piruvato."
      ],
      "correctIndex": 3,
      "explanation": "En anaerobiosis el piruvato se reduce a lactato y la PDH se inhibe por fosforilación, frenando su descarboxilación oxidativa.",
      "conceptRef": "Glucólisis anaerobia muscular"
    }
  },
  {
    "id": "bioq-era2-q051",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-07-sintesis-tag",
    "source": "Preguntero Bioq 2 · pregunta 9 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q051",
      "question": "Indique la opción CORRECTA en relación a la biosíntesis de triglicéridos (TAG):",
      "options": [
        "En los hepatocitos, en condición post-prandial los ácidos grasos provienen principalmente del reciclaje de AG libres plasmáticos.",
        "Requiere de carnitina para el ingreso de acil-CoA a la mitocondria para esterificar glicerol.",
        "El hepatocito puede almacenar directamente los TAG provenientes de los quilomicrones sin hidrólisis previa por difusión a través de la membrana.",
        "En el adipocito, el glicerol-3P proviene de la DHAP de la vía glucolítica."
      ],
      "correctIndex": 3,
      "explanation": "El adipocito carece de glicerol quinasa y obtiene el glicerol-3P desde la dihidroxiacetona fosfato de la glucólisis.",
      "conceptRef": "Síntesis de TAG en adipocito"
    }
  },
  {
    "id": "bioq-era2-q052",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-metabolismo-aa",
    "source": "Preguntero Bioq 2 · pregunta 12 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q052",
      "question": "Indique el enunciado INCORRECTO en relación con el metabolismo de aminoácidos:",
      "options": [
        "Los aminoácidos mixtos se metabolizan en el hígado durante el ayuno, dando acetil-CoA o piruvato o intermediarios del ciclo de Krebs.",
        "Un aminoácido cetogénico se metaboliza en el músculo durante el ayuno produciendo alfa-cetoglutarato que genera oxalacetato abasteciendo a la vía gluconeogénica.",
        "Los aminoácidos ramificados, Leu, Ile, Val, se metabolizan en el músculo.",
        "Un aminoácido gluconeogénico se metaboliza en el hígado durante el ayuno produciendo piruvato que se carboxila a oxalacetato."
      ],
      "correctIndex": 1,
      "explanation": "Un aminoácido cetogénico genera acetil-CoA o cuerpos cetónicos y no puede aportar carbono neto a la gluconeogénesis vía oxalacetato.",
      "conceptRef": "Aminoácidos cetogénicos vs glucogénicos"
    }
  },
  {
    "id": "bioq-era2-q053",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-lipidios-metabolismo",
    "source": "Preguntero Bioq 2 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q053",
      "question": "En relación con los alimentos incorporados a través de la dieta, indique cuál es el enunciado CORRECTO:",
      "options": [
        "Las sales biliares emulsifican los lípidos de la dieta permitiendo la acción de las lipasas, fosfolipasas y colesterol-ester-hidrolasa.",
        "Los lípidos absorbidos a nivel de los enterocitos son transportados por la albúmina desde el intestino hacia los tejidos para su posterior metabolización.",
        "Las proteínas de origen animal se pueden absorber en forma completa mientras que las de origen vegetal requieren hidrólisis previa.",
        "Los disacáridos absorbidos pasan a circulación y son importados por el hígado para ser metabolizados a sus monosacáridos constituyentes."
      ],
      "correctIndex": 0,
      "explanation": "Las sales biliares emulsionan los lípidos de la dieta y permiten la acción de lipasas, fosfolipasas y colesterol esterasa.",
      "conceptRef": "Digestión lipídica y sales biliares"
    }
  },
  {
    "id": "bioq-era2-q054",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 19 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q054",
      "question": "Indique el enunciado CORRECTO en relación a eventos metabólicos que ocurren durante el ayuno:",
      "options": [
        "El SNC realiza beta-oxidación y ciclo de Krebs para la obtención de energía.",
        "A medida que el ayuno se prolonga, los niveles de glucosa aumentan.",
        "Disminuyen los niveles de glutamina en sangre y la actividad de glutaminasa renal.",
        "Aumentan los niveles de urea producto del catabolismo de aminoácidos."
      ],
      "correctIndex": 3,
      "explanation": "En el ayuno aumenta el catabolismo de aminoácidos para gluconeogénesis y con ello la producción hepática de urea.",
      "conceptRef": "Ureagénesis en ayuno"
    }
  },
  {
    "id": "bioq-era2-q055",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 22 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q055",
      "question": "En relación con el ciclo de la urea, seleccione la opción CORRECTA:",
      "options": [
        "El primer paso ocurre en el citosol con formación de carbamoil fosfato.",
        "La arginasa convierte la arginina en ornitina y urea.",
        "El ciclo de la urea consume 2 ATP por vuelta.",
        "La urea se sintetiza en los riñones."
      ],
      "correctIndex": 1,
      "explanation": "La arginasa hepática hidroliza la arginina en ornitina y urea, cerrando el ciclo.",
      "conceptRef": "Ciclo de la urea y arginasa"
    }
  },
  {
    "id": "bioq-era2-q056",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-carbohidratos-intro",
    "source": "Preguntero Bioq 2 · pregunta 25 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q056",
      "question": "En el músculo esquelético, cuál es la principal enzima que permite la captación de glucosa dependiente de insulina?",
      "options": [
        "GLUT1.",
        "GLUT2.",
        "GLUT4.",
        "SGLT1."
      ],
      "correctIndex": 2,
      "explanation": "El GLUT4 es el transportador de glucosa que la insulina trasloca a la membrana del músculo esquelético.",
      "conceptRef": "Transportador GLUT-4"
    }
  },
  {
    "id": "bioq-era2-q057",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-glucolise",
    "source": "Preguntero Bioq 2 · pregunta 28 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q057",
      "question": "En relación con el ciclo de Krebs, seleccione la opción INCORRECTA:",
      "options": [
        "Se genera GTP por acción de la succinil-CoA sintetasa.",
        "Se libera CO₂ en dos reacciones del ciclo.",
        "El ciclo de Krebs ocurre en el citoplasma.",
        "El ciclo de Krebs proporciona equivalentes reductores a la cadena respiratoria."
      ],
      "correctIndex": 2,
      "explanation": "El ciclo de Krebs ocurre en la matriz mitocondrial, no en el citoplasma.",
      "conceptRef": "Localización del ciclo de Krebs"
    }
  },
  {
    "id": "bioq-era2-q058",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-glucolise",
    "source": "Preguntero Bioq 2 · pregunta 31 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q058",
      "question": "En relación con el transporte de electrones mitocondrial, indique la opción CORRECTA:",
      "options": [
        "La cadena respiratoria ocurre en la matriz mitocondrial.",
        "El O₂ actúa como aceptador final de electrones.",
        "El NADH genera menos ATP que el FADH₂.",
        "El complejo IV transfiere electrones a la ubiquinona."
      ],
      "correctIndex": 1,
      "explanation": "El oxígeno es el aceptor final de electrones de la cadena respiratoria y se reduce a agua en el complejo IV.",
      "conceptRef": "Cadena respiratoria mitocondrial"
    }
  },
  {
    "id": "bioq-era2-q059",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-10-beta-oxidacion",
    "source": "Preguntero Bioq 2 · pregunta 33 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q059",
      "question": "Qué compuesto inhibe la carnitina palmitoil transferasa I (CPT I)?",
      "options": [
        "Malonil-CoA.",
        "Acetil-CoA.",
        "Glucosa.",
        "NADH."
      ],
      "correctIndex": 0,
      "explanation": "El malonil-CoA inhibe la CPT I e impide la entrada de ácidos grasos a la mitocondria durante la síntesis lipídica.",
      "conceptRef": "Regulación de CPT-I por malonil-CoA"
    }
  },
  {
    "id": "bioq-era2-q060",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Preguntero Bioq 2 · pregunta 36 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q060",
      "question": "El ciclo de Cori permite:",
      "options": [
        "La formación de cuerpos cetónicos en el hígado.",
        "El transporte de lactato desde el músculo al hígado.",
        "La utilización de glucosa en el hígado durante el ejercicio.",
        "La síntesis de glucógeno en el músculo durante el ayuno."
      ],
      "correctIndex": 1,
      "explanation": "En el ciclo de Cori el lactato muscular viaja al hígado, donde se reconvierte en glucosa.",
      "conceptRef": "Ciclo de Cori"
    }
  },
  {
    "id": "bioq-era2-q061",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-11-cetogenese",
    "source": "Preguntero Bioq 2 · pregunta 40 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q061",
      "question": "Cuál de los siguientes procesos ocurre exclusivamente en el hígado?",
      "options": [
        "Glucogenólisis.",
        "Gluconeogénesis.",
        "Síntesis de cuerpos cetónicos.",
        "Captación de glucosa vía GLUT4."
      ],
      "correctIndex": 2,
      "explanation": "La síntesis de cuerpos cetónicos es exclusivamente hepática; la gluconeogénesis también ocurre en riñón e intestino.",
      "conceptRef": "Cetogénesis hepática"
    }
  },
  {
    "id": "bioq-era2-q062",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-11-cetogenese",
    "source": "Preguntero Bioq 2 · pregunta 5 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q062",
      "question": "Indique el enunciado INCORRECTO según la siguiente sentencia: El hígado produce cuerpos cetónicos durante el ayuno, porque…",
      "options": [
        "el desvío del oxalacetato a la gluconeogénesis aumenta los niveles de acetil-CoA mitocondriales.",
        "los niveles de malonil-CoA citoplasmáticos están bajos y aumenta la actividad de la CAT-1.",
        "la relación glucagón/insulina es alta y en consecuencia se incrementa la disponibilidad de ácidos grasos y la formación de acetil-CoA a través de la b oxidación.",
        "el glucagón favorece la entrada de glucosa a la vía de las pentosas, esto disminuye el oxalacetato disponible para la condensación con acetil-CoA que se desvía a la cetogénesis."
      ],
      "correctIndex": 3,
      "explanation": "En ayuno no se favorece la vía de las pentosas hepática; la cetogénesis se explica por el exceso de acetil-CoA de la beta-oxidación y la escasez de oxalacetato.",
      "conceptRef": "Regulación de la cetogénesis"
    }
  },
  {
    "id": "bioq-era2-q063",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 7 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q063",
      "question": "Indique la opción INCORRECTA en relación con el NH4+:",
      "options": [
        "es una molécula polar por eso no atraviesa la barrera hematoencefálica.",
        "se elimina como urea, sustancia hidrosoluble sintetizada en el hígado, que se excreta por la orina.",
        "se une al alfa-cetoglutamato dando glutamato lo cual sustrae intermediarios al ciclo de Krebs.",
        "se elimina como NH volátil en la orina."
      ],
      "correctIndex": 3,
      "explanation": "El amonio se elimina principalmente como urea hepática excretada por la orina, no como NH volátil.",
      "conceptRef": "Eliminación de amonio"
    }
  },
  {
    "id": "bioq-era2-q064",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-metabolismo-aa",
    "source": "Preguntero Bioq 2 · pregunta 10 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q064",
      "question": "Indique el enunciado CORRECTO sobre la acetilcolina:",
      "options": [
        "Forma parte de las hormonas tiroideas.",
        "Se une a receptores nicotínicos.",
        "Es precursor de la síntesis de GABA.",
        "Se metaboliza por MAO-COMT."
      ],
      "correctIndex": 1,
      "explanation": "La acetilcolina actúa sobre receptores nicotínicos y también muscarínicos.",
      "conceptRef": "Neurotransmisores (acetilcolina)"
    }
  },
  {
    "id": "bioq-era2-q065",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 14 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q065",
      "question": "En relación al ciclo de la urea, indique el enunciado CORRECTO:",
      "options": [
        "La glutamina es el segundo sustrato que ingresa a ciclo a través de la argininosuccinato.",
        "La arginasa es una enzima que degrada la ornitina en urea y arginina, y se encuentra en muchos tejidos.",
        "La CPS-1 utiliza dos moléculas de ATP, amonio y CO₂.",
        "El carbamil fosfato producido en citoplasma es el dador de uno de los grupos amino de la urea."
      ],
      "correctIndex": 2,
      "explanation": "La carbamoil fosfato sintetasa I usa amonio, CO2 y dos ATP en la mitocondria para iniciar el ciclo de la urea.",
      "conceptRef": "Carbamoil fosfato sintetasa I"
    }
  },
  {
    "id": "bioq-era2-q066",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Preguntero Bioq 2 · pregunta 18 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q066",
      "question": "Indique la relación CORRECTA entre célula y función de la vía de las pentosas:",
      "options": [
        "En el glóbulo rojo, oxidar a la glucosa para producir NADPH necesario para la beta-oxidación de ácidos grasos.",
        "En el hepatocito, producir NADH para ser reoxidado en la cadena respiratoria y generar ATP.",
        "En el adipocito, generar pentosas para síntesis de nucleótidos necesarios en la síntesis de ácidos nucleicos.",
        "En las células basales de la mucosa intestinal, producir ribosa 5P para la síntesis de nucleótidos."
      ],
      "correctIndex": 3,
      "explanation": "Las células intestinales en proliferación usan la vía de las pentosas para obtener ribosa 5P destinada a nucleótidos.",
      "conceptRef": "Ribosa-5P en mucosa intestinal"
    }
  },
  {
    "id": "bioq-era2-q067",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-10-beta-oxidacion",
    "source": "Preguntero Bioq 2 · pregunta 20 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q067",
      "question": "En relación con una deficiencia de CAT-1, indique el enunciado INCORRECTO:",
      "options": [
        "En los hepatocitos disminuye la capacidad gluconeogénica.",
        "El músculo esquelético en reposo presenta hipotonía por déficit energético.",
        "En ayuno, aumenta la cetogénesis para compensar la hipoglucemia.",
        "No se producen alteraciones musculares durante un ejercicio intenso anaeróbico."
      ],
      "correctIndex": 2,
      "explanation": "El déficit de CAT-1 impide la beta-oxidación hepática y reduce la cetogénesis en ayuno, con hipoglucemia hipocetósica.",
      "conceptRef": "Deficiencia de CAT-1 (CPT-I)"
    }
  },
  {
    "id": "bioq-era2-q068",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-09-integracion-carbohidratos",
    "source": "Preguntero Bioq 2 · pregunta 23 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q068",
      "question": "En relación con el metabolismo hepático elija la opción INCORRECTA:",
      "options": [
        "El catabolismo del exceso de aminoácidos de la dieta aumenta el nivel de N-acetilglutamato que estimula a la CPS-I regulando la velocidad de síntesis de urea.",
        "La inducción de PEPCK por cortisol permite disponer de fosfoenolpiruvato para la gluconeogénesis.",
        "Los niveles de fructosa 2,6 BP aumentan en ayuno por activación de la enzima FFK-II.",
        "En situación de ayuno, la actividad de GPT citoplasmática permite la transaminación de alanina que brinda sustrato gluconeogénico."
      ],
      "correctIndex": 2,
      "explanation": "En ayuno la fructosa-2,6-bisfosfato hepática disminuye, lo que frena la glucólisis y favorece la gluconeogénesis.",
      "conceptRef": "Regulación hepática de F-2,6-BP"
    }
  },
  {
    "id": "bioq-era2-q069",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 27 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q069",
      "question": "Indique el enunciado INCORRECTO en relación con mecanismos de regulación a corto y largo plazo para el mantenimiento de los niveles energéticos del individuo luego de una ingesta completa.",
      "options": [
        "Se induce la síntesis de alfa-MSH y CART hipotalámicos por estímulo de leptina.",
        "Se estimula el área lateral hipotalámica por oxitocina.",
        "Se estimulan las vías anorexígenas por represión del neuropéptido Y (NPY).",
        "Se estimulan los sistemas desacoplantes mitocondriales en músculo y tejido adiposo."
      ],
      "correctIndex": 1,
      "explanation": "El área lateral hipotalámica es orexígena y la oxitocina tiene efecto anorexígeno, por lo que ese enunciado es incorrecto.",
      "conceptRef": "Control neuroendocrino del apetito"
    }
  },
  {
    "id": "bioq-era2-q070",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Preguntero Bioq 2 · pregunta 30 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q070",
      "question": "Indique en relación con un individuo con deficiencia de glucosa 6P deshidrogenasa cuál es la opción INCORRECTA:",
      "options": [
        "Presenta aumento de bilirrubina total a predominio de indirecta.",
        "Disminuyen los niveles de glutatión reducido citosólicos.",
        "Se pierde una de las reacciones de fosforilación a nivel de sustrato comprometiendo la energía celular.",
        "Aumentan los fenómenos de lipoperoxidación de membrana."
      ],
      "correctIndex": 2,
      "explanation": "La glucosa-6-fosfato deshidrogenasa no realiza fosforilación a nivel de sustrato; su déficit reduce NADPH y glutatión reducido.",
      "conceptRef": "Déficit de G6PD y NADPH"
    }
  },
  {
    "id": "bioq-era2-q071",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-10-beta-oxidacion",
    "source": "Preguntero Bioq 2 · pregunta 32 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q071",
      "question": "Elija la opción CORRECTA según la siguiente sentencia: Un mecanismo de regulación de la beta-oxidación de ácidos grasos se refiere a…",
      "options": [
        "la estimulación por desfosforilación de la deshidrogenasa de ácidos grasos de cadena larga mitocondrial.",
        "la inducción de acetil-CoA carboxilasa por insulina vía FOXO-1.",
        "la fosforilación de la CAT-2 por AMPK.",
        "la inhibición de la CAT-1 por malonil-CoA."
      ],
      "correctIndex": 3,
      "explanation": "El malonil-CoA inhibe la CAT-1 y así regula la entrada de ácidos grasos a la mitocondria para su beta-oxidación.",
      "conceptRef": "Regulación de la β-oxidación"
    }
  },
  {
    "id": "bioq-era2-q072",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-lipidios-metabolismo",
    "source": "Preguntero Bioq 2 · pregunta 36 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q072",
      "question": "En relación con el proceso digestivo y absortivo, seleccione el enunciado CORRECTO:",
      "options": [
        "Los AG de cadena corta y media pasan directamente a circulación sin tener que metabolizarse vía quilomicrones.",
        "Los neonatos expresan en la membrana de enterocitos el receptor poli-TAG que le permite la absorción directa de TAG de la dieta.",
        "La tripsina se activa en tripsinógeno para ejercer su actividad proteasa.",
        "La fibra es un combustible utilizado por los enterocitos durante la fase digestiva."
      ],
      "correctIndex": 0,
      "explanation": "Los ácidos grasos de cadena corta y media pasan directamente a la circulación portal sin formar quilomicrones.",
      "conceptRef": "Absorción de ácidos grasos"
    }
  },
  {
    "id": "bioq-era2-q073",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 39 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q073",
      "question": "Las formas activas de las enzimas que digieren los alimentos se encuentran…:",
      "options": [
        "en las vesículas de depósito.",
        "disueltas en la fase luminal intestinal.",
        "formando complejos con proteínas de unión a enzimas.",
        "en los gránulos de zimógenos de las células exócrinas pancreáticas."
      ],
      "correctIndex": 1,
      "explanation": "Las enzimas digestivas se activan y actúan disueltas en la luz intestinal; en el páncreas se almacenan como zimógenos inactivos.",
      "conceptRef": "Enzimas digestivas luminales"
    }
  },
  {
    "id": "bioq-era2-q074",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-14-integracion-lipidica",
    "source": "Preguntero Bioq 2 · pregunta 2 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q074",
      "question": "Indique el enunciado CORRECTO en relación con el metabolismo lipídico que se corresponde a una situación de ayuno:",
      "options": [
        "Disminución en la actividad de LPL-1 asociada al endotelio vascular de tejido adiposo.",
        "Disminución de ácidos grasos libres circulantes unidos a albúmina.",
        "Aumento en el ingreso de LDL a tejidos periféricos para abastecimiento de TAG",
        "Aumento del transporte de VLDL a tejidos extrahepáticos por activación de la LCAT."
      ],
      "correctIndex": 0,
      "explanation": "En ayuno cae la insulina y disminuye la lipoproteína lipasa del tejido adiposo, mientras la lipólisis libera ácidos grasos libres unidos a albúmina.",
      "conceptRef": "Regulación de LPL en ayuno"
    }
  },
  {
    "id": "bioq-era2-q075",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-1-1-ictericia",
    "source": "Preguntero Bioq 2 · pregunta 4 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q075",
      "question": "Respecto de un individuo que presenta coloración amarillenta de piel y esclerótidas elija la opción CORRECTA:",
      "options": [
        "Presenta valores de bilirrubina total menores a 2 mg/dl.",
        "La bilirrubina no-conjugada filtra por orina dándole un color característico.",
        "En un proceso hemolítico, hay pérdida de la coloración de la materia fecal falta de estercobilinógeno.",
        "La bilirrubina es conjugada a diglucurónido de bilirrubina a nivel hepático."
      ],
      "correctIndex": 3,
      "explanation": "La ictericia aparece con bilirrubina total elevada y en el hígado la bilirrubina se conjuga con ácido glucurónico formando diglucurónido hidrosoluble.",
      "conceptRef": "Conjugación hepática de bilirrubina"
    }
  },
  {
    "id": "bioq-era2-q076",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-purinas-y-pirimidinas",
    "source": "Preguntero Bioq 2 · pregunta 8 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q076",
      "question": "Cuál es el fundamento bioquímico del uso de un fármaco inhibidor de la enzima 5-fosforribosil amidotransferasa como estrategia para el tratamiento oncológico?",
      "options": [
        "Bloquear la reconversión de bases púricas en pirimidínicas que ocurren en los tejidos neoplásicos.",
        "Impedir la conversión de dUMP a dTMP.",
        "Inhibición de la síntesis de novo de nucleótidos de purina.",
        "Aumentar la vía de recuperación de bases para evitar su desvío a la producción de ácido úrico."
      ],
      "correctIndex": 2,
      "explanation": "La 5-fosforribosil amidotransferasa cataliza el primer paso comprometido de la síntesis de novo de purinas, necesaria para la proliferación tumoral.",
      "conceptRef": "PRPP amidotransferasa y purinas"
    }
  },
  {
    "id": "bioq-era2-q077",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-sintese-secrecion-insulina",
    "source": "Preguntero Bioq 2 · pregunta 11 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q077",
      "question": "De acuerdo con los siguientes datos de una PTOG, indique el enunciado INCORRECTO 0 min: 119 mg/dl 60 min: 250 mg/dl 120 min: 130 mg/dl",
      "options": [
        "El valor a la hora es indicativo de intolerancia a la glucosa.",
        "El valor de la glucemia basal es indicativo de realizar la PTOG.",
        "La PTOG se puede realizar en individuos normoglucémicos obesos.",
        "La prueba es normal cuando a las 2 horas los valores de glucemia son menores a 140 mg/dl"
      ],
      "correctIndex": 0,
      "explanation": "La intolerancia a la glucosa se define por el valor a las 2 horas entre 140 y 199 mg/dl, y aquí es 130 mg/dl, por lo que la prueba es normal.",
      "conceptRef": "Interpretación de la PTOG"
    }
  },
  {
    "id": "bioq-era2-q078",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-12-cetolise",
    "source": "Preguntero Bioq 2 · pregunta 15 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q078",
      "question": "Indique el enunciado INCORRECTO en relación a eventos metabólicos que ocurren durante el ayuno",
      "options": [
        "El SNC realiza beta-oxidación y ciclo de Krebs para la obtención de energia.",
        "Aumentan los niveles de glutamina en sangre y la actividad de glutaminasa renal.",
        "Aumentan los niveles de urea producto del catabolismo de aminoácidos.",
        "A medida que el ayuno se prolonga, los niveles de cuerpos cetónicos aumentan."
      ],
      "correctIndex": 0,
      "explanation": "El sistema nervioso central no realiza beta-oxidación significativa de ácidos grasos; usa glucosa y, en ayuno prolongado, cuerpos cetónicos.",
      "conceptRef": "Combustibles del SNC en ayuno"
    }
  },
  {
    "id": "bioq-era2-q079",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-08-pentosas-fru-gal",
    "source": "Preguntero Bioq 2 · pregunta 17 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q079",
      "question": "Indique la relación CORRECTA entre célula y función de la vía de las pentosas.",
      "options": [
        "En neutrófilos, generar pentosas para síntesis de nucleótidos necesarios en la síntesis de ácidos nucleicos.",
        "En las células de la médula ósea, producir NADH para ser reoxidado en la cadena respiratoria y generar ATP.",
        "En el hepatocito, oxidar a la glucosa para producir NADPH necesario para la beta- oxidación de ácidos grasos.",
        "En la glándula mamaria en lactancia, producir NADPH que se utiliza como cofactor de la ácido graso sintetasa."
      ],
      "correctIndex": 3,
      "explanation": "En la glándula mamaria en lactancia la vía de las pentosas produce NADPH para la síntesis de ácidos grasos de la leche.",
      "conceptRef": "Vía de las pentosas en lactancia"
    }
  },
  {
    "id": "bioq-era2-q080",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-02-ciclo-alanina",
    "source": "Preguntero Bioq 2 · pregunta 22 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q080",
      "question": "Indique la opción CORRECTA con respecto al ciclo de la alanina:",
      "options": [
        "La alanina se sintetiza en el músculo por la alanina sintetasa que utiliza amonio derivado de la desaminación oxidativa del glutamato.",
        "La alanina liberada desde el hígado es captada por el músculo, que realiza gluconeogénesis.",
        "El músculo esquelético elimina urea por medio de la alanina, que la transporta hacia el hígado para su eliminación.",
        "Permite el uso de la cadena carbonada de la alanina como sustrato gluconeogénico a nivel hepático."
      ],
      "correctIndex": 3,
      "explanation": "La alanina muscular llega al hígado y su esqueleto carbonado, vía piruvato, se usa como sustrato gluconeogénico.",
      "conceptRef": "Ciclo glucosa-alanina"
    }
  },
  {
    "id": "bioq-era2-q081",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-1-1-ictericia",
    "source": "Preguntero Bioq 2 · pregunta 25 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q081",
      "question": "Indique el enunciado CORRECTO en relación con un análisis de orina completo:",
      "options": [
        "El análisis del sedimento urinario permite confirmar la presencia de bilirrubina directa.",
        "La proteinuria puede ser fisiológica hasta 2 g/día.",
        "La presencia de bacterias en orina puede ser consecuencia de contaminación de la muestra.",
        "La densidad de la orina establece la relación entre la cantidad de iones que contiene y la creatinina que filtra."
      ],
      "correctIndex": 2,
      "explanation": "La presencia de bacterias en orina puede deberse a contaminación de la muestra durante la recolección.",
      "conceptRef": "Examen de orina completo"
    }
  },
  {
    "id": "bioq-era2-q082",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-sindrome-metabolica",
    "source": "Preguntero Bioq 2 · pregunta 28 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q082",
      "question": "En relación con los siguientes resultados de laboratorio, elija la opción INCORRECTA: colesterol total: 270 mg/dl, triglicéridos: 350 mg/dl, HDL-25 mg/dl, LDL: 190 mg/dl.",
      "options": [
        "Los niveles de HDL son un indicador de riesgo aterogénico.",
        "Los valores de colesterol total indican intolerancia a la sobrecarga de lípidos.",
        "Los valores de LDL indican el equilibrio entre su síntesis, la utilización por tejidos extrahepáticos y el reciclaje hepático.",
        "Los valores de TAG elevados pueden ser consecuencia de una menor capacidad de eliminar remanentes de lipoproteínas de la sangre."
      ],
      "correctIndex": 1,
      "explanation": "El colesterol total elevado indica dislipidemia y riesgo aterogénico, no intolerancia a una sobrecarga de lípidos.",
      "conceptRef": "Interpretación del perfil lipídico"
    }
  },
  {
    "id": "bioq-era2-q083",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Preguntero Bioq 2 · pregunta 30 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q083",
      "question": "Indique la opción CORRECTA:",
      "options": [
        "La síntesis de glucosa en hepatocitos en ayuno implica la transferencia de malato desde la mitocondria hacia el citosol para proveer de NADH e intermediarios gluconeogénicos.",
        "En el músculo esquelético en reposo, la glucólisis se encuentra activada por la baja relación ATP/ADP y el aumento en los niveles de F2,6 BP.",
        "El ciclo de Cori involucra la síntesis de lactato en el hepatocito en ayuno a partir de la piruvato producto de la glucólisis durante la contracción muscular.",
        "Bajo estímulo adrenérgico, aumenta la glucemia producto de la glucogenólisis muscular"
      ],
      "correctIndex": 0,
      "explanation": "En ayuno el malato sale de la mitocondria al citosol y aporta NADH e intermediarios para la gluconeogénesis hepática.",
      "conceptRef": "Lanzadera de malato en gluconeogénesis"
    }
  },
  {
    "id": "bioq-era2-q084",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-metabolismo-aa",
    "source": "Preguntero Bioq 2 · pregunta 35 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q084",
      "question": "En relación con el metabolismo de la glutamina, indique la opción INCORRECTA:",
      "options": [
        "Se sintetiza a partir de glutamato por acción de la glutamina sintetasa.",
        "Se utiliza como cofactor de la enzima timidilato sintetasa para la síntesis de dTMP.",
        "Puede ser combustible celular por su desaminación a glutamato y posterior desaminación oxidativa a alfa-cetoglutarato.",
        "Es sustrato de la carbamil fosfato sintetasa II."
      ],
      "correctIndex": 1,
      "explanation": "La glutamina no es cofactor de la timidilato sintasa; esa enzima usa tetrahidrofolato para sintetizar dTMP.",
      "conceptRef": "Metabolismo de la glutamina"
    }
  },
  {
    "id": "bioq-era2-q085",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-07-glucogenolisis",
    "source": "Preguntero Bioq 2 · pregunta 38 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q085",
      "question": "Cuál de las siguientes opciones en relación con el metabolismo del glucógeno muscular es CORRECTA?",
      "options": [
        "La glucogenogénesis se realiza cuando los niveles de insulina aumentan en post- ingesta y hay actividad de contracción aeróbica.",
        "La glucógeno fosforilasa se activa por aumento de AMP.",
        "La glucógeno sintetasa se activa por acción de la glucógeno sintetasa quinasa (GSK-3)",
        "La glucogenólisis se activa durante el ayuno vía glucagón por fosforilación sobre la enzima clave."
      ],
      "correctIndex": 1,
      "explanation": "El AMP activa alostéricamente a la glucógeno fosforilasa muscular cuando cae la carga energética.",
      "conceptRef": "Regulación de glucógeno fosforilasa"
    }
  },
  {
    "id": "bioq-era2-q086",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-nutricion",
    "source": "Preguntero Bioq 2 · pregunta 45 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q086",
      "question": "En relación con los alimentos incorporados a través de la dieta, indique cuál es el enunciado INCORRECTO: La secreción de gastrina por las células parietales de la mucosa gástrica es esencial para la digestión de proteínas por pepsina.",
      "options": [
        "La glucosa, la galactosa y los aminoácidos se absorben a través de mecanismos de transporte acoplados a sodio.",
        "Los disacáridos como la lactosa y la sacarosa son absorbidos, pasan a circulación y son importados por el hígado para su metabolización.",
        "Los ácidos grasos de cadena larga absorbidos a nivel de los enterocitos son reesterificados y los TAG transportados por los quilomicrones desde el intestino hacia los tejidos para su posterior metabolización."
      ],
      "correctIndex": 1,
      "explanation": "Los disacáridos no se absorben intactos; se hidrolizan en el borde en cepillo y se absorben como monosacáridos.",
      "conceptRef": "Digestión y absorción de disacáridos"
    }
  },
  {
    "id": "bioq-era2-q087",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-carbohidratos-intro",
    "source": "Preguntero Bioq 2 · pregunta 59 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q087",
      "question": "Elija la opción CORRECTA en relación con el metabolismo de glúcidos:",
      "options": [
        "La lanzadera del glicerol 3P permite el transporte de glicerol 3P del citosol a la mitocondria para su posterior oxidación en ciclo de Krebs con producción de 1,5 ATP.",
        "La expresión de GLUT-1 garantiza el transporte de glucosa aun en situaciones de hipoglucemia.",
        "La síntesis de fructosa 6P catalizada por la hexoquinasa a nivel de hepatocitos garantiza el metabolismo de la fructosa en condición post-prandial.",
        "Un aumento en la relación ATP/ADP en la célula beta pancreática activa canales de K+ sensibles a ATP restringiendo la secreción de insulina."
      ],
      "correctIndex": 1,
      "explanation": "GLUT-1 es de alta afinidad y garantiza el transporte de glucosa a tejidos como cerebro y eritrocitos aun con glucemia baja.",
      "conceptRef": "Transportador GLUT-1"
    }
  },
  {
    "id": "bioq-era2-q088",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-glucolise",
    "source": "Preguntero Bioq 2 · pregunta 65 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q088",
      "question": "La enzima fosfofructokinasa II (FFK-II) en presencia de insulina en el hígado: (señale el enunciado CORRECTO)",
      "options": [
        "se encuentra desfosforilada con actividad quinasa y en consecuencia produce fructosa-2,6-bisfosfato que inhibe la gluconeogénesis",
        "se encuentra desfosforilada con actividad fosfatasa y en consecuencia degrada fructosa-2,6-bisfosfato estimulando la glucólisis.",
        "se encuentra desfosforilada y aumenta citosólicos de fructosa-2,6-bisfosfato que estimulan la glucogenogénesis.",
        "genera fructosa-2,6-bisfosfato que estimula la glucólisis el encontrarse fosforilada y con actividad quinasa."
      ],
      "correctIndex": 0,
      "explanation": "Con insulina la FFK-II hepática se desfosforila, predomina su actividad quinasa y aumenta la fructosa-2,6-bisfosfato, que activa la glucólisis e inhibe la gluconeogénesis.",
      "conceptRef": "Regulación de FFK-II hepática"
    }
  },
  {
    "id": "bioq-era2-q089",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-06-gluconeogenesis",
    "source": "Preguntero Bioq 2 · pregunta 68 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q089",
      "question": "Indique el enunciado CORRECTO:",
      "options": [
        "El glucagón estimula la glucogenolisis muscular durante el ejercicio anaeróbico por fosforilación de la glucógeno fosforilasa vía PKA.",
        "El ciclo de Cori involucra la síntesis de glucosa en el músculo esquelético en reposo.",
        "El efecto anti-gluconeogénico de la insulina está relacionado con el control del gen PEPCK por FoxO-1.",
        "La síntesis de glucosa en hepatocitos en ayuno implica la transferencia de malato desde el citosol a la mitocondria para proveer de NADH e intermediarios gluconeogénicos."
      ],
      "correctIndex": 2,
      "explanation": "La insulina excluye a FoxO-1 del núcleo y reprime el gen de la PEPCK, ejerciendo su efecto antigluconeogénico.",
      "conceptRef": "Control génico de PEPCK (FoxO-1)"
    }
  },
  {
    "id": "bioq-era2-q090",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-carbohidratos-intro",
    "source": "Preguntero Bioq 2 · pregunta 71 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q090",
      "question": "La expresión de GLUT-1 en tejidos con alto requerimiento de glucosa garantiza el transporte de glucosa aun en situaciones de hipoglucemia.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "GLUT-1 tiene alta afinidad por la glucosa, con Km baja, por lo que capta glucosa incluso con glucemias bajas en tejidos como cerebro y eritrocitos.",
      "conceptRef": "Afinidad de GLUT-1"
    }
  },
  {
    "id": "bioq-era2-q091",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-07-sintesis-tag",
    "source": "Preguntero Bioq 2 · pregunta 73 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q091",
      "question": "La síntesis de TAG en el adipocito post-prandial ocurre porque la inducción de LPL-1 permite el metabolismo de los quilomicrones que transportan los lípidos de la ingesta.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "En el postprandial la insulina induce la lipoproteína lipasa adiposa, que hidroliza los TAG de quilomicrones y aporta ácidos grasos para reesterificarlos como TAG en el adipocito.",
      "conceptRef": "LPL-1 y síntesis adiposa de TAG"
    }
  },
  {
    "id": "bioq-era2-q092",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-vldl-idl-ldl-aterosclerose",
    "source": "Preguntero Bioq 2 · pregunta 77 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q092",
      "question": "Indique cuál de las siguientes proposiciones referidas a las LDL es la CORRECTA",
      "options": [
        "Se sintetizan en hígado y enterocito y son captadas por receptores para Apo B48, en los tejidos que necesitan colesterol.",
        "Intercambia colesterol con las HDL. dando origen a las IDL. Interaccionan con la LPL-1 sanguínea para hidrolizar sus triacilgliceroles.",
        "Se forman a nivel sanguíneo a partir de las VLDL que se transforman en IDL y luego en LDL."
      ],
      "correctIndex": 2,
      "explanation": "Las LDL se forman en plasma por lipólisis progresiva de VLDL a IDL y luego a LDL, ricas en colesterol y con apo B-100.",
      "conceptRef": "Origen plasmático de LDL"
    }
  },
  {
    "id": "bioq-era2-q093",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-05-hdl",
    "source": "Preguntero Bioq 2 · pregunta 80 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q093",
      "question": "Las HDL-2 se metabolizan en hígado a través de receptores SR-B1 que transfieren colesterol desde la lipoproteína al hepatocito regenerando HDL-3.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "El receptor SR-B1 hepático capta selectivamente ésteres de colesterol de HDL-2 y la partícula remanente vuelve a circular como HDL-3.",
      "conceptRef": "Metabolismo hepático de HDL-2 (SR-B1)"
    }
  },
  {
    "id": "bioq-era2-q094",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-12-cetolise",
    "source": "Preguntero Bioq 2 · pregunta 84 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q094",
      "question": "Indique el enunciado INCORRECTO:",
      "options": [
        "La disminución de malonil-CoA citosólico libera el ingreso de acil-CoA a la mitocondria para la cetogénesis hepática.",
        "El desvío de oxalacetato a malato mitocondrial en el hepatocito es determinante para la síntesis de cuerpos cetónicos en situaciones de ayuno",
        "Los cuerpos cetónicos constituyen una vía alternativa de obtención de energía y precursores de la gluconeogénesis en situaciones de hipoglucemia.",
        "La cetolisis a nivel del sistema nervioso central provee de acetil-CoA que puede ser oxidado a través del ciclo de Krebs."
      ],
      "correctIndex": 2,
      "explanation": "Los cuerpos cetónicos son combustible alternativo, pero no pueden convertirse netamente en glucosa ni son precursores gluconeogénicos.",
      "conceptRef": "Cetólisis y gluconeogénesis"
    }
  },
  {
    "id": "bioq-era2-q095",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-01-metabolismo-aa",
    "source": "Preguntero Bioq 2 · pregunta 86 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q095",
      "question": "El aminoácido isoleucina es nutricionalmente esencial porque:",
      "options": [
        "Es utilizado para la síntesis de glucosa y cuerpos cetónicos en el hígado.",
        "No existe vía metabólica que aporte el alfa-cetoácido correspondiente.",
        "El organismo no posee la enzima para su transaminación.",
        "Los aminoácidos son la única fuente de nitrógeno metabolizable."
      ],
      "correctIndex": 1,
      "explanation": "La isoleucina es esencial porque el organismo no puede sintetizar su esqueleto carbonado ni su alfa-cetoácido correspondiente.",
      "conceptRef": "Aminoácidos esenciales"
    }
  },
  {
    "id": "bioq-era2-q096",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-ciclo-da-urea",
    "source": "Preguntero Bioq 2 · pregunta 89 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q096",
      "question": "En relación al ciclo de la urea, indique el enunciado CORRECTO:",
      "options": [
        "La glutamina es el segundo sustrato que ingresa a ciclo a través de la argininosuccinato.",
        "La carbamil fosfato sintetasa utiliza dos moléculas de ATP, amonio y CO2.",
        "El carbamil fosfato producido en citoplasma es el dador de uno de los grupos amino de la urea.",
        "La arginasa es una enzima que degrada la ornitina en urea y arginina, y se encuentra en muchos tejidos."
      ],
      "correctIndex": 1,
      "explanation": "La carbamil fosfato sintetasa I mitocondrial forma carbamil fosfato desde amonio y CO2 consumiendo dos moléculas de ATP.",
      "conceptRef": "Carbamoil fosfato sintetasa I"
    }
  },
  {
    "id": "bioq-era2-q097",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-purinas-y-pirimidinas",
    "source": "Preguntero Bioq 2 · pregunta 92 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q097",
      "question": "Una inhibición en la xantina deshidrogenasa puede conducir a una hiperuricemia secundaria.",
      "options": [
        "Falso",
        "Verdadero"
      ],
      "correctIndex": 0,
      "explanation": "Inhibir la xantina oxidasa, como hace el alopurinol, disminuye la producción de ácido úrico y trata la hiperuricemia.",
      "conceptRef": "Xantina oxidasa y ácido úrico"
    }
  },
  {
    "id": "bioq-era2-q098",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-purinas-y-pirimidinas",
    "source": "Preguntero Bioq 2 · pregunta 96 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q098",
      "question": "Cuál de las siguientes afirmaciones sobre la síntesis de purinas es verdadera, pero NO lo es sobre la síntesis de pirimidinas",
      "options": [
        "Los fragmentos de un átomo de carbono pueden ser donados por el tetrahidrofolato",
        "La glutamina es donador de nitrógeno.",
        "El carbamil-P dona un grupo carbamilo.",
        "Utiliza glicina."
      ],
      "correctIndex": 3,
      "explanation": "La glicina se incorpora completa al anillo purínico en la síntesis de novo, algo que no ocurre en la síntesis del anillo pirimidínico.",
      "conceptRef": "Síntesis de novo de purinas"
    }
  },
  {
    "id": "bioq-era2-q099",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-03-nucleotidos",
    "source": "Preguntero Bioq 2 · pregunta 98 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q099",
      "question": "Un aumento en la actividad de la AMP deaminasa provoca un aumento en la concentración de amonio.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "La AMP deaminasa convierte AMP en IMP liberando amonio, por lo que su mayor actividad aumenta la producción de amonio.",
      "conceptRef": "AMP deaminasa y amonio"
    }
  },
  {
    "id": "bioq-era2-q100",
    "kind": "mc",
    "subjectId": "bioquimica",
    "era": "ERA 2",
    "topicId": "bioq-04-purinas-y-pirimidinas",
    "source": "Preguntero Bioq 2 · pregunta 102 de la carpeta Choices",
    "data": {
      "id": "bioq-era2-q100",
      "question": "AMP y GMP actúan como moduladores negativos de la fosforribosilamido transferasa manteniendo de esta manera, la síntesis de novo de nucleótidos de purinas inhibida.",
      "options": [
        "Verdadero",
        "Falso"
      ],
      "correctIndex": 0,
      "explanation": "AMP y GMP inhiben por retroalimentación la glutamina-PRPP amidotransferasa, frenando la síntesis de novo de nucleótidos purínicos.",
      "conceptRef": "Regulación de síntesis de purinas"
    }
  }
];

export const BIOQUIMICA_FACULTY_QUESTIONS: FacultyQuestion[] = [
  ...BIOQUIMICA_ERA1_QUESTIONS,
  ...BIOQUIMICA_ERA2_QUESTIONS,
];
