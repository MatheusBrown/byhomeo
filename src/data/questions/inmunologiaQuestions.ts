import type { FacultyQuestion } from './facultyBank';

export const INMUNOLOGIA_PARTE1_QUESTIONS: FacultyQuestion[] = [
  {
    id: 'inm-p1-q001',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-aspectos-generales',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q001',
      question: 'Respecto a la inmunidad activa, marque la opción INCORRECTA:',
      options: [
        'Hay participación del sistema inmune del huésped.',
        'Corresponde a una inmunidad a corto plazo.',
        'Deja memoria inmunológica.',
      ],
      correctIndex: 1,
      explanation:
        'La inmunidad activa involucra al sistema inmune del huésped, genera memoria inmunológica y confiere protección duradera (a largo plazo); la inmunidad a corto plazo es característica de la inmunidad pasiva.',
      conceptRef: 'Inmunidad activa y pasiva',
    },
  },
  {
    id: 'inm-p1-q002',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-innata-1',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q002',
      question: 'En relación a los neutrófilos:',
      options: [
        'Expresan E-selectina.',
        'Presentan una vida media, como neutrófilos circulantes, de aproximadamente una semana.',
        'Su producción en médula ósea disminuye en el transcurso de infecciones bacterianas.',
        'Presentan los genes de inmunoglobulinas en su configuración germinal.',
      ],
      correctIndex: 3,
      explanation:
        'Solo los linfocitos B reordenan los genes de inmunoglobulinas; los neutrófilos (células mieloides) los conservan en configuración germinal. Además, la E-selectina es endotelial, su vida media circulante es de horas y su producción medular aumenta en infecciones bacterianas.',
      conceptRef: 'Neutrófilos e inmunidad innata',
    },
  },
  {
    id: 'inm-p1-q003',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-innata-2',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q003',
      question: 'En relación a las células NK:',
      options: [
        'Las células NK de sangre periférica que presentan alto CD16 y bajo CD56 expresan altos niveles de CCR7.',
        'Las moléculas de clase I y clase II del CMH pueden actuar como ligandos inhibitorios de las células NK.',
        'Al activarse, las células NK producen altos tenores de interferón-γ.',
        'Un mismo receptor KIR puede mediar una señal inhibitoria o estimulatoria sobre las células NK dependiendo de la particular molécula del CMH que reconozca.',
      ],
      correctIndex: 2,
      explanation:
        'Las células NK activadas son una fuente temprana y abundante de IFN-γ, que activa macrófagos y favorece el perfil Th1. Sus ligandos inhibitorios son solo moléculas CMH-I y los KIR inhibidores o activadores son moléculas distintas.',
      conceptRef: 'Células NK',
    },
  },
  {
    id: 'inm-p1-q004',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-innata-1',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q004',
      question: 'En relación a las células dendríticas convencionales o mieloides:',
      options: [
        'Al madurar, en respuesta a la activación de sus receptores Toll, sufren los siguientes cambios: disminuyen su expresión de E-cadherina, incrementan la expresión de CCR7, disminuyen su capacidad endocítica, disminuyen su capacidad de procesar antígenos e incrementan la expresión de las moléculas HLA DP, DQ, DR, CD80 y CD86.',
        'Ingresan al área paracortical de los ganglios linfáticos a través de las HEV (vénulas de endotelio alto).',
        'Al madurar en respuesta a los receptores Toll, incrementan su expresión de E-cadherina y su capacidad endocítica mientras reducen la expresión de CCR7, CD80 y CD86.',
        'Migran desde la sangre periférica directamente hacia la médula ósea para presentar antígenos a los linfocitos B inmaduros.',
      ],
      correctIndex: 0,
      explanation:
        'Tras activarse vía TLR, la célula dendrítica madura reduce la endocitosis y la adhesión tisular (E-cadherina), aumenta CCR7 para migrar por linfáticos aferentes al ganglio y eleva CMH-II y coestimuladores (CD80/CD86) para activar linfocitos T.',
      conceptRef: 'Maduración de células dendríticas',
    },
  },
  {
    id: 'inm-p1-q005',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q005',
      question: '¿Cuál es la consecuencia a nivel periférico de una deficiencia de CD3?',
      options: [
        'Presentación antigénica defectuosa en ganglios linfáticos y activación de LT autorreactivos.',
        'Disminución en la población de LT maduros, afectando el desarrollo en los órganos linfoides primarios.',
        'Defectos en la activación de macrófagos a través de sus RRP con la posterior deficiencia en la respuesta innata.',
        'Aumento en la capacidad de hipermutación somática para compensar la ausencia de IgG, IgA e IgE.',
      ],
      correctIndex: 1,
      explanation:
        'El complejo CD3 es indispensable para la expresión superficial y la señalización del pre-TCR y del TCR durante la maduración tímica; su deficiencia provoca linfopenia T severa en periferia.',
      conceptRef: 'Inmunodeficiencias combinadas y complejo CD3',
    },
  },
  {
    id: 'inm-p1-q006',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q006',
      question:
        'Las inmunodeficiencias debidas a un déficit de factores del complemento (C1 a C9) pueden traer como consecuencia. Elija la opción CORRECTA:',
      options: [
        'Producir un síndrome de hiper-IgM por estimulación permanente a los LB1 y BZM.',
        'Una alteración en la diferenciación de los linfocitos TH en un perfil TH1 que favorece la eliminación del patógeno.',
        'Una deficiente activación del complemento, favoreciendo la infección por bacterias capsuladas.',
        'Una disminución en la adhesión laxa de los neutrófilos al endotelio, debido a que las moléculas del complemento son responsables de la estimulación de selectinas.',
      ],
      correctIndex: 2,
      explanation:
        'El complemento es esencial para la opsonización (C3b) y la lisis osmótica (MAC, C5b-C9) de bacterias capsuladas como Neisseria y Streptococcus pneumoniae; su déficit predispone a infecciones recurrentes por estos patógenos.',
      conceptRef: 'Deficiencias del sistema del complemento',
    },
  },
  {
    id: 'inm-p1-q007',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-inflamacion',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q007',
      question:
        'En relación con las interacciones yuxtacrinas celulares que participan en la respuesta inmune, indique el enunciado CORRECTO:',
      options: [
        'La expresión constitutiva en el endotelio vascular de ICAM-1 en estado de alta afinidad permite mantener una población residente estable de neutrófilos tisulares.',
        'La activación del endotelio vascular induce la expresión de E-selectina y permite el reclutamiento de leucocitos a través de PSGL-1.',
        'La unión de PDL-1 a PD-1 presente en LT activados induce un estado de sobre activación que puede conducir a una respuesta autoinmune.',
        'Las interacciones entre LFA-1/ICAM-1 y CD80-86/CD28 entre una célula presentadora de Ag y LT producen señales necesarias para generar un estado anérgico de las células.',
      ],
      correctIndex: 1,
      explanation:
        'Las citocinas proinflamatorias (IL-1, TNF-α) activan el endotelio e inducen la expresión de E-selectina, que interactúa con ligandos sialilados como PSGL-1 en los leucocitos iniciando el rodamiento y reclutamiento.',
      conceptRef: 'Extravasación leucocitaria y selectinas',
    },
  },
  {
    id: 'inm-p1-q008',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-innata-1',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q008',
      question: 'Indique la opción CORRECTA:',
      options: [
        'Los R tipo Toll se expresan en membrana plasmática o son solubles y reconocen PAMP presentes en la superficie de los microorganismos.',
        'El procesamiento y presentación de un PAMP activa la respuesta adaptativa de linfocitos.',
        'La activación del inflamasoma requiere de la activación de receptores de la familia NOD tanto por PAMP como por patrones moleculares asociados a daño (DAMP).',
        'Los parásitos helmintos no presentan PAMP, por lo cual no inducen una respuesta innata a nivel de la mucosa intestinal.',
      ],
      correctIndex: 2,
      explanation:
        'El inflamasoma se ensambla a partir de receptores citosólicos de la familia NLR (tipo NOD, como NLRP3) que detectan tanto PAMP como DAMP, activando caspasa-1 para madurar IL-1β e IL-18.',
      conceptRef: 'Receptores NLR e inflamasoma',
    },
  },
  {
    id: 'inm-p1-q009',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-cmh',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q009',
      question: 'En relación con el procesamiento antigénico por vía exógena, indique el enunciado INCORRECTO:',
      options: [
        'Conduce a la generación de péptidos antigénicos que activarán a LT CD4.',
        'En ausencia de procesos infecciosos, las moléculas del CMH de clase II de las CPA se cargarán con péptidos originados de la degradación de proteínas propias.',
        'Requiere la presencia de proteasas lisosomales.',
        'Mientras permanece en el retículo endoplásmico, las moléculas de CMH-II están uniendo un péptido (CLIP) para evitar que se unan epítopes procesados por la vía endógena.',
      ],
      correctIndex: 3,
      explanation:
        'En el retículo endoplásmico el surco del CMH-II es bloqueado por la cadena invariante completa (Ii); el fragmento CLIP recién se genera después por degradación proteolítica de la cadena invariante en el compartimento endosomal/MIIC.',
      conceptRef: 'Procesamiento antigénico vía CMH-II',
    },
  },
  {
    id: 'inm-p1-q010',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-cmh',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q010',
      question: 'Indique la opción CORRECTA:',
      options: [
        'Se entiende por polimorfismo la capacidad de un individuo de expresar múltiples alelos para cada uno de sus genes clásicos del CMH.',
        'Tanto los hepatocitos como los macrófagos pueden expresar hasta 6 moléculas diferentes correspondientes a moléculas clásicas del CMH de clase I.',
        'Cada molécula del CMH de clase I clásica es capaz de reconocer un único péptido.',
        'La enorme variabilidad que muestran las moléculas del CMH de clase I se genera durante la ontogenia.',
      ],
      correctIndex: 1,
      explanation:
        'Todas las células nucleadas (incluidos hepatocitos y macrófagos) expresan de manera codominante los alelos paterno y materno de HLA-A, HLA-B y HLA-C, sumando hasta 6 moléculas clásicas distintas de CMH de clase I.',
      conceptRef: 'Expresión codominante del CMH-I',
    },
  },
  {
    id: 'inm-p1-q011',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tolerancia-autoinmunidad',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q011',
      question:
        'Indicar la opción CORRECTA con respecto a la inducción de tolerancia de los LT necesaria para una perfecta autotolerancia del sistema inmune:',
      options: [
        'La activación de las proteínas proapoptóticas se da por un reconocimiento de Ags en ausencia de adecuados niveles de IL-2.',
        'Las CPA inmaduras presentan Ags propios con altos niveles de CD80/86 y son responsables de la inducción de anergia.',
        'Los LT reguladores secuestran IL-10 evitando su acción estimuladora sobre linfocitos autorreactivos.',
        'Los LT reguladores naturales se generan por reconocimiento de Ags propios durante la selección negativa en el timo.',
        'Los LT anérgicos se generan durante el proceso de maduración de los linfocitos en el timo y presentan una vida media corta en sangre periférica.',
      ],
      correctIndex: 3,
      explanation:
        'Durante la selección negativa tímica, los timocitos CD4+ que reconocen péptidos propios con afinidad intermedia-alta pueden diferenciarse en linfocitos T reguladores naturales (FoxP3+ CD25+), clave para la tolerancia central y periférica.',
      conceptRef: 'Tolerancia central T y LTreg naturales',
    },
  },
  {
    id: 'inm-p1-q012',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tolerancia-autoinmunidad',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q012',
      question: 'Indique el enunciado CORRECTO sobre los LT reguladores:',
      options: [
        'La presencia de CTLA-4 en su membrana garantiza el reclutamiento a ganglios y mucosas.',
        'Los LTreg naturales son específicos de Ag de patógenos y su función es la de suprimir la respuesta inmune que pudiera causar un LT reactivo.',
        'Los LTreg inducidos se encuentran en estado latente a nivel tisular y se activan cuando interactúan con los LB activados.',
        'Una de las estrategias de supresión del LTreg es el secuestro de la IL-2 mediante su CD25, inhibiendo la proliferación de los LT autorreactivos.',
      ],
      correctIndex: 3,
      explanation:
        'Los LTreg expresan constitutivamente altos niveles de CD25 (cadena α del receptor de alta afinidad de IL-2), lo que les permite consumir IL-2 del microambiente y privar a los LT autorreactivos de su señal proliferativa.',
      conceptRef: 'Mecanismos supresores de los LTreg',
    },
  },
  {
    id: 'inm-p1-q013',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q013',
      question:
        'El reordenamiento génico que se produce en los LB durante su maduración. Indicar la opción INCORRECTA:',
      options: [
        'Es responsable de la gran diversidad que presentan los BCR del LB.',
        'Permite obtener gran diversidad en el reconocimiento de Ag porque genera diferentes regiones variables en el BCR.',
        'Es un proceso disparado por el Ag que combina distintos genes.',
        'Ocurre en los LB en etapa pro-B y pre-B.',
        'Se produce por un proceso al azar donde se seleccionan fragmentos génicos.',
      ],
      correctIndex: 2,
      explanation:
        'La recombinación somática V(D)J ocurre en médula ósea en estadios pro-B y pre-B de manera aleatoria e independiente de la presencia de antígeno.',
      conceptRef: 'Recombinación V(D)J en ontogenia B',
    },
  },
  {
    id: 'inm-p1-q014',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q014',
      question: 'En relación con el proceso ontogénico de los LB, indique el enunciado CORRECTO:',
      options: [
        'La recombinación VDJ de la cadena pesada requiere del estímulo antigénico para inducir la expresión de los genes RAG.',
        'La señalización vía BAFF regula la sobrevida de los estadios T1, T2, para su diferenciación en LBfol a nivel de los órganos linfoides secundarios.',
        'Luego de la recombinación VJ de la cadena liviana se recombinan los genes VDJ de la cadena pesada para conformar un BCR con identidad IgM.',
        'Los LB inmaduros que no reconocen epítopes polivalentes pueden inducir la edición del receptor para reconfigurar por nueva recombinación un receptor que reconozca con afinidad adecuada.',
      ],
      correctIndex: 1,
      explanation:
        'Los linfocitos B transicionales (T1 y T2) que llegan al bazo dependen de la señal de supervivencia mediada por BAFF para completar su maduración hacia linfocitos B foliculares maduros (LBfol).',
      conceptRef: 'Maduración periférica B y señalización BAFF',
    },
  },
  {
    id: 'inm-p1-q015',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q015',
      question:
        'Juan de 38 años tiene síntomas gripales fuertes debido a que ha tomado contacto por primera vez con el virus de tipo H1N1 responsable de sus síntomas. Indicar qué es lo que NO esperaría encontrar con respecto a la respuesta inmune en esta situación:',
      options: [
        'Las células infectadas por el virus lo reconocen por receptores de tipo RIG-1 y eso estimula la producción de interferones de tipo I.',
        'Los interferones de tipo I tienen un efecto autocrino activando ARNasas que degradan el ARN viral impidiendo su replicación dentro de la célula.',
        'Las células dendríticas plasmocitoides son reclutadas hacia el tejido infectado y aumentan la producción de interferones de tipo I.',
        'Los NK reconocen a las células infectadas por sus receptores Fc-gamma y las destruyen por citotoxicidad mediada por Ac.',
        'En los órganos linfoides secundarios las células presentadoras de Ag (CPA) presentan péptidos víricos por CMH-II y promueven la diferenciación hacia Th1.',
      ],
      correctIndex: 3,
      explanation:
        'Al tratarse de un primer contacto (primoinfección aguda), todavía no existen anticuerpos IgG específicos preformados contra el virus H1N1 para mediar CCDA por células NK vía FcγR.',
      conceptRef: 'Respuesta innata y primaria antiviral',
    },
  },
  {
    id: 'inm-p1-q016',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-antigeno-anticuerpos-ctq',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q016',
      question:
        'Carlos es virólogo y ha sido reclutado en Zaire para trabajar durante 6 semanas como voluntario frente a la aparición de una enfermedad hemorrágica grave. El microorganismo del que se sospecha es el virus Ébola. A pesar de que Carlos ha recibido todas las inmunizaciones adecuadas, no se dispone de una vacuna que proteja contra el Ébola. Por lo tanto, Carlos lleva ropa protectora y además se le administra una inyección de mezclas de Ac de personas que se han recuperado de la enfermedad. ¿De qué isotipo son las mezclas de Ac que deberían proteger a Carlos durante su estancia en Zaire?',
      options: ['IgE', 'IgD', 'IgG', 'IgA', 'IgM'],
      correctIndex: 2,
      explanation:
        'La inmunización pasiva con suero de convalecientes o inmunoglobulinas hiperinmunes se basa principalmente en IgG, por su alta afinidad neutralizante, distribución sistémica y vida media prolongada (~21 días).',
      conceptRef: 'Isotipos de inmunoglobulinas e inmunidad pasiva',
    },
  },
  {
    id: 'inm-p1-q017',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q017',
      question: 'Indique la opción INCORRECTA en relación con una respuesta inmune frente a virus:',
      options: [
        'La citotoxicidad dependiente de Ac mediada por células NK contra células infectadas por virus es activada por Ac que reconocen epítopes de proteínas virales presentes en la superficie de la célula infectada.',
        'Los ácidos nucleicos virales son reconocidos, principalmente, por los TLR 3, 7, 8 y también por los receptores RIG.',
        'Los interferones de tipo I incrementan la expresión de moléculas del CMH de clase I, favoreciendo de este modo la activación de LTCD8.',
        'Los TH1 activados presentes en el tejido infectado mantienen niveles sostenidos de IFN-alfa promoviendo un ambiente antiviral.',
      ],
      correctIndex: 3,
      explanation:
        'Los linfocitos Th1 activados secretan IFN-γ (interferón de tipo II), no IFN-α; los interferones de tipo I (IFN-α/β) son producidos principalmente por células dendríticas plasmocitoides y células infectadas.',
      conceptRef: 'Interferones tipo I y tipo II en infecciones virales',
    },
  },
  {
    id: 'inm-p1-q018',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q018',
      question: 'Uno de los siguientes mecanismos antivirales NO se relaciona con la actividad de los IFN alfa y beta:',
      options: [
        'Disminución en la expresión de CMH-I para evitar la sobreexpresión de epítopes.',
        'Activación de PKR para inhibición de la síntesis proteica.',
        'Inducción de la enzima oligoadenilato sintetasa que conduce a la activación de RNasaL.',
        'Aumento en la expresión de MIC-A en la membrana plasmática para activación de células NK.',
      ],
      correctIndex: 0,
      explanation:
        'Los interferones tipo I (IFN-α y IFN-β) aumentan —no disminuyen— la expresión de CMH de clase I para potenciar el reconocimiento y la lisis de células infectadas por LT CD8+.',
      conceptRef: 'Estado antiviral inducido por IFN-α/β',
    },
  },
  {
    id: 'inm-p1-q019',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-inflamacion',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q019',
      question:
        'La inmunidad innata de un paciente que sufre una infección bacteriana va a liberar citoquinas pro-inflamatorias que colaboran con la formación del foco inflamatorio. Indicar la opción CORRECTA con respecto de las mismas:',
      options: [
        'La IL-1 e IL-6 actúan a nivel hipotalámico aumentando la síntesis de prostaglandinas que provocan fiebre.',
        'La IL-1 e IL-6 pueden estimular al hepatocito para producir pentraxinas como la PCR y el amiloide sérico P.',
        'El TNF-alfa provoca la quimiotaxis de los neutrófilos.',
        'La IL-1 aumenta la afinidad de las selectinas por sus ligandos.',
      ],
      correctIndex: 0,
      explanation:
        'IL-1, IL-6 y TNF-α actúan como pirógenos endógenos sobre el hipotálamo induciendo la síntesis de PGE2, lo que eleva el punto de ajuste termorregulador y produce fiebre.',
      conceptRef: 'Citoquinas proinflamatorias y fiebre',
    },
  },
  {
    id: 'inm-p1-q020',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-bacteria',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q020',
      question:
        'En relación con el proceso inflamatorio desencadenado por la infección con una bacteria extracelular, elija la opción CORRECTA:',
      options: [
        'Se incrementa la expresión de CMH-I e integrinas en el endotelio vascular que permiten el rodamiento y extravasación de neutrófilos.',
        'El reconocimiento de PAMP por los macrófagos induce la expresión y secreción de IL-1 y TNF-α.',
        'Aumenta el reclutamiento de NK por IFN-alfa y beta liberadas por las células dendríticas plasmocitoides ante el patógeno.',
        'La activación de mastocitos provoca la secreción de C3 y C5 para activar las cascadas del complemento.',
      ],
      correctIndex: 1,
      explanation:
        'Ante bacterias extracelulares, los macrófagos tisulares reconocen PAMP mediante sus RRP (como TLR) y secretan citocinas proinflamatorias clave como IL-1 y TNF-α para iniciar la inflamación.',
      conceptRef: 'Respuesta innata frente a bacterias extracelulares',
    },
  },
  {
    id: 'inm-p1-q021',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-inflamacion',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q021',
      question:
        'En relación a la extravasación de los neutrófilos conducente a su reclutamiento en el foco infeccioso bacteriano:',
      options: [
        'La quimiocina IL-8 interactúa con glicosaminoglicanos (GAG) expresados en la cara luminal del endotelio plano.',
        'La molécula ICAM-1 establece interacciones homofílicas.',
        'La quimiocina IL-8, al interactuar con el endotelio, incrementa la afinidad de las integrinas endoteliales por las moléculas ICAM-1 e ICAM-2 expresadas por el neutrófilo.',
        'El fenómeno de rolling involucra la participación de integrinas expresadas por el neutrófilo.',
      ],
      correctIndex: 2,
      explanation:
        'En la cascada de extravasación, la señal de quimiocinas como IL-8 (CXCL8) promueve el cambio conformacional de alta afinidad en las integrinas (LFA-1/Mac-1 en el neutrófilo) que se unen a ICAM-1/ICAM-2 endoteliales para lograr la adherencia firme.',
      conceptRef: 'Cascada de extravasación leucocitaria',
    },
  },
  {
    id: 'inm-p1-q022',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q022',
      question:
        'La Toxoplasmosis es una infección parasitaria producida por Toxoplasma gondii. Para el diagnóstico de esta enfermedad puede utilizarse una técnica de ELISA que posee pocillos que se encuentran sensibilizados con Ag de T. gondii; a estos pocillos se le agrega el suero del paciente diluido y se revela usando una anti-IgG humana monoclonal conjugada con peroxidasa, H2O2 y un cromógeno. Elija la opción correcta:',
      options: [
        'Es una ELISA indirecta para la detección de IgG específica contra T. gondii.',
        'Detecta Ags de T. gondii unidos a la policubeta.',
        'Detecta tanto IgG como IgM específicas contra el parásito.',
        'Es una ELISA tipo sándwich para detectar los Ag de T. gondii circulantes.',
      ],
      correctIndex: 0,
      explanation:
        'Cuando el antígeno está fijado a la placa y se incuba con el suero del paciente para luego revelar con un anticuerpo secundario anti-IgG humana conjugado a enzima, se trata de un ELISA indirecto específico de IgG.',
      conceptRef: 'ELISA indirecto',
    },
  },
  {
    id: 'inm-p1-q023',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-helmintos',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q023',
      question:
        'Indique entre las siguientes opciones cuál es la función del LT en la respuesta frente a parásitos intestinales:',
      options: [
        'Los LTCD4+ secretan TNF-alfa y estimulan a los eosinófilos a degranular lisozima que actúa sobre la mucosa intestinal.',
        'La interacción LTHfol-LB promueve el switch isotípico del LB hacia plasmocitos productores de IgE.',
        'Los LTCD8+ se activan mediante la IL-2 promoviendo su clonación y diferenciación a un perfil de tipo TH2 liberador de IL-4 promotora de switch isotípico en el LB.',
        'Las CPA interactúan con los LTCD4 promoviendo su diferenciación hacia un perfil TH2 colaborador con los LTCD8 responsables de la respuesta efectora.',
      ],
      correctIndex: 1,
      explanation:
        'En la inmunidad antihelmíntica, la colaboración T-B en el centro germinal mediada por LTh foliculares productores de IL-4 induce el cambio de isotipo hacia IgE, esencial para activar mastocitos y eosinófilos.',
      conceptRef: 'Respuesta Th2 e IgE frente a helmintos',
    },
  },
  {
    id: 'inm-p1-q024',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q024',
      question: 'Durante la hipersensibilidad de tipo I se puede observar. Indicar la opción INCORRECTA:',
      options: [
        'Activación de LTH2 que a través de la IL-4 favorecen la formación de IgE ante el ingreso de los alérgenos ambientales en individuos atópicos.',
        'Activación de LB productores de IgE.',
        'Sensibilización de mastocitos por unión de IgE a través de sus porciones Fab a los receptores de membrana.',
        'Activación de los mastocitos por unión del alérgeno a las IgE ante el reingreso del alérgeno.',
        'Liberación de sustancias preformadas responsables de los efectos inmediatos de la respuesta de hipersensibilidad.',
      ],
      correctIndex: 2,
      explanation:
        'Los mastocitos se sensibilizan uniendo la IgE mediante su porción Fc al receptor de alta afinidad FcεRI, dejando libres las porciones Fab para reconocer al alérgeno en exposiciones posteriores.',
      conceptRef: 'Hipersensibilidad tipo I y sensibilización de mastocitos',
    },
  },
  {
    id: 'inm-p1-q025',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q025',
      question:
        'Un paciente concurre a la guardia por presentar disnea y cansancio crónico. Se lo observa pálido y al realizarle los estudios de análisis clínicos se observa una anemia normocítica normocrómica y una prueba de Coombs directa positiva. ¿Cuál de los siguientes mecanismos puede ser el responsable de la anemia que tiene el paciente?',
      options: [
        'Hipersensibilidad de tipo I',
        'Hipersensibilidad de tipo II',
        'Hipersensibilidad de tipo III',
        'Hipersensibilidad de tipo IV',
      ],
      correctIndex: 1,
      explanation:
        'La prueba de Coombs directa positiva demuestra anticuerpos (o complemento) unidos directamente a antígenos de la superficie eritrocitaria, mecanismo clásico de anemia hemolítica autoinmune por hipersensibilidad de tipo II.',
      conceptRef: 'Hipersensibilidad tipo II y prueba de Coombs',
    },
  },
  {
    id: 'inm-p1-q026',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q026',
      question: '¿Cuál de las siguientes situaciones NO ocurre en una reacción alérgica clásica?',
      options: [
        'El alérgeno es procesado por una célula de Langerhans y presentado a los mastocitos.',
        'El alérgeno es reconocido por moléculas de IgE unidas a la membrana de mastocitos.',
        'El alérgeno promueve la diferenciación de LT CD4 secretores de IL-4.',
        'El alérgeno es reconocido por una célula presentadora de Ag que lo presenta por CMH-II.',
        'La activación de los mastocitos genera una respuesta inmediata y otra tardía.',
      ],
      correctIndex: 0,
      explanation:
        'Las CPA (como las células dendríticas) presentan péptidos del alérgeno por CMH-II a linfocitos T CD4+, no a los mastocitos; los mastocitos se activan directamente por entrecruzamiento del alérgeno sobre las IgE unidas a FcεRI.',
      conceptRef: 'Fisiopatología de la reacción alérgica',
    },
  },
  {
    id: 'inm-p1-q027',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q027',
      question:
        'Indique entre las siguientes opciones aquella que corresponda al mecanismo de hipersensibilidad relacionada con el asma:',
      options: [
        'Se estimula la producción de IgG que opsoniza al alérgeno e incrementa el clearance de inmunocomplejos.',
        'Se forman complejos inmunes circulantes con IgM que se depositan en la membrana basal alveolar.',
        'La participación de los macrófagos genera granulomas que desencadenan la broncoconstricción por acción de citoquinas pro-inflamatorias.',
        'El daño en el epitelio pulmonar se debe a la participación de LTCD8 reactivos contra los alérgenos.',
      ],
      correctIndex: 2,
      explanation:
        'Según el gabarito oficial de este choice, la opción marcada es la C (activación inflamatoria con participación de macrófagos y citoquinas proinflamatorias; en la práctica clínica el asma alérgica es una hipersensibilidad tipo I mediada por IgE, mastocitos y eosinófilos).',
      conceptRef: 'Hipersensibilidad en el asma',
    },
  },
  {
    id: 'inm-p1-q028',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tolerancia-autoinmunidad',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q028',
      question:
        'Indique la opción INCORRECTA en relación con eventos de ruptura de la tolerancia inmunológica y asociación a fenómenos autoinmunes:',
      options: [
        'El daño celular en tejidos inmunoprivilegiados libera Ag secuestrados que activan LTreg.',
        'La presencia de proteínas de patógenos que unen el TCR y moléculas del CMH independiente de presentación de epítopes.',
        'La activación de LT autorreactivos frente a epítopes de Ag de patógenos miméticos con proteínas de las células del hospedador.',
        'El reconocimiento de epítopes virales por neutrófilos, presentados por células dendríticas tolerogénicas.',
      ],
      correctIndex: 3,
      explanation:
        'Los neutrófilos no reconocen epítopes virales presentados por células dendríticas tolerogénicas ni desencadenan así ruptura de la tolerancia; los mecanismos clásicos incluyen mimetismo molecular, superantígenos y liberación de antígenos secuestrados.',
      conceptRef: 'Ruptura de la tolerancia inmunológica',
    },
  },
  {
    id: 'inm-p1-q029',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q029',
      question:
        'Juan de 22 años va a ser sometido a un trasplante renal. Indicar la opción CORRECTA con respecto a la respuesta inmune que se puede generar durante dicho procedimiento:',
      options: [
        'El reconocimiento directo de aloantígenos se da por CPA del receptor que procesa las alo-CMH presentes en el injerto.',
        'El reconocimiento indirecto del aloantígeno se logra por CPA del injerto que interactúan con linfocitos del receptor.',
        'La presentación directa o indirecta de los aloantígenos puede provocar un rechazo agudo del injerto.',
        'La presentación directa o indirecta de los aloantígenos es responsable del rechazo hiperagudo.',
        'Los LTCD8+ del receptor solo pueden activarse cuando el reconocimiento de los aloantígenos se realiza por vía indirecta.',
      ],
      correctIndex: 2,
      explanation:
        'El rechazo agudo está mediado por linfocitos T (y anticuerpos de novo) activados frente a aloantígenos tanto por vía directa (CPA del donante) como por vía indirecta (CPA del receptor).',
      conceptRef: 'Alorreconocimiento y rechazo agudo',
    },
  },
  {
    id: 'inm-p1-q030',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q030',
      question: 'Teniendo en cuenta un fenómeno de rechazo hiperagudo a un aloinjerto, indique la opción CORRECTA:',
      options: [
        'El daño al parénquima observado está generado por citoquinas pro-inflamatorias liberadas por el LTH1.',
        'El rechazo se produce por unión de Ac específicos contra Alo-Ag presentes en el endotelio de los vasos del injerto.',
        'La activación de LT Alo-reactivos luego de este trasplante es debido al Alo-HLA + Alo-Ag que tienen similitud estructural con el HLA propio + Ag propio.',
        'Los Ac anti-HLA del donante son los causantes del daño vascular durante el rechazo por activación del complemento.',
      ],
      correctIndex: 1,
      explanation:
        'El rechazo hiperagudo ocurre minutos a horas tras la reperfusión por anticuerpos preformados del receptor dirigidos contra aloantígenos (ABO o HLA) del endotelio vascular del injerto, activando complemento y trombosis.',
      conceptRef: 'Rechazo hiperagudo',
    },
  },
  {
    id: 'inm-p1-q031',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-aspectos-generales',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q031',
      question: 'Las vacunas a gérmenes vivos atenuados se caracterizan por:',
      options: [
        'No se las puede administrar a inmunosuprimidos y embarazadas.',
        'No se pueden aplicar a alérgicos al huevo.',
        'Siempre se administran por vía oral.',
      ],
      correctIndex: 0,
      explanation:
        'Por contener microorganismos con capacidad replicativa residual, las vacunas vivas atenuadas están contraindicadas en pacientes inmunocomprometidos y embarazadas por riesgo de infección diseminada o fetal.',
      conceptRef: 'Vacunas vivas atenuadas',
    },
  },
  {
    id: 'inm-p1-q032',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-aspectos-generales',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q032',
      question:
        'Acude a consulta un hombre de 70 años refiriendo que hace una hora se ha pinchado de forma accidental en el parque con una aguja conectada a una jeringa abandonada con restos de sangre. El paciente no ha padecido Hepatitis B ni ha recibido vacunación. ¿Cómo debe proceder?',
      options: [
        'Administrar una dosis de gammaglobulina frente a VHB y una dosis de vacuna.',
        'Administrar una dosis de gammaglobulina frente a VHB y vacunación completa.',
        'Administrar una dosis de gammaglobulina frente a VHB y realizar antisepsia de la zona.',
        'Realizar antisepsia de la zona y vacunación completa.',
      ],
      correctIndex: 0,
      explanation:
        'En un individuo no vacunado expuesto recientemente a sangre de riesgo para VHB, la profilaxis postexposición inmediata combina inmunización pasiva (gammaglobulina hiperinmune anti-VHB) junto con la primera dosis de la vacuna anti-VHB en sitios distintos.',
      conceptRef: 'Profilaxis postexposición (inmunización activa-pasiva)',
    },
  },
  {
    id: 'inm-p1-q033',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-aspectos-generales',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q033',
      question:
        'La vacuna contra el HPV se elabora a partir de la proteína principal de la cápside (L1) obtenida a partir de técnicas de ADN recombinante, de los tipos antigénicos 16 y 18 del VPH para la vacuna bivalente y los tipos 6, 11, 16 y 18 para la cuadrivalente. Teniendo en cuenta estas características, ¿cómo clasificaría esta vacuna?',
      options: [
        'Combinada a germen inactivado.',
        'Monovalente recombinante.',
        'Polivalente recombinante.',
        'Polivalente a germen inactivado.',
      ],
      correctIndex: 2,
      explanation:
        'Al incluir varios serotipos del mismo agente (polivalente) producidos mediante ingeniería de ADN recombinante (proteína L1 en partículas similares a virus), se clasifica como polivalente recombinante.',
      conceptRef: 'Clasificación de vacunas',
    },
  },
  {
    id: 'inm-p1-q034',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-aspectos-generales',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q034',
      question: 'En relación con las vacunas, indique lo CORRECTO:',
      options: [
        'La vacunación con un patógeno vivo atenuado genera una respuesta inmune humoral pero no celular debido a la atenuación del patógeno.',
        'La vacuna MMR (sarampión, paperas y rubéola) constituida por virus atenuados es de elección para la protección en pacientes inmunocomprometidos dada su alta eficacia en la generación de una respuesta inmune protectora.',
        'La vacunación con DPT acelular (difteria, pertussis, tétanos), constituida por toxoides tetánicos y diftéricos purificados y 3 Ag purificados de Bordetella pertussis, solo debe ser administrada a individuos inmunocompetentes.',
        'La inmunización con un Ag purificado a partir de un patógeno genera una respuesta específica solo hacia ese Ag.',
      ],
      correctIndex: 2,
      explanation:
        'Según el gabarito del examen se selecciona la opción C (en la práctica, la DPT acelular es una vacuna combinada de toxoides y subunidades purificadas no vivas; las vivas como MMR son las que están contraindicadas en inmunocomprometidos).',
      conceptRef: 'Tipos de vacunas y seguridad',
    },
  },
  {
    id: 'inm-p1-q035',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tolerancia-autoinmunidad',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q035',
      question: 'Indique la opción CORRECTA en relación con la Autoinmunidad:',
      options: [
        'Son patologías organoespecíficas causadas por el exceso en la actividad de los linfocitos Th3, Tr1 y CD8 reguladores.',
        'Se pueden liberar autoantígenos secuestrados en lugares inmunológicamente privilegiados que generan autoinmunidad.',
        'Son enfermedades cuya predisposición genética está ligada a los genes HLA no clásicos.',
        'La mayoría de las enfermedades autoinmunes presentan daño por Hipersensibilidad de tipo I.',
        'En el Lupus el mecanismo de daño es por Hipersensibilidad de tipo III.',
      ],
      correctIndex: 4,
      explanation:
        'El lupus eritematoso sistémico (LES) es el prototipo de enfermedad autoinmune sistémica cuyo daño tisular (nefritis, vasculitis, artritis) está mediado principalmente por depósito de inmunocomplejos (hipersensibilidad tipo III).',
      conceptRef: 'Autoinmunidad y LES',
    },
  },
  {
    id: 'inm-p1-q036',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q036',
      question:
        'Respecto a las técnicas inmunológicas, ¿cuál de las siguientes elegiría para iniciar un algoritmo diagnóstico para VIH en un paciente adulto?',
      options: ['ELISA de 4° generación', 'Western blot.', 'Carga viral', 'Antigenemia P24'],
      correctIndex: 0,
      explanation:
        'El tamizaje inicial en adultos se realiza con ELISA de 4ª generación, que detecta simultáneamente anticuerpos anti-VIH-1/2 y el antígeno p24, reduciendo el período ventana con muy alta sensibilidad.',
      conceptRef: 'Algoritmo diagnóstico de VIH',
    },
  },
  {
    id: 'inm-p1-q037',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q037',
      question:
        'Un joven de 19 años, que estaba comiendo langostinos en un restaurante chino, acude rápidamente al servicio de emergencias donde usted trabaja, acompañado de su hermana, porque mientras estaba comiendo comenzó a sentirse muy mal. El paciente está pálido, frío, sudoroso y la tensión arterial es baja. Usted detecta sibilancias a lo largo de los campos pulmonares y el aporte de aire es escaso. La hermana afirma que esto no le había sucedido nunca y que no hay antecedentes familiares parecidos. La razón más probable de esta reacción es:',
      options: [
        'Reacción de hipersensibilidad retardada por algo que ingirió antes',
        'Reacción alérgica aguda',
        'Lupus eritematoso sistémico',
        'Ansiedad',
      ],
      correctIndex: 1,
      explanation:
        'La aparición brusca de hipotensión, broncoespasmo (sibilancias) y signos de hipoperfusión durante la ingesta de mariscos corresponde a una reacción alérgica aguda sistémica (hipersensibilidad tipo I / anafilaxia).',
      conceptRef: 'Reacción alérgica aguda y anafilaxia',
    },
  },
  {
    id: 'inm-p1-q038',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q038',
      question:
        'Una mujer de 25 años con antecedentes de alergia a la penicilina que su médico desconoce recibe una inyección de penicilina para tratar su sífilis. A los pocos minutos la mujer presenta una urticaria diseminada, taquicardia e hipotensión debido a que ha experimentado:',
      options: [
        'Una reacción de anafilaxia',
        'Citotoxicidad mediada por Ac.',
        'Enfermedad del suero',
        'Asma',
        'Una anergia.',
      ],
      correctIndex: 0,
      explanation:
        'La reexposición parenteral a penicilina en una paciente sensibilizada desencadena desgranulación masiva de mastocitos y basófilos mediada por IgE, provocando anafilaxia (urticaria, taquicardia e hipotensión).',
      conceptRef: 'Anafilaxia (hipersensibilidad tipo I)',
    },
  },
  {
    id: 'inm-p1-q039',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q039',
      question:
        'El fármaco AZT se utiliza para el tratamiento de pacientes con VIH; este tiene como blanco la enzima transcriptasa inversa, por lo que actúa evitando que:',
      options: [
        'Se corten las poliproteínas virales para dar lugar a las distintas proteínas individuales.',
        'Aumenten los niveles de interferones.',
        'Se traduzcan proteínas virales.',
        'El virus transforme su ARN en ADNc para ser integrado.',
        'Ingresen los viriones a las células blanco.',
      ],
      correctIndex: 3,
      explanation:
        'La zidovudina (AZT) es un inhibidor nucleosídico de la transcriptasa inversa del VIH, bloqueando la retrotranscripción del ARN viral en ADN complementario (ADNc) previo a su integración genómica.',
      conceptRef: 'Ciclo del VIH y terapia antirretroviral',
    },
  },
  {
    id: 'inm-p1-q040',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q040',
      question:
        '¿Cuál de los siguientes enunciados NO relaciona el uso adecuado de una técnica según el objetivo a cumplir?',
      options: [
        'Citometría de flujo para determinar porcentajes de LB CD19+ para el diagnóstico de agammaglobulinemia de Bruton (Deficiencia de BTK).',
        'Inmunofluorescencia directa para la detección de RSV (virus sincicial respiratorio) en células de muestras de lavado nasal para diagnóstico de bronquiolitis.',
        'ELISA para la detección de Ag p24 de VIH para diagnóstico de VIH en un recién nacido.',
        'Detección de Ac específicos anti-SARS-CoV-2 por RT-PCR para el diagnóstico de COVID-19.',
      ],
      correctIndex: 3,
      explanation:
        'La RT-PCR amplifica y detecta material genético (ARN viral), no anticuerpos; los anticuerpos específicos se determinan mediante técnicas serológicas como ELISA o quimioluminiscencia.',
      conceptRef: 'Selección de técnicas inmunológicas y moleculares',
    },
  },
  {
    id: 'inm-p1-q041',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q041',
      question:
        'La prueba de Mantoux (Tuberculina o PPD) se emplea para saber si un individuo fue infectado o vacunado contra Mycobacterium tuberculosis. Para esto, el Ag es inyectado a nivel dérmico. La prueba dará resultados positivos cuando se evidencia la lesión en el sitio de inyección debida a que… Indique lo CORRECTO:',
      options: [
        'Se reclutan eosinófilos y basófilos que se degranulan provocando una reacción inflamatoria local.',
        'El antígeno ingresa en la piel, es captado por las células de Langerhans y presentado a los LT en el ganglio linfático regional generando LTCD8+ efectores en el lugar de inyección.',
        'Se reclutan LT de memoria específicos y fagocitos responsables de una lesión visible en el sitio de inyección a las 48-72 h.',
        'El antígeno inyectado forma complejos inmunes circulantes con las IgG que se depositan en los capilares sanguíneos de la dermis.',
      ],
      correctIndex: 2,
      explanation:
        'La prueba de Mantoux es un ejemplo clásico de hipersensibilidad retardada (tipo IV): linfocitos T CD4+ Th1 de memoria reconocen el antígeno y reclutan macrófagos/fagocitos, generando induración a las 48–72 horas.',
      conceptRef: 'Hipersensibilidad tipo IV (prueba de Mantoux)',
    },
  },
  {
    id: 'inm-p1-q042',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-t',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q042',
      question: 'Indique lo CORRECTO en relación con los TCR alfa/beta:',
      options: [
        'El TCR está compuesto por una subunidad alfa común a todos los LT y una única subunidad beta específica a cada uno.',
        'El TCR de un LT puede reconocer todas las moléculas de histocompatibilidad.',
        'La subunidad beta del TCR es producto del reordenamiento de los segmentos VDJ que se combinan con una región constante.',
        'La variabilidad del TCR le permite reconocer tanto antígenos solubles como expuestos en la superficie celular.',
      ],
      correctIndex: 2,
      explanation:
        'La cadena β del TCR se ensambla por recombinación somática de segmentos V, D y J unidos a la región constante Cβ (mientras que la cadena α reordena solo segmentos V y J).',
      conceptRef: 'Estructura y recombinación del TCR',
    },
  },
  {
    id: 'inm-p1-q043',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-cmh',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q043',
      question:
        '¿Cuál de los siguientes eventos NO se vería afectado ante una disminución o déficit de genes HLA-DP, DQ y DR?',
      options: [
        'La diferenciación de LT DP a SP, CD4+ o CD8+ durante el desarrollo tímico.',
        'La presentación de Ag por el LB, macrófagos y células dendríticas a LT, provocando una ineficiente respuesta adaptativa.',
        'El proceso de selección positiva en el timo, donde se evalúa la funcionalidad del TCR del LT.',
        'La producción de IgM específicas contra Ag lipídicos y polisacarídicos por parte de los LB1 y BZM.',
      ],
      correctIndex: 3,
      explanation:
        'HLA-DP, DQ y DR son moléculas del CMH de clase II. Los linfocitos B1 y B de zona marginal responden a antígenos T-independientes (lípidos y polisacáridos) produciendo IgM sin requerir presentación por CMH-II ni ayuda T.',
      conceptRef: 'CMH de clase II y respuestas T-independientes',
    },
  },
  {
    id: 'inm-p1-q044',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q044',
      question: 'En relación a los siguientes enunciados, indique la opción CORRECTA:',
      options: [
        'Los plasmocitos de vida media corta pueden ser generados a partir de células B1, células B2 y BZM.',
        'Una célula B2 particular puede expresar diferentes receptores antigénicos que difieran en su especificidad.',
        'Los nichos en la médula ósea, capaces de albergar plasmoblastos/plasmocitos, no suelen ser ocupados en su totalidad.',
        'La célula B2 naive no expresa moléculas del CMH de clase II.',
      ],
      correctIndex: 2,
      explanation:
        'Los plasmocitos de vida media larga migran a nichos de supervivencia en la médula ósea (sostenidos por CXCL12 y APRIL/IL-6) que mantienen capacidad para alojar nuevos plasmoblastos generados en sucesivas respuestas inmunes.',
      conceptRef: 'Plasmocitos y nichos medulares',
    },
  },
  {
    id: 'inm-p1-q045',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q045',
      question:
        '¿Cuál de los siguientes mecanismos efectores de la respuesta inmunitaria se verá afectado cuando se produce una disminución en los LTCD4+ como consecuencia de una infección por VIH?',
      options: [
        'La diferenciación de LTHCD4+ virgen a LTHCD4+ efector.',
        'La activación de células NK.',
        'El reclutamiento de neutrófilos.',
        'La expresión de moléculas de adhesión en el endotelio vascular.',
      ],
      correctIndex: 0,
      explanation:
        'La depleción progresiva de linfocitos T CD4+ por el VIH compromete directamente la disponibilidad y diferenciación de linfocitos T cooperadores vírgenes hacia perfiles efectores.',
      conceptRef: 'Inmunopatogenia del VIH',
    },
  },
  {
    id: 'inm-p1-q046',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q046',
      question: 'En relación con la acción de las células NK frente a la infección viral, indique la opción CORRECTA:',
      options: [
        'Proliferan en respuesta al antígeno de superficie del virus.',
        'Secretan IFN-alfa cuando están activadas.',
        'Inducen la apoptosis en células infectadas con virus que disminuyen la expresión de CMH-I.',
        'Fagocitan las células apoptóticas infectadas.',
      ],
      correctIndex: 2,
      explanation:
        'Cuando un virus reduce la expresión de CMH-I para evadir a los LT CD8+, se pierde la señal inhibidora sobre los receptores KIR de las NK, que se activan e inducen apoptosis mediante perforinas y granzimas.',
      conceptRef: 'Células NK en infecciones virales',
    },
  },
  {
    id: 'inm-p1-q047',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q047',
      question: 'En relación con la función de los linfocitos, indique el enunciado CORRECTO:',
      options: [
        'En el ganglio, los LBfol reconocen al antígeno viral a través del BCR, lo endocitan y lo presentan a través del CMH-I.',
        'Los LTHfol activados inducen la expresión de IL-21 por células dendríticas del centro germinal.',
        'Durante una infección viral, en el centro germinal se produce la diferenciación a plasmocitos productores de IgE y LB de memoria.',
        'La interacción célula dendrítica folicular-LB que se produce en el centro germinal permite la selección de clones de centrocitos que expresan receptores con mayor afinidad al Ag específico.',
      ],
      correctIndex: 3,
      explanation:
        'En la zona clara del centro germinal, las células dendríticas foliculares (FDC) retienen antígeno nativo y permiten seleccionar los centrocitos con BCR mutados de mayor afinidad (maduración de la afinidad).',
      conceptRef: 'Centro germinal y maduración de afinidad',
    },
  },
  {
    id: 'inm-p1-q048',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q048',
      question:
        'Según diferentes estrategias de plataformas para generar vacunas, indique el enunciado INCORRECTO en relación con una vacuna posible contra VIH:',
      options: [
        'La inmunización con una proteína recombinante derivada de VIH garantizaría una respuesta inmune dominante en LTCD8.',
        'Una vacuna constituida por ARNm que codifica para una proteína antigénica del VIH permitiría generar una respuesta humoral específica.',
        'La vacunación con un vector viral que porta el gen de un antígeno de VIH generaría una respuesta inmune humoral y celular debido a que mimetiza el proceso de una infección viral natural sin enfermedad.',
        'La vacunación por vía nasal con un purificado de proteínas antigénicas de VIH generaría una respuesta específica de mucosas y sistémica.',
      ],
      correctIndex: 0,
      explanation:
        'Las vacunas de proteínas recombinantes exógenas se procesan principalmente por vía endosomal (CMH-II), induciendo respuesta humoral y de LT CD4+, pero no garantizan una respuesta citotóxica dominante de LT CD8+.',
      conceptRef: 'Plataformas vacunales y presentación antigénica',
    },
  },
  {
    id: 'inm-p1-q049',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q049',
      question:
        'Para valorar el depósito de C4d, se empleó un método de IF. Indique entre las siguientes sustancias aquella que NO SE UTILIZA en la técnica empleada:',
      options: [
        'Ac Anti C4d marcados con fluoresceína.',
        'Buffer de lavado para evitar falsos positivos.',
        'Impronta con cortes de la biopsia fijada en formol.',
        'Suero del paciente con Ac anti C4d.',
      ],
      correctIndex: 3,
      explanation:
        'La inmunofluorescencia directa para detectar depósito tisular de C4d emplea un anticuerpo comercial anti-C4d marcado con fluorocromo sobre el corte de biopsia; no se utiliza suero del paciente.',
      conceptRef: 'Inmunofluorescencia directa y depósito de C4d',
    },
  },
  {
    id: 'inm-p1-q050',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-complemento',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q050',
      question:
        '¿Cuál de los siguientes eventos NO ocurre en el transcurso de la activación de la vía clásica del sistema del complemento?',
      options: [
        'La interacción de C1q con el fragmento Fc de los anticuerpos IgG o IgM que integran el complejo inmune.',
        'La generación de C3a por acción de la convertasa de C3.',
        'El clivaje de C5 por la convertasa C4b2b.',
        'La generación de C5a, molécula capaz de inducir la quimiotaxis de neutrófilos y la degranulación de mastocitos.',
      ],
      correctIndex: 2,
      explanation:
        'C4b2b es la convertasa de C3; el clivaje de C5 requiere la convertasa de C5, C4b2b3b.',
      conceptRef: 'Vía clásica del complemento',
    },
  },
  {
    id: 'inm-p1-q051',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-innata-2',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q051',
      question: 'En relación a las células dendríticas plasmocitoides:',
      options: [
        'Expresan CD40L.',
        'Reconocen ácidos nucleicos virales a través de receptores Toll (TLR) endosomales.',
        'Ingresan a los ganglios linfáticos por vía aferente linfática.',
        'Expresan E-cadherina.',
      ],
      correctIndex: 1,
      explanation:
        'Las dendríticas plasmocitoides reconocen ácidos nucleicos virales con TLR7 y TLR9 endosomales y producen interferones de tipo I.',
      conceptRef: 'Células dendríticas plasmocitoides',
    },
  },
  {
    id: 'inm-p1-q052',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-cmh',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q052',
      question: 'En relación a los siguientes enunciados, indique la opción CORRECTA:',
      options: [
        'La presentación cruzada permite la presentación de antígenos endocitados a través de moléculas del CMH de clase I.',
        'La cadena invariante impide que péptidos provenientes de antígenos endocitados se unan al surco de las moléculas de clase II del CMH.',
        'Un paciente carente de moléculas TAP-1/TAP-2 presentará en sangre periférica un muy bajo número de células T CD4+.',
        'La cadena invariante es una molécula del CMH de clase I no clásica.',
      ],
      correctIndex: 0,
      explanation:
        'La presentación cruzada permite que antígenos exógenos endocitados se presenten por CMH de clase I a los linfocitos T CD8+.',
      conceptRef: 'Presentación cruzada y CMH',
    },
  },
  {
    id: 'inm-p1-q053',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-activacion-t',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q053',
      question: 'En relación a las células T:',
      options: [
        'Las células T CD4 naive expresan CD25.',
        'Al ingresar al área paracortical de los ganglios linfáticos, en forma independiente de su especificidad antigénica, las células T naive interactúan con las células dendríticas convencionales merced a la interacción de la integrina LFA-1, expresada en el linfocito T, e ICAM-1/ICAM-2, expresadas en la célula dendrítica.',
        'La interacción de la célula T naive con células dendríticas convencionales que expresen un bajo tenor de péptidos antigénicos capaces de ser reconocidos por la célula T naive conducirá a la anergia de la misma.',
        'Los dominios variables de las células T sufren hipermutación en el transcurso de la ontogenia.',
      ],
      correctIndex: 1,
      explanation:
        'El contacto inicial T naive-dendrítica en la zona paracortical es independiente de la especificidad antigénica y utiliza la interacción entre LFA-1 e ICAM-1/ICAM-2.',
      conceptRef: 'Activación de linfocitos T en el ganglio',
    },
  },
  {
    id: 'inm-p1-q054',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-generalidades-linfocitos',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q054',
      question: 'En relación a las siguientes afirmaciones, indique la opción CORRECTA:',
      options: [
        'Los interferones de tipo I, pero no el interferón-γ, juegan un papel destacado en la inmunidad antiviral.',
        'La IL-22, producida por las células TH17, induce la quimiotaxis de neutrófilos.',
        'La IL-17A, producida por las células TH17, estimula la producción de péptidos antimicrobianos por el epitelio.',
        'La IL-2, producida por las células TH1, induce la activación del macrófago.',
      ],
      correctIndex: 2,
      explanation:
        'La IL-17A secretada por los linfocitos Th17 induce péptidos antimicrobianos y quimiocinas en el epitelio, promoviendo el reclutamiento de neutrófilos.',
      conceptRef: 'Perfil efector Th17',
    },
  },
  {
    id: 'inm-p1-q055',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q055',
      question:
        'En relación a los mecanismos responsables de la generación de diversidad en el repertorio B en el transcurso de la ontogenia:',
      options: [
        'La recombinación de los genes o segmentos génicos V, D y J es necesaria a fin de generar el dominio variable de la cadena pesada de los anticuerpos IgM.',
        'El switch isotípico ocurre en el transcurso de la ontogenia.',
        'La unión de los genes o segmentos génicos que recombinan suele ser muy precisa.',
        'El fenómeno de hipermutación somática ocurre en el transcurso de la ontogenia B.',
      ],
      correctIndex: 0,
      explanation:
        'El dominio variable de la cadena pesada de la IgM se genera por recombinación somática de segmentos V, D y J durante la ontogenia B en la médula ósea.',
      conceptRef: 'Diversidad del repertorio B',
    },
  },
  {
    id: 'inm-p1-q056',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-antigeno-anticuerpos-ctq',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q056',
      question: '¿Cuál de las siguientes citocinas media un efecto quimiotáctico?',
      options: ['IL-5.', 'Interferón-γ.', 'IL-6.', 'IL-12.'],
      correctIndex: 0,
      explanation:
        'La IL-5 promueve la diferenciación, quimiotaxis y activación de eosinófilos; las demás son citocinas sin efecto quimiotáctico directo.',
      conceptRef: 'Citocinas y quimiotaxis',
    },
  },
  {
    id: 'inm-p1-q057',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-generalidades-linfocitos',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q057',
      question: 'En relación al BCR:',
      options: [
        'Puede reconocer tanto epítopes lineales como conformacionales.',
        'Durante la ontogenia de los linfocitos B2, comienza a ser expresado por primera vez en los linfocitos B transicionales de tipo I.',
        'La diversidad en el repertorio de BCR es similar para los linfocitos B1 y B2.',
        'El BCR de los linfocitos B1 experimenta hipermutación somática en el centro germinal.',
      ],
      correctIndex: 0,
      explanation:
        'El BCR reconoce epítopes conformacionales y lineales del antígeno nativo sin necesidad de procesamiento previo, a diferencia del TCR.',
      conceptRef: 'Reconocimiento antigénico por el BCR',
    },
  },
  {
    id: 'inm-p1-q058',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-bacteria',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q058',
      question:
        '¿Cuál de los siguientes tipos celulares juega un papel destacado en la inmunidad frente a bacterias capsuladas?',
      options: [
        'Células Th1.',
        'Células Th2.',
        'Células B1.',
        'Células dendríticas plasmocitoides.',
      ],
      correctIndex: 2,
      explanation:
        'Las células B1 y B de zona marginal producen anticuerpos IgM naturales y rápidos contra polisacáridos capsulares, fundamentales frente a bacterias capsuladas.',
      conceptRef: 'Inmunidad frente a bacterias capsuladas',
    },
  },
  {
    id: 'inm-p1-q059',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-antigeno-anticuerpos-ctq',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q059',
      question: 'En relación al mecanismo de citotoxicidad celular dependiente de anticuerpos (CCDA):',
      options: [
        'Es mediado por células T CD8+.',
        'Es mediado por linfocitos B.',
        'Es mediada por neutrófilos, macrófagos y células NK a través de receptores para el fragmento Fc de la IgG (FcR).',
        'Requiere de la participación del sistema complemento.',
      ],
      correctIndex: 2,
      explanation:
        'La CCDA es ejecutada por células NK, neutrófilos y macrófagos mediante receptores Fcγ que reconocen la IgG unida a la célula blanco.',
      conceptRef: 'Citotoxicidad celular dependiente de anticuerpos (CCDA)',
    },
  },
  {
    id: 'inm-p1-q060',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-complemento',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q060',
      question:
        'En relación a las siguientes interacciones, ¿cuál NO se plantea en el curso de la respuesta inmune?',
      options: [
        'CXCR4 — CXCL12.',
        'MBL (lectina que une manosa) — C1q.',
        'CXCR5 — CXCL13.',
        'Factor H — C3b.',
      ],
      correctIndex: 1,
      explanation:
        'La MBL se asocia a las serina proteasas MASP (MASP-1 y MASP-2) en la vía de las lectinas, no a C1q, que es el componente de reconocimiento de la vía clásica.',
      conceptRef: 'Vía de las lectinas y regulación del complemento',
    },
  },
  {
    id: 'inm-p1-q061',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-antigeno-anticuerpos-ctq',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q061',
      question: 'En relación a los siguientes enunciados, indique la opción CORRECTA:',
      options: [
        'El BCR de los linfocitos B2 naive puede estar constituido por anticuerpos IgG.',
        'Los receptores para el fragmento Fc de la IgG expresados en linfocitos B median una acción inhibitoria sobre la respuesta B al reconocer antígenos opsonizados por anticuerpos IgG.',
        'La IgM sérica actúa como anticuerpo bivalente.',
        'La IgAs (IgA secretoria) es producida fundamentalmente por plasmocitos presentes en médula ósea.',
      ],
      correctIndex: 1,
      explanation:
        'El receptor FcγRIIB de los linfocitos B posee motivos ITIM inhibitorios: al co-ligarse con el BCR mediante inmunocomplejos IgG frena la activación del linfocito B.',
      conceptRef: 'Regulación por FcγRIIB',
    },
  },
  {
    id: 'inm-p1-q062',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-introduccion-si',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q062',
      question:
        '¿Cuál de las siguientes moléculas se expresa en la superficie luminal de las vénulas de endotelio alto (HEV)?',
      options: ['L-selectina.', 'Sialomucinas.', 'CCR7.', 'LFA-1.'],
      correctIndex: 1,
      explanation:
        'Las HEV expresan sialomucinas (como PNAd/GlyCAM-1 y CD34), ligandos de la L-selectina (CD62L) expresada en los linfocitos vírgenes.',
      conceptRef: 'Tráfico linfocitario y HEV',
    },
  },
  {
    id: 'inm-p1-q063',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q063',
      question: 'En relación a los linfocitos B2:',
      options: [
        'El proceso de hipermutación puede ocurrir antes del reconocimiento antigénico.',
        'Durante la ontogenia B, la edición del BCR refiere a la producción de nuevos reordenamientos que afectan a la cadena L pero no a la cadena H del BCR.',
        'El repertorio B de dos hermanos gemelos homocigotas es idéntico.',
        'Durante la ontogenia B se produce, en primer lugar, el reordenamiento de la cadena liviana y luego el reordenamiento de la cadena pesada.',
      ],
      correctIndex: 1,
      explanation:
        'La edición del receptor en la médula ósea reactiva RAG para reordenar nuevamente la cadena liviana (L) y reemplazar un BCR autorreactivo, conservando la cadena pesada (H).',
      conceptRef: 'Edición del receptor B',
    },
  },
  {
    id: 'inm-p1-q064',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-antigeno-anticuerpos-ctq',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q064',
      question: 'En relación a los anticuerpos:',
      options: [
        'Solo los anticuerpos IgG median la citotoxicidad celular dependiente de anticuerpos.',
        'Solo los anticuerpos IgG atraviesan la placenta.',
        'Los anticuerpos IgM presentan una vida más prolongada que los anticuerpos IgG.',
        'El componente secretorio de la IgA permite la dimerización del anticuerpo.',
      ],
      correctIndex: 1,
      explanation:
        'Solo la IgG atraviesa la placenta, mediante transporte activo por el receptor Fc neonatal (FcRn), confiriendo inmunidad pasiva natural al recién nacido.',
      conceptRef: 'Propiedades de los isotipos de anticuerpos',
    },
  },
  {
    id: 'inm-p1-q065',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-generalidades-linfocitos',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q065',
      question: 'En relación a las siguientes afirmaciones, indique la opción CORRECTA:',
      options: [
        'Las células TH1 producen IL-8.',
        'Las células TH2 producen IL-5.',
        'Las células TH17 producen IL-1.',
        'Las células TFH producen IL-23.',
      ],
      correctIndex: 1,
      explanation:
        'La IL-5 es una citocina característica del perfil Th2 (junto con IL-4 e IL-13) que promueve el crecimiento, reclutamiento y activación de eosinófilos.',
      conceptRef: 'Perfiles de linfocitos Th',
    },
  },
  {
    id: 'inm-p1-q066',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-innata-1',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q066',
      question: 'En relación a los receptores de reconocimiento de patrones (RRPs):',
      options: [
        'Los receptores de tipo Toll (TLRs) pueden localizarse en la membrana celular, en el compartimento endosomal y en el citosol.',
        'Los TLRs median la endocitosis de los microorganismos que reconocen.',
        'Los receptores NOD (NLRs) se expresan en el citosol y reconocen tanto PAMPs como DAMPs.',
        'Los receptores RIG-1 se expresan en el citosol y reconocen ADN viral.',
      ],
      correctIndex: 2,
      explanation:
        'Los NLR son sensores citosólicos que detectan tanto PAMP como DAMP y pueden activar NF-κB o ensamblar el inflamasoma.',
      conceptRef: 'Receptores de reconocimiento de patrones (RRP)',
    },
  },
  {
    id: 'inm-p1-q067',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-cmh',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q067',
      question: 'En relación a las moléculas del CMH de clase I clásicas:',
      options: [
        'La molécula CD8 interactúa con las moléculas clásicas del CMH de clase I.',
        'El surco que alberga el péptido antigénico involucra dominios que pertenecen a las dos cadenas que integran la molécula del CMH de clase I.',
        'Las moléculas de clase I clásicas unen el péptido antigénico en el citosol.',
        'Participan en el proceso de selección positiva, en el transcurso de la ontogenia T, pero no en el proceso de selección negativa.',
      ],
      correctIndex: 0,
      explanation:
        'El correceptor CD8 de los linfocitos T citotóxicos se une al dominio α3 (región no polimórfica) de las moléculas clásicas del CMH de clase I.',
      conceptRef: 'Estructura del CMH de clase I',
    },
  },
  {
    id: 'inm-p1-q068',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-antigeno-anticuerpos-ctq',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q068',
      question: 'En relación a la citocina interferón-γ:',
      options: [
        'Es producido por los macrófagos activados en un perfil clásico.',
        'Promueve la inmunidad frente a bacterias capsuladas.',
        'Promueve la expansión clonal de las células Th1.',
        'Juega un papel importante en la inmunidad antiviral.',
      ],
      correctIndex: 3,
      explanation:
        'El interferón-γ activa macrófagos y aumenta la expresión de CMH y la presentación antigénica, cumpliendo un papel importante en la inmunidad antiviral y contra patógenos intracelulares.',
      conceptRef: 'Funciones del interferón-γ',
    },
  },
  {
    id: 'inm-p1-q069',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-bacteria',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q069',
      question:
        '¿Cuál de los siguientes elementos es dispensable a fin de montar una efectiva respuesta inmune frente a una infección bacteriana extracelular que causa daño tisular a través de la producción de una poderosa exotoxina?',
      options: ['CD40.', 'CD28.', 'IL-21.', 'IL-12.'],
      correctIndex: 3,
      explanation:
        'Neutralizar una exotoxina requiere anticuerpos de alta afinidad dependientes de colaboración T-B (CD40, CD28 e IL-21); la IL-12 (inductora del perfil Th1) es dispensable.',
      conceptRef: 'Inmunidad humoral contra exotoxinas bacterianas',
    },
  },
  {
    id: 'inm-p1-q070',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q070',
      question: 'En relación con la acción de las células NK frente a la infección viral, indique la opción CORRECTA:',
      options: [
        'Proliferan en respuesta al antígeno de superficie del virus.',
        'Secretan IFN-alfa cuando están activadas.',
        'Inducen la apoptosis en células infectadas con virus que disminuyen la expresión de CMH-I.',
        'Fagocitan las células apoptóticas infectadas.',
      ],
      correctIndex: 2,
      explanation:
        'Las NK matan células infectadas que disminuyen la expresión de CMH de clase I, al perder las señales inhibitorias de sus receptores KIR.',
      conceptRef: 'Células NK e hipótesis de la pérdida de lo propio',
    },
  },
  {
    id: 'inm-p1-q071',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q071',
      question: 'Indique la opción CORRECTA en relación con una respuesta inmunitaria frente a una infección viral:',
      options: [
        'Los LTH reguladores inducidos reconocen epítopes peptídicos presentados por el CMH-I a través del TCR y activan la apoptosis de la célula infectada.',
        'La diferenciación hacia un perfil LTH1 requiere de IFN-alfa e IL-1.',
        'La unión de genoma viral a receptores lectinas tipo C presentes en la membrana plasmática de mastocitos activa la célula y produce la liberación de aminas que aumentan la permeabilidad vascular.',
        'La derivación de proteínas virales del compartimento endosómico al citosólico permite la presentación cruzada de células dendríticas a los LTCD8+ por el CMH-I.',
      ],
      correctIndex: 3,
      explanation:
        'La presentación cruzada deriva proteínas virales exógenas endocitadas hacia el citosol para procesarlas y presentarlas por CMH de clase I a los linfocitos T CD8+.',
      conceptRef: 'Presentación cruzada en inmunidad antiviral',
    },
  },
  {
    id: 'inm-p1-q072',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q072',
      question:
        'Uno de los siguientes eventos se corresponde con un mecanismo inmunológico que media el daño tisular al trasplante que se observa en el paciente:',
      options: [
        'Los Ac alo-reactivos que se unen al endotelio vascular y activan complemento.',
        'Los LTCD8 pueden atacar células del injerto por activación directa con liberación de gránulos que contienen perforinas y granzimas.',
        'Las células NK que reconocen CMH-I del injerto e inducen apoptosis.',
        'El infiltrado de LTCD4 produce citoquinas TH1 que estimula la inmunidad celular.',
      ],
      correctIndex: 0,
      explanation:
        'En el rechazo hiperagudo, anticuerpos preformados antiendoteliales se unen a los vasos del injerto y activan el complemento, produciendo depósito de C4d y trombosis vascular.',
      conceptRef: 'Mecanismo del rechazo hiperagudo',
    },
  },
  {
    id: 'inm-p1-q073',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q073',
      question:
        'Para valorar el depósito de C4d, se empleó un método de IF. Indique entre las siguientes sustancias aquella que NO SE UTILIZA en la técnica empleada:',
      options: [
        'Anticuerpo anti-C4d marcado con fluoresceína.',
        'Buffer de lavado para evitar falsos positivos.',
        'Impronta con cortes de la biopsia fijada en formol.',
        'Suero del paciente con anticuerpos anti-C4d.',
      ],
      correctIndex: 3,
      explanation:
        'La inmunofluorescencia para C4d usa un anticuerpo anti-C4d marcado con fluorocromo sobre el tejido biopsiado; el suero del paciente no se emplea en esta técnica.',
      conceptRef: 'Inmunofluorescencia tisular para C4d',
    },
  },
  {
    id: 'inm-p1-q074',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q074',
      question: 'Indique el enunciado CORRECTO:',
      options: [
        'La interacción célula dendrítica folicular-Thfol que se produce en el centro germinal permite seleccionar clones que reconocen el antígeno con mayor afinidad.',
        'Los plasmocitos del centro germinal hacen hipermutación somática para mejorar los anticuerpos producidos.',
        'Las regiones hipervariables de la cadena pesada y liviana reconocen exclusivamente moléculas del CMH.',
        'La recombinación génica para la síntesis del BCR ocurre por estímulo antigénico.',
      ],
      correctIndex: 0,
      explanation:
        'En el centro germinal, las células dendríticas foliculares presentan antígeno y los linfocitos Tfh colaboran para seleccionar los clones B de mayor afinidad.',
      conceptRef: 'Selección clonal en el centro germinal',
    },
  },
  {
    id: 'inm-p1-q075',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q075',
      question: 'En relación con el diseño de vacunas contra SARS-CoV-2, indique el enunciado CORRECTO:',
      options: [
        'La conjugación con proteínas permite la generación de LB de memoria específicos frente a polisacáridos del virus.',
        'La vacuna constituida por adenovirus modificados atenuados que portan el gen de la espícula puede mimetizar una respuesta antiviral natural.',
        'La plataforma con proteína de la espícula recombinante no debe ser administrada en inmunosuprimidos.',
        'Las vacunas a ARN tienen como objetivo generar ARNs que se dispersan en el organismo desencadenando una respuesta inmunitaria sistémica.',
      ],
      correctIndex: 1,
      explanation:
        'Un vector adenoviral no replicativo que expresa la proteína de la espícula induce respuesta celular y humoral semejante a la infección natural sin producir la enfermedad.',
      conceptRef: 'Vacunas de vector viral (SARS-CoV-2)',
    },
  },
  {
    id: 'inm-p1-q076',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-helmintos',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q076',
      question: 'Indique el enunciado CORRECTO en relación con la respuesta inmune frente a parásitos helmintos:',
      options: [
        'La presencia de LTH2 en la mucosa intestinal mantiene un entorno que favorece el reclutamiento de eosinófilos y basófilos.',
        'La IgE específica favorece la endocitosis del helminto para su eliminación intracelular vía lisosomas.',
        'La activación de LTCD8 intraepiteliales y células NK que reconocen Ag en la superficie del parásito conduce a la citotoxicidad y eliminación del helminto.',
        'El daño en la mucosa intestinal que se observa en una respuesta antiparasitaria está mediado por los Ac de tipo IgE que se depositan sobre la superficie de los enterocitos.',
      ],
      correctIndex: 0,
      explanation:
        'Frente a helmintos predomina el perfil Th2 en la mucosa, con IL-4, IL-5 e IL-13, que recluta eosinófilos y basófilos y favorece la producción de IgE.',
      conceptRef: 'Inmunidad frente a helmintos',
    },
  },
  {
    id: 'inm-p1-q077',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q077',
      question:
        '¿Cuál de los siguientes enunciados relaciona el uso adecuado de una técnica según el objetivo a cumplir?',
      options: [
        'Detección de Ac específicos anti-gp120 por RT-PCR para diagnóstico de VIH.',
        'Citometría de flujo para cuantificar LTCD4 para evaluación del estado inmune del paciente.',
        'ELISA para la detección de genoma VIH para diagnóstico de VIH en un recién nacido.',
        'Inmunofluorescencia directa para la detección de Ag p24 en muestra de biopsia para evaluación de progresión de la patología.',
      ],
      correctIndex: 1,
      explanation:
        'La citometría de flujo cuantifica subpoblaciones linfocitarias con precisión y permite seguir el recuento de LT CD4+ en la infección por VIH.',
      conceptRef: 'Citometría de flujo y seguimiento de VIH',
    },
  },
  {
    id: 'inm-p1-q078',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q078',
      question:
        'Existen conductas de vacunación específicas para pacientes con Inmunodeficiencias; indique la opción CORRECTA:',
      options: [
        'Son de elección las vacunas a patógenos inactivados debido a su mejor bioseguridad.',
        'Es importante vacunar contra VIH durante el primer año de vida para lograr una respuesta óptima de Ac.',
        'Dado que es común la aparición de infecciones oportunistas, la revacunación no es de elección en estos pacientes.',
        'La vacunación induce inmunización pasiva.',
      ],
      correctIndex: 0,
      explanation:
        'En inmunodeficiencias se prefieren vacunas inactivadas o recombinantes por su perfil de bioseguridad, ya que las vacunas vivas atenuadas pueden provocar enfermedad.',
      conceptRef: 'Vacunación en inmunodeficiencias',
    },
  },
  {
    id: 'inm-p1-q079',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-t',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q079',
      question:
        'Los LTCD4+ son el blanco de acción del VIH. Indique la opción INCORRECTA en relación a la maduración de los LT:',
      options: [
        'La selección positiva requiere del reconocimiento de los CMH propios sin activación.',
        'En la selección negativa se destruyen los LT que se activan por reconocimiento de los antígenos propios.',
        'La maduración de los LT requiere de la presencia en su superficie de los TCR IgM e IgD.',
        'Se produce la recombinación genética de las regiones variables de los genes que codifican para las cadenas alfa y beta del TCR.',
      ],
      correctIndex: 2,
      explanation:
        'IgM e IgD de superficie son receptores del linfocito B (BCR), no del linfocito T. El LT expresa un TCR generado por recombinación somática en el timo.',
      conceptRef: 'Ontogenia T y receptores linfocitarios',
    },
  },
  {
    id: 'inm-p1-q080',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-cmh',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q080',
      question: 'Indique el enunciado CORRECTO en relación con las moléculas de histocompatibilidad:',
      options: [
        'Se entiende por polimorfismo la capacidad de un individuo de expresar múltiples alelos para cada uno de sus genes clásicos del CMH.',
        'La enorme variabilidad que muestran las moléculas del CMH de clase I se genera durante la ontogenia.',
        'Tanto los hepatocitos como los macrófagos pueden expresar hasta 6 moléculas diferentes correspondientes a moléculas clásicas del CMH de clase I.',
        'Cada molécula del CMH de clase I clásica es capaz de reconocer un único péptido.',
      ],
      correctIndex: 2,
      explanation:
        'Cada individuo expresa hasta seis moléculas clásicas de CMH de clase I (HLA-A, HLA-B y HLA-C de cada progenitor) de manera codominante en sus células nucleadas.',
      conceptRef: 'Propiedades genéticas del CMH',
    },
  },
  {
    id: 'inm-p1-q081',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-complemento',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q081',
      question: 'Respecto del sistema complemento, indique la opción INCORRECTA:',
      options: [
        'C3 y C5 pertenecen a todas las vías de activación.',
        'C1, C2 y C4 son necesarias para la activación de las vías clásica y de las lectinas.',
        'C5b, C6, C7, C8 y C9 conforman el complejo de ataque a la membrana.',
        'La properdina estabiliza el complejo C3bBb de la vía alternativa.',
      ],
      correctIndex: 1,
      explanation:
        'La vía de las lectinas no utiliza C1, sino MBL/ficolinas y proteasas MASP; únicamente comparte C4 y C2 con la vía clásica.',
      conceptRef: 'Vías de activación del complemento',
    },
  },
  {
    id: 'inm-p1-q082',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q082',
      question: 'Indique el enunciado INCORRECTO en relación con la estrategia del uso de inmunosupresores:',
      options: [
        'Los Ac monoclonales anti-receptor de IL-2 que bloquean la acción de la IL-2 inhiben la proliferación de LT vírgenes.',
        'Los inhibidores de mTOR inhiben la proliferación y diferenciación de linfocitos T y B.',
        'La acción de una molécula de fusión Ig-CTLA-4 que se une a CD80/86 inhibe la activación de LT y de células dendríticas.',
        'Un Ac monoclonal anti-CD3 bloquea la señalización del TCR e inhibe la activación de LT.',
      ],
      correctIndex: 0,
      explanation:
        'El receptor de alta afinidad de IL-2 (CD25) se expresa sobre todo en LT activados, no en LT vírgenes; por eso los anticuerpos anti-CD25 actúan sobre linfocitos activados.',
      conceptRef: 'Fármacos inmunosupresores',
    },
  },
  {
    id: 'inm-p1-q083',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q083',
      question:
        '¿Cuál de los siguientes eventos se produce ante una deficiencia en la adhesión de leucocitos al endotelio vascular?',
      options: [
        'Una migración deficiente de NK, neutrófilos y LT al tejido afectado, haciendo permisiva la invasión de un patógeno.',
        'Una menor presentación antigénica debido a la falta de LFA-1 como molécula co-estimuladora en la sinapsis inmunológica.',
        'Aumento en la afinidad de las integrinas estimuladas por quimioquinas, que mejoran su unión a ICAM y VCAM.',
        'Un proceso inflamatorio exacerbado que genera daño tisular extenso con la consecuente enfermedad autoinmune.',
      ],
      correctIndex: 0,
      explanation:
        'La deficiencia de adhesión leucocitaria (LAD) impide la extravasación de neutrófilos y otros leucocitos hacia el foco infeccioso, favoreciendo infecciones bacterianas graves.',
      conceptRef: 'Deficiencia de adhesión leucocitaria (LAD)',
    },
  },
  {
    id: 'inm-p1-q084',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q084',
      question: 'En relación con el diseño de vacunas contra SARS-CoV-2, indique el enunciado CORRECTO:',
      options: [
        'La vacuna constituida por adenovirus modificados no replicativos, que portan el gen de la espícula, puede mimetizar una respuesta antiviral natural.',
        'La conjugación con proteínas permite la generación de LB de memoria específicos frente a los polisacáridos del virus.',
        'La plataforma con proteína de la espícula recombinante no debe ser administrada en individuos inmunosuprimidos.',
      ],
      correctIndex: 0,
      explanation:
        'El vector adenoviral no replicativo expresa la proteína de la espícula en células del huésped y mimetiza la presentación antigénica de una infección viral natural.',
      conceptRef: 'Vacunas virales recombinantes',
    },
  },
  {
    id: 'inm-p1-q085',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q085',
      question:
        'Caso clínico: Varón de 65 años sometido a trasplante renal cadavérico que al desclampaje no perfunde y presenta necrosis incipiente, C4d positivo en capilares peritubulares y anticuerpos anti-endoteliales positivos pre y post-trasplante. Teniendo en cuenta el fenómeno de rechazo de tejido del paciente, indique el enunciado CORRECTO:',
      options: [
        'El rechazo se produce por unión de Ac específicos contra Alo-Ag presentes en el endotelio de los vasos del injerto.',
        'El daño al parénquima observado está generado por citoquinas pro-inflamatorias liberadas por el LTH1.',
        'La activación de LT alo-reactivos luego de un trasplante es debida al Alo-HLA + Alo-Ag que tienen similitud estructural con el HLA propio + Ag extraño.',
        'La presencia de Ac anti-C4d produce el daño en el parénquima durante el rechazo, por activación de complemento.',
      ],
      correctIndex: 0,
      explanation:
        'El rechazo hiperagudo se debe a anticuerpos preformados contra el endotelio del injerto, con activación del complemento (C4d+), depósito de fibrina y necrosis.',
      conceptRef: 'Rechazo hiperagudo en trasplante renal',
    },
  },
  {
    id: 'inm-p1-q086',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q086',
      question:
        'En el paciente de 65 años con rechazo hiperagudo de trasplante renal (C4d+ y anticuerpos anti-endoteliales positivos pre y post-trasplante), uno de los siguientes eventos se corresponde con el mecanismo inmunológico que media el daño al trasplante observado:',
      options: [
        'Los Ac anti-endotelio secretados por plasmocitos inducidos por activación de LB a nivel del ganglio activan el complemento que media la necrosis celular.',
        'La fagocitosis frustrada de neutrófilos con desgranulación produce necrosis tisular y liberación de antígenos secuestrados.',
        'Los LTCD8 pueden atacar células del injerto por activación directa mediante liberación de gránulos que contienen perforinas y granzimas.',
        'El infiltrado de LTCD4 produce citoquinas TH1 que estimulan la inmunidad celular.',
      ],
      correctIndex: 0,
      explanation:
        'Los anticuerpos antiendotelio activan el sistema del complemento y la cascada de coagulación, causando daño vascular agudo y necrosis del injerto.',
      conceptRef: 'Daño vascular mediado por anticuerpos en trasplante',
    },
  },
  {
    id: 'inm-p1-q087',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-transplante',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q087',
      question: 'Indique el enunciado INCORRECTO en relación con la estrategia del uso de inmunosupresores:',
      options: [
        'Los Ac monoclonales anti-receptor de IL-2 que bloquean la acción de la IL-2 inhiben la proliferación de LT vírgenes.',
        'Los inhibidores de mTOR inhiben la proliferación y diferenciación de linfocitos T y B.',
        'La acción de una molécula de fusión Ig-CTLA-4 que se une a CD80/86 inhibe la activación de LT y de células dendríticas.',
        'Un Ac monoclonal anti-CD3 bloquea la señalización del TCR e inhibe la activación de LT.',
      ],
      correctIndex: 0,
      explanation:
        'CD25, la cadena alfa del receptor de alta afinidad de IL-2, aparece en LT activados; bloquearlo no inhibe principalmente a los LT vírgenes.',
      conceptRef: 'Inmunosupresión selectiva (anti-CD25)',
    },
  },
  {
    id: 'inm-p1-q088',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q088',
      question: 'Indique el enunciado CORRECTO:',
      options: [
        'La interacción célula dendrítica folicular-Thfol que se produce en el centro germinal permite la selección de clones que reconocen con mayor afinidad.',
        'Las regiones hipervariables de la cadena pesada y liviana de la Ig le confieren especificidad por los CMH.',
        'La recombinación génica para la síntesis del BCR ocurre bajo estímulo antigénico.',
        'Los plasmocitos del centro germinal hacen hipermutación somática para mejorar la afinidad de los Ac producidos.',
      ],
      correctIndex: 0,
      explanation:
        'Las FDC y los linfocitos Tfh seleccionan en el centro germinal a los centrocitos cuyo BCR mutado reconoce al antígeno con mayor afinidad.',
      conceptRef: 'Maduración de la afinidad en el centro germinal',
    },
  },
  {
    id: 'inm-p1-q089',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q089',
      question: 'En relación con el diseño de vacunas contra SARS-CoV-2, indique el enunciado CORRECTO:',
      options: [
        'La conjugación con proteínas permite la generación de LB de memoria específicos frente a los polisacáridos del virus.',
        'La vacuna constituida por adenovirus modificados atenuados que portan el gen de la espícula puede mimetizar una respuesta antiviral natural.',
        'La plataforma con proteína de la espícula recombinante no debe ser administrada en individuos inmunosuprimidos.',
        'Las vacunas a ARN tienen como objetivo generar ARNs que se dispersan en el organismo desencadenando una respuesta inmunitaria sistémica.',
      ],
      correctIndex: 1,
      explanation:
        'El adenovirus modificado expresa la proteína de la espícula y genera una respuesta humoral y celular semejante a la de la infección natural.',
      conceptRef: 'Plataformas de vacunas contra SARS-CoV-2',
    },
  },
  {
    id: 'inm-p1-q090',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-helmintos',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q090',
      question: 'Indique el enunciado CORRECTO en relación con la respuesta inmune frente a parásitos helmintos:',
      options: [
        'La IgE específica anti-helminto se une a mastocitos y eosinófilos y cuando une el Ag el complejo se endocita para la eliminación intracelular vía fagosomas del parásito.',
        'La activación de LTCD8 intraepiteliales y células NK que reconocen Ag en la superficie del parásito conduce a la citotoxicidad y eliminación del helminto.',
        'La presencia de LTH2 en la mucosa intestinal mantiene un entorno que favorece el reclutamiento de eosinófilos y basófilos.',
        'El daño en la mucosa intestinal que se observa en una respuesta antiparasitaria está mediado por los Ac de tipo IgE que se depositan sobre la superficie del enterocito.',
      ],
      correctIndex: 2,
      explanation:
        'Los helmintos inducen una respuesta Th2 en la mucosa intestinal, con reclutamiento de eosinófilos y basófilos y producción de IgE.',
      conceptRef: 'Respuesta Th2 antiparasitaria',
    },
  },
  {
    id: 'inm-p1-q091',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tecnicas',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q091',
      question:
        'Para valorar anticuerpos anti-p24 de VIH presentes en el suero del paciente, se empleó un método de ELISA. Indique entre las siguientes sustancias aquella que NO SE UTILIZA en la técnica empleada:',
      options: [
        'Buffer de lavado para evitar falsos positivos.',
        'Anticuerpo del paciente adherido a la placa.',
        'Anticuerpo anti-Fc de inmunoglobulina humana conjugado con enzima.',
        'Antígeno p24 adherido a la placa.',
      ],
      correctIndex: 1,
      explanation:
        'En el ELISA indirecto, el antígeno p24 va adherido a la placa y el anticuerpo del paciente se añade después con el suero, no se inmoviliza directamente en la placa.',
      conceptRef: 'ELISA indirecto para VIH',
    },
  },
  {
    id: 'inm-p1-q092',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q092',
      question: '¿Qué importancia presentan las células NK frente a la infección por VIH?',
      options: [
        'Proliferan en respuesta al antígeno de superficie del virus.',
        'Inducen la apoptosis en células infectadas con virus que carecen de CMH-I.',
        'Secretan anticuerpos de tipo IgM naturales durante los primeros momentos de la infección.',
        'Fagocitan las células apoptóticas infectadas mediadas por neutrófilos contra macrófagos infectados.',
      ],
      correctIndex: 1,
      explanation:
        'Las células NK detectan la pérdida o disminución de CMH-I en células infectadas por VIH y las eliminan por citotoxicidad (inducción de apoptosis).',
      conceptRef: 'Células NK frente al VIH',
    },
  },
  {
    id: 'inm-p1-q093',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q093',
      question: 'Respecto a las conductas de vacunación en pacientes inmunocomprometidos, indique la opción CORRECTA:',
      options: [
        'Es importante vacunar contra VIH durante el primer año de vida para lograr una respuesta óptima de aparición de Ac.',
        'Dado que son comunes las infecciones oportunistas, la revacunación no es de elección en estos pacientes.',
        'Son de elección las vacunas a patógenos inactivados debido a su mejor bioseguridad.',
        'La vacunación induce inmunización pasiva.',
      ],
      correctIndex: 2,
      explanation:
        'En inmunodeficiencias las vacunas inactivadas son más seguras que las de patógenos vivos atenuados, ya que no conllevan riesgo de replicación viral o bacteriana.',
      conceptRef: 'Vacunas seguras en inmunodeficiencias',
    },
  },
  {
    id: 'inm-p1-q094',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-virus',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q094',
      question: 'Indique la opción CORRECTA en relación con la respuesta inmune antiviral:',
      options: [
        'Frente a una infección viral crónica los macrófagos residentes suelen ser capaces de mantener una alta y sostenida producción de interferones de tipo I por semanas y meses.',
        'Los ácidos nucleicos virales son reconocidos por los TLR 3, 7, 8 y 9 y receptores RIG.',
        'La citotoxicidad celular dependiente de anticuerpos mediada por las células NK es activada por anticuerpos que reconocen epítopes virales presentados por moléculas del CMH-I en la superficie de la célula infectada.',
        'Los interferones de tipo I incrementan la expresión de moléculas del CMH de clase II, favoreciendo de este modo la activación de las células NK.',
      ],
      correctIndex: 1,
      explanation:
        'TLR3, 7, 8 y 9 (endosomales) y los receptores citosólicos tipo RIG reconocen ácidos nucleicos virales e inducen la producción de interferones de tipo I.',
      conceptRef: 'Sensores innatos de ácidos nucleicos virales',
    },
  },
  {
    id: 'inm-p1-q095',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-ontogenia-b',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q095',
      question:
        'Indique el enunciado CORRECTO en relación con los procesos inmunitarios que ocurren en un centro germinal ganglionar del paciente:',
      options: [
        'Se produce la diferenciación a plasmocitos productores de IgE y LB de memoria.',
        'Los LTH foliculares reconocen al antígeno viral a través del TCR, lo endocitan y lo presentan a través del CMH a los LBfol.',
        'Los IFN-II inducen la expresión de proteínas virales para moléculas CMH-I para aumentar la exposición de epítopes antigénicos y la activación de LTCD8+.',
        'La interacción célula dendrítica folicular-LB que se produce en el centro germinal permite la selección de clones de centrocitos que expresan receptores con mayor afinidad al Ag específico.',
      ],
      correctIndex: 3,
      explanation:
        'La interacción entre células dendríticas foliculares (FDC), linfocitos B y Tfh en el centro germinal selecciona clones de centrocitos con receptores de mayor afinidad por el antígeno.',
      conceptRef: 'Reacción del centro germinal',
    },
  },
  {
    id: 'inm-p1-q096',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-hipersensibilidades',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q096',
      question:
        'La prueba de Mantoux (tuberculina o PPD) se emplea para saber si un individuo fue infectado o vacunado contra M. tuberculosis. Para esto, el antígeno es inyectado a nivel dérmico. La prueba dará resultados positivos cuando se evidencia lesión en el sitio de inyección debida a que… (indique el enunciado CORRECTO):',
      options: [
        'El antígeno inyectado forma complejos inmunes circulantes con las IgG que se depositan en los capilares sanguíneos de la dermis.',
        'Se reclutan eosinófilos y basófilos que se desgranulan provocando una reacción inflamatoria local.',
        'Se reclutan LT de memoria específicos y fagocitos responsables de una lesión visible en el sitio de inyección a las 48-72 h.',
        'El antígeno ingresa en la piel, es captado por las células de Langerhans y presentado a los LT en el ganglio linfático regional generando LTCD8+ efectores en el lugar de inyección.',
      ],
      correctIndex: 2,
      explanation:
        'La prueba de Mantoux es una hipersensibilidad retardada de tipo IV: los LT de memoria reclutan fagocitos y producen una induración visible entre las 48 y 72 horas.',
      conceptRef: 'Hipersensibilidad retardada (Mantoux/PPD)',
    },
  },
  {
    id: 'inm-p1-q097',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 2',
    topicId: 'inmuno-bacteria',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q097',
      question: '¿Cuál de los siguientes eventos CORRESPONDE a la respuesta adaptativa frente a bacterias?',
      options: [
        'Activación de complemento por la vía alternativa.',
        'Aumento de fagocitosis por neutrófilos por reconocimiento de los PAMP.',
        'Activación de mastocitos por anafilotoxinas locales.',
        'Producción de IL-17 por LTH17.',
      ],
      correctIndex: 3,
      explanation:
        'La IL-17 producida por los linfocitos Th17 es un mecanismo de la inmunidad adaptativa que recluta neutrófilos frente a bacterias extracelulares y hongos.',
      conceptRef: 'Respuesta adaptativa antibacteriana (Th17)',
    },
  },
  {
    id: 'inm-p1-q098',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 1',
    topicId: 'inmuno-introduccion-si',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q098',
      question: 'Indique el enunciado CORRECTO en relación con los mecanismos de reclutamiento celular y quimiotaxis:',
      options: [
        'CD40 se une a CD40L para permitir el proceso de rodamiento de neutrófilos a nivel del endotelio vascular.',
        'La expresión de CXCR5 en los LBfol permite reconocer las señales de CXCL13 producidas por las células dendríticas foliculares.',
        'La liberación de CCL11 (eotaxina) por parte de las células del epitelio intestinal permite el reclutamiento de células NK a la mucosa.',
        'Las quimioquinas CCL19 y CCL21 producidas en los ganglios linfáticos permiten el reclutamiento de eosinófilos que expresan CCR7.',
      ],
      correctIndex: 1,
      explanation:
        'Los linfocitos B foliculares expresan el receptor CXCR5 y migran siguiendo el gradiente de CXCL13 secretado por las células dendríticas foliculares hacia el folículo linfoide.',
      conceptRef: 'Quimiocinas y migración al folículo B',
    },
  },
  {
    id: 'inm-p1-q099',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-inmunodeficiencia',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q099',
      question:
        'Existe una inmunodeficiencia asociada a una mutación en la molécula CD40L que no permite su unión a CD40. ¿Cuál será la consecuencia?',
      options: [
        'La hiperproducción de IgE con la consecuente sobreestimulación de eosinófilos, generando un proceso similar a la atopia.',
        'La falta de producción de IgG e IgA, visualizándose en sangre únicamente el isotipo IgM (síndrome de hipergammaglobulinemia M).',
        'Una activación excesiva del complemento, que se deposita en los tejidos propios generando autoinmunidad.',
        'La activación de las células NK en la periferia ante Ag virales, ya que esta molécula es ligando del receptor.',
      ],
      correctIndex: 1,
      explanation:
        'Sin interacción CD40L-CD40 falla el cambio de isotipo dependiente de linfocitos T, por lo que predomina IgM con ausencia o niveles muy bajos de IgG, IgA e IgE (síndrome de hiper-IgM).',
      conceptRef: 'Síndrome de hiper-IgM (déficit de CD40L)',
    },
  },
  {
    id: 'inm-p1-q100',
    kind: 'mc',
    subjectId: 'inmunologia',
    era: 'ERA 3',
    topicId: 'inmuno-tolerancia-autoinmunidad',
    source: 'Examen real · Inmunología',
    data: {
      id: 'inm-p1-q100',
      question: 'Indique el enunciado CORRECTO sobre los LTH reguladores:',
      options: [
        'En los tejidos, los LTHreg inducidos se encuentran en estado latente y se activan por interacción con los LB activados.',
        'La presencia de CTLA-4 en su membrana garantiza el reclutamiento a ganglios y mucosas.',
        'Los LTHreg pueden secuestrar IL-2 mediante su CD25, inhibiendo la proliferación de los LT autorreactivos.',
        'Los LTHreg naturales son específicos de Ag de patógenos y su función es la de suprimir la respuesta inmune que pudiera causar un LT reactivo.',
      ],
      correctIndex: 2,
      explanation:
        'Los linfocitos T reguladores expresan CD25 constitutivamente, secuestran IL-2 del medio y limitan la proliferación de linfocitos T autorreactivos.',
      conceptRef: 'Linfocitos T reguladores y CD25',
    },
  },
];

export const INMUNOLOGIA_FACULTY_QUESTIONS: FacultyQuestion[] = [
  ...INMUNOLOGIA_PARTE1_QUESTIONS,
];
