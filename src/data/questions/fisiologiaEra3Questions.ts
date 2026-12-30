import type { FacultyQuestion } from './facultyBank';

export const FISIOLOGIA_REPASO_3ERA_QUESTIONS: FacultyQuestion[] = [
  {
    id: 'fis-r3-q001',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-gh',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q001',
      question:
        'Un adulto sano presenta los pulsos más intensos de secreción de GH durante la noche. ¿En qué situación fisiológica se produce ese aumento máximo?',
      options: [
        'Durante la fase REM, junto con la atonía muscular',
        'Durante el sueño profundo de ondas lentas, y también ante la hipoglucemia y el ejercicio',
        'Inmediatamente después de una comida rica en glucosa',
        'Cuando aumenta la somatostatina hipotalámica',
      ],
      correctIndex: 1,
      explanation:
        'La GH se secreta en pulsos, con el pico mayor en el sueño profundo; también la estimulan la hipoglucemia, el ayuno y el ejercicio, mientras que la hiperglucemia la frena.',
      conceptRef: 'Secreción pulsátil de GH',
    },
  },
  {
    id: 'fis-r3-q002',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q002',
      question:
        'Una paciente tratada con un antagonista de los receptores de dopamina desarrolla galactorrea y amenorrea, con prolactina elevada. El mecanismo es:',
      options: [
        'Estimulación directa de las células lactotropas por el fármaco',
        'Aumento de la secreción de TRH hipotalámica',
        'Bloqueo de la liberación de oxitocina en la neurohipófisis',
        'Pérdida de la inhibición tónica que la dopamina ejerce sobre la prolactina',
      ],
      correctIndex: 3,
      explanation:
        'La prolactina es la única hormona adenohipofisaria bajo inhibición tónica predominante: la dopamina hipotalámica la frena. Al bloquearla, la prolactina sube y produce galactorrea y amenorrea.',
      conceptRef: 'Regulación dopaminérgica de prolactina',
    },
  },
  {
    id: 'fis-r3-q003',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q003',
      question: '¿Dónde se sintetizan la ADH y la oxitocina que libera la neurohipófisis?',
      options: [
        'En los núcleos supraóptico y paraventricular del hipotálamo, desde donde viajan por axones hasta la neurohipófisis',
        'En las células cromófobas de la adenohipófisis',
        'En la pars intermedia, a partir de la POMC',
        'En el núcleo arcuato, bajo control de la dopamina',
      ],
      correctIndex: 0,
      explanation:
        'Ambas se fabrican en neuronas hipotalámicas y se transportan por el tallo hipofisario hasta las terminaciones de la neurohipófisis, que solo las almacena y libera.',
      conceptRef: 'Síntesis hipotalámica de ADH y oxitocina',
    },
  },
  {
    id: 'fis-r3-q004',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-gh',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q004',
      question:
        'Un tumor productor de GH aparece en un hombre de 38 años, con crecimiento de mandíbula, manos y pies, sin aumento de la estatura. ¿Por qué no crece en altura?',
      options: [
        'Porque la GH pierde su efecto sobre el cartílago en el adulto',
        'Porque el exceso de GH inhibe la secreción de IGF-1 hepático',
        'Porque las epífisis ya están cerradas: el mismo exceso antes del cierre produce gigantismo y después, acromegalia',
        'Porque en el adulto la GH solo actúa sobre el tejido adiposo',
      ],
      correctIndex: 2,
      explanation:
        'Con las placas epifisarias cerradas no hay crecimiento longitudinal; el exceso de GH engrosa huesos y tejidos blandos, cuadro de acromegalia.',
      conceptRef: 'Acromegalia vs. gigantismo',
    },
  },
  {
    id: 'fis-r3-q005',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q005',
      question:
        'Si se administra T4 exógena a una persona sana durante varias semanas, ¿qué ocurre con la TRH hipotalámica y la TSH hipofisaria?',
      options: [
        'Ambas aumentan por retroalimentación positiva',
        'La TRH aumenta y la TSH disminuye',
        'Ninguna cambia, porque la T4 no actúa sobre el hipotálamo',
        'Ambas disminuyen, por retroalimentación negativa larga de la T4 sobre hipotálamo e hipófisis',
      ],
      correctIndex: 3,
      explanation:
        'La hormona periférica frena los dos niveles superiores del eje: disminuye la hormona liberadora hipotalámica y la hormona trófica hipofisaria.',
      conceptRef: 'Retroalimentación negativa eje tiroideo',
    },
  },
  {
    id: 'fis-r3-q006',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q006',
      question:
        'Un paciente con poliuria de 8 litros diarios y orina muy diluida concentra la orina tras administrar desmopresina, un análogo de la ADH. El diagnóstico más probable es:',
      options: [
        'Diabetes insípida nefrogénica, por resistencia renal a la ADH',
        'Diabetes insípida central, por déficit de secreción de ADH',
        'SIADH, por exceso de ADH',
        'Diabetes mellitus, por diuresis osmótica',
      ],
      correctIndex: 1,
      explanation:
        'Si falta la ADH, el riñón no reabsorbe agua y la orina sale diluida; al aportar el análogo, la orina se concentra. En la forma nefrogénica no habría respuesta a la desmopresina.',
      conceptRef: 'Diabetes insípida central y desmopresina',
    },
  },
  {
    id: 'fis-r3-q007',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q007',
      question: '¿Cuál es la relación correcta entre T4 y T3 en la fisiología tiroidea?',
      options: [
        'La tiroides secreta sobre todo T4, y gran parte de la T3 activa se forma por desyodación periférica de la T4',
        'La tiroides secreta sobre todo T3, que es menos potente que la T4',
        'La T4 es la forma activa principal y la T3 es un producto inactivo de degradación',
        'Ambas se secretan en cantidades iguales y tienen la misma potencia',
      ],
      correctIndex: 0,
      explanation:
        'La glándula libera principalmente T4; en los tejidos, las desyodasas la convierten en T3, la hormona más potente que se une al receptor nuclear.',
      conceptRef: 'Conversión periférica de T4 a T3',
    },
  },
  {
    id: 'fis-r3-q008',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q008',
      question: 'El yoduro entra a la célula folicular tiroidea desde la sangre gracias a:',
      options: [
        'La peroxidasa tiroidea de la membrana apical',
        'Difusión pasiva a favor de gradiente',
        'El cotransportador sodio-yoduro (NIS) de la membrana basolateral, que lo concentra contra gradiente',
        'La tiroglobulina del coloide, que lo capta directamente del plasma',
      ],
      correctIndex: 2,
      explanation:
        'El NIS introduce yoduro acoplado al sodio y lo concentra en la célula; la peroxidasa actúa después, en el polo apical, oxidándolo y organificándolo.',
      conceptRef: 'Captación de yoduro por cotransportador NIS',
    },
  },
  {
    id: 'fis-r3-q009',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q009',
      question:
        'En una región con déficit grave de yodo en la dieta, una mujer presenta bocio, T4 baja y TSH elevada. El bocio se explica por:',
      options: [
        'Acumulación de coloide por exceso de síntesis hormonal',
        'Anticuerpos estimulantes del receptor de TSH',
        'Estimulación crónica de la tiroides por la TSH elevada, que intenta compensar la falta de hormona',
        'Infiltración linfocitaria autoinmune de la glándula',
      ],
      correctIndex: 2,
      explanation:
        'Sin yodo no se sintetiza hormona, cae la retroalimentación y la TSH sube; ese estímulo trófico sostenido hace crecer la glándula, aunque siga produciendo poco.',
      conceptRef: 'Bocio endémico por déficit de yodo',
    },
  },
  {
    id: 'fis-r3-q010',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q010',
      question:
        'Un paciente hipertiroideo pierde peso pese a comer más, con intolerancia al calor y sudoración. El mecanismo fisiológico central es:',
      options: [
        'Disminución del metabolismo basal con aumento del apetito',
        'Aumento del metabolismo basal, del consumo de oxígeno y de la producción de calor por las hormonas tiroideas',
        'Retención de agua por efecto de la T4 sobre el túbulo colector',
        'Aumento de la secreción de insulina inducido por la T4',
      ],
      correctIndex: 1,
      explanation:
        'Las hormonas tiroideas elevan el metabolismo de casi todos los tejidos: más consumo de oxígeno, más calor y catabolismo, de ahí la pérdida de peso y la intolerancia al calor.',
      conceptRef: 'Efecto calorigénico de hormonas tiroideas',
    },
  },
  {
    id: 'fis-r3-q011',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q011',
      question:
        'Una mujer con taquicardia y pérdida de peso tiene T4 libre alta y TSH suprimida, sin bocio ni exoftalmos, y la captación tiroidea de yodo es muy baja. La causa más probable es:',
      options: [
        'Enfermedad de Graves',
        'Adenoma tóxico tiroideo',
        'Ingesta excesiva de hormona tiroidea exógena',
        'Adenoma hipofisario productor de TSH',
      ],
      correctIndex: 2,
      explanation:
        'Con hormona exógena la tiroides propia está frenada por la TSH suprimida y capta poco yodo, sin bocio. En Graves y en el adenoma tóxico la captación estaría aumentada.',
      conceptRef: 'Tirotoxicosis facticia y captación de yodo',
    },
  },
  {
    id: 'fis-r3-q012',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q012',
      question:
        'Durante el embarazo aumentan los estrógenos y la T4 total plasmática sube, pero la paciente está eutiroidea. La explicación es:',
      options: [
        'Aumento de la síntesis tiroidea por estimulación de la hCG sobre la tiroides en forma permanente',
        'Disminución de la desyodación periférica de T4',
        'Aumento de la globulina transportadora de tiroxina (TBG), con T4 libre normal',
        'Resistencia periférica a las hormonas tiroideas inducida por estrógenos',
      ],
      correctIndex: 2,
      explanation:
        'Los estrógenos elevan la TBG hepática: sube la hormona total unida a proteína, pero la fracción libre, la activa, se mantiene normal y no hay hipertiroidismo.',
      conceptRef: 'TBG y fracción libre tiroidea en embarazo',
    },
  },
  {
    id: 'fis-r3-q013',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q013',
      question: 'Relaciona cada zona de la corteza suprarrenal con su hormona principal:',
      options: [
        'Glomerular: cortisol; fasciculada: aldosterona; reticular: andrógenos',
        'Glomerular: andrógenos; fasciculada: aldosterona; reticular: cortisol',
        'Glomerular: cortisol; fasciculada: andrógenos; reticular: aldosterona',
        'Glomerular: aldosterona; fasciculada: cortisol; reticular: andrógenos suprarrenales',
      ],
      correctIndex: 3,
      explanation:
        'De fuera a dentro: glomerular produce aldosterona, fasciculada cortisol y reticular andrógenos. La médula, en cambio, secreta catecolaminas.',
      conceptRef: 'Zonas de la corteza suprarrenal',
    },
  },
  {
    id: 'fis-r3-q014',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q014',
      question: 'En las células principales del túbulo colector, la aldosterona produce:',
      options: [
        'Reabsorción de sodio y secreción de potasio e hidrógeno',
        'Reabsorción de potasio y secreción de sodio',
        'Inserción de acuaporinas-2 y reabsorción de agua libre',
        'Inhibición de la bomba Na+/K+ basolateral',
      ],
      correctIndex: 0,
      explanation:
        'La aldosterona aumenta los canales epiteliales de sodio y la bomba Na+/K+: entra sodio y agua, y salen potasio e hidrógeno a la orina. Las acuaporinas son efecto de la ADH.',
      conceptRef: 'Acción renal de la aldosterona',
    },
  },
  {
    id: 'fis-r3-q015',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q015',
      question:
        'Un paciente hipertenso presenta potasio plasmático bajo, alcalosis metabólica, aldosterona alta y renina suprimida. El diagnóstico es:',
      options: [
        'Hiperaldosteronismo secundario por estenosis de la arteria renal',
        'Hiperaldosteronismo primario, por secreción autónoma de aldosterona',
        'Enfermedad de Addison',
        'SIADH',
      ],
      correctIndex: 1,
      explanation:
        'La aldosterona autónoma retiene sodio, expande el volumen y suprime la renina; la pérdida urinaria de potasio e hidrógeno da hipopotasemia y alcalosis. En el secundario la renina estaría alta.',
      conceptRef: 'Hiperaldosteronismo primario',
    },
  },
  {
    id: 'fis-r3-q016',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q016',
      question:
        'En una persona sana, la secreción de cortisol sigue un ritmo circadiano cuyo máximo se alcanza:',
      options: [
        'A medianoche, durante el sueño profundo',
        'Al final de la tarde, tras la última comida',
        'En las primeras horas de la mañana, al despertar',
        'No tiene ritmo: es constante durante las 24 horas',
      ],
      correctIndex: 2,
      explanation:
        'El eje CRH-ACTH-cortisol tiene su pico al amanecer y su mínimo cerca de la medianoche; el estrés puede elevarlo en cualquier momento.',
      conceptRef: 'Ritmo circadiano del cortisol',
    },
  },
  {
    id: 'fis-r3-q017',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q017',
      question:
        'Una paciente con obesidad central, estrías violáceas e hipertensión tiene cortisol alto y ACTH suprimida. La localización más probable es:',
      options: [
        'Un tumor suprarrenal productor de cortisol, que frena la ACTH por retroalimentación',
        'Un adenoma hipofisario productor de ACTH',
        'Un tumor ectópico productor de ACTH',
        'La administración de glucocorticoides inhalados a dosis bajas',
      ],
      correctIndex: 0,
      explanation:
        'Cortisol alto con ACTH baja indica autonomía suprarrenal: el exceso de cortisol suprime el eje. Con adenoma hipofisario o ACTH ectópica, la ACTH estaría alta.',
      conceptRef: 'Síndrome de Cushing ACTH-independiente',
    },
  },
  {
    id: 'fis-r3-q018',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q018',
      question:
        'Un paciente con insuficiencia suprarrenal secundaria por lesión hipofisaria se diferencia del Addison primario porque:',
      options: [
        'Presenta hiperpigmentación marcada e hiperpotasemia',
        'Tiene cortisol alto y ACTH baja',
        'Presenta hipertensión e hipopotasemia',
        'No hay hiperpigmentación y la aldosterona está relativamente conservada, porque depende de la angiotensina II y del potasio, no de la ACTH',
      ],
      correctIndex: 3,
      explanation:
        'Sin ACTH cae el cortisol, pero la zona glomerular sigue respondiendo a la angiotensina II y al K+, así que la aldosterona se conserva y no hay hiperpigmentación por POMC.',
      conceptRef: 'Insuficiencia suprarrenal secundaria vs. primaria',
    },
  },
  {
    id: 'fis-r3-q019',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q019',
      question:
        'La debilidad muscular proximal y la pérdida de masa muscular en el exceso crónico de cortisol se deben a:',
      options: [
        'Efecto anabólico proteico del cortisol sobre el músculo',
        'Catabolismo proteico muscular, con movilización de aminoácidos hacia la gluconeogénesis hepática',
        'Bloqueo de los receptores de acetilcolina en la placa motora',
        'Hipopotasemia por exceso de aldosterona',
      ],
      correctIndex: 1,
      explanation:
        'El cortisol es catabólico para el músculo y el tejido conectivo: degrada proteínas y aporta sustratos para fabricar glucosa, lo que explica debilidad, estrías y mala cicatrización.',
      conceptRef: 'Catabolismo proteico por cortisol',
    },
  },
  {
    id: 'fis-r3-q020',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q020',
      question:
        '¿Cuál de los siguientes es un efecto de la insulina sobre el músculo esquelético y el tejido adiposo?',
      options: [
        'Estimula la lipólisis y la liberación de ácidos grasos',
        'Inhibe la síntesis de proteínas y de glucógeno',
        'Aumenta la captación de glucosa mediante la translocación de GLUT-4 a la membrana',
        'Estimula la gluconeogénesis hepática',
      ],
      correctIndex: 2,
      explanation:
        'La insulina recluta transportadores GLUT-4 en músculo y adipocito, y favorece glucogénesis, lipogénesis y síntesis proteica: es la hormona anabólica y de almacenamiento.',
      conceptRef: 'Insulina y translocación de GLUT-4',
    },
  },
  {
    id: 'fis-r3-q021',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q021',
      question:
        'Un hombre asintomático tiene HbA1c de 6,8% confirmada en una segunda medición. La interpretación correcta es:',
      options: [
        'Valor normal, porque el corte diagnóstico es 7,5%',
        'Prediabetes, porque la HbA1c no sirve para diagnosticar',
        'Diabetes solo si además la glucemia en ayunas supera 200 mg/dL',
        'Cumple criterio diagnóstico de diabetes mellitus, porque el corte de HbA1c es mayor o igual a 6,5%',
      ],
      correctIndex: 3,
      explanation:
        'La ADA diagnostica diabetes con HbA1c mayor o igual a 6,5%, glucemia en ayunas mayor o igual a 126 mg/dL, 200 mg/dL a las 2 horas de la sobrecarga o al azar con síntomas, confirmando el resultado si no hay hiperglucemia inequívoca.',
      conceptRef: 'Criterios diagnósticos de diabetes (HbA1c)',
    },
  },
  {
    id: 'fis-r3-q022',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q022',
      question: 'Relaciona cada tipo celular del islote pancreático con su secreción principal:',
      options: [
        'Alfa: insulina; beta: glucagón; delta: somatostatina',
        'Alfa: glucagón; beta: insulina; delta: somatostatina',
        'Alfa: somatostatina; beta: glucagón; delta: insulina',
        'Alfa: glucagón; beta: somatostatina; delta: insulina',
      ],
      correctIndex: 1,
      explanation:
        'Las células alfa secretan glucagón, las beta insulina y las delta somatostatina, que inhibe localmente a ambas vecinas.',
      conceptRef: 'Células del islote pancreático',
    },
  },
  {
    id: 'fis-r3-q023',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-masculino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q023',
      question:
        'Un niño con criptorquidia bilateral no tratada llega a la adultez con infertilidad, pero con caracteres sexuales secundarios normales. La explicación es:',
      options: [
        'La temperatura abdominal, mayor que la escrotal, daña la espermatogénesis, mientras las células de Leydig siguen produciendo testosterona',
        'La falta de descenso impide la secreción de LH hipofisaria',
        'Los testículos intraabdominales no reciben FSH',
        'La testosterona no puede salir del abdomen hacia la circulación',
      ],
      correctIndex: 0,
      explanation:
        'La espermatogénesis requiere una temperatura unos grados menor que la corporal, por eso el escroto la regula; la producción de testosterona por Leydig es menos sensible a la temperatura.',
      conceptRef: 'Criptorquidia y temperatura escrotal',
    },
  },
  {
    id: 'fis-r3-q024',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-masculino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q024',
      question:
        'En el varón, la inhibina B secretada por las células de Sertoli ejerce retroalimentación negativa selectiva sobre:',
      options: [
        'La LH hipofisaria',
        'La testosterona de las células de Leydig',
        'La FSH hipofisaria',
        'La prolactina',
      ],
      correctIndex: 2,
      explanation:
        'La inhibina B frena específicamente la FSH, mientras que la testosterona frena sobre todo la GnRH y la LH. Así se regula por separado cada gonadotropina.',
      conceptRef: 'Inhibina B y retroalimentación sobre FSH',
    },
  },
  {
    id: 'fis-r3-q025',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-femenino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q025',
      question:
        'Mujer de 52 años con sofocos, sudoración nocturna y amenorrea de 14 meses. El perfil hormonal esperado es:',
      options: [
        'Estradiol bajo con FSH y LH elevadas',
        'Estradiol alto con FSH suprimida',
        'Progesterona alta con LH elevada',
        'Estradiol bajo con FSH y LH bajas',
      ],
      correctIndex: 0,
      explanation:
        'Al agotarse los folículos cae el estradiol y se pierde la retroalimentación negativa: FSH y LH suben. Es un hipogonadismo hipergonadotrópico, típico de la menopausia.',
      conceptRef: 'Perfil hormonal de la menopausia',
    },
  },
  {
    id: 'fis-r3-q026',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-masculino',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q026',
      question:
        'La fructosa que sirve de fuente de energía a los espermatozoides en el semen proviene principalmente de:',
      options: ['La próstata', 'Las glándulas de Cowper', 'El epidídimo', 'Las vesículas seminales'],
      correctIndex: 3,
      explanation:
        'Las vesículas seminales aportan la mayor parte del volumen seminal y su fructosa; la próstata aporta un líquido alcalino con citrato y enzimas.',
      conceptRef: 'Composición del semen y vesículas seminales',
    },
  },
  {
    id: 'fis-r3-q027',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-lcr-circulacion-cerebral',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q027',
      question: 'Sobre la dinámica del líquido cefalorraquídeo, la afirmación correcta es:',
      options: [
        'Se producen unos 500 mL diarios en los plexos coroideos, con un volumen total cercano a 150 mL que se renueva varias veces al día',
        'Se producen unos 50 mL diarios y el volumen total es de 500 mL',
        'El LCR no se renueva: es el mismo durante toda la vida',
        'Se produce en las vellosidades aracnoideas y se reabsorbe en los plexos coroideos',
      ],
      correctIndex: 0,
      explanation:
        'Los plexos coroideos forman cerca de 500 mL por día; como el volumen total es de unos 150 mL, el LCR se recambia unas tres veces diarias y se reabsorbe en las vellosidades aracnoideas.',
      conceptRef: 'Producción y reabsorción del LCR',
    },
  },
  {
    id: 'fis-r3-q028',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sensibilidad',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q028',
      question: 'Una hemisección medular derecha a nivel torácico produce, por debajo de la lesión:',
      options: [
        'Pérdida de dolor y temperatura del lado derecho y de propiocepción del izquierdo',
        'Pérdida de todas las sensibilidades del lado derecho',
        'Pérdida de propiocepción y debilidad motora del lado derecho, con pérdida de dolor y temperatura del lado izquierdo',
        'Solo debilidad motora bilateral, sin cambios sensitivos',
      ],
      correctIndex: 2,
      explanation:
        'Es el síndrome de Brown-Séquard: la columna dorsal y la vía corticoespinal ya cruzaron o cruzan arriba, así que fallan del mismo lado; la vía espinotalámica cruza en la médula, así que el dolor y la temperatura se pierden del lado opuesto.',
      conceptRef: 'Síndrome de Brown-Séquard',
    },
  },
  {
    id: 'fis-r3-q029',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reflejo',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q029',
      question: 'La fibra aferente primaria (Ia) del huso muscular se activa sobre todo ante:',
      options: [
        'La tensión desarrollada por el músculo al contraerse contra una carga',
        'El estiramiento del músculo, en especial su velocidad y longitud',
        'La temperatura del músculo',
        'La concentración de potasio extracelular',
      ],
      correctIndex: 1,
      explanation:
        'El huso detecta cambios de longitud: sus aferencias Ia informan del estiramiento. La tensión la detecta el órgano tendinoso de Golgi, con aferencias Ib.',
      conceptRef: 'Huso muscular y fibras aferentes Ia',
    },
  },
  {
    id: 'fis-r3-q030',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reflejo',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q030',
      question:
        'Al levantar una carga muy pesada, el músculo de repente se relaja y suelta el peso. El mecanismo protector es:',
      options: [
        'El reflejo miotático, por activación de las aferencias Ia',
        'La inhibición recíproca del agonista por el antagonista',
        'La coactivación alfa-gamma',
        'El reflejo tendinoso de Golgi: las aferencias Ib, ante tensión excesiva, inhiben las motoneuronas alfa del mismo músculo',
      ],
      correctIndex: 3,
      explanation:
        'El órgano tendinoso de Golgi sensa la tensión; si es excesiva, interneuronas inhibitorias frenan la motoneurona alfa homónima y protegen tendón y músculo.',
      conceptRef: 'Reflejo tendinoso de Golgi (fibras Ib)',
    },
  },
  {
    id: 'fis-r3-q031',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reflejo',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q031',
      question: 'El reflejo de estiramiento o miotático, como el rotuliano, se caracteriza por ser:',
      options: [
        'Polisináptico, con interneuronas excitadoras en la médula',
        'Monosináptico: la aferencia Ia hace sinapsis directa con la motoneurona alfa del mismo músculo',
        'Dependiente de la corteza motora para completarse',
        'Mediado por aferencias Ib del órgano tendinoso de Golgi',
      ],
      correctIndex: 1,
      explanation:
        'Es el arco reflejo más simple: receptor del huso, aferencia Ia, sinapsis directa con la motoneurona alfa y contracción del músculo estirado.',
      conceptRef: 'Reflejo miotático monosináptico',
    },
  },
  {
    id: 'fis-r3-q032',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sistema-motor',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q032',
      question:
        'Un paciente presenta atrofia muscular marcada, fasciculaciones, hipotonía e hiporreflexia en un miembro. La lesión está en:',
      options: [
        'La motoneurona inferior (alfa) o su axón periférico',
        'El tracto corticoespinal lateral',
        'La corteza motora primaria',
        'Los ganglios basales',
      ],
      correctIndex: 0,
      explanation:
        'Atrofia, fasciculaciones, hipotonía e hiporreflexia forman el síndrome de motoneurona inferior. La lesión piramidal da lo contrario: hipertonía e hiperreflexia, sin atrofia importante.',
      conceptRef: 'Síndrome de motoneurona inferior',
    },
  },
  {
    id: 'fis-r3-q033',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sistema-limbico',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q033',
      question:
        'Un paciente con lesión bilateral de la amígdala no reconoce el miedo en los rostros ajenos y se acerca sin temor a situaciones peligrosas. Esto indica que la amígdala participa en:',
      options: [
        'La formación de recuerdos explícitos nuevos',
        'El control del tono muscular postural',
        'La comprensión del lenguaje hablado',
        'La valoración emocional de los estímulos, en especial la detección de amenazas y el miedo',
      ],
      correctIndex: 3,
      explanation:
        'La amígdala asigna valor emocional, sobre todo de peligro, a los estímulos y activa respuestas de defensa vía hipotálamo y tronco encefálico.',
      conceptRef: 'Amígdala y procesamiento del miedo',
    },
  },
  {
    id: 'fis-r3-q034',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-vision',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q034',
      question: 'Una lesión compresiva en el centro del quiasma óptico produce clásicamente:',
      options: [
        'Hemianopsia homónima derecha',
        'Hemianopsia bitemporal, por afectación de las fibras nasales que cruzan en el quiasma',
        'Ceguera total de un ojo',
        'Cuadrantanopsia superior bilateral',
      ],
      correctIndex: 1,
      explanation:
        'Las fibras de la retina nasal cruzan en el quiasma y llevan la visión del campo temporal; al comprimirse el centro se pierde el campo temporal de ambos ojos.',
      conceptRef: 'Lesión del quiasma óptico y hemianopsia bitemporal',
    },
  },
  {
    id: 'fis-r3-q035',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-lcr-circulacion-cerebral',
    source: 'Repaso 01 · Fisiología',
    data: {
      id: 'fis-r3-q035',
      question: 'Un lactante con obstrucción del acueducto cerebral desarrolla hidrocefalia porque:',
      options: [
        'Aumenta la producción de LCR en los plexos coroideos',
        'El LCR no puede pasar de los ventrículos laterales y tercero al cuarto ventrículo y al espacio subaracnoideo, y se acumula',
        'Las vellosidades aracnoideas producen LCR en exceso',
        'Disminuye la presión venosa en los senos durales',
      ],
      correctIndex: 1,
      explanation:
        'El acueducto de Silvio comunica el tercer con el cuarto ventrículo; su obstrucción impide la circulación del LCR hacia su sitio de reabsorción y dilata los ventrículos suprayacentes.',
      conceptRef: 'Hidrocefalia obstructiva del acueducto de Silvio',
    },
  },
  {
    id: 'fis-r3-q036',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-femenino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q036',
      question:
        'En la primera mitad del ciclo menstrual, el estradiol creciente del folículo dominante produce sobre el endometrio:',
      options: [
        'Descamación y sangrado menstrual',
        'Transformación secretora con glándulas tortuosas',
        'Proliferación del endometrio, con aumento de su grosor y de sus glándulas',
        'Atrofia endometrial por falta de progesterona',
      ],
      correctIndex: 2,
      explanation:
        'Es la fase proliferativa: el estradiol hace crecer el endometrio. La progesterona, después de la ovulación, lo vuelve secretor.',
      conceptRef: 'Fase proliferativa del ciclo endometrial',
    },
  },
  {
    id: 'fis-r3-q037',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-embarazo-parto-lactancia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q037',
      question: 'Si ocurre la fecundación, el cuerpo lúteo no degenera gracias a:',
      options: [
        'El pico de LH de mitad de ciclo',
        'La caída de la progesterona',
        'El aumento de FSH hipofisaria',
        'La hCG secretada por el trofoblasto, que actúa como una LH y mantiene la producción de progesterona',
      ],
      correctIndex: 3,
      explanation:
        'La gonadotropina coriónica humana rescata al cuerpo lúteo en las primeras semanas, hasta que la placenta produce progesterona suficiente.',
      conceptRef: 'Rescate del cuerpo lúteo por hCG',
    },
  },
  {
    id: 'fis-r3-q038',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-femenino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q038',
      question:
        'El pico ovulatorio de LH se desencadena por un cambio en la retroalimentación del estradiol que consiste en:',
      options: [
        'Retroalimentación negativa permanente del estradiol sobre la hipófisis',
        'Retroalimentación positiva: estradiol alto y sostenido del folículo maduro estimula la liberación masiva de LH',
        'Inhibición de la GnRH por la progesterona',
        'Estimulación directa de la tiroides por el estradiol',
      ],
      correctIndex: 1,
      explanation:
        'Con estradiol bajo o moderado hay freno, pero cuando el folículo maduro mantiene estradiol alto por unas 36 a 48 horas, el efecto se invierte y dispara el pico de LH que ovula.',
      conceptRef: 'Retroalimentación positiva del estradiol y pico de LH',
    },
  },
  {
    id: 'fis-r3-q039',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-femenino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q039',
      question: 'La selección de un único folículo dominante en cada ciclo se explica en parte porque:',
      options: [
        'El estradiol y la inhibina del folículo dominante suprimen la FSH, y los folículos menos sensibles dejan de crecer',
        'La LH destruye a los demás folículos',
        'La progesterona bloquea el crecimiento de los folículos secundarios',
        'Solo un folículo recibe irrigación sanguínea en cada ciclo',
      ],
      correctIndex: 0,
      explanation:
        'El folículo más sensible a la FSH produce estradiol e inhibina, baja la FSH y deja sin estímulo a los demás, que entran en atresia.',
      conceptRef: 'Selección del folículo dominante',
    },
  },
  {
    id: 'fis-r3-q040',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-embarazo-parto-lactancia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q040',
      question:
        'Una madre produce poca leche desde el inicio, aunque el bebé succiona y hay eyección. La hormona cuya acción es insuficiente en este caso es:',
      options: [
        'La prolactina, que estimula la síntesis de leche en las células alveolares',
        'La oxitocina, que contrae las células mioepiteliales',
        'La FSH, que estimula el folículo ovárico',
        'La aldosterona, que retiene sodio',
      ],
      correctIndex: 0,
      explanation:
        'Producir y eyectar son funciones distintas: la prolactina manda en la producción de leche y la oxitocina en su eyección.',
      conceptRef: 'Prolactina vs. oxitocina en la lactancia',
    },
  },
  {
    id: 'fis-r3-q041',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-embarazo-parto-lactancia',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q041',
      question:
        'Durante el trabajo de parto, la distensión del cuello uterino aumenta la liberación de oxitocina y las contracciones se hacen más fuertes. Este circuito es un ejemplo de:',
      options: [
        'Retroalimentación negativa larga',
        'Control por la osmolaridad plasmática',
        'Retroalimentación positiva, que se mantiene hasta que nace el bebé y cesa el estímulo',
        'Inhibición recíproca medular',
      ],
      correctIndex: 2,
      explanation:
        'Cada contracción distiende más el cuello y libera más oxitocina; el circuito se autoamplifica y termina con el nacimiento, cuando desaparece el estímulo.',
      conceptRef: 'Reflejo de Ferguson y oxitocina en el parto',
    },
  },
  {
    id: 'fis-r3-q042',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-reproductor-masculino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q042',
      question:
        'El proceso completo de la espermatogénesis, de espermatogonia a espermatozoide, dura aproximadamente:',
      options: [
        '24 horas',
        '7 días',
        'Un ciclo menstrual, 28 días',
        'Unos 74 días, sostenido por las células de Sertoli bajo acción de FSH y testosterona',
      ],
      correctIndex: 3,
      explanation:
        'La espermatogénesis es un proceso continuo y prolongado de unos 74 días, apoyado y nutrido por las células de Sertoli dentro de los túbulos seminíferos.',
      conceptRef: 'Duración y control de la espermatogénesis',
    },
  },
  {
    id: 'fis-r3-q043',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q043',
      question:
        'La GnRH hipotalámica se secreta en pulsos. Si se administrara de forma continua, el efecto sobre la hipófisis sería:',
      options: [
        'Aumento sostenido de FSH y LH',
        'Desensibilización de las células gonadotropas, con caída de FSH y LH',
        'Aumento selectivo de prolactina',
        'Ningún cambio, porque la hipófisis no detecta el patrón temporal',
      ],
      correctIndex: 1,
      explanation:
        'Las células gonadotropas necesitan pulsos de GnRH; la exposición continua desensibiliza sus receptores y suprime FSH y LH, principio usado en algunos tratamientos.',
      conceptRef: 'Secreción pulsátil vs. continua de GnRH',
    },
  },
  {
    id: 'fis-r3-q044',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q044',
      question:
        'Ante una hemorragia con caída del volumen arterial efectivo, la angiotensina II contribuye a compensar porque:',
      options: [
        'Produce vasodilatación y natriuresis',
        'Inhibe la secreción de aldosterona y de ADH',
        'Vasoconstriñe, estimula la aldosterona y la sed, y favorece la retención de sodio y agua',
        'Aumenta la filtración glomerular al dilatar la arteriola aferente',
      ],
      correctIndex: 2,
      explanation:
        'La angiotensina II es vasoconstrictora y activa aldosterona, ADH y sed: defiende la presión arterial y el volumen extracelular.',
      conceptRef: 'Efectos integrados de la angiotensina II',
    },
  },
  {
    id: 'fis-r3-q045',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q045',
      question: 'Un aumento de apenas 1 a 2% de la osmolaridad plasmática produce principalmente:',
      options: [
        'Supresión de la ADH y diuresis acuosa',
        'Aumento de la secreción de aldosterona',
        'Disminución de la sed',
        'Liberación de ADH y sensación de sed, detectados por osmorreceptores hipotalámicos',
      ],
      correctIndex: 3,
      explanation:
        'Los osmorreceptores son muy sensibles: pequeños aumentos de osmolaridad liberan ADH para retener agua y activan la sed para incorporarla.',
      conceptRef: 'Osmorreceptores, ADH y sed',
    },
  },
  {
    id: 'fis-r3-q046',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-gh',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q046',
      question:
        'Un hombre de 45 años nota aumento del tamaño de la mandíbula y de las manos, sudoración excesiva y glucemia en ayunas de 138 mg/dL. El trastorno hormonal de fondo es:',
      options: [
        'Exceso de GH en la vida adulta, con efecto antiinsulínico que eleva la glucosa',
        'Déficit de GH con resistencia a la insulina',
        'Exceso de prolactina con hipoglucemia',
        'Déficit de cortisol con hiperglucemia',
      ],
      correctIndex: 0,
      explanation:
        'Es acromegalia: el exceso de GH engrosa tejidos y, por su acción antiinsulínica, genera intolerancia a la glucosa o diabetes secundaria.',
      conceptRef: 'Acromegalia y efecto antiinsulínico de la GH',
    },
  },
  {
    id: 'fis-r3-q047',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q047',
      question:
        'Una mujer con aumento de peso, estreñimiento, piel seca y colesterol elevado tiene T4 libre baja y TSH de 28 mUI/L. El mecanismo del colesterol alto es:',
      options: [
        'Aumento de la síntesis hepática de colesterol por la TSH',
        'Disminución de la excreción biliar por la falta de T4',
        'Menor expresión hepática de receptores de LDL y menor degradación del colesterol por déficit de hormonas tiroideas',
        'Aumento de la absorción intestinal de grasas',
      ],
      correctIndex: 2,
      explanation:
        'Las hormonas tiroideas favorecen la captación y degradación hepática del colesterol; al faltar, el colesterol plasmático sube, dato típico del hipotiroidismo primario.',
      conceptRef: 'Hipotiroidismo e hipercolesterolemia',
    },
  },
  {
    id: 'fis-r3-q048',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q048',
      question: 'La somatostatina secretada por las células delta del páncreas actúa localmente para:',
      options: [
        'Estimular la secreción de insulina y glucagón',
        'Inhibir la secreción de insulina y de glucagón, y frenar la motilidad y secreción gastrointestinal',
        'Convertir la testosterona en estradiol',
        'Estimular la liberación de GH hipofisaria',
      ],
      correctIndex: 1,
      explanation:
        'Es un freno paracrino general: inhibe insulina, glucagón y varias funciones digestivas, enlenteciendo la absorción de nutrientes.',
      conceptRef: 'Somatostatina pancreática paracrina',
    },
  },
  {
    id: 'fis-r3-q049',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q049',
      question:
        'Un paciente con Addison conocido suspende su medicación y llega con hipotensión grave, vómitos, hiponatremia, hiperpotasemia e hipoglucemia. El cuadro corresponde a:',
      options: [
        'Exceso de glucocorticoides exógenos',
        'Hiperaldosteronismo primario',
        'Tormenta tiroidea',
        'Crisis suprarrenal, por falta aguda de cortisol y aldosterona',
      ],
      correctIndex: 3,
      explanation:
        'Sin cortisol ni aldosterona no se mantiene el tono vascular ni el sodio: colapso circulatorio, con hiperpotasemia e hipoglucemia. Es una emergencia.',
      conceptRef: 'Crisis suprarrenal aguda',
    },
  },
  {
    id: 'fis-r3-q050',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q050',
      question:
        'Un adolescente con diabetes tipo 1 sin insulina desarrolla respiración profunda y rápida, aliento cetónico y acidosis metabólica. La base fisiopatológica es:',
      options: [
        'Resistencia periférica a la insulina con hiperinsulinemia',
        'Falta absoluta de insulina: lipólisis masiva, producción hepática de cuerpos cetónicos y acidosis',
        'Exceso de glucagón sin cambios en la insulina',
        'Retención de bicarbonato por el riñón',
      ],
      correctIndex: 1,
      explanation:
        'Sin insulina el tejido adiposo libera ácidos grasos, el hígado los convierte en cuerpos cetónicos ácidos y la respiración profunda compensa la acidosis.',
      conceptRef: 'Cetoacidosis diabética en DBT tipo 1',
    },
  },
  {
    id: 'fis-r3-q051',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q051',
      question:
        'En la evolución natural de la diabetes tipo 2, tras años de resistencia a la insulina, la glucemia empeora porque:',
      options: [
        'Las células beta se agotan y la secreción de insulina se vuelve insuficiente',
        'Aparecen anticuerpos contra las células beta en todos los casos',
        'El riñón deja de excretar glucosa',
        'Aumenta la secreción de somatostatina hipotalámica',
      ],
      correctIndex: 0,
      explanation:
        'La hiperinsulinemia compensadora no se sostiene indefinidamente: la función beta declina y la insulina ya no alcanza para vencer la resistencia periférica.',
      conceptRef: 'Fallo de células beta en DBT tipo 2',
    },
  },
  {
    id: 'fis-r3-q052',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q052',
      question:
        'Durante el ayuno prolongado, el glucagón aumenta. ¿Cuál de estos estímulos también favorece su secreción?',
      options: [
        'La hiperglucemia posprandial',
        'La insulina en concentraciones altas',
        'La somatostatina pancreática',
        'Los aminoácidos plasmáticos, por ejemplo tras una comida proteica',
      ],
      correctIndex: 3,
      explanation:
        'El glucagón responde a la hipoglucemia y también a los aminoácidos, para convertirlos en glucosa hepática y evitar la hipoglucemia cuando se secreta insulina tras comer proteínas.',
      conceptRef: 'Estímulo de glucagón por aminoácidos',
    },
  },
  {
    id: 'fis-r3-q053',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-endocrino',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q053',
      question:
        'Ante una hipoglucemia aguda, la primera hormona contrarreguladora que actúa para recuperar la glucemia es:',
      options: [
        'El cortisol, en los primeros minutos',
        'La GH, en los primeros minutos',
        'La aldosterona',
        'El glucagón, seguido por la adrenalina; cortisol y GH actúan en fases más tardías',
      ],
      correctIndex: 3,
      explanation:
        'Glucagón y adrenalina responden en minutos estimulando la producción hepática de glucosa; cortisol y GH sostienen la contrarregulación horas después.',
      conceptRef: 'Hormonas contrarreguladoras de hipoglucemia',
    },
  },
  {
    id: 'fis-r3-q054',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sensibilidad',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q054',
      question:
        'Las fibras que llevan la propiocepción y el tacto fino de la pierna ascienden por la médula en el fascículo:',
      options: [
        'Grácil, medial en la columna dorsal',
        'Cuneiforme, lateral en la columna dorsal',
        'Espinotalámico lateral',
        'Espinocerebeloso posterior',
      ],
      correctIndex: 0,
      explanation:
        'El fascículo grácil lleva la información de la mitad inferior del cuerpo y el cuneiforme, la de la mitad superior, ambos por la columna dorsal ipsilateral.',
      conceptRef: 'Sistema columna dorsal: fascículo grácil',
    },
  },
  {
    id: 'fis-r3-q055',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sensibilidad',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q055',
      question:
        'Un paciente pierde la sensibilidad al dolor y la temperatura en la pierna izquierda, pero conserva el tacto fino y la vibración de ese lado. La lesión más probable afecta:',
      options: [
        'La columna dorsal izquierda',
        'El lemnisco medial derecho en el bulbo',
        'La vía espinotalámica, que ya cruzó en la médula y asciende por el lado derecho',
        'La corteza somatosensorial izquierda',
      ],
      correctIndex: 2,
      explanation:
        'Dolor y temperatura viajan por la vía anterolateral, que cruza en la médula; el tacto fino y la vibración viajan por la columna dorsal, por eso se conservan.',
      conceptRef: 'Vía espinotalámica (anterolateral)',
    },
  },
  {
    id: 'fis-r3-q056',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sistema-motor',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q056',
      question:
        'La planificación y programación de movimientos complejos, antes de ejecutarlos, depende sobre todo de:',
      options: [
        'La corteza premotora y el área motora suplementaria, que envían el plan a la corteza motora primaria',
        'El órgano tendinoso de Golgi',
        'La vía espinocerebelosa dorsal',
        'Las motoneuronas gamma',
      ],
      correctIndex: 0,
      explanation:
        'La corteza motora primaria ejecuta, pero las áreas premotora y suplementaria organizan la secuencia y preparan el movimiento, en conexión con ganglios basales y cerebelo.',
      conceptRef: 'Corteza premotora y área motora suplementaria',
    },
  },
  {
    id: 'fis-r3-q057',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sistema-motor',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q057',
      question:
        'La minoría de fibras corticoespinales que desciende sin cruzar en las pirámides forma el tracto corticoespinal anterior, que controla principalmente:',
      options: [
        'Los movimientos finos de los dedos de la mano contralateral',
        'La musculatura axial y proximal, con influencia bilateral',
        'La sensibilidad dolorosa del tronco',
        'Los reflejos tendinosos de los miembros inferiores',
      ],
      correctIndex: 1,
      explanation:
        'El tracto anterior desciende ipsilateral y termina en segmentos cervicales y torácicos altos, sobre motoneuronas de músculos axiales y proximales, cruzando luego a nivel segmentario.',
      conceptRef: 'Tracto corticoespinal anterior',
    },
  },
  {
    id: 'fis-r3-q058',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sensibilidad',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q058',
      question:
        'En la corteza somatosensorial primaria, las áreas de mayor representación corresponden a:',
      options: [
        'El tronco y la espalda',
        'Los labios y las manos, por su gran densidad de receptores y discriminación táctil',
        'La cadera y el muslo',
        'La pared abdominal',
      ],
      correctIndex: 1,
      explanation:
        'Como en el homúnculo motor, la representación es proporcional a la precisión sensitiva: labios, lengua y dedos ocupan áreas enormes.',
      conceptRef: 'Homúnculo somatosensorial',
    },
  },
  {
    id: 'fis-r3-q059',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-memoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q059',
      question:
        'Un paciente habla con fluidez pero con palabras sin sentido y no comprende lo que se le dice. La lesión está en:',
      options: [
        'El área de Broca, en el lóbulo frontal',
        'La corteza motora primaria',
        'El área de Wernicke, en la región temporoparietal posterior del hemisferio dominante',
        'El cerebelo',
      ],
      correctIndex: 2,
      explanation:
        'Es la afasia de Wernicke o receptiva: falla la comprensión y el habla, aunque fluente, carece de sentido. En Broca ocurre lo inverso.',
      conceptRef: 'Área de Wernicke y afasia receptiva',
    },
  },
  {
    id: 'fis-r3-q060',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sistema-limbico',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q060',
      question:
        'Un paciente con lesión hipotalámica presenta alteraciones de la temperatura corporal, la sed y el apetito. Esto se debe a que el hipotálamo:',
      options: [
        'Es la sede de la memoria explícita',
        'Integra funciones autonómicas y endocrinas: termorregulación, hambre, sed y ritmos circadianos',
        'Procesa la visión consciente',
        'Controla la coordinación fina de los movimientos',
      ],
      correctIndex: 1,
      explanation:
        'El hipotálamo es el centro integrador vegetativo y endocrino: regula temperatura, ingesta, sed, sueño-vigilia y la hipófisis.',
      conceptRef: 'Funciones integradoras del hipotálamo',
    },
  },
  {
    id: 'fis-r3-q061',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sistema-limbico',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q061',
      question:
        'La lesión bilateral de la parte anterior de los lóbulos temporales, incluyendo la amígdala, puede producir docilidad, hipersexualidad y tendencia a llevarse objetos a la boca. Este cuadro se conoce como:',
      options: [
        'Síndrome de Brown-Séquard',
        'Enfermedad de Parkinson',
        'Afasia de Broca',
        'Síndrome de Klüver-Bucy',
      ],
      correctIndex: 3,
      explanation:
        'Al perderse la valoración emocional de la amígdala desaparecen el miedo y la agresividad normales, con conductas orales e hipersexualidad características.',
      conceptRef: 'Síndrome de Klüver-Bucy',
    },
  },
  {
    id: 'fis-r3-q062',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-memoria',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q062',
      question:
        'Un paciente con lesión hipocampal bilateral no recuerda lo que hizo hace una hora, pero aprende a tocar una melodía con la práctica sin recordar las sesiones. Esto muestra que:',
      options: [
        'Toda la memoria depende del hipocampo',
        'La memoria declarativa nueva depende del hipocampo, mientras la memoria procedimental o de habilidades se conserva',
        'La memoria procedimental depende del hipocampo y la declarativa del cerebelo',
        'El paciente simula el trastorno',
      ],
      correctIndex: 1,
      explanation:
        'El hipocampo consolida recuerdos explícitos nuevos; las habilidades motoras se aprenden por otros circuitos, como ganglios basales y cerebelo, y se preservan.',
      conceptRef: 'Hipocampo: memoria declarativa vs. procedimental',
    },
  },
  {
    id: 'fis-r3-q063',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sueno',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q063',
      question: 'Durante el sueño no REM profundo se observa en el electroencefalograma:',
      options: [
        'Actividad desincronizada de bajo voltaje, similar a la vigilia',
        'Movimientos oculares rápidos con atonía',
        'Ondas delta lentas de gran amplitud, con tono muscular conservado',
        'Ausencia total de actividad cortical',
      ],
      correctIndex: 2,
      explanation:
        'El sueño de ondas lentas muestra delta sincronizada; en esta fase se secreta gran parte de la GH. La actividad desincronizada con atonía es propia del REM.',
      conceptRef: 'Sueño no REM profundo y ondas delta',
    },
  },
  {
    id: 'fis-r3-q064',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sueno',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q064',
      question: '¿Cuál de estos fenómenos acompaña típicamente al sueño REM?',
      options: [
        'Ondas delta predominantes y reflejos aumentados',
        'Actividad cortical desincronizada, atonía muscular y sueños vívidos',
        'Disminución marcada de la actividad cerebral global',
        'Aumento sostenido del tono muscular antigravitatorio',
      ],
      correctIndex: 1,
      explanation:
        'En REM la corteza está muy activa, como despierta, pero las motoneuronas están inhibidas: hay atonía, movimientos oculares rápidos y ensoñaciones vívidas.',
      conceptRef: 'Características fisiológicas del sueño REM',
    },
  },
  {
    id: 'fis-r3-q065',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sueno',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q065',
      question: 'Una lesión extensa de la formación reticular del tronco encefálico superior produce:',
      options: [
        'Insomnio con hiperactividad cortical',
        'Temblor de reposo y rigidez',
        'Afasia motora',
        'Coma, por pérdida del sistema activador reticular ascendente que mantiene despierta la corteza',
      ],
      correctIndex: 3,
      explanation:
        'Sin el SARA la corteza no recibe la activación tónica necesaria para la vigilia, aunque la corteza misma esté intacta.',
      conceptRef: 'Sistema activador reticular ascendente (SARA)',
    },
  },
  {
    id: 'fis-r3-q066',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-ganglios-base',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q066',
      question:
        'La bradicinesia y la rigidez del Parkinson se explican por la degeneración de neuronas que secretan:',
      options: [
        'Acetilcolina en el núcleo basal de Meynert',
        'Dopamina en la sustancia negra pars compacta, que proyecta al estriado',
        'GABA en la corteza cerebelosa',
        'Noradrenalina en el locus coeruleus',
      ],
      correctIndex: 1,
      explanation:
        'La pérdida dopaminérgica nigroestriada desequilibra los ganglios basales y dificulta iniciar y escalar los movimientos.',
      conceptRef: 'Vía nigroestriada y enfermedad de Parkinson',
    },
  },
  {
    id: 'fis-r3-q067',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-cerebelo',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q067',
      question:
        'Una lesión del hemisferio cerebeloso derecho produce dismetría y temblor intencional en:',
      options: [
        'El miembro superior izquierdo',
        'Ambos miembros inferiores por igual',
        'Los miembros del lado derecho, porque el cerebelo controla la coordinación ipsilateral',
        'Solo la musculatura axial',
      ],
      correctIndex: 2,
      explanation:
        'Las vías cerebelosas cruzan dos veces, así que cada hemisferio cerebeloso coordina los miembros del mismo lado.',
      conceptRef: 'Control ipsilateral del cerebelo',
    },
  },
  {
    id: 'fis-r3-q068',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sna',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q068',
      question:
        'El origen medular de las fibras preganglionares simpáticas y parasimpáticas es, respectivamente:',
      options: [
        'Toracolumbar para el simpático y craneosacral para el parasimpático',
        'Craneosacral para el simpático y toracolumbar para el parasimpático',
        'Cervical para ambos sistemas',
        'Sacral para ambos sistemas',
      ],
      correctIndex: 0,
      explanation:
        'El simpático nace de T1 a L2 y el parasimpático del tronco encefálico y de S2 a S4, de ahí sus nombres clásicos.',
      conceptRef: 'Origen anatómico del SNA',
    },
  },
  {
    id: 'fis-r3-q069',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-sna',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q069',
      question:
        'Tras administrar atropina, un paciente presenta taquicardia, boca seca y pupilas dilatadas. La atropina actúa bloqueando:',
      options: [
        'Los receptores nicotínicos ganglionares',
        'Los receptores alfa adrenérgicos',
        'Los receptores beta adrenérgicos',
        'Los receptores muscarínicos de los órganos efectores parasimpáticos',
      ],
      correctIndex: 3,
      explanation:
        'Al bloquear el efecto parasimpático muscarínico predomina el simpático: sube la frecuencia cardíaca, cae la salivación y se dilata la pupila.',
      conceptRef: 'Bloqueo muscarínico por atropina',
    },
  },
  {
    id: 'fis-r3-q070',
    kind: 'mc',
    subjectId: 'fisiologia',
    era: 'ERA 3',
    topicId: 'fisio-tronco-vestibular',
    source: 'Repaso 02 · Fisiología',
    data: {
      id: 'fis-r3-q070',
      question:
        'En un paciente en coma, al girarle la cabeza hacia la derecha los ojos se desvían hacia la izquierda, en sentido contrario. Este hallazgo indica:',
      options: [
        'Lesión completa del tronco encefálico',
        'Integridad de las vías vestibulares y oculomotoras del tronco encefálico, con reflejo oculocefálico presente',
        'Muerte encefálica',
        'Lesión aislada de la corteza visual',
      ],
      correctIndex: 1,
      explanation:
        'El movimiento ocular compensador contrario a la cabeza muestra que el arco vestíbulo-oculomotor del tronco está intacto; su ausencia sugeriría lesión troncal.',
      conceptRef: 'Reflejo oculocefálico y tronco encefálico',
    },
  },
];
