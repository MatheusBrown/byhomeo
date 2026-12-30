import type { SyllabusRow } from './subjectsData';

export const FISIOLOGIA_ROWS: SyllabusRow[] = [
  // ===================== 1° ERA =====================
  {
    kind: 'unit',
    id: 'fisio-era-01',
    emoji: '1️⃣',
    title: 'PRIMERA ERA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap 04–37',
  },
  {
    kind: 'topic',
    id: 'fisio-membrana',
    emoji: '🧐',
    title: 'MEMBRANA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 4,
    reference: 'GUYTON • Cap - 04–05',
    introduction:
      'La membrana celular actúa como una bicapa de fosfolípidos con proteínas que regula el intercambio entre un medio extracelular rico en Na⁺, Cl⁻ y HCO₃⁻ y un medio intracelular rico en K⁺, fosfatos y proteínas. En este tema se integran los mecanismos de difusión, ósmosis y transporte activo sostenidos por la bomba Na⁺/K⁺, junto con la generación del potencial de reposo según Nernst y Goldman y el potencial de acción todo o nada con propagación saltatoria en fibras mielínicas. @By.homeo',
    objectives: [
      'Diferenciar difusión simple, difusión facilitada, transporte activo primario (Na⁺/K⁺-ATPasa) y cotransporte/contratransporte.',
      'Explicar el papel de la permeabilidad al K⁺ en el potencial de membrana en reposo.',
      'Describir las fases del potencial de acción y los períodos refractarios absoluto y relativo.',
    ],
    multipleChoice: [
      {
        id: 'fmem-mc-1',
        question:
          '¿Qué ion determina de manera predominante el potencial de membrana en reposo (-70 a -90 mV) de una célula excitable?',
        options: [
          'El potasio (K⁺), por su elevada permeabilidad a través de canales de fuga en reposo',
          'El calcio (Ca²⁺) extracelular',
          'El bicarbonato (HCO₃⁻)',
          'El sodio (Na⁺), por tener conductancia máxima en reposo',
        ],
        correctIndex: 0,
        explanation:
          'En reposo la membrana es mucho más permeable al K⁺ que al Na⁺, por lo que el potencial de membrana se acerca al potencial de equilibrio del K⁺.',
        conceptRef: 'GUYTON • Cap - 05 · Potencial de reposo',
      },
      {
        id: 'fmem-mc-2',
        question:
          '¿A qué se debe el período refractario absoluto inmediatamente después de la despolarización?',
        options: [
          'A la inactivación de la compuerta h de los canales de Na⁺ voltaje-dependientes',
          'Al cierre irreversible de la bomba Na⁺/K⁺-ATPasa',
          'A la apertura de canales de Cl⁻',
          'Al agotamiento de fosfolípidos de membrana',
        ],
        correctIndex: 0,
        explanation:
          'Mientras los canales de Na⁺ estén inactivados, ningún estímulo por intenso que sea puede desencadenar un nuevo potencial de acción hasta que la membrana se repolarice.',
        conceptRef: 'GUYTON • Cap - 05 · Períodos refractarios',
      },
    ],
    oralQuestions: [
      {
        id: 'fmem-oral-1',
        prompt:
          'Explicá cómo mantiene la bomba Na⁺/K⁺-ATPasa el volumen celular y el gradiente electroquímico.',
        expectedAnswer:
          'La bomba expulsa 3 Na⁺ e introduce 2 K⁺ hidrolizando 1 ATP. Al ser electrogénica aporta una pequeña negatividad directa y, fundamentalmente, mantiene los gradientes de concentración que sostienen el potencial de reposo y evitan la entrada osmótica excesiva de agua hacia la célula.',
        keyCriteria: [
          'Estequiometría 3 Na⁺ afuera / 2 K⁺ adentro con gasto de ATP',
          'Mantenimiento de gradientes para potencial de reposo y cotransportes',
          'Prevención de tumefacción osmótica celular',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-musculo-esqueletico',
    emoji: '💪🏻',
    title: 'M. ESQUELÉTICO',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap - 06–07',
    introduction:
      'El músculo esquelético representa cerca del 40 % del cuerpo y depende de la señal nerviosa para contraerse mediante el deslizamiento de actina y miosina dentro del sarcómero. Acá se recorren el acoplamiento excitación-contracción desde la acetilcolina en la placa motora hasta la liberación de Ca²⁺ por el retículo sarcoplásmico, el ciclo de puentes cruzados dependiente de ATP, las fuentes energéticas, los tipos de fibras y correlatos clínicos como miastenia gravis, botulismo, tétanos y tetania. @By.homeo',
    objectives: [
      'Secuenciar la transmisión sináptica en la unión neuromuscular y la generación del potencial de placa motora.',
      'Explicar el acoplamiento excitación-contracción y la unión de Ca²⁺ a la troponina C.',
      'Diferenciar contracción isométrica e isotónica, sumación temporal/espacial y fatiga muscular.',
    ],
    multipleChoice: [
      {
        id: 'fme-mc-1',
        question:
          '¿Qué proteína reguladora del filamento fino une Ca²⁺ durante la contracción del músculo esquelético para desplazar a la tropomiosina?',
        options: ['Troponina C', 'Calmodulina', 'Distrofina', 'Titina'],
        correctIndex: 0,
        explanation:
          'El Ca²⁺ liberado del retículo sarcoplásmico se une a la troponina C, provocando un cambio conformacional que desplaza a la tropomiosina y expone los sitios activos de la actina.',
        conceptRef: 'GUYTON • Cap - 06 · Mecanismo molecular de contracción',
      },
      {
        id: 'fme-mc-2',
        question:
          '¿Qué papel cumple la unión de una nueva molécula de ATP a la cabeza de miosina en el ciclo de los puentes cruzados?',
        options: [
          'Induce el desprendimiento de la cabeza de miosina del filamento de actina',
          'Fija permanentemente la miosina a la actina (rigor mortis)',
          'Bloquea los canales de rianodina',
          'Degrada la acetilcolina en la hendidura sináptica',
        ],
        correctIndex: 0,
        explanation:
          'La unión de ATP permite que la cabeza de miosina se separe de la actina; su hidrólisis posterior la vuelve a "cargar" para un nuevo golpe de fuerza.',
        conceptRef: 'GUYTON • Cap - 06 · Teoría de la cremallera',
      },
    ],
    oralQuestions: [
      {
        id: 'fme-oral-1',
        prompt:
          'Describí el acoplamiento excitación-contracción desde el potencial de acción en la motoneurona alfa hasta la relajación muscular.',
        expectedAnswer:
          'La motoneurona libera acetilcolina que activa receptores nicotínicos generando un potencial de acción que viaja por los túbulos T. El receptor DHPR acoplado mecánicamente abre el receptor de rianodina (RyR1) del retículo sarcoplásmico liberando Ca²⁺. El Ca²⁺ se une a troponina C habilitando el ciclo de puentes cruzados; la relajación ocurre cuando la bomba SERCA recapta activamente el Ca²⁺ al retículo sarcoplásmico.',
        keyCriteria: [
          'Unión neuromuscular: ACh -> receptor nicotínico -> potencial de acción',
          'Túbulo T (DHPR) acoplado mecánicamente a RyR1 del retículo sarcoplásmico',
          'Ca²⁺ -> troponina C -> puentes cruzados; relajación por SERCA',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-musculo-liso',
    emoji: '🥩',
    title: 'M. LISO',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    reference: 'GUYTON • Cap - 08',
    introduction:
      'El músculo liso es involuntario, carece de estrías y sarcómeros, y ancla su actina a cuerpos densos para lograr acortamientos de hasta el 80 % con mínimo gasto energético gracias al mecanismo de cerrojo y la relajación por estrés. En este tema se comparan los tipos multiunitario y unitario visceral, la activación por Ca²⁺-calmodulina y MLCK sin troponina, las ondas lentas y el acoplamiento farmacomecánico regulado por varicosidades autónomas, hormonas y factores locales. @By.homeo',
    objectives: [
      'Diferenciar estructural y funcionalmente el músculo liso unitario (uniones en hendidura) del multiunitario.',
      'Explicar la activación contráctil mediada por Ca²⁺-calmodulina y fosforilación de la cadena ligera de miosina (MLCK).',
      'Describir el mecanismo de cerrojo y el fenómeno de estrés-relajación.',
    ],
    multipleChoice: [
      {
        id: 'fml-mc-1',
        question:
          'A diferencia del músculo esquelético, el músculo liso carece de troponina. ¿Qué complejo activa la fosforilación de la miosina para iniciar su contracción?',
        options: [
          'Complejo Ca²⁺-calmodulina que activa la quinasa de la cadena ligera de miosina (MLCK)',
          'Complejo actina-tropomiosina directa',
          'Caspasa-1 dependiente de ATP',
          'Bomba Na⁺/K⁺-ATPasa',
        ],
        correctIndex: 0,
        explanation:
          'El Ca²⁺ citosólico se une a calmodulina y activa MLCK, que fosforila las cabezas reguladoras de miosina permitiendo su interacción con actina; la relajación depende de la fosfatasa de miosina (MLCP).',
        conceptRef: 'GUYTON • Cap - 08 · Base química de la contracción del músculo liso',
      },
    ],
    oralQuestions: [
      {
        id: 'fml-oral-1',
        prompt:
          'Explicá en qué consiste el mecanismo de cerrojo del músculo liso y qué ventaja energética aporta.',
        expectedAnswer:
          'Una vez contraído el músculo liso, la frecuencia de ciclado de los puentes cruzados y la actividad ATPasa disminuyen drásticamente manteniendo las cabezas de miosina unidas a la actina en estado desfosforilado o de desprendimiento lento. Esto permite sostener tono contráctil prolongado (como en vasos sanguíneos y esfínteres) con un gasto mínimo de ATP.',
        keyCriteria: [
          'Mantenimiento prolongado de tensión con mínima excitación',
          'Consumo extremadamente bajo de ATP',
          'Importancia en tono vascular y vísceras huecas',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-corazon-bomba',
    emoji: '❤️‍🩹',
    title: 'CORAZÓN COMO BOMBA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 4,
    reference: 'GUYTON • Cap - 09',
    introduction:
      'El corazón funciona como dos bombas en serie organizadas en un sincitio auricular y uno ventricular conectados únicamente por el haz AV, con un potencial de acción en meseta y un período refractario que impiden el tétanos y aseguran el llenado. Este tema reúne el acoplamiento excitación-contracción dependiente de Ca²⁺ extracelular, los volúmenes ventriculares y la fracción de eyección del 60 %, la ley de Frank-Starling, la precarga y poscarga, el control autonómico y el equilibrio entre gasto cardíaco y retorno venoso. @By.homeo',
    objectives: [
      'Explicar las 5 fases del potencial de acción ventricular y por qué el corazón no puede tetanizarse.',
      'Definir gasto cardíaco, volumen sistólico, fracción de eyección, precarga, poscarga y contractilidad.',
      'Explicar el mecanismo intrínseco de Frank-Starling y la modulación simpática/parasimpática.',
    ],
    multipleChoice: [
      {
        id: 'fcb-mc-1',
        question:
          '¿Qué corriente iónica sostiene principalmente la fase 2 (meseta) del potencial de acción del miocito ventricular?',
        options: [
          'Entrada lenta de Ca²⁺ a través de canales tipo L equilibrada con salida de K⁺',
          'Entrada masiva y sostenida de Cl⁻',
          'Cierre total de canales de calcio',
          'Inversión de la bomba Na⁺/K⁺',
        ],
        correctIndex: 0,
        explanation:
          'La entrada de Ca²⁺ por canales tipo L prolonga el potencial de acción (~250 ms) y el período refractario absoluto, impidiendo la tetanización y permitiendo el llenado diastólico.',
        conceptRef: 'GUYTON • Cap - 09 · Potencial de acción cardíaco',
      },
      {
        id: 'fcb-mc-2',
        question:
          '¿Qué establece la ley de Frank-Starling del corazón?',
        options: [
          'Dentro de límites fisiológicos, a mayor retorno venoso y volumen de fin de diástole, mayor fuerza de contracción y volumen sistólico',
          'El gasto cardíaco disminuye proporcionalmente al retorno venoso',
          'La contractilidad depende únicamente de la frecuencia cardíaca',
          'La presión aórtica cae al aumentar la resistencia periférica',
        ],
        correctIndex: 0,
        explanation:
          'El estiramiento óptimo de los sarcómeros al aumentar la precarga mejora la superposición actina-miosina y la sensibilidad al Ca²⁺ de la troponina C.',
        conceptRef: 'GUYTON • Cap - 09 · Regulación intrínseca del bombeo cardíaco',
      },
    ],
    oralQuestions: [
      {
        id: 'fcb-oral-1',
        prompt:
          'Diferenciá los efectos cronotrópico, dromotrópico, inotrópico y lusitrópico del sistema simpático sobre el corazón.',
        expectedAnswer:
          'Mediante receptores β1 acoplados a proteína Gs (↑AMPc y PKA), el simpático aumenta la frecuencia cardíaca (cronotropismo +), acelera la conducción AV (dromotropismo +), incrementa la entrada de Ca²⁺ y la fuerza contráctil (inotropismo +), y fosforila fosfolambán acelerando la recaptación de Ca²⁺ por SERCA para una relajación más rápida (lusitropismo +).',
        keyCriteria: [
          'Receptor β1 -> Gs -> AMPc -> PKA',
          'Definir las 4 propiedades (crono, dromo, ino, lusitropismo positivo)',
          'Mencionar fosfolambán/SERCA en el efecto lusitrópico',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-ciclo-cardiaco',
    emoji: '❤️‍🩹',
    title: 'CICLO CARDÍACO',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap - 09',
    introduction:
      'El ciclo cardíaco abarca todos los eventos mecánicos y eléctricos de un latido al siguiente, con una duración de 0,83 segundos a 72 latidos por minuto en la que la diástole se acorta primero al subir la frecuencia. Acá se ordenan sus siete fases, el papel del retraso AV y de la contracción auricular, el origen de los ruidos R1 y R2, el bucle presión-volumen, la ley de Laplace, Frank-Starling y la regulación por el simpático y el vago. @By.homeo',
    objectives: [
      'Identificar las fases de sístole (contracción isovolumétrica y eyección) y diástole (relajación isovolumétrica, llenado rápido, diástasis y sístole auricular).',
      'Correlacionar R1 y R2 con el cierre de válvulas auriculoventriculares y semilunares.',
      'Interpretar los desplazamientos del bucle presión-volumen frente a cambios de precarga, poscarga e inotropismo.',
    ],
    multipleChoice: [
      {
        id: 'fcc-mc-1',
        question:
          '¿Qué evento valvular marca el inicio del segundo ruido cardíaco (R2) y el comienzo de la relajación isovolumétrica?',
        options: [
          'El cierre de las válvulas semilunares (aórtica y pulmonar)',
          'El cierre de las válvulas mitral y tricúspide',
          'La apertura de la válvula mitral',
          'La contracción auricular',
        ],
        correctIndex: 0,
        explanation:
          'R2 corresponde al cierre de las válvulas aórtica y pulmonar al finalizar la eyección ventricular, coincidiendo con la incisura dícrota aórtica.',
        conceptRef: 'GUYTON • Cap - 09 · Fases y ruidos del ciclo cardíaco',
      },
      {
        id: 'fcc-mc-2',
        question:
          '¿Cómo se modifica el bucle presión-volumen del ventrículo izquierdo ante un aumento aislado de la poscarga?',
        options: [
          'Aumenta la presión sistólica alcanzada y el volumen de fin de sístole (VFS), disminuyendo el volumen sistólico',
          'Disminuye la presión máxima y aumenta el volumen sistólico',
          'Se desplaza hacia abajo sin cambiar el VFS',
          'Desaparece la contracción isovolumétrica',
        ],
        correctIndex: 0,
        explanation:
          'Mayor poscarga retrasa la apertura aórtica a mayor presión y dificulta el vaciado ventricular, generando un bucle más alto y más estrecho.',
        conceptRef: 'GUYTON • Cap - 09 · Diagrama volumen-presión',
      },
    ],
    oralQuestions: [
      {
        id: 'fcc-oral-1',
        prompt:
          'Recorré el diagrama de Wiggers explicando cuándo se abren y cierran las válvulas mitral y aórtica y qué valores típicos de volumen (VFD, VFS, VS) presenta un adulto sano.',
        expectedAnswer:
          'Al final de la diástole (VFD ~120 mL), la contracción ventricular supera la presión auricular cerrando la mitral (R1) e iniciando la contracción isovolumétrica. Al superar ~80 mmHg se abre la válvula aórtica iniciando la eyección (VS ~70 mL, fracción de eyección ~60%). Al caer la presión ventricular por debajo de la aórtica se cierra la aórtica (R2), iniciando la relajación isovolumétrica (VFS ~50 mL) hasta que la presión ventricular cae por debajo de la auricular abriendo la mitral para el llenado.',
        keyCriteria: [
          'Valores fisiológicos: VFD ~120 mL, VFS ~50 mL, VS ~70 mL, FE ~55–65%',
          'Secuencia exacta de cierre/apertura mitral y aórtica',
          'Ubicación de R1 y R2 en las fases isovolumétricas',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-ecg',
    emoji: '⚡',
    title: 'ECG (Electrocardiograma)',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap - 11–12',
    introduction:
      'El electrocardiograma registra las corrientes eléctricas de despolarización y repolarización cardíaca a través de doce derivaciones en los planos frontal y horizontal, permitiendo ubicar territorios miocárdicos y calcular el eje eléctrico normal entre -30 y +90 grados. Este tema organiza la calibración estándar, los intervalos PR, QRS y QTc, el reconocimiento de bloqueos de rama, bloqueos AV, fibrilación auricular, flutter, hipertrofias e hiperpotasemia, siguiendo un orden sistemático de lectura. @By.homeo',
    objectives: [
      'Relacionar onda P, complejo QRS y onda T con los eventos eléctricos auriculares y ventriculares.',
      'Medir frecuencia cardíaca, ritmo sinusal, intervalo PR (0,12–0,20 s) y duración normal del QRS (<0,12 s).',
      'Determinar el eje eléctrico cardíaco normal (-30° a +90°) usando DI y aVF.',
    ],
    multipleChoice: [
      {
        id: 'fecg-mc-1',
        question:
          '¿Qué representa fisiológicamente el intervalo PR (0,12 a 0,20 s) en un electrocardiograma normal?',
        options: [
          'El tiempo desde el inicio de la despolarización auricular hasta el inicio de la despolarización ventricular, incluyendo el retraso nodal AV',
          'La duración exclusiva de la repolarización ventricular',
          'El tiempo de eyección aórtica rápida',
          'La conducción retrógrada por fibras de Purkinje',
        ],
        correctIndex: 0,
        explanation:
          'El retraso fisiológico en el nodo auriculoventricular permite completar el llenado ventricular antes de la sístole ventricular y se refleja en el segmento/intervalo PR.',
        conceptRef: 'GUYTON • Cap - 11 · Ondas e intervalos del ECG',
      },
      {
        id: 'fecg-mc-2',
        question:
          'Si el complejo QRS es predominantemente positivo en DI y predominantemente positivo en aVF, ¿en qué cuadrante se ubica el eje eléctrico medio?',
        options: [
          'Cuadrante normal (entre 0° y +90°)',
          'Desviación extrema derecha (-90° a ±180°)',
          'Desviación severa a la izquierda (-30° a -90°)',
          'Desviación derecha (+90° a +180°)',
        ],
        correctIndex: 0,
        explanation:
          'DI apunta a 0° y aVF a +90°; la positividad simultánea en ambas derivaciones sitúa al vector medio QRS entre 0° y +90° (normal).',
        conceptRef: 'GUYTON • Cap - 12 · Eje eléctrico del corazón',
      },
    ],
    oralQuestions: [
      {
        id: 'fecg-oral-1',
        prompt:
          '¿Qué criterios debés verificar sistemáticamente para afirmar que un ECG presenta ritmo sinusal normal?',
        expectedAnswer:
          'Debe haber onda P presente antes de cada QRS, positiva en DI, DII y aVF (y negativa en aVR), con morfología constante; cada P seguida de un QRS con intervalo PR regular entre 0,12 y 0,20 s; intervalos R-R regulares y frecuencia cardíaca entre 60 y 100 latidos por minuto.',
        keyCriteria: [
          'Onda P positiva en DI, DII, aVF y negativa en aVR',
          'Relación 1:1 (toda P conduce a un QRS) con PR normal (0,12–0,20 s)',
          'Frecuencia entre 60 y 100 lpm y R-R regular',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-insuficiencia-cardiaca',
    emoji: '❤️‍🩹',
    title: 'INSUFICIENCIA CARDÍACA',
    tag: 'PATOLOGÍAS',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap - 22',
    introduction:
      'La insuficiencia cardíaca expresa el fracaso del corazón como bomba para cubrir las necesidades del organismo, ya sea por isquemia coronaria, daño valvular, compresión externa, déficit de vitamina B o enfermedad del miocardio. En este tema se analizan la caída del gasto cardíaco con fatiga e hipotensión, la congestión retrógrada pulmonar o sistémica, la compensación inicial por el simpático y el sistema renina-angiotensina-aldosterona y la retención renal crónica de agua y sal que agrava el edema. @By.homeo',
    objectives: [
      'Diferenciar insuficiencia cardíaca sistólica (FE reducida) de diastólica (FE preservada), e izquierda vs. derecha.',
      'Explicar los mecanismos compensadores agudos y por qué su activación crónica (SNS, SRAA) empeora el remodelado.',
      'Analizar el desplazamiento de las curvas de función cardíaca y retorno venoso (Guyton) en el edema agudo de pulmón.',
    ],
    multipleChoice: [
      {
        id: 'fic-mc-1',
        question:
          '¿Por qué la activación crónica del sistema renina-angiotensina-aldosterona (SRAA) resulta perjudicial en la insuficiencia cardíaca descompensada?',
        options: [
          'Incrementa la retención hidrosalina (precarga excesiva), la vasoconstricción (poscarga) y la fibrosis/remodelado miocárdico',
          'Disminuye el volumen plasmático causando deshidratación severa',
          'Reduce la presión venosa central a cero',
          'Bloquea completamente la liberación de péptido natriurético',
        ],
        correctIndex: 0,
        explanation:
          'Aunque inicialmente sostiene la presión arterial, la sobrecarga crónica de volumen y poscarga por angiotensina II y aldosterona agrava la congestión pulmonar y el remodelado ventricular.',
        conceptRef: 'GUYTON • Cap - 22 · Compensación en insuficiencia cardíaca',
      },
    ],
    oralQuestions: [
      {
        id: 'fic-oral-1',
        prompt:
          'Explicá fisiopatológicamente por qué la insuficiencia ventricular izquierda produce disnea paroxística nocturna y edema pulmonar.',
        expectedAnswer:
          'La caída del vaciado ventricular izquierdo eleva la presión telediastólica del VI, que se transmite retrógradamente hacia la aurícula izquierda y los capilares pulmonares. Al superar la presión oncótica plasmática (~25–28 mmHg), aumenta la filtración neta al intersticio y alvéolos; en decúbito el retorno venoso desde miembros inferiores redistribuye volumen al tórax agravando la congestión.',
        keyCriteria: [
          'Transmisión retrógrada: ↑PTDVI -> ↑PAI -> ↑presión hidrostática capilar pulmonar',
          'Desequilibrio de fuerzas de Starling en el capilar pulmonar',
          'Redistribución de líquidos en decúbito en la disnea paroxística nocturna',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-eritrocitos',
    emoji: '🩸',
    title: 'ERITROCITOS',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap - 33',
    introduction:
      'El eritrocito es un disco bicóncavo sin núcleo, altamente deformable y cargado de hemoglobina que transporta O₂, moviliza CO₂ como bicarbonato y amortigua el pH sanguíneo durante unos 120 días de vida. Este tema desarrolla la eritropoyesis regulada por la eritropoyetina renal bajo control de HIF-1, el papel de la vitamina B12, el ácido fólico y el hierro, la estructura cooperativa de la hemoglobina A y las bases fisiológicas de las principales anemias y policitemias. @By.homeo',
    objectives: [
      'Explicar el circuito de retroalimentación hipoxia tisular → HIF-1α → EPO renal → eritropoyesis.',
      'Describir la absorción duodenal de hierro (DMT1, ferroportina) y su regulación por hepcidina.',
      'Interpretar VCM, HCM y CHCM para orientar anemias microcíticas, normocíticas y macrocíticas.',
    ],
    multipleChoice: [
      {
        id: 'feri-mc-1',
        question:
          '¿Cuál es el principal estímulo fisiológico para la síntesis y secreción renal de eritropoyetina (EPO)?',
        options: [
          'La hipoxia tisular renal (disminución del aporte de O₂)',
          'El aumento de la presión arterial sistólica',
          'La hiperglucemia posprandial',
          'La disminución de calcio sérico',
        ],
        correctIndex: 0,
        explanation:
          'La hipoxia estabiliza HIF-1α en células intersticiales peritubulares de la corteza renal, estimulando la transcripción de EPO para acelerar la diferenciación de proeritroblastos.',
        conceptRef: 'GUYTON • Cap - 33 · Regulación de la eritropoyesis',
      },
      {
        id: 'feri-mc-2',
        question:
          '¿Qué efecto ejerce la hepcidina hepática sobre el metabolismo del hierro?',
        options: [
          'Degrada la ferroportina en enterocitos y macrófagos, disminuyendo la absorción y liberación de hierro al plasma',
          'Aumenta la absorción intestinal de hierro ferroso',
          'Actúa como transportador plasmático principal del hierro',
          'Estimula directamente la síntesis de vitamina B12',
        ],
        correctIndex: 0,
        explanation:
          'La hepcidina es el regulador negativo maestro del hierro; aumenta ante sobrecarga férrica e inflamación (IL-6), explicando la anemia de las enfermedades crónicas.',
        conceptRef: 'GUYTON • Cap - 33 · Metabolismo del hierro',
      },
    ],
    oralQuestions: [
      {
        id: 'feri-oral-1',
        prompt:
          'Explicá la diferencia fisiopatológica entre una anemia ferropénica y una anemia megaloblástica por déficit de vitamina B12.',
        expectedAnswer:
          'En la ferropenia falta hierro para sintetizar hemo, generando hemoglobina insuficiente y eritrocitos pequeños e hipocrómicos (microcítica-hipocrómica, VCM bajo). En el déficit de B12 o folatos se altera la síntesis de ADN nuclear con maduración citoplasmática preservada (asincronía madurativa), produciendo eritrocitos grandes (macrocítica, VCM elevado) y eritropoyesis ineficaz.',
        keyCriteria: [
          'Ferropenia: defecto de síntesis de hemo -> VCM bajo (microcítica)',
          'Déficit de B12/folatos: defecto de síntesis de ADN -> VCM alto (macrocítica)',
          'Mencionar rol del factor intrínseco gástrico para absorber B12 en íleon terminal',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-leucocitos',
    emoji: '🩸',
    title: 'LEUCOCITOS',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    reference: 'GUYTON • Cap - 34',
    introduction:
      'Los leucocitos, con un recuento normal cercano a 7.000/µL que debe interpretarse siempre en valor absoluto, integran la defensa celular originada en los linajes mieloide y linfoide de la célula madre hematopoyética. Acá se revisan su migración al foco por marginación, diapédesis y quimiotaxis, la fagocitosis potenciada por opsonización, las cuatro líneas de defensa del sistema monocito-macrófago, las funciones de eosinófilos, basófilos y mastocitos, y las alteraciones en leucopenia y leucemia. @By.homeo',
    objectives: [
      'Conocer los valores normales del recuento leucocitario (4.500–10.000/mm³) y la fórmula leucocitaria.',
      'Diferenciar las funciones fisiológicas de neutrófilos, eosinófilos, basófilos y monocitos/macrófagos.',
      'Describir las fases de respuesta leucocitaria ante inflamación (marginación, diapédesis, quimiotaxis y fagocitosis).',
    ],
    multipleChoice: [
      {
        id: 'fleu-mc-1',
        question:
          '¿Cuál es el tipo de leucocito más abundante en la sangre periférica de un adulto sano (aproximadamente 55–65% del total)?',
        options: ['Neutrófilo polimorfonuclear', 'Eosinófilo', 'Basófilo', 'Monocito'],
        correctIndex: 0,
        explanation:
          'Los neutrófilos constituyen la mayor proporción de leucocitos circulantes y son la primera línea celular fagocítica en infecciones bacterianas agudas.',
        conceptRef: 'GUYTON • Cap - 34 · Fórmula leucocitaria',
      },
    ],
    oralQuestions: [
      {
        id: 'fleu-oral-1',
        prompt:
          '¿Qué significa una "desviación a la izquierda" en un hemograma y qué proceso fisiológico refleja?',
        expectedAnswer:
          'Indica un aumento en sangre periférica de formas inmaduras de la serie neutrofílica (neutrófilos en cayado o bandas) liberadas aceleradamente desde la reserva medular en respuesta a estímulos inflamatorios o infecciones bacterianas agudas mediadas por citoquinas (G-CSF, TNF, IL-1).',
        keyCriteria: [
          'Aumento de neutrófilos inmaduros (en cayado)',
          'Movilización de la reserva medular por demanda infecciosa/inflamatoria aguda',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-inmunidad',
    emoji: '😷',
    title: 'INMUNIDAD',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 4,
    reference: 'GUYTON • Cap - 35',
    introduction:
      'La inmunidad combina una respuesta innata inmediata que reconoce patrones como los PAMP sin memoria con una respuesta adquirida altamente específica que expande clones de linfocitos B y T y deja memoria duradera. Este tema abarca la maduración en timo y médula ósea, la presentación por MHC I y MHC II, las clases y funciones de los anticuerpos junto al complemento, el papel de los linfocitos CD4+, CD8+ y reguladores, la inmunización activa y pasiva y las alergias inmediata y retardada. @By.homeo',
    objectives: [
      'Distinguir inmunidad innata de inmunidad adquirida humoral y celular.',
      'Describir el papel central del linfocito T cooperador (CD4⁺) en la amplificación de la respuesta inmune.',
      'Explicar la respuesta primaria vs. secundaria y las bases fisiológicas de la vacunación.',
    ],
    multipleChoice: [
      {
        id: 'finm-mc-1',
        question:
          '¿Qué diferencia caracteriza a la respuesta humoral secundaria frente a una nueva exposición al mismo antígeno?',
        options: [
          'Menor latencia, títulos mucho más altos de anticuerpos y predominio de IgG de alta afinidad',
          'Mayor latencia y producción exclusiva de IgM de baja afinidad',
          'Ausencia total de linfocitos B de memoria',
          'Duración más corta que la respuesta primaria',
        ],
        correctIndex: 0,
        explanation:
          'Los linfocitos B de memoria permiten una reactivación rápida con títulos elevados y sostenidos principalmente de IgG.',
        conceptRef: 'GUYTON • Cap - 35 · Memoria inmunológica',
      },
    ],
    oralQuestions: [
      {
        id: 'finm-oral-1',
        prompt:
          'Explicá cómo actúan los anticuerpos para neutralizar y eliminar microorganismos invasores.',
        expectedAnswer:
          'Los anticuerpos actúan directamente mediante neutralización, aglutinación y precipitación de antígenos o toxinas, e indirectamente activando la vía clásica del sistema de complemento y opsonizando patógenos para potenciar su fagocitosis por macrófagos y neutrófilos.',
        keyCriteria: [
          'Acciones directas: neutralización, aglutinación, precipitación',
          'Acciones indirectas: opsonización y activación del complemento',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-grupos-sanguineos',
    emoji: '🆎',
    title: 'GRUPOS SANGUÍNEOS',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 3,
    reference: 'GUYTON • Cap - 36',
    introduction:
      'La compatibilidad sanguínea depende de la interacción entre los aglutinógenos de la membrana eritrocitaria y las aglutininas plasmáticas de los sistemas ABO y Rh, cuyo encuentro desencadena aglutinación y hemólisis. Acá se revisan los anticuerpos naturales ABO frente a la sensibilización IgG anti-D, las reglas de transfusión de eritrocitos y plasma, la tipificación, la prueba cruzada mayor, las pruebas de Coombs directa e indirecta, la eritroblastosis fetal y el riesgo de insuficiencia renal aguda postransfusional. @By.homeo',
    objectives: [
      'Determinar antígenos eritrocitarios y anticuerpos plasmáticos presentes en los grupos A, B, AB y O.',
      'Explicar las reglas de compatibilidad de glóbulos rojos (donante universal O⁻, receptor universal AB⁺).',
      'Describir la patogenia y profilaxis (gammaglobulina anti-D) de la enfermedad hemolítica del recién nacido.',
    ],
    multipleChoice: [
      {
        id: 'fgs-mc-1',
        question:
          '¿Por qué la incompatibilidad Rh suele afectar a partir del segundo embarazo de una madre Rh⁻ con fetos Rh⁺, y no en el primero?',
        options: [
          'Porque los anticuerpos anti-D son IgG inducidos tras sensibilización (habitualmente en el primer parto) y atraviesan la placenta en gestaciones posteriores',
          'Porque los anticuerpos anti-D son IgM naturales presentes desde el nacimiento',
          'Porque el primer feto no expresa antígeno D',
          'Porque la placenta destruye todos los eritrocitos maternos en el primer embarazo',
        ],
        correctIndex: 0,
        explanation:
          'A diferencia del sistema ABO, los anticuerpos anti-Rh no son naturales; requieren exposición previa y, al ser IgG, cruzan la barrera placentaria provocando hemólisis fetal.',
        conceptRef: 'GUYTON • Cap - 36 · Eritroblastosis fetal',
      },
    ],
    oralQuestions: [
      {
        id: 'fgs-oral-1',
        prompt:
          '¿Cómo previene la administración de inmunoglobulina anti-D (RhoGAM) la sensibilización materna en una embarazada Rh negativo?',
        expectedAnswer:
          'Los anticuerpos anti-D administrados se unen a los eritrocitos fetales Rh⁺ que pasaron a la circulación materna y promueven su rápida eliminación esplénica antes de que el sistema inmune materno los reconozca y genere linfocitos B de memoria anti-D.',
        keyCriteria: [
          'Eliminación rápida de eritrocitos fetales Rh⁺ en sangre materna',
          'Prevención de sensibilización activa y memoria inmunológica materna',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-hemostasia',
    emoji: '🩸',
    title: 'HEMOSTASIA',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 5,
    reference: 'GUYTON • Cap - 37',
    introduction:
      'La hemostasia no consiste solo en formar coágulos, sino en generarlos en el sitio preciso, limitarlos y disolverlos una vez cumplida su función mediante vasoconstricción, tapón plaquetario, coagulación y fibrinólisis. En este tema se integran la adhesión y agregación plaquetaria, las vías extrínseca e intrínseca convergentes en la trombina y la fibrina entrecruzada, los anticoagulantes naturales, el papel de la vitamina K, warfarina y heparina, y trastornos como hemofilias, von Willebrand y trombocitopenia. @By.homeo',
    objectives: [
      'Diferenciar los pasos de la hemostasia primaria (tapón plaquetario) y secundaria (malla de fibrina).',
      'Relacionar los factores vitamina K dependientes (II, VII, IX, X, proteínas C y S) y las pruebas de laboratorio (TP/RIN y KPTT).',
      'Explicar el sistema anticoagulante natural (antitrombina III, proteína C/S, trombomodulina) y la fibrinólisis (tPA → plasmina).',
    ],
    multipleChoice: [
      {
        id: 'fhem-mc-1',
        question:
          '¿Qué glucoproteína plaquetaria media la agregación plaquetaria formando puentes con fibrinógeno entre plaquetas adyacentes?',
        options: ['GpIIb/IIIa', 'GpIb', 'Selectina L', 'CD4'],
        correctIndex: 0,
        explanation:
          'GpIb media la adhesión al colágeno subendotelial a través del factor de von Willebrand, mientras que GpIIb/IIIa une fibrinógeno permitiendo la agregación plaquetaria.',
        conceptRef: 'GUYTON • Cap - 37 · Tapón plaquetario',
      },
      {
        id: 'fhem-mc-2',
        question:
          '¿Qué prueba de coagulación evalúa principalmente la vía extrínseca y común (factor VII, X, V, II y fibrinógeno)?',
        options: [
          'Tiempo de protrombina (TP / RIN)',
          'Tiempo de sangría de Ivy exclusivamente',
          'Recuento de reticulocitos',
          'Eritrosedimentación',
        ],
        correctIndex: 0,
        explanation:
          'El TP evalúa la vía extrínseca (factor tisular + factor VII) y común, mientras que el KPTT evalúa la vía intrínseca (XII, XI, IX, VIII) y común.',
        conceptRef: 'GUYTON • Cap - 37 · Cascada de coagulación',
      },
    ],
    oralQuestions: [
      {
        id: 'fhem-oral-1',
        prompt:
          'Explicá cómo el endotelio vascular sano impide la coagulación espontánea y cómo se activa la fibrinólisis una vez formado el coágulo.',
        expectedAnswer:
          'El endotelio sano secreta prostaciclina (PGI2) y óxido nítrico (antiagregantes y vasodilatadores), expresa heparán sulfato (potencia antitrombina III) y trombomodulina (une trombina para activar proteína C, que inactiva Va y VIIIa). Para disolver el coágulo, el endotelio libera activador tisular del plasminógeno (tPA), que convierte plasminógeno en plasmina degradando la fibrina en productos solubles (dímero D).',
        keyCriteria: [
          'Factores antitrombóticos endoteliales: NO, PGI2, antitrombina III, trombomodulina/proteína C',
          'Fibrinólisis: tPA -> plasminógeno -> plasmina -> degradación de fibrina (dímero D)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-presion-arterial',
    emoji: '🧂',
    title: 'PRESIÓN ARTERIAL (PAM)',
    tag: '1° ERA',
    era: 'ERA 1',
    difficulty: 4,
    reference: 'GUYTON • Cap - 18–19',
    introduction:
      'La presión arterial media es el principal determinante de la perfusión tisular y depende del producto entre el gasto cardíaco y la resistencia vascular periférica, dominada por las arteriolas mientras las venas actúan como reservorio sanguíneo. Este tema reúne el cálculo de la PAM y la presión de pulso, el impacto de la compliance arterial y los tres horizontes de control: barorreceptores en segundos, mecanismos hormonales y capilares en minutos y regulación renal con natriuresis por presión y SRAA a largo plazo. @By.homeo',
    objectives: [
      'Calcular la PAM a partir de PAS y PAD y relacionarla con gasto cardíaco y resistencia periférica total.',
      'Describir el arco reflejo barorreceptor frente a un descenso brusco de presión (ortostatismo).',
      'Explicar el papel dominante de la natriuresis por presión y del SRAA en la regulación crónica de la PAM.',
    ],
    multipleChoice: [
      {
        id: 'fpam-mc-1',
        question:
          'Ante una caída brusca de la presión arterial al ponerse de pie, ¿cuál es la respuesta inmediata del reflejo barorreceptor?',
        options: [
          'Disminución de la frecuencia de descarga aferente hacia el núcleo del tracto solitario, aumentando el tono simpático y reduciendo el parasimpático',
          'Aumento masivo del tono vagal con bradicardia y vasodilatación',
          'Inhibición inmediata de la liberación de renina',
          'Vasodilatación arteriolar generalizada',
        ],
        correctIndex: 0,
        explanation:
          'Menor estiramiento de los senos carotídeos y cayado aórtico reduce la inhibición tónica sobre el centro vasomotor, elevando tono simpático (↑FC, ↑contractilidad, ↑RPT) para restaurar la PAM.',
        conceptRef: 'GUYTON • Cap - 18 · Reflejo barorreceptor',
      },
    ],
    oralQuestions: [
      {
        id: 'fpam-oral-1',
        prompt:
          'Diferenciá los mecanismos de control rápido y de control a largo plazo de la presión arterial media.',
        expectedAnswer:
          'En segundos a minutos actúan reflejos nerviosos (barorreceptores, quimiorreceptores y respuesta isquémica del SNC) que amortiguan fluctuaciones agudas pero se adaptan en 1–2 días. A largo plazo el nivel basal de PAM es gobernado por el riñón mediante la curva de diuresis/natriuresis por presión modulada por el sistema renina-angiotensina-aldosterona y la ingesta de NaCl.',
        keyCriteria: [
          'Corto plazo: barorreceptores (seno carotídeo/cayado aórtico, IX y X par), se adaptan',
          'Largo plazo: equilibrio renal de volumen (natriuresis por presión) y SRAA',
          'Ecuación PAM = GC × RPT',
        ],
      },
    ],
  },

  // ===================== 2° ERA =====================
  {
    kind: 'unit',
    id: 'fisio-era-02',
    emoji: '2️⃣',
    title: 'SEGUNDA ERA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap 26–72',
  },
  {
    kind: 'topic',
    id: 'fisio-mecanica-ventilatoria',
    emoji: '🌀',
    title: 'MECÁNICA VENTILATORIA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    reference: 'GUYTON • Cap - 38',
    introduction:
      'La mecánica ventilatoria explica cómo el diafragma y los gradientes de presión pleural y alveolar mueven el aire hacia los pulmones, manteniendo su estabilidad frente al colapso mediante la presión transpulmonar y el surfactante de los neumocitos tipo II. Acá se estudian la compliance, la ley de Laplace, la resistencia aérea dependiente del radio a la cuarta potencia, los volúmenes y capacidades pulmonares, y la ventilación alveolar cuya caída eleva directamente la PCO2 arterial. @By.homeo',
    objectives: [
      'Explicar los cambios de presión intrapleural y alveolar durante una inspiración y espiración tranquilas.',
      'Aplicar la ley de Laplace para explicar cómo el surfactante estabiliza los alvéolos pequeños.',
      'Definir distensibilidad pulmonar y resistencia de las vías aéreas (ley de Poiseuille).',
    ],
    multipleChoice: [
      {
        id: 'fmv-mc-1',
        question:
          '¿Cómo evita el surfactante pulmonar (secretado por neumocitos tipo II) el colapso de los alvéolos de menor radio?',
        options: [
          'Reduciendo la tensión superficial de manera más intensa cuanto menor es el radio alveolar',
          'Aumentando la presión intrapleural a valores positivos',
          'Engrosando la membrana alveolocapilar',
          'Inhibiendo la contracción diafragmática',
        ],
        correctIndex: 0,
        explanation:
          'Según la ley de Laplace (P = 2T/r), el surfactante disminuye T proporcionalmente más en los alvéolos pequeños, igualando presiones e impidiendo atelectasias.',
        conceptRef: 'GUYTON • Cap - 38 · Surfactante y ley de Laplace',
      },
    ],
    oralQuestions: [
      {
        id: 'fmv-oral-1',
        prompt:
          'Describí la evolución de la presión intrapleural, presión alveolar y flujo aéreo durante un ciclo ventilatorio en reposo.',
        expectedAnswer:
          'Al final de la espiración la presión alveolar es 0 cmH₂O y la intrapleural ~-5 cmH₂O. Al contraerse el diafragma, la presión intrapleural baja a ~-7,5 cmH₂O, aumenta la presión transpulmonar, el alvéolo se expande generando presión alveolar negativa (~-1 cmH₂O) e ingresa aire. La espiración tranquila es pasiva por retroceso elástico pulmonar, volviendo la presión alveolar a +1 cmH₂O para expulsar el aire.',
        keyCriteria: [
          'Presión intrapleural negativa (-5 a -7,5 cmH₂O) y presión transpulmonar (Palv - Ppl)',
          'Inspiración activa (diafragma) vs. espiración tranquila pasiva (retroceso elástico)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-hematosis-transporte-o2',
    emoji: '🌀',
    title: 'HEMATOSIS Y TRANSPORTE DE O2',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 40–41',
    introduction:
      'La hematosis ocurre por difusión pasiva regida por la ley de Fick a través de una membrana respiratoria de apenas 0,6 micrómetros y 70 m² de superficie, donde el CO2 difunde unas veinte veces más rápido que el O2. En este tema se integran las presiones parciales alveolares y sanguíneas, el transporte de O2 en la hemoglobina y su curva sigmoidea con efecto Bohr, el transporte de CO2 y el efecto Haldane, además de la diferencia esencial entre hipoxemia e hipoxia tisular. @By.homeo',
    objectives: [
      'Identificar los factores de la ley de Fick que determinan la capacidad de difusión pulmonar (DLCO).',
      'Explicar los factores que desplazan la curva de disociación de la hemoglobina a la derecha y a la izquierda.',
      'Describir las tres formas de transporte del CO₂ en sangre y el desplazamiento de cloruros (efecto Hamburger).',
    ],
    multipleChoice: [
      {
        id: 'fht-mc-1',
        question:
          '¿Qué conjunto de factores desplaza la curva de disociación de la oxihemoglobina hacia la derecha (efecto Bohr), favoreciendo la descarga tisular de O₂?',
        options: [
          'Aumento de H⁺ (↓pH), aumento de PCO₂, aumento de temperatura y aumento de 2,3-BPG',
          'Alcalosis, hipotermia y disminución de 2,3-BPG',
          'Presencia de hemoglobina fetal (HbF)',
          'Intoxicación por monóxido de carbono',
        ],
        correctIndex: 0,
        explanation:
          'El aumento de CO₂, H⁺, temperatura y 2,3-BPG aumenta la P50 (reduce afinidad por O₂) facilitando la cesión de oxígeno a tejidos metabólicamente activos.',
        conceptRef: 'GUYTON • Cap - 41 · Curva de disociación de la oxihemoglobina',
      },
    ],
    oralQuestions: [
      {
        id: 'fht-oral-1',
        prompt:
          'Explicá cómo se transporta la mayor parte del CO₂ desde los tejidos hasta el pulmón y qué es el efecto Haldane.',
        expectedAnswer:
          'Alrededor del 70% del CO₂ viaja como ion bicarbonato (HCO₃⁻) formado en el eritrocito por la anhidrasa carbónica y exportado al plasma intercambiándose por Cl⁻ (desplazamiento de cloruros); el ~23% como carbaminohemoglobina y ~7% disuelto. El efecto Haldane describe cómo la oxigenación de la hemoglobina en el pulmón reduce su afinidad por CO₂ y H⁺, promoviendo la liberación de CO₂ al alvéolo.',
        keyCriteria: [
          'Proporciones aproximadas: ~70% HCO₃⁻, ~23% carbamino-Hb, ~7% disuelto',
          'Rol de la anhidrasa carbónica y del intercambiador HCO₃⁻/Cl⁻',
          'Definición correcta del efecto Haldane',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-relacion-vq-control',
    emoji: '🌀',
    title: 'RELACIÓN V/Q (CONTROL VENTILATORIO)',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 40–42',
    introduction:
      'El intercambio gaseoso eficiente exige emparejar ventilación y perfusión alrededor de una relación V/Q global de 0,8, cuyo desequilibrio genera shunt o espacio muerto alveolar y amplía el gradiente alveoloarterial. Este tema abarca las diferencias regionales del vértice a la base, las zonas de West, la vasoconstricción pulmonar hipóxica y el control central y periférico de la respiración a través del tronco encefálico y los quimiorreceptores sensibles al CO2 y a la caída de la PaO2. @By.homeo',
    objectives: [
      'Comparar las consecuencias gasométricas de un V/Q = 0 (shunt) frente a un V/Q = ∞ (espacio muerto).',
      'Describir las zonas de West del pulmón en bipedestación y la vasoconstricción pulmonar hipóxica.',
      'Diferenciar los estímulos de los quimiorreceptores centrales (H⁺ en LCR derivado de CO₂) y periféricos (PaO₂ < 60 mmHg, pH y PaCO₂).',
    ],
    multipleChoice: [
      {
        id: 'fvq-mc-1',
        question:
          '¿Cuál es el principal estímulo fisiológico directo que activa los quimiorreceptores centrales en la superficie ventral del bulbo?',
        options: [
          'El aumento de iones H⁺ en el LCR generado por la difusión de CO₂ a través de la barrera hematoencefálica',
          'La disminución leve de la PaO₂ (de 100 a 85 mmHg)',
          'El aumento de bicarbonato plasmático directo',
          'La presión venosa central',
        ],
        correctIndex: 0,
        explanation:
          'El CO₂ cruza libremente la barrera hematoencefálica y se hidrata formando H⁺ en el LCR, que estimula intensamente el centro respiratorio.',
        conceptRef: 'GUYTON • Cap - 42 · Quimiorreceptores centrales',
      },
    ],
    oralQuestions: [
      {
        id: 'fvq-oral-1',
        prompt:
          'Explicá la diferencia entre un shunt (V/Q = 0) y un espacio muerto alveolar (V/Q = ∞), y por qué el shunt verdadero responde mal a la administración de O₂ al 100%.',
        expectedAnswer:
          'En el shunt existe perfusión sin ventilación (V/Q = 0), por lo que sangre venosa mixta pasa al lado arterial sin oxigenarse; administrar O₂ al 100% no alcanza los alvéolos no ventilados y la sangre de los alvéolos sanos ya está saturada al ~98–100%, corrigiendo poco la hipoxemia. En el espacio muerto alveolar hay ventilación sin perfusión (V/Q = ∞, ej. TEP).',
        keyCriteria: [
          'Definir V/Q = 0 (shunt) y V/Q = ∞ (espacio muerto)',
          'Explicar la respuesta pobre a O₂ al 100% en shunt verdadero',
          'Mencionar la vasoconstricción pulmonar hipóxica como mecanismo compensador',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-espirograma-patologia',
    emoji: '🌀',
    title: 'ESPIROGRAMA Y PATOLOGÍA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    reference: 'GUYTON • Cap - 38–43',
    introduction:
      'La espirometría evalúa el tamaño pulmonar mediante la CVF y la velocidad de vaciamiento con el VEF1, tomando el índice de Tiffeneau para distinguir el patrón obstructivo de asma y EPOC del patrón restrictivo confirmado por caída de la capacidad pulmonar total. Acá se revisan los volúmenes y capacidades, los métodos para medir el volumen residual, la limitación dinámica del flujo espiratorio, el criterio de reversibilidad broncodilatadora y la lectura ordenada del estudio junto a la clínica. @By.homeo',
    objectives: [
      'Definir los 4 volúmenes (VC, VRI, VRE, VR) y 4 capacidades pulmonares (CI, CRF, CV, CPT) e indicar cuáles no mide la espirometría simple.',
      'Interpretar el índice VEF1/CVF para distinguir patología obstructiva de restrictiva.',
      'Reconocer la morfología de la curva flujo-volumen en obstrucción (concavidad espiratoria) y restricción.',
    ],
    multipleChoice: [
      {
        id: 'fesp-mc-1',
        question:
          '¿Qué patrón espirométrico caracteriza clásicamente a una enfermedad pulmonar obstructiva como el EPOC o el asma?',
        options: [
          'Disminución marcada del VEF1 con índice VEF1/CVF reducido (<70%)',
          'Índice VEF1/CVF normal o aumentado (>80%) con CPT disminuida',
          'Aumento del flujo espiratorio máximo',
          'Disminución severa del volumen residual (VR)',
        ],
        correctIndex: 0,
        explanation:
          'En los patrones obstructivos el aumento de resistencia en vías aéreas limita el vaciado rápido, reduciendo desproporcionadamente el VEF1 y bajando la relación VEF1/CVF por debajo de 0,70.',
        conceptRef: 'GUYTON • Cap - 43 · Patrones espirométricos',
      },
    ],
    oralQuestions: [
      {
        id: 'fesp-oral-1',
        prompt:
          '¿Por qué el volumen residual (VR), la CRF y la CPT no pueden medirse con una espirometría simple y cómo se diferencian en EPOC vs. fibrosis pulmonar?',
        expectedAnswer:
          'Porque el volumen residual permanece en los pulmones incluso tras una espiración máxima y nunca pasa por el espirómetro (requiere pletismografía o dilución de helio). En el EPOC (obstructivo) hay atrapamiento aéreo con ↑VR y ↑CPT; en la fibrosis pulmonar (restrictivo) los pulmones rígidos reducen todos los volúmenes (↓CVF, ↓CPT, ↓VR) manteniendo un índice VEF1/CVF normal o alto.',
        keyCriteria: [
          'Imposibilidad de espirar el VR -> requiere pletismografía/dilución de helio',
          'Obstructivo: ↓VEF1/CVF, ↑VR/CPT; Restrictivo: ↓CVF y ↓CPT con VEF1/CVF normal/alto',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-funcion-glomerular',
    emoji: '🥤',
    title: 'FUNCIÓN GLOMERULAR',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 27',
    introduction:
      'Aunque representan solo el 0,5 % del peso corporal, los riñones reciben cerca del 22 % del gasto cardíaco y generan una tasa de filtración glomerular de 125 mL/min a través de una barrera selectiva por tamaño y carga eléctrica. Este tema analiza la presión neta de filtración, el impacto diferencial de las arteriolas aferente y eferente, la autorregulación miogénica y tubuloglomerular, el control hormonal y las alteraciones en la hiperfiltración diabética y el síndrome nefrótico. @By.homeo',
    objectives: [
      'Analizar el efecto de cambios en la resistencia arteriolar aferente vs. eferente sobre TFG y flujo sanguíneo renal.',
      'Explicar la autorregulación de la TFG (mecanismo miogénico y retroalimentación tubuloglomerular).',
      'Aplicar el concepto de aclaramiento (clearance) con inulina, creatinina y PAH.',
    ],
    multipleChoice: [
      {
        id: 'ffg-mc-1',
        question:
          '¿Qué sustancia endógena o exógena cumple las condiciones ideales para medir la tasa de filtración glomerular (TFG) mediante su clearance?',
        options: [
          'Inulina (se filtra libremente, no se reabsorbe ni se secreta)',
          'Glucosa (se reabsorbe al 100%)',
          'Ácido para-aminohipúrico (PAH)',
          'Albúmina plasmática',
        ],
        correctIndex: 0,
        explanation:
          'La inulina es el patrón oro de TFG; clínicamente se estima con creatinina sérica (que sufre una leve secreción tubular). El PAH mide flujo plasmático renal efectivo.',
        conceptRef: 'GUYTON • Cap - 27–28 · Aclaramiento renal',
      },
    ],
    oralQuestions: [
      {
        id: 'ffg-oral-1',
        prompt:
          'Explicá la retroalimentación tubuloglomerular mediada por la mácula densa cuando cae la presión de perfusión renal.',
        expectedAnswer:
          'La caída de TFG reduce el flujo tubular y llega menos NaCl a la mácula densa. Esta sensa la menor carga de NaCl vía NKCC2, disminuye la liberación de adenosina (vasodilatando la arteriola aferente) y estimula la secreción de renina (generando angiotensina II que contrae selectivamente la arteriola eferente), restaurando la presión hidrostática glomerular y la TFG.',
        keyCriteria: [
          'Detección de ↓NaCl por mácula densa (NKCC2)',
          'Vasodilatación de arteriola aferente',
          'Renina -> angiotensina II -> vasoconstricción de arteriola eferente',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-funcion-tubular',
    emoji: '🥤',
    title: 'FUNCIÓN TUBULAR',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 28',
    introduction:
      'Tras filtrarse 180 litros diarios en el glomérulo, el túbulo renal reabsorbe el 99 % del filtrado impulsado por la Na+-K+ ATPasa basolateral y ajusta la excreción con alta selectividad en cada segmento de la nefrona. Acá se recorren el transporte máximo de glucosa, las funciones del túbulo proximal, asa de Henle, túbulo distal y colector junto a sus diuréticos y síndromes genéticos, las fuerzas peritubulares, el control hormonal y el cálculo de clearance con inulina, creatinina y PAH. @By.homeo',
    objectives: [
      'Identificar los transportadores clave de cada segmento tubular y los sitios de acción de diuréticos clásicos.',
      'Explicar el concepto de transporte máximo (Tm) y umbral renal usando el ejemplo de la glucosa (glucosuria).',
      'Describir el balance glomerulotubular en el túbulo contorneado proximal.',
    ],
    multipleChoice: [
      {
        id: 'fft-mc-1',
        question:
          '¿En qué segmento de la nefrona se reabsorbe normalmente el 100% de la glucosa y los aminoácidos filtrados y alrededor del 65% del agua y sodio?',
        options: [
          'Túbulo contorneado proximal (TCP)',
          'Rama ascendente gruesa del asa de Henle',
          'Túbulo colector medular',
          'Rama descendente delgada del asa de Henle',
        ],
        correctIndex: 0,
        explanation:
          'El túbulo proximal posee un borde en cepillo extenso rico en cotransportadores SGLT2/SGLT1 y NHE3 que reabsorben masivamente solutos y agua de manera isosmótica.',
        conceptRef: 'GUYTON • Cap - 28 · Reabsorción tubular proximal',
      },
    ],
    oralQuestions: [
      {
        id: 'fft-oral-1',
        prompt:
          'Explicá la diferencia entre umbral plasmático renal y transporte máximo (Tm) para la glucosa y por qué aparece glucosuria en la diabetes descompensada.',
        expectedAnswer:
          'El Tm es la velocidad máxima de reabsorción (~375 mg/min) cuando todos los transportadores SGLT están saturados. El umbral renal (~180–200 mg/dL) es la glucemia a partir de la cual aparece glucosa en orina, algo menor que el valor teórico de saturación completa debido a la heterogeneidad entre nefronas (fenómeno de splay).',
        keyCriteria: [
          'Definir Tm (~375 mg/min) y umbral renal (~180–200 mg/dL)',
          'Explicar la saturación de cotransportadores SGLT2 y el fenómeno de splay',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-regulacion-osmolaridad',
    emoji: '🥤',
    title: 'REGULACIÓN OSMOLARIDAD',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 29',
    introduction:
      'La osmolaridad corporal cercana a 300 mOsm/L depende casi por completo del sodio y sus aniones, y se controla ajustando el balance de agua mediante la sed y la ADH, mientras el sodio total define el volumen extracelular. Este tema explica la inserción de acuaporina-2 por receptores V2, el mecanismo multiplicador por contracorriente y los vasos rectos que permiten concentrar o diluir la orina, los trastornos del sodio con sus riesgos neurológicos, la diabetes insípida y el SIADH. @By.homeo',
    objectives: [
      'Explicar cómo se genera y mantiene el gradiente hiperosmolar corticomedular (300 a 1200 mOsm/L).',
      'Describir el rol de la rama ascendente gruesa impermeable al agua (segmento dilutor) y de los vasos rectos.',
      'Relacionar la secreción de ADH (receptores V2 → AMPc → AQP2) con el clearance de agua libre.',
    ],
    multipleChoice: [
      {
        id: 'fro-mc-1',
        question:
          '¿Cuál es el mecanismo celular mediante el cual la ADH (vasopresina) concentra la orina en el túbulo colector?',
        options: [
          'Activa receptores V2 (Gs/AMPc/PKA) promoviendo la inserción de acuaporinas tipo 2 (AQP2) en la membrana apical',
          'Inhibe la bomba Na⁺/K⁺ en el túbulo proximal',
          'Bloquea el cotransportador NKCC2 del asa de Henle',
          'Aumenta la permeabilidad al sodio en la cápsula de Bowman',
        ],
        correctIndex: 0,
        explanation:
          'Las AQP2 permiten el paso pasivo de agua desde la luz tubular hacia el intersticio medular hiperosmolar, generando orina concentrada.',
        conceptRef: 'GUYTON • Cap - 29 · Regulación de la osmolaridad por ADH',
      },
    ],
    oralQuestions: [
      {
        id: 'fro-oral-1',
        prompt:
          'Explicá cómo colaboran la rama ascendente gruesa del asa de Henle, la urea y los vasos rectos en la concentración urinaria.',
        expectedAnswer:
          'La rama ascendente gruesa bombea NaCl al intersticio vía NKCC2 siendo impermeable al agua, multiplicando el gradiente osmótico medular. La urea reciclada desde el colector medular interno aporta casi el 50% de la hiperosmolaridad medular profunda. Los vasos rectos poseen flujo lento en horquilla que nutre la médula sin lavar el gradiente osmótico.',
        keyCriteria: [
          'Rama ascendente gruesa: NKCC2 + impermeabilidad al agua',
          'Contribución de la recirculación de urea (~40–50% del gradiente)',
          'Vasos rectos como intercambiadores de contracorriente de bajo flujo',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sodio-potasio',
    emoji: '🥤',
    title: 'MANEJO DE SODIO Y POTASIO',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 30',
    introduction:
      'El manejo integrado de sodio y potasio sostiene tanto el volumen extracelular como la excitabilidad eléctrica celular a través de transportadores apicales impulsados por la Na+/K+ ATPasa en toda la nefrona. En este tema se revisan las rutas segmentarias de ambos cationes, el equilibrio entre hormonas retenedoras y natriuresis por presión, la redistribución rápida del potasio hacia el interior celular, el circuito potasio-aldosterona, la acción de los diuréticos y las urgencias por hiperpotasemia e hipopotasemia. @By.homeo',
    objectives: [
      'Integrar los sistemas reguladores de excreción de sodio: aldosterona, péptido natriurético auricular (PNA) y angiotensina II.',
      'Diferenciar redistribución transcelular aguda de K⁺ (insulina, catecolaminas, estado ácido-base) de su excreción renal.',
      'Explicar cómo la aldosterona y el flujo tubular distal controlan la secreción de K⁺ en el túbulo colector.',
    ],
    multipleChoice: [
      {
        id: 'fsk-mc-1',
        question:
          '¿Qué efecto ejerce la aldosterona sobre las células principales del túbulo colector cortical?',
        options: [
          'Aumenta la reabsorción de Na⁺ (canales ENaC) y promueve la secreción de K⁺ hacia la luz tubular',
          'Inhibe los canales ENaC causando natriuresis masiva',
          'Promueve la reabsorción masiva de potasio e hidrogeniones',
          'Bloquea la bomba Na⁺/K⁺ basolateral',
        ],
        correctIndex: 0,
        explanation:
          'La aldosterona induce transcripción de canales ENaC, canales ROMK y bombas Na⁺/K⁺-ATPasa, aumentando reabsorción de sodio y creando negatividad luminal que impulsa secreción de K⁺.',
        conceptRef: 'GUYTON • Cap - 30 · Regulación renal del potasio',
      },
    ],
    oralQuestions: [
      {
        id: 'fsk-oral-1',
        prompt:
          'Explicá qué hormonas y alteraciones ácido-base desplazan K⁺ hacia el interior celular y qué ocurre en la acidosis metabólica.',
        expectedAnswer:
          'La insulina, los agonistas β2-adrenérgicos (estimulando la Na⁺/K⁺-ATPasa) y la alcalosis promueven la entrada de K⁺ a las células (tendiendo a hipopotasemia). En cambio, la acidosis metabólica mineral (exceso de H⁺ extracelular) favorece la entrada de H⁺ a la célula con salida de K⁺ al extracelular, además de reducir la secreción renal distal de K⁺ (tendencia a hiperpotasemia).',
        keyCriteria: [
          'Entrada celular de K⁺: insulina, β2-adrenérgicos, alcalosis',
          'Salida celular de K⁺: acidosis, déficit de insulina, lisis celular',
          'Acción renal de la aldosterona frente a hiperpotasemia',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-equilibrio-acido-base',
    emoji: '🥤',
    title: 'EQUILIBRIO ÁCIDO BASE',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 31',
    introduction:
      'Mantener el pH arterial entre 7,35 y 7,45 exige la coordinación de tres líneas de defensa: los amortiguadores químicos en segundos, el pulmón regulando el CO2 en minutos y el riñón reabsorbiendo bicarbonato y generando bicarbonato nuevo mediante fosfato y amonio en horas a días. Acá se aplican la ecuación de Henderson-Hasselbalch, las fórmulas de compensación esperada, el cálculo del anion gap y el razonamiento clínico frente a trastornos simples, mixtos y sus efectos sobre el potasio. @By.homeo',
    objectives: [
      'Interpretar una gasometría arterial (pH, PaCO₂, HCO₃⁻) e identificar acidosis/alcalosis metabólicas y respiratorias.',
      'Explicar los mecanismos renales de generación de nuevo bicarbonato: acidez titulable (fosfato) y excreción de amonio (NH₄⁺).',
      'Calcular el anión gap (brecha aniónica) y distinguir acidosis metabólicas con anión gap aumentado vs. normal.',
    ],
    multipleChoice: [
      {
        id: 'feab-mc-1',
        question:
          'Un paciente presenta pH 7,28, PaCO₂ 28 mmHg y HCO₃⁻ 13 mEq/L. ¿Cuál es el trastorno ácido-base primario?',
        options: [
          'Acidosis metabólica con compensación respiratoria (hiperventilación)',
          'Acidosis respiratoria aguda no compensada',
          'Alcalosis metabólica compensada',
          'Alcalosis respiratoria primaria',
        ],
        correctIndex: 0,
        explanation:
          'El pH bajo indica acidemia, el HCO₃⁻ descendido señala causa metabólica primaria y la PaCO₂ baja refleja la hiperventilación compensatoria.',
        conceptRef: 'GUYTON • Cap - 31 · Trastornos ácido-base',
      },
    ],
    oralQuestions: [
      {
        id: 'feab-oral-1',
        prompt:
          'Explicá cómo el riñón compensa una acidosis crónica mediante la síntesis y excreción de amonio (NH₄⁺).',
        expectedAnswer:
          'En el túbulo proximal la glutamina se metaboliza generando 2 NH₄⁺ (secretados hacia la luz tubular para ser excretados) y 2 HCO₃⁻ nuevos que pasan a la circulación sistémica. A diferencia del tampón fosfato (limitado por la carga filtrada), la amoniogénesis puede aumentar varias veces frente a una acidosis sostenida.',
        keyCriteria: [
          'Metabolismo de glutamina en el túbulo proximal',
          'Generación neta de nuevo HCO₃⁻ hacia sangre por cada NH₄⁺ excretado',
          'Gran capacidad adaptativa frente a acidosis crónica',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-patologias-renales',
    emoji: '🥤',
    title: 'PATOLOGÍAS RENALES',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 32',
    introduction:
      'Cada patología renal refleja la pérdida de funciones esenciales como filtrar desechos, regular agua, electrolitos y presión arterial, producir eritropoyetina y activar vitamina D. Este tema recorre la insuficiencia renal aguda según criterios KDIGO en sus formas prerrenal, intrínseca y posrenal, la progresión de la enfermedad renal crónica por hiperfiltración, las diferencias entre síndrome nefrítico y nefrótico y los sitios de acción de los diuréticos junto a sus espejos genéticos Bartter y Gitelman. @By.homeo',
    objectives: [
      'Diferenciar los mecanismos y marcadores urinarios de la insuficiencia renal prerrenal vs. necrosis tubular aguda.',
      'Comparar las manifestaciones fisiopatológicas del síndrome nefrótico (proteinuria masiva, hipoalbuminemia, edema) y nefrítico (hematuria, HTA, oliguria).',
      'Explicar las complicaciones sistémicas de la enfermedad renal crónica (déficit de EPO y calcitriol, hiperpotasemia, acidosis).',
    ],
    multipleChoice: [
      {
        id: 'fpr-mc-1',
        question:
          '¿Por qué los pacientes con enfermedad renal crónica avanzada desarrollan hiperparatiroidismo secundario y osteodistrofia renal?',
        options: [
          'Por retención de fosfato y disminución de la síntesis renal de calcitriol (1,25-(OH)₂D₃), lo que causa hipocalcemia y estimula la PTH',
          'Por exceso de producción renal de vitamina D activa',
          'Por hipercalcemia primaria inducida por EPO',
          'Por pérdida renal masiva de fósforo',
        ],
        correctIndex: 0,
        explanation:
          'Al perderse parénquima renal cae la 1α-hidroxilación de vitamina D (↓absorción intestinal de Ca²⁺) y se acumula fosfato, estimulando continuamente a las paratiroides.',
        conceptRef: 'GUYTON • Cap - 32 · Enfermedad renal crónica',
      },
    ],
    oralQuestions: [
      {
        id: 'fpr-oral-1',
        prompt:
          'Contrastá la fisiopatología del síndrome nefrótico frente al síndrome nefrítico.',
        expectedAnswer:
          'El síndrome nefrótico deriva del daño podocitario y pérdida de la barrera de carga/tamaño glomerular, provocando proteinuria masiva (>3,5 g/día), hipoalbuminemia, caída de presión oncótica con edema generalizado e hiperlipidemia. El síndrome nefrítico implica inflamación glomerular aguda con caída de TFG, retención hidrosalina, hipertensión arterial, oliguria y hematuria dismórfica con cilindros hemáticos.',
        keyCriteria: [
          'Nefrótico: proteinuria >3,5 g/d, hipoalbuminemia, edema, hiperlipidemia',
          'Nefrítico: hematuria, HTA, oliguria, caída aguda de TFG',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-higado-ictericias',
    emoji: '🍺',
    title: 'HÍGADO E ICTERICIAS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    reference: 'GUYTON • Cap - 71',
    introduction:
      'Organizado en lobulillos con flujos opuestos de sangre y bilis y un doble aporte vascular que recibe el 27 % del gasto cardíaco, el hígado integra el metabolismo energético, la síntesis de albúmina y factores de coagulación, la producción de urea y la filtración bacteriana por células de Kupffer. Acá se sigue además la formación de bilis y el recorrido completo de la bilirrubina para diferenciar con precisión las ictericias prehepática, hepática y poshepática. @By.homeo',
    objectives: [
      'Recorrer el metabolismo de la bilirrubina desde el catabolismo del hemo hasta urobilinógeno y estercobilina.',
      'Diferenciar ictericias prehepáticas (hemolíticas), hepáticas y poshepáticas (obstructivas) por perfil de bilirrubina, coluria y acolia.',
      'Resumir el rol hepático en la síntesis de albúmina, factores de coagulación y homeostasis glucémica.',
    ],
    multipleChoice: [
      {
        id: 'fhi-mc-1',
        question:
          'Un paciente presenta ictericia con predominio de bilirrubina conjugada (directa), coluria (orina oscura), acolia (heces pálidas) y elevación marcada de fosfatasa alcalina. ¿Qué tipo de ictericia sugiere?',
        options: [
          'Ictericia poshepática (obstructiva / colestásica)',
          'Ictericia prehepática por hemólisis',
          'Síndrome de Gilbert leve',
          'Anemia ferropénica pura',
        ],
        correctIndex: 0,
        explanation:
          'La obstrucción biliar impide el paso de bilirrubina conjugada al intestino (acolia) y esta refluye a la sangre filtrándose por riñón (coluria) al ser hidrosoluble.',
        conceptRef: 'GUYTON • Cap - 71 · Metabolismo de la bilirrubina e ictericia',
      },
    ],
    oralQuestions: [
      {
        id: 'fhi-oral-1',
        prompt:
          '¿Por qué la bilirrubina no conjugada (indirecta) NO produce coluria mientras que la conjugada (directa) sí aparece en orina?',
        expectedAnswer:
          'La bilirrubina indirecta es liposoluble y circula fuertemente unida a la albúmina plasmática, por lo que no atraviesa la barrera de filtración glomerular. En cambio, la bilirrubina conjugada con ácido glucurónico es hidrosoluble y se filtra en el glomérulo tiñendo la orina de color oscuro (coluria).',
        keyCriteria: [
          'Indirecta: liposoluble, unida a albúmina -> no filtra en glomérulo',
          'Directa: hidrosoluble -> filtra en glomérulo -> coluria',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-cirrosis',
    emoji: '🍺',
    title: 'CIRROSIS',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 71',
    introduction:
      'La cirrosis representa el estadio F4 de la fibrosis hepática, caracterizado por fibrosis difusa, nódulos de regeneración y distorsión vascular impulsados por la activación de las células estrelladas en el espacio de Disse. Este tema conecta sus causas principales con sus dos grandes consecuencias, la hipertensión portal y la pérdida de función hepatocitaria, explicando la aparición de várices, ascitis con GASA mayor o igual a 1,1 g/dL, encefalopatía por amonio y el paso de cirrosis compensada a descompensada. @By.homeo',
    objectives: [
      'Explicar cómo la distorsión arquitectónica hepática y la vasodilatación esplácnica generan hipertensión portal.',
      'Integrar la teoría de la vasodilatación arterial esplácnica, activación de SRAA/ADH e hipoalbuminemia en la génesis de la ascitis.',
      'Identificar las principales anastomosis portosistémicas y el riesgo de hemorragia variceal.',
    ],
    multipleChoice: [
      {
        id: 'fcir-mc-1',
        question:
          '¿Qué combinación de mecanismos explica la acumulación progresiva de líquido ascítico en la cirrosis con hipertensión portal?',
        options: [
          'Hipertensión sinusoidal + hipoalbuminemia + vasodilatación esplácnica con retención renal secundaria de Na⁺ y agua (SRAA/ADH)',
          'Hiperalbuminemia severa con caída de la presión portal',
          'Exceso de excreción renal de sodio inducido por aldosterona',
          'Aumento de la filtración glomerular sin cambios hemodinámicos',
        ],
        correctIndex: 0,
        explanation:
          'La presión portal elevada favorece la trasudación de linfa hepática y la vasodilatación esplácnica reduce el volumen arterial efectivo, activando SRAA, SNS y ADH.',
        conceptRef: 'GUYTON • Cap - 71 · Hipertensión portal y ascitis',
      },
    ],
    oralQuestions: [
      {
        id: 'fcir-oral-1',
        prompt:
          'Explicá por qué la cirrosis provoca hipovolemia arterial efectiva y activación del SRAA pese a que el paciente tiene sobrecarga total de líquidos (ascitis y edemas).',
        expectedAnswer:
          'La hipertensión portal induce sobreproducción local de óxido nítrico y vasodilatación arterial esplácnica, secuestrando sangre en el lecho esplácnico. Los barorreceptores arteriales interpretan un llenado arterial efectivo disminuido y activan el sistema simpático, el SRAA y la ADH, perpetuando la retención de sodio y agua que se acumula en el peritoneo.',
        keyCriteria: [
          'Vasodilatación arterial esplácnica mediada por NO',
          'Disminución del volumen arterial efectivo',
          'Activación compensadora de SNS, SRAA y ADH -> mayor ascitis',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-insuficiencia-hepatica',
    emoji: '🍺',
    title: 'INSUFICIENCIA HEPÁTICA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 5,
    reference: 'GUYTON • Cap - 71',
    introduction:
      'La insuficiencia hepática es un síndrome multisistémico causado por la pérdida de las funciones de síntesis, excreción y desintoxicación del hígado, y puede presentarse en forma aguda, crónica o crónica reagudizada. En este tema se explican la encefalopatía por amonio y edema cerebral, la caída de albúmina, factores de coagulación y glucosa, la colestasis, el síndrome hepatorrenal, la hemostasia rebalanceada pero inestable y la valoración pronóstica mediante las escalas Child-Pugh y MELD. @By.homeo',
    objectives: [
      'Relacionar la caída de síntesis hepática de factores de coagulación (especialmente factor VII) con la prolongación precoz del TP.',
      'Explicar el papel del amoníaco (NH₃), la falla del ciclo de la urea y los astrocitos en la encefalopatía hepática.',
      'Identificar los trastornos metabólicos frecuentes (hipoglucemia por déficit de gluconeogénesis y glucogenólisis).',
    ],
    multipleChoice: [
      {
        id: 'fih-mc-1',
        question:
          '¿Por qué el tiempo de protrombina (TP / RIN) es uno de los indicadores más precoces y sensibles de insuficiencia hepatocelular aguda?',
        options: [
          'Porque el hígado sintetiza el factor VII, que tiene una vida media muy corta (4–6 horas)',
          'Porque la albúmina tiene una vida media de 2 horas',
          'Porque el hígado destruye plaquetas en el túbulo proximal',
          'Porque la bilirrubina inhibe la trombina directamente',
        ],
        correctIndex: 0,
        explanation:
          'La vida media breve del factor VII hace que el TP se prolongue rápidamente cuando fracasa la síntesis proteica hepática, mucho antes que la caída de albúmina (vida media ~20 días).',
        conceptRef: 'GUYTON • Cap - 71 · Insuficiencia hepática',
      },
    ],
    oralQuestions: [
      {
        id: 'fih-oral-1',
        prompt:
          'Explicá la fisiopatología de la encefalopatía hepática vinculando el intestino, la circulación portal y los astrocitos cerebrales.',
        expectedAnswer:
          'El amoníaco producido por la flora colónica y el metabolismo intestinal no es depurado por el ciclo de la urea hepático debido al daño hepatocelular y los shunts portosistémicos. El NH₃ atraviesa la barrera hematoencefálica y en los astrocitos se convierte en glutamina (osmóticamente activa), generando edema astrocitario, disfunción neuroglial y predominio de neurotransmisión inhibitoria GABAérgica.',
        keyCriteria: [
          'Origen intestinal del amoníaco + falla del ciclo de la urea / shunts',
          'Conversión a glutamina en astrocitos -> edema osmótico',
          'Alteración de la neurotransmisión (tono GABAérgico aumentado)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-digestion-quimica',
    emoji: '🤢',
    title: 'DIGESTIÓN QUÍMICA',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    reference: 'GUYTON • Cap - 66',
    introduction:
      'La digestión química transforma mediante hidrólisis enzimática los carbohidratos en monosacáridos, las proteínas en aminoácidos y péptidos pequeños y las grasas en ácidos grasos y 2-monoglicéridos, para luego absorberlos sobre una gran superficie epitelial impulsada por la Na+/K+ ATPasa. Acá se revisan las enzimas digestivas, las micelas y quilomicrones, los transportadores SGLT1, GLUT5 y GLUT2, la absorción de agua y vitaminas, y correlatos como la intolerancia a la lactosa, la esteatorrea y la rehidratación oral. @By.homeo',
    objectives: [
      'Trazar las enzimas luminales y del borde en cepillo responsables de la digestión de carbohidratos y proteínas.',
      'Explicar el papel de la enteroquinasa en la cascada de activación de zimógenos pancreáticos (tripsinógeno → tripsina).',
      'Describir la emulsificación por sales biliares, formación de micelas, reesterificación enterocitaria y transporte linfático de quilomicrones.',
    ],
    multipleChoice: [
      {
        id: 'fdq-mc-1',
        question:
          '¿Qué enzima del borde en cepillo duodenal inicia la activación en cascada de los zimógenos proteolíticos pancreáticos convirtiendo tripsinógeno en tripsina?',
        options: ['Enteroquinasa (enteropeptidasa)', 'Pepsina gástrica', 'Amilasa salival', 'Lipasa lingual'],
        correctIndex: 0,
        explanation:
          'La enteroquinasa activa el tripsinógeno a tripsina, y la tripsina activa al resto de proenzimas pancreáticas (quimotripsinógeno, procarboxipeptidasa, proelastasa).',
        conceptRef: 'GUYTON • Cap - 65–66 · Digestión de proteínas',
      },
    ],
    oralQuestions: [
      {
        id: 'fdq-oral-1',
        prompt:
          'Explicá paso a paso cómo se digieren y absorben los triglicéridos de la dieta desde el duodeno hasta la circulación sistémica.',
        expectedAnswer:
          'Las sales biliares emulsionan las grasas en gotas pequeñas; la lipasa pancreática (asistida por colipasa) hidroliza triglicéridos en 2-monoglicéridos y ácidos grasos libres que forman micelas mixtas para acercarse al borde en cepillo. Al difundir al enterocito, se reesterifican en el retículo endoplásmico, se empaquetan con apolipoproteína B-48 en quilomicrones y pasan a los quilíferos linfáticos (conducto torácico) antes de llegar a la sangre venosa.',
        keyCriteria: [
          'Emulsificación por sales biliares + lipasa/colipasa pancreática',
          'Micelas mixtas -> difusión -> reesterificación en enterocito',
          'Quilomicrones (ApoB-48) -> vía linfática (no portal)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-acido-clorhidrico',
    emoji: '🤢',
    title: 'SÍNTESIS DE ÁCIDO CLORHÍDRICO',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    reference: 'GUYTON • Cap - 65',
    introduction:
      'Las células parietales del fundus y el cuerpo gástrico producen ácido clorhídrico a pH cercano a 0,8 junto con factor intrínseco mediante la bomba H+/K+ ATPasa, generando en paralelo la marea alcalina venosa. Este tema detalla la acción sinérgica de acetilcolina, gastrina e histamina sobre receptores H2, las fases cefálica, gástrica e intestinal, los frenos fisiológicos, las funciones del ácido y bases clínicas como anemia perniciosa, gastrinoma e inhibidores de la bomba de protones. @By.homeo',
    objectives: [
      'Describir el transporte iónico apical y basolateral de la célula parietal y el origen de la marea alcalina posprandial.',
      'Explicar la potenciación entre acetilcolina (M3), gastrina (CCK-B) e histamina (H2) en las fases cefálica, gástrica e intestinal.',
      'Identificar los mecanismos protectores de la barrera mucobicarbonato (prostaglandinas E2).',
    ],
    multipleChoice: [
      {
        id: 'fhcl-mc-1',
        question:
          '¿Qué tres secretagogos principales estimulan de forma sinérgica a la célula parietal gástrica para activar la bomba H⁺/K⁺-ATPasa?',
        options: [
          'Acetilcolina (M3), gastrina (CCK-B) e histamina (H2)',
          'Secretina, somatostatina y GIP',
          'Aldosterona, ADH y renina',
          'Insulina, glucagón y leptina',
        ],
        correctIndex: 0,
        explanation:
          'Acetilcolina y gastrina aumentan Ca²⁺ intracelular (además de estimular la liberación de histamina por células ECL), mientras que la histamina actúa sobre receptores H2 elevando AMPc.',
        conceptRef: 'GUYTON • Cap - 65 · Regulación de la secreción ácida gástrica',
      },
    ],
    oralQuestions: [
      {
        id: 'fhcl-oral-1',
        prompt:
          'Explicá paso a paso la síntesis de HCl en la célula parietal y por qué ocurre una "marea alcalina" en la sangre venosa gástrica tras comer.',
        expectedAnswer:
          'Dentro de la célula parietal la anhidrasa carbónica forma H₂CO₃ a partir de CO₂ y H₂O, disociándose en H⁺ y HCO₃⁻. El H⁺ es bombeado a la luz gástrica por la H⁺/K⁺-ATPasa apical junto con la salida de Cl⁻ por canales apicales. Simultáneamente, el HCO₃⁻ sale hacia la sangre por el intercambiador basolateral Cl⁻/HCO₃⁻ para reponer Cl⁻ intracelular, generando un ligero aumento transitorio del pH venoso (marea alcalina).',
        keyCriteria: [
          'Anhidrasa carbónica -> H⁺ + HCO₃⁻',
          'Bomba H⁺/K⁺-ATPasa apical + canales de Cl⁻',
          'Intercambiador basolateral Cl⁻/HCO₃⁻ explicando la marea alcalina',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-control-apetito',
    emoji: '🤢',
    title: 'CONTROL DEL APETITO',
    tag: '2° ERA',
    era: 'ERA 2',
    difficulty: 4,
    reference: 'GUYTON • Cap - 72',
    introduction:
      'El hipotálamo integra señales digestivas, hormonales, adiposas y corticales para coordinar hambre, apetito y saciedad a través de sus núcleos laterales, ventromediales y arcuato. En este tema se contrastan las neuronas anorexigénicas POMC/CART frente a las orexigénicas NPY/AgRP, las señales de corto plazo como grelina, CCK, PYY y GLP-1, la regulación de reservas por leptina e insulina, la resistencia a la leptina en la obesidad y la adaptación metabólica en la inanición. @By.homeo',
    objectives: [
      'Diferenciar las poblaciones neuronales NPY/AgRP (estimulan el apetito) y POMC/CART (inducen saciedad vía α-MSH/MC4R).',
      'Clasificar las señales periféricas en orexigénicas (grelina) y anorexigénicas (leptina, insulina, CCK, PYY, GLP-1).',
      'Explicar el concepto de resistencia a la leptina en la obesidad.',
    ],
    multipleChoice: [
      {
        id: 'fap-mc-1',
        question:
          '¿Qué hormona secretada principalmente por el estómago durante el ayuno aumenta el apetito activando las neuronas NPY/AgRP del núcleo arcuato?',
        options: ['Grelina', 'Leptina', 'Colecistoquinina (CCK)', 'Péptido YY (PYY)'],
        correctIndex: 0,
        explanation:
          'La grelina es la principal hormona orexigénica gastrointestinal; sus niveles suben antes de las comidas y caen tras la ingesta.',
        conceptRef: 'GUYTON • Cap - 72 · Regulación de la ingesta alimentaria',
      },
    ],
    oralQuestions: [
      {
        id: 'fap-oral-1',
        prompt:
          'Explicá cómo integra el núcleo arcuato del hipotálamo las señales de leptina y grelina para regular el peso corporal.',
        expectedAnswer:
          'La leptina (secretada por adipocitos en proporción a la masa grasa) inhibe las neuronas orexigénicas NPY/AgRP y activa las neuronas anorexigénicas POMC/CART, que liberan α-MSH sobre receptores MC4R en el núcleo paraventricular reduciendo la ingesta y aumentando el gasto energético. La grelina ejerce el efecto opuesto estimulando NPY/AgRP para iniciar la ingesta.',
        keyCriteria: [
          'Núcleo arcuato: vía NPY/AgRP (orexigénica) vs. POMC/CART -> α-MSH (anorexigénica)',
          'Leptina (largo plazo, adipocito) inhibe NPY/AgRP y activa POMC',
          'Grelina (corto plazo, estómago) activa NPY/AgRP',
        ],
      },
    ],
  },

  // ===================== 3° ERA =====================
  {
    kind: 'unit',
    id: 'fisio-era-03',
    emoji: '3️⃣',
    title: 'TERCERA ERA',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 5,
    reference: 'GUYTON • Cap 45–83',
  },
  {
    kind: 'topic',
    id: 'fisio-endocrino',
    emoji: '💣',
    title: 'ENDOCRINO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 5,
    reference: 'GUYTON • Cap - 75–79',
    introduction:
      'El sistema endocrino coordina funciones a distancia mediante hormonas peptídicas, esteroideas y derivadas de tirosina que actúan únicamente sobre células con receptores de membrana o intracelulares específicos, bajo reglas de retroalimentación negativa y excepciones positivas como la ovulación y el parto. Acá se integran el transporte hormonal, los segundos mensajeros, la organización del eje hipotálamo-hipófisis entre adenohipófisis y neurohipófisis, las acciones de prolactina, oxitocina y ADH y el diagnóstico diferencial entre lesiones primarias, secundarias y terciarias. @By.homeo',
    objectives: [
      'Clasificar hormonas peptídicas, derivadas de aminoácidos y esteroideas según síntesis, transporte y tipo de receptor.',
      'Explicar la regulación por retroalimentación negativa en los ejes hipotálamo-hipófisis-tiroides y adrenal.',
      'Integrar la regulación de la glucemia (insulina vs. hormonas contrarreguladoras) y de la calcemia (PTH y vitamina D).',
    ],
    multipleChoice: [
      {
        id: 'fend-mc-1',
        question:
          '¿Qué tipo de mecanismo de transducción utilizan las hormonas esteroideas (cortisol, aldosterona) y las hormonas tiroideas (T3)?',
        options: [
          'Unión a receptores intracelulares (citosólicos o nucleares) que modulan directamente la transcripción génica',
          'Activación exclusiva de canales iónicos dependientes de voltaje',
          'Hidrólisis directa de glucógeno en el espacio extracelular',
          'Activación de receptores nicotínicos de membrana',
        ],
        correctIndex: 0,
        explanation:
          'Al ser liposolubles (o transportadas al interior celular en el caso de T3), se unen a receptores intracelulares que actúan como factores de transcripción sobre elementos de respuesta en el ADN.',
        conceptRef: 'GUYTON • Cap - 75 · Mecanismos de acción hormonal',
      },
      {
        id: 'fend-mc-2',
        question:
          '¿Qué perfil de laboratorio caracteriza clásicamente al hipotiroidismo primario?',
        options: [
          'TSH elevada y T4 libre disminuida',
          'TSH suprimida y T4 libre elevada',
          'TSH disminuida y T4 libre disminuida',
          'TSH normal y cortisol indetectable',
        ],
        correctIndex: 0,
        explanation:
          'La falla primaria de la glándula tiroides reduce T4/T3 libre y elimina la retroalimentación negativa sobre la adenohipófisis, elevando la TSH.',
        conceptRef: 'GUYTON • Cap - 77 · Eje tiroideo',
      },
    ],
    oralQuestions: [
      {
        id: 'fend-oral-1',
        prompt:
          'Explicá cómo interactúan la insulina y el glucagón para mantener la glucemia estable entre el estado posprandial y el ayuno.',
        expectedAnswer:
          'Tras la ingesta, el aumento de glucemia estimula la secreción de insulina por células β pancreáticas (vía GLUT2 → ↑ATP → cierre de canales K⁺-ATP → entrada de Ca²⁺), promoviendo captación de glucosa por GLUT4 en músculo/adiposo, glucogenogénesis y lipogénesis. En ayuno predomina el glucagón de células α, que activa Gs/AMPc en hígado estimulando glucogenólisis, gluconeogénesis y cetogénesis.',
        keyCriteria: [
          'Mecanismo de secreción de insulina dependiente de ATP y canales K⁺-ATP',
          'Efectos anabólicos de insulina (GLUT4, glucogenogénesis, lipogénesis)',
          'Efectos catabólicos hepáticos de glucagón (glucogenólisis, gluconeogénesis)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-gh',
    emoji: '💪🏻',
    title: 'GH',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 76',
    introduction:
      'La hormona de crecimiento es secretada de forma pulsátil por las células somatotropas de la adenohipófisis bajo control antagónico de GHRH y somatostatina, señalizando por la vía JAK2-STAT y mediando gran parte de sus efectos a través del IGF-1 hepático. Este tema aborda su acción anabólica proteica, lipolítica y diabetógena, el crecimiento óseo en longitud y grosor, los estímulos que modulan su liberación y los cuadros de deficiencia y exceso como enanismo, gigantismo y acromegalia. @By.homeo',
    objectives: [
      'Diferenciar los efectos metabólicos directos de la GH de los efectos anabólicos y condrogénicos mediados por IGF-1.',
      'Identificar los estímulos fisiológicos de secreción (sueño profundo, ejercicio, hipoglucemia, aminoácidos) e inhibidores (hiperglucemia, somatostatina, IGF-1).',
      'Distinguir las manifestaciones clínicas del exceso de GH antes (gigantismo) y después (acromegalia) del cierre epifisario.',
    ],
    multipleChoice: [
      {
        id: 'fgh-mc-1',
        question:
          '¿A través de qué mediador principal ejerce la hormona de crecimiento (GH) su efecto estimulador sobre el cartílago de crecimiento óseo?',
        options: [
          'IGF-1 (somatomedina C), producida principalmente en el hígado',
          'Aldosterona suprarrenal',
          'Calcitonina tiroidea',
          'Prolactina hipofisaria',
        ],
        correctIndex: 0,
        explanation:
          'La GH induce la síntesis hepática y local de IGF-1, responsable de la proliferación de condrocitos y el crecimiento lineal óseo, además de ejercer retroalimentación negativa sobre la hipófisis.',
        conceptRef: 'GUYTON • Cap - 76 · Somatomedinas (IGF-1)',
      },
    ],
    oralQuestions: [
      {
        id: 'fgh-oral-1',
        prompt:
          '¿Por qué se dice que la GH tiene un efecto "diabetogénico" sobre el metabolismo de los hidratos de carbono y los lípidos?',
        expectedAnswer:
          'La GH estimula directamente la lipólisis en el tejido adiposo elevando los ácidos grasos libres en sangre, disminuye la captación y utilización de glucosa por músculo y tejido adiposo (resistencia a la insulina) y aumenta la producción hepática de glucosa, tendiendo a elevar la glucemia.',
        keyCriteria: [
          '↑Lipólisis y ↑ácidos grasos libres',
          '↓Captación periférica de glucosa (efecto antiinsulínico)',
          '↑Síntesis proteica y retención de nitrógeno',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-reproductor-femenino',
    emoji: '👶🏻',
    title: 'REPRODUCTOR FEMENINO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 82',
    introduction:
      'La fisiología reproductora femenina parte de una reserva ovárica finita y se organiza en ciclos promedio de 28 días dirigidos por el eje hipotálamo-hipófisis-ovario. En este tema se integran la cooperación entre teca y granulosa bajo LH y FSH, la selección del folículo dominante, el pico de LH desencadenado por retroalimentación positiva del estradiol, las fases endometriales controladas por estrógenos y progesterona, la función del cuerpo lúteo y los cambios hormonales de la menopausia. @By.homeo',
    objectives: [
      'Correlacionar las fases folicular y lútea ováricas con las fases proliferativa y secretora endometriales.',
      'Explicar el cambio de retroalimentación negativa a positiva del estradiol sostenido para disparar el pico de LH.',
      'Describir la esteroidogénesis compartida entre células de la teca (LH → andrógenos) y de la granulosa (FSH → aromatasa → estradiol).',
    ],
    multipleChoice: [
      {
        id: 'frf-mc-1',
        question:
          '¿Qué evento hormonal desencadena directamente la ovulación alrededor del día 14 de un ciclo menstrual de 28 días?',
        options: [
          'El pico preovulatorio de LH inducido por niveles elevados y sostenidos de estradiol (retroalimentación positiva)',
          'La caída brusca de estrógenos en la fase folicular temprana',
          'El pico de progesterona del día 21',
          'La inhibición completa de GnRH por inhibina A',
        ],
        correctIndex: 0,
        explanation:
          'Cuando el folículo dominante sostiene niveles altos de estradiol por >36–48 h, el eje cambia a retroalimentación positiva disparando el pico de LH que induce ovulación y luteinización.',
        conceptRef: 'GUYTON • Cap - 82 · Ovulación y pico de LH',
      },
    ],
    oralQuestions: [
      {
        id: 'frf-oral-1',
        prompt:
          'Explicá el modelo de "dos células, dos gonadotrofinas" en la síntesis ovárica de estrógenos.',
        expectedAnswer:
          'En la célula de la teca interna, la LH estimula la conversión de colesterol en andrógenos (androstenediona y testosterona). Estos difunden hacia las células de la granulosa vecinas, donde la FSH induce la enzima aromatasa que convierte dichos andrógenos en 17β-estradiol.',
        keyCriteria: [
          'Teca interna: receptor de LH -> síntesis de andrógenos',
          'Granulosa: receptor de FSH -> aromatasa -> estradiol',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-reproductor-masculino',
    emoji: '👶🏻',
    title: 'REPRODUCTOR MASCULINO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 3,
    reference: 'GUYTON • Cap - 81',
    introduction:
      'La espermatogénesis transcurre en los túbulos seminíferos durante unos 74 días bajo la acción coordinada de las células de Sertoli estimuladas por FSH y las células de Leydig productoras de testosterona ante la LH. Acá se revisan la meiosis y maduración espermática en epidídimo y tracto femenino, los mecanismos de erección, emisión y eyaculación, la conversión de testosterona a DHT y estradiol, la retroalimentación del eje gonadal y la distinción entre fallo testicular primario y central. @By.homeo',
    objectives: [
      'Asignar las acciones de LH sobre células de Leydig y de FSH sobre células de Sertoli.',
      'Diferenciar los efectos mediados por testosterona de aquellos que requieren conversión a DHT por 5α-reductasa.',
      'Explicar la regulación por retroalimentación negativa ejercida por testosterona e inhibina B.',
    ],
    multipleChoice: [
      {
        id: 'frm-mc-1',
        question:
          '¿Qué célula testicular responde a la FSH secretando proteína fijadora de andrógenos (ABP) e inhibina B para sostener la espermatogénesis?',
        options: ['Célula de Sertoli', 'Célula de Leydig', 'Célula cromafín', 'Célula yuxtaglomerular'],
        correctIndex: 0,
        explanation:
          'Las células de Sertoli forman la barrera hematotesticular, nutren a las células germinales, concentran testosterona intratubular vía ABP y regulan la FSH mediante inhibina B.',
        conceptRef: 'GUYTON • Cap - 81 · Regulación testicular',
      },
    ],
    oralQuestions: [
      {
        id: 'frm-oral-1',
        prompt:
          '¿Por qué la administración exógena crónica de testosterona puede causar infertilidad y atrofia testicular?',
        expectedAnswer:
          'La testosterona exógena ejerce retroalimentación negativa sobre hipotálamo e hipófisis suprimiendo GnRH, LH y FSH. Sin LH ni FSH disminuye drásticamente la producción intratesticular de testosterona por las células de Leydig (que requiere concentraciones locales mucho mayores que las plasmáticas) y se detiene la espermatogénesis.',
        keyCriteria: [
          'Supresión de GnRH, LH y FSH por retroalimentación negativa',
          'Caída de testosterona intratesticular -> inhibición de espermatogénesis',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-embarazo-parto-lactancia',
    emoji: '👶🏻',
    title: 'EMBARAZO • PARTO • LACTANCIA',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 83',
    introduction:
      'El embarazo se sostiene inicialmente gracias a la hCG que rescata al cuerpo lúteo y continúa mediante la placenta, encargada del intercambio materno-fetal sin mezcla sanguínea y de secretar progesterona, estrógenos y lactógeno placentario. Este tema recorre la oxigenación fetal con hemoglobina fetal y doble efecto Bohr, los shunts de la circulación fetal y su cierre al nacer, la retroalimentación positiva del parto, la lactancia por prolactina y oxitocina y la fisiopatología de la preeclampsia. @By.homeo',
    objectives: [
      'Explicar el rescate del cuerpo lúteo por la hCG durante el primer trimestre y la transición luteoplacentaria.',
      'Describir el circuito de retroalimentación positiva de Ferguson durante el trabajo de parto.',
      'Diferenciar la acción de la prolactina (producción de leche) de la oxitocina (eyección por células mioepiteliales) y por qué la lactancia inicia tras el alumbramiento.',
    ],
    multipleChoice: [
      {
        id: 'fepl-mc-1',
        question:
          '¿Por qué la secreción copiosa de leche (lactogénesis II) se desencadena después del parto y no durante el tercer trimestre pese a los altos niveles de prolactina?',
        options: [
          'Porque los niveles elevados de progesterona y estrógenos placentarios bloquean la acción secretora de la prolactina hasta la expulsión de la placenta',
          'Porque la prolactina no se secreta durante el embarazo',
          'Porque la oxitocina inhibe los alvéolos mamarios',
          'Porque el lactógeno placentario destruye la glándula mamaria',
        ],
        correctIndex: 0,
        explanation:
          'La caída brusca de progesterona y estrógenos al expulsarse la placenta libera a la glándula mamaria de su efecto inhibitorio, permitiendo que la prolactina induzca la producción láctea.',
        conceptRef: 'GUYTON • Cap - 83 · Lactancia',
      },
    ],
    oralQuestions: [
      {
        id: 'fepl-oral-1',
        prompt:
          'Describí el reflejo de succión diferenciando las vías neuroendocrinas de la prolactina y de la oxitocina.',
        expectedAnswer:
          'La succión del pezón envía impulsos aferentes al hipotálamo que: 1) inhiben la dopamina (PIF) permitiendo la liberación de prolactina desde la adenohipófisis para sintetizar leche para la siguiente toma; y 2) estimulan los núcleos supraóptico y paraventricular para liberar oxitocina desde la neurohipófisis, que contrae las células mioepiteliales provocando la eyección láctea.',
        keyCriteria: [
          'Prolactina (adenohipófisis, inhibición de dopamina) -> síntesis de leche',
          'Oxitocina (neurohipófisis) -> contracción mioepitelial -> eyección láctea',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sn-neurona',
    emoji: '🧠',
    title: 'SISTEMA NERVIOSO (NEURONA)',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 46',
    introduction:
      'El sistema nervioso integra señales sensoriales y comandos motores en tres niveles funcionales —medular, subcortical y cortical— apoyados en la comunicación sináptica de miles de millones de neuronas. Este tema analiza la sinapsis química dependiente de Ca²⁺ y proteínas SNARE frente a la eléctrica, los receptores ionotrópicos y metabotrópicos, los principales neurotransmisores, la sumación espacial y temporal de EPSP e IPSP y factores que modifican la transmisión como hipoxia, pH y anestésicos. @By.homeo',
    objectives: [
      'Explicar el acoplamiento excitación-secreción presináptico (canales de Ca²⁺ y complejo SNARE).',
      'Diferenciar PEPS (entrada de Na⁺/Ca²⁺) de PIPS (entrada de Cl⁻ o salida de K⁺) y su integración en el cono axónico.',
      'Clasificar los principales neurotransmisores excitatorios (glutamato) e inhibitorios (GABA, glicina).',
    ],
    multipleChoice: [
      {
        id: 'fsn-mc-1',
        question:
          '¿Qué cambio iónico postsináptico genera clásicamente un potencial postsináptico inhibitorio (PIPS) mediado por receptores GABA-A?',
        options: [
          'Apertura de canales de Cl⁻ con entrada de cloruro e hiperpolarización de la membrana',
          'Entrada masiva de Na⁺ y Ca²⁺',
          'Cierre de canales de potasio',
          'Activación de la bomba de protones',
        ],
        correctIndex: 0,
        explanation:
          'El receptor GABA-A es un canal ionotrópico de Cl⁻ que aleja el potencial de membrana del umbral de disparo en el cono axónico.',
        conceptRef: 'GUYTON • Cap - 46 · Sinapsis inhibitorias',
      },
    ],
    oralQuestions: [
      {
        id: 'fsn-oral-1',
        prompt:
          'Diferenciá la sumación espacial de la sumación temporal en la generación de un potencial de acción en el cono axónico.',
        expectedAnswer:
          'La sumación espacial ocurre cuando múltiples terminales sinápticos disparan simultáneamente sobre distintas regiones dendríticas/somáticas sumando sus PEPS para alcanzar el umbral. La sumación temporal ocurre cuando una misma sinapsis dispara repetidamente con alta frecuencia antes de que decaiga el PEPS previo.',
        keyCriteria: [
          'Sumación espacial: múltiples sinapsis al mismo tiempo',
          'Sumación temporal: una sinapsis disparando en alta frecuencia',
          'Integración en el cono axónico (zona gatillo rica en canales de Na⁺)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sensibilidad',
    emoji: '🧠',
    title: 'SENSIBILIDAD 01 Y 02',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 47–49',
    introduction:
      'La sensibilidad somática transforma estímulos físicos, térmicos y químicos en potenciales receptores codificados por frecuencia de descarga y reclutamiento de fibras bajo el principio de la línea marcada. Acá se comparan receptores de adaptación rápida y lenta, la velocidad de las fibras A alfa a C, las vías dorsal-lemniscal y anterolateral, el dolor rápido y lento, el sistema endógeno de analgesia, el dolor referido y visceral y la termorrecepción. @By.homeo',
    objectives: [
      'Clasificar mecanorreceptores cutáneos según adaptación (tónicos vs. fásicos) y campos receptivos.',
      'Comparar el trayecto, nivel de decusación y modalidades de las vías cordonal posterior y anterolateral (espinotalámica).',
      'Explicar la teoría de la compuerta del dolor y las vías descendentes de analgesia (sustancia gris periacueductal, rafe magno, opioides endógenos).',
    ],
    multipleChoice: [
      {
        id: 'fsens-mc-1',
        question:
          '¿Dónde decusan (cruzan la línea media) las fibras de la vía espinotalámica que conducen dolor y temperatura?',
        options: [
          'En la comisura anterior de la médula espinal, al ingresar o 1–2 segmentos por encima',
          'En la decusación de las pirámides bulbares únicamente',
          'En el cuerpo calloso',
          'No decusan en ningún nivel',
        ],
        correctIndex: 0,
        explanation:
          'A diferencia del sistema cordonal posterior (que decusa en el bulbo raquídeo), la vía anterolateral decusa en la médula espinal; esto explica la disociación sensitiva del síndrome de Brown-Séquard.',
        conceptRef: 'GUYTON • Cap - 48–49 · Vías somatosensoriales',
      },
    ],
    oralQuestions: [
      {
        id: 'fsens-oral-1',
        prompt:
          'Explicá el síndrome de hemisección medular (Brown-Séquard) integrando las vías sensitivas y motoras.',
        expectedAnswer:
          'Por debajo de la lesión, del mismo lado (ipsilateral) se pierden la motricidad voluntaria (vía corticoespinal ya decusada en bulbo) y la sensibilidad profunda/tacto epicrítico (cordón posterior aún sin decusar). Del lado contrario (contralateral) se pierden el dolor y la temperatura porque la vía espinotalámica ya había decusado a nivel medular.',
        keyCriteria: [
          'Ipsilateral: parálisis motora + pérdida de propiocepción y tacto fino',
          'Contralateral: pérdida de termoalgesia (vía espinotalámica)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sistema-motor',
    emoji: '🧠',
    title: 'SISTEMA MOTOR',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 55–56',
    introduction:
      'El control motor coordina la ejecución voluntaria fina desde las cortezas motora primaria, premotora y suplementaria con el sostén postural del tronco encefálico hasta converger en la motoneurona alfa como vía final común. En este tema se estudian las vías corticoespinal y corticorrubroespinal, el equilibrio entre los sistemas reticulares pontino y bulbar y los núcleos vestibulares, la rigidez de descerebración y la diferenciación clínica entre lesión de motoneurona superior e inferior. @By.homeo',
    objectives: [
      'Distinguir las funciones de la corteza motora primaria, premotora y área motora suplementaria en la planificación y ejecución.',
      'Describir el trayecto del haz corticoespinal lateral y anterior.',
      'Comparar semiológicamente el síndrome de motoneurona superior (espasticidad, hiperreflexia, Babinski+) con el de motoneurona inferior (flacidez, arreflexia, fasciculaciones).',
    ],
    multipleChoice: [
      {
        id: 'fsm-mc-1',
        question:
          '¿Qué hallazgos clínicos corresponden a una lesión crónica de la motoneurona superior (vía piramidal)?',
        options: [
          'Hipertonía espástica, hiperreflexia osteotendinosa y signo de Babinski positivo',
          'Hipotonía flácida, arreflexia y atrofia muscular rápida con fasciculaciones',
          'Temblor de reposo puro sin debilidad',
          'Ataxia cerebelosa con disdiadococinesia aislada',
        ],
        correctIndex: 0,
        explanation:
          'La pérdida de influencias descendentes inhibitorias sobre la médula libera los reflejos miotáticos generando espasticidad, hiperreflexia y respuesta plantar extensora (Babinski).',
        conceptRef: 'GUYTON • Cap - 56 · Control cortical motor',
      },
    ],
    oralQuestions: [
      {
        id: 'fsm-oral-1',
        prompt:
          'Compará los signos de lesión de primera motoneurona (superior) frente a segunda motoneurona (inferior).',
        expectedAnswer:
          'La lesión de motoneurona superior cursa con debilidad de grupos musculares, espasticidad (signo de la navaja), hiperreflexia, clonus, Babinski positivo y atrofia leve solo por desuso. La lesión de motoneurona inferior produce parálisis flácida, hipo/arreflexia, atrofia severa y rápida por denervación, fasciculaciones y respuesta plantar flexora o ausente.',
        keyCriteria: [
          'Superior: espasticidad, hiperreflexia, Babinski+, sin fasciculaciones',
          'Inferior: flacidez, arreflexia, atrofia marcada, fasciculaciones',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-reflejo',
    emoji: '🧠',
    title: 'REFLEJO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 55',
    introduction:
      'La médula espinal alberga circuitos motores completos que sostienen el tono, la postura y la locomoción incluso mientras el encéfalo los modula desde niveles superiores. Este tema detalla las motoneuronas alfa y gamma, el reflejo miotático del huso muscular y el freno por tensión del órgano tendinoso de Golgi, los reflejos flexor nociceptivo y extensor cruzado, la inhibición lateral de Renshaw y cuadros medulares como el reflejo en masa y el shock medular. @By.homeo',
    objectives: [
      'Describir los componentes del arco reflejo miotático (fibras Ia, motoneurona alfa e inervación recíproca).',
      'Explicar la función de las motoneuronas gamma y la coactivación alfa-gamma.',
      'Diferenciar el sensor y la respuesta del reflejo miotático (longitud) frente al órgano tendinoso de Golgi (tensión).',
    ],
    multipleChoice: [
      {
        id: 'fref-mc-1',
        question:
          '¿Qué receptor sensorial detecta la tensión muscular excesiva y desencadena el reflejo miotático inverso (inhibición autogénica) a través de fibras Ib?',
        options: [
          'Órgano tendinoso de Golgi',
          'Huso neuromuscular (fibras en bolsa nuclear)',
          'Corpúsculo de Pacini',
          'Receptor de Merkel',
        ],
        correctIndex: 0,
        explanation:
          'El órgano tendinoso de Golgi dispuesto en serie en el tendón descarga vía fibras Ib sobre una interneurona inhibitoria que relaja el músculo agonista previniendo desgarros.',
        conceptRef: 'GUYTON • Cap - 55 · Reflejo tendinoso de Golgi',
      },
    ],
    oralQuestions: [
      {
        id: 'fref-oral-1',
        prompt:
          'Explicá por qué es necesaria la coactivación alfa-gamma durante una contracción muscular voluntaria.',
        expectedAnswer:
          'Cuando las motoneuronas alfa acortan las fibras extrafusales, la región central del huso neuromuscular se relajaría y dejaría de descargar perdiendo sensibilidad. La coactivación simultánea de motoneuronas gamma contrae los extremos de las fibras intrafusales manteniendo tensa la región central del huso para seguir censando cambios de longitud durante todo el movimiento.',
        keyCriteria: [
          'Motoneurona alfa -> fibras extrafusales; motoneurona gamma -> extremos intrafusales',
          'Mantenimiento de la sensibilidad del huso durante el acortamiento muscular',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-cerebelo',
    emoji: '🧠',
    title: 'CEREBELO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 57',
    introduction:
      'El cerebelo no inicia el movimiento ni produce parálisis al lesionarse, pero compara de manera continua la intención motora con la ejecución real para corregir errores al instante, amortiguar gestos balísticos y planificar secuencias. Acá se revisan sus divisiones funcionales y núcleos profundos, las vías aferentes de alta velocidad, el circuito de las células de Purkinje con fibras trepadoras y musgosas y el síndrome cerebeloso ipsilateral con ataxia, dismetría, temblor intencional e hipotonía. @By.homeo',
    objectives: [
      'Asociar vestibulocerebelo (equilibrio), espinocerebelo (tono y ejecución) y cerebrocerebelo (planificación motora) con sus núcleos profundos.',
      'Explicar el papel inhibitorio (GABAérgico) de las células de Purkinje sobre los núcleos cerebelosos profundos.',
      'Identificar los signos cardinales del síndrome cerebeloso (ataxia, dismetría, temblor intencional, disdiadococinesia, hipotonía).',
    ],
    multipleChoice: [
      {
        id: 'fcer-mc-1',
        question:
          '¿Qué tipo de temblor y signo motor caracterizan clásicamente a una lesión del hemisferio cerebeloso (cerebrocerebelo)?',
        options: [
          'Temblor intencional (al acercarse al objetivo), dismetría y disdiadococinesia ipsilaterales',
          'Temblor de reposo en cuenta monedas con bradicinesia',
          'Espasticidad piramidal con hiperreflexia',
          'Corea balística contralateral',
        ],
        correctIndex: 0,
        explanation:
          'Por su doble decusación funcional, las lesiones cerebelosas producen signos ipsilaterales de incoordinación y temblor de acción/intencional.',
        conceptRef: 'GUYTON • Cap - 57 · Anomalías clínicas del cerebelo',
      },
    ],
    oralQuestions: [
      {
        id: 'fcer-oral-1',
        prompt:
          '¿Por qué las lesiones de un hemisferio cerebeloso producen manifestaciones clínicas del mismo lado (ipsilaterales) del cuerpo?',
        expectedAnswer:
          'Porque las eferencias del hemisferio cerebeloso decusan hacia el tálamo y la corteza motora contralateral, y luego la vía corticoespinal vuelve a decusar en las pirámides bulbares para inervar la musculatura del lado original de la lesión cerebelosa (doble decusación).',
        keyCriteria: [
          'Explicar la doble decusación (cerebelo -> corteza contralateral -> médula ipsilateral)',
          'Citar al menos 3 signos cerebelosos (ataxia, dismetría, temblor intencional, hipotonía)',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-ganglios-base',
    emoji: '🧠',
    title: 'GANGLIOS DE LA BASE',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 57',
    introduction:
      'Los ganglios de la base conforman un circuito motor accesorio entre la corteza y el tálamo que organiza patrones aprendidos a través del putamen y secuencias cognitivas mediante el caudado. Este tema explica cómo las vías directa e indirecta regulan el freno GABAérgico del globo pálido interno bajo modulación dopaminérgica D1 y D2, y cómo su desequilibrio origina Parkinson, enfermedad de Huntington, atetosis, corea y hemibalismo contralateral. @By.homeo',
    objectives: [
      'Esquematizar la vía directa e indirecta desde el cuerpo estriado hasta el tálamo y la corteza motora.',
      'Explicar cómo la dopamina de la sustancia negra compacta excita la vía directa (D1) e inhibe la vía indirecta (D2).',
      'Relacionar la pérdida dopaminérgica en Parkinson (hipocinesia) y la lesión estriatal en Huntington (hipercinesia).',
    ],
    multipleChoice: [
      {
        id: 'fgb-mc-1',
        question:
          'En los ganglios de la base, ¿qué efecto neto produce la dopamina liberada por la sustancia negra pars compacta sobre el movimiento?',
        options: [
          'Facilita el movimiento activando la vía directa (receptores D1) e inhibiendo la vía indirecta (receptores D2)',
          'Bloquea por completo la actividad del tálamo motor',
          'Inhibe la vía directa y activa la vía indirecta',
          'Actúa directamente sobre la placa neuromuscular esquelética',
        ],
        correctIndex: 0,
        explanation:
          'La dopamina promueve el inicio y fluidez motora; su déficit en la enfermedad de Parkinson genera predominio de la vía indirecta con bradicinesia y rigidez.',
        conceptRef: 'GUYTON • Cap - 57 · Circuitos de los ganglios basales',
      },
    ],
    oralQuestions: [
      {
        id: 'fgb-oral-1',
        prompt:
          'Explicá fisiopatológicamente la enfermedad de Parkinson usando el balance entre la vía directa y la vía indirecta.',
        expectedAnswer:
          'La degeneración de neuronas dopaminérgicas en la sustancia negra compacta reduce la estimulación D1 de la vía directa y elimina la inhibición D2 sobre la vía indirecta. El resultado es hiperactividad del complejo GPi/SNr, que inhibe excesivamente al tálamo motor y reduce la activación cortical, causando bradicinesia, rigidez en rueda dentada y temblor de reposo.',
        keyCriteria: [
          'Degeneración de sustancia negra compacta (↓dopamina)',
          '↓Vía directa (D1) y ↑vía indirecta (D2) -> ↑inhibición talámica por GPi',
          'Tríada clínica: bradicinesia, rigidez y temblor de reposo',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-tronco-vestibular',
    emoji: '🧠',
    title: 'TRONCO • APARATO VESTIBULAR',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 56',
    introduction:
      'El tronco encefálico coordina funciones vitales y sostiene la postura antigravitatoria mediante el antagonismo entre los núcleos reticulares pontinos y bulbares junto con los tractos vestibuloespinales. En este tema se integran la detección de gravedad y aceleración lineal en utrículo y sáculo, la función predictiva de los conductos semicirculares ante la rotación, la transducción de las células ciliadas, el reflejo vestíbulo-ocular con nistagmo y la integración del equilibrio con propiocepción y visión. @By.homeo',
    objectives: [
      'Diferenciar la detección de aceleraciones lineales/gravedad (máculas de utrículo y sáculo) de aceleraciones angulares (crestas de conductos semicirculares).',
      'Explicar el mecanismo de despolarización/hiperpolarización de las células ciliadas (estereocilios hacia el cinocilio).',
      'Describir el reflejo vestíbulo-ocular y el balance entre núcleos reticulares pontinos (extensores) y bulbares.',
    ],
    multipleChoice: [
      {
        id: 'ftv-mc-1',
        question:
          '¿Qué estructuras del aparato vestibular detectan las aceleraciones rotacionales (angulares) de la cabeza en los tres planos del espacio?',
        options: [
          'Las crestas ampulares de los tres conductos semicirculares',
          'La mácula del sáculo exclusivamente',
          'El órgano de Corti coclear',
          'El núcleo geniculado lateral',
        ],
        correctIndex: 0,
        explanation:
          'La inercia de la endolinfa al girar la cabeza desplaza la cúpula de las crestas ampulares, mientras que utrículo y sáculo (con otolitos) detectan aceleración lineal y posición estática.',
        conceptRef: 'GUYTON • Cap - 56 · Aparato vestibular',
      },
    ],
    oralQuestions: [
      {
        id: 'ftv-oral-1',
        prompt:
          'Explicá cómo funciona el reflejo vestíbulo-ocular (RVO) cuando girás rápidamente la cabeza hacia la derecha.',
        expectedAnswer:
          'El giro rápido a la derecha excita el conducto semicircular horizontal derecho e inhibe el izquierdo. Los núcleos vestibulares derechos activan el núcleo abducens (VI) izquierdo y, vía fascículo longitudinal medial, el recto medial (III) derecho, generando un movimiento ocular conjugado igual y opuesto hacia la izquierda que mantiene estable la imagen en la retina.',
        keyCriteria: [
          'Excitación del conducto horizontal ipsilateral al giro',
          'Movimiento ocular conjugado en sentido opuesto para estabilizar la mirada',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-memoria',
    emoji: '🧩',
    title: 'MEMORIA',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 58',
    introduction:
      'Recordar consiste en reactivar huellas sinápticas modificadas por la experiencia mediante habituación y sensibilización, abarcando desde la memoria de trabajo y el corto plazo hasta el almacenamiento estructural a largo plazo. Acá se diferencian la memoria declarativa dependiente del hipocampo y la de habilidades motoras, los mecanismos celulares en Aplysia y la potenciación a largo plazo, la consolidación sináptica y los patrones de amnesia anterógrada y retrógrada. @By.homeo',
    objectives: [
      'Diferenciar memoria declarativa (hipocampo y lóbulo temporal medial) de memoria procedimental (ganglios basales y cerebelo).',
      'Explicar el rol del receptor NMDA como detector de coincidencia (desbloqueo de Mg²⁺ y entrada de Ca²⁺) en la LTP.',
      'Distinguir memoria a corto plazo (cambios funcionales) de memoria a largo plazo (síntesis proteica y cambios estructurales).',
    ],
    multipleChoice: [
      {
        id: 'fmem2-mc-1',
        question:
          'En la potenciación a largo plazo (LTP) hipocampal, ¿qué evento permite la entrada de Ca²⁺ a través del receptor NMDA de glutamato?',
        options: [
          'La unión de glutamato combinada con la despolarización postsináptica (vía AMPA) que expulsa el tapón de Mg²⁺ del canal NMDA',
          'La hiperpolarización intensa mediada por GABA',
          'La ausencia de glutamato en la hendidura sináptica',
          'La unión exclusiva de acetilcolina',
        ],
        correctIndex: 0,
        explanation:
          'El receptor NMDA requiere simultáneamente glutamato y despolarización previa para liberar el bloqueo por Mg²⁺, permitiendo entrada de Ca²⁺ que activa CaMKII e inserta más receptores AMPA.',
        conceptRef: 'GUYTON • Cap - 58 · Plasticidad sináptica y memoria',
      },
    ],
    oralQuestions: [
      {
        id: 'fmem2-oral-1',
        prompt:
          'Explicá qué tipo de amnesia provoca una lesión bilateral del hipocampo y qué tipos de memoria permanecen conservados.',
        expectedAnswer:
          'Una lesión hipocampal bilateral produce amnesia anterógrada grave para memoria declarativa (incapacidad de consolidar nuevos recuerdos episódicos o semánticos). Sin embargo, permanecen conservados la memoria de trabajo inmediata, los recuerdos remotos ya consolidados en la neocorteza y la memoria procedimental (habilidades motoras).',
        keyCriteria: [
          'Amnesia anterógrada declarativa (falla de consolidación)',
          'Conservación de memoria remota neocortical y memoria procedimental',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sueno',
    emoji: '🥱',
    title: 'SUEÑO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 3,
    reference: 'GUYTON • Cap - 60',
    introduction:
      'El sueño es un estado de inconsciencia reversible y un proceso inhibitorio activo indispensable para restaurar la homeostasis neuronal, alternando cada 90 minutos fases no REM reparadoras y fases REM con cerebro activo, sueños vívidos y atonía muscular. Este tema describe las ondas del electroencefalograma, el balance entre neuronas REM-ON y REM-OFF, la estabilización de la vigilia por orexina y su pérdida en la narcolepsia, y el control circadiano del núcleo supraquiasmático y la melatonina. @By.homeo',
    objectives: [
      'Comparar características electroencefalográficas, autonómicas y musculares del sueño NREM frente al sueño REM.',
      'Identificar los sistemas neuroquímicos de vigilia (orexima/hipocretina, histamina, noradrenalina, ACh) y sueño (núcleo preóptico ventrolateral GABAérgico y adenosina).',
      'Explicar el marcapasos circadiano en el núcleo supraquiasmático y la secreción nocturna de melatonina.',
    ],
    multipleChoice: [
      {
        id: 'fsue-mc-1',
        question:
          '¿Qué caracteriza al sueño REM ("sueño paradójico") en comparación con el sueño profundo NREM (estadio N3)?',
        options: [
          'EEG desincronizado de alta frecuencia y baja amplitud (similar a la vigilia), movimientos oculares rápidos y atonía muscular marcada',
          'Ondas delta lentas de gran amplitud con tono muscular conservado',
          'Ausencia total de ensoñaciones y bradicardia rígida',
          'Predominio exclusivo de ondas alfa occipitales',
        ],
        correctIndex: 0,
        explanation:
          'Durante el sueño REM el cerebro muestra intensa actividad metabólica y EEG desincronizado mientras el tronco inhibe activamente las motoneuronas espinales generando atonía.',
        conceptRef: 'GUYTON • Cap - 60 · Sueño de ondas lentas y sueño REM',
      },
    ],
    oralQuestions: [
      {
        id: 'fsue-oral-1',
        prompt:
          'Explicá cómo regula la luz ambiental el ritmo circadiano sueño-vigilia a través del núcleo supraquiasmático y la glándula pineal.',
        expectedAnswer:
          'Células ganglionares retinianas con melanopsina envían información luminosa por el tracto retinohipotalámico al núcleo supraquiasmático (reloj biológico maestro). Durante la luz se inhibe la vía hacia la glándula pineal; en la oscuridad aumenta la descarga simpática sobre la pineal estimulando la síntesis y secreción de melatonina, que induce somnolencia y sincroniza el reloj circadiano.',
        keyCriteria: [
          'Tracto retinohipotalámico -> núcleo supraquiasmático',
          'Oscuridad -> estimulación pineal -> melatonina',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sna',
    emoji: '😫',
    title: 'SNA',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 5,
    reference: 'GUYTON • Cap - 61',
    introduction:
      'El sistema nervioso autónomo ajusta las funciones viscerales en cuestión de segundos a través de vías preganglionares y posganglionares organizadas en las divisiones simpática toracolumbar y parasimpática craneosacra. En este tema se comparan sus neurotransmisores y receptores colinérgicos y adrenérgicos, el refuerzo prolongado de la médula suprarrenal, el tono autonómico y la hipersensibilidad por denervación, la respuesta simpática en masa frente a la acción parasimpática localizada y el control central de los reflejos viscerales. @By.homeo',
    objectives: [
      'Comparar la longitud de fibras pre/posganglionares y neurotransmisores del simpático y parasimpático (incluyendo glándulas sudoríparas y médula suprarrenal).',
      'Relacionar los receptores α1 (Gq), α2 (Gi), β1/β2 (Gs), M1/M3 (Gq) y M2 (Gi) con sus segundos mensajeros y efectos orgánicos.',
      'Explicar el concepto de tono autonómico basal y la respuesta integrada de lucha o huida.',
    ],
    multipleChoice: [
      {
        id: 'fsna-mc-1',
        question:
          '¿Qué receptor adrenérgico media la broncodilatación del músculo liso bronquial y la vasodilatación en el músculo esquelético?',
        options: ['Receptor β2 (acoplado a proteína Gs -> ↑AMPc)', 'Receptor α1 (Gq -> ↑Ca²⁺)', 'Receptor M3 colinérgico', 'Receptor M2 cardíaco'],
        correctIndex: 0,
        explanation:
          'La activación β2 eleva AMPc y activa PKA, que inhibe la quinasa de la cadena ligera de miosina (MLCK) relajando el músculo liso bronquial y vascular esquelético.',
        conceptRef: 'GUYTON • Cap - 61 · Receptores adrenérgicos',
      },
      {
        id: 'fsna-mc-2',
        question:
          '¿Cuál es el neurotransmisor liberado por TODAS las neuronas preganglionares (tanto simpáticas como parasimpáticas)?',
        options: ['Acetilcolina, actuando sobre receptores nicotínicos ganglionares', 'Noradrenalina sobre receptores β1', 'Adrenalina sobre receptores α2', 'Dopamina sobre receptores D2'],
        correctIndex: 0,
        explanation:
          'Todas las fibras preganglionares autonómicas son colinérgicas y activan receptores nicotínicos neuronales en el ganglio autónomo (y en células cromafines de la médula suprarrenal).',
        conceptRef: 'GUYTON • Cap - 61 · Organización neuroquímica del SNA',
      },
    ],
    oralQuestions: [
      {
        id: 'fsna-oral-1',
        prompt:
          'Compará los efectos simpáticos y parasimpáticos sobre pupila, corazón, bronquios y tubo digestivo indicando los receptores implicados.',
        expectedAnswer:
          'En la pupila, el simpático (α1) produce midriasis y el parasimpático (M3) miosis. En el corazón, el simpático (β1) aumenta FC y contractilidad mientras el parasimpático (M2) disminuye FC y conducción AV. En bronquios, el simpático (β2) broncodilata y el parasimpático (M3) broncoconstrñe. En el tubo digestivo, el parasimpático (M3) estimula peristalsis y secreciones mientras el simpático (α/β2) las inhibe y contrae esfínteres.',
        keyCriteria: [
          'Pupila: α1 midriasis vs. M3 miosis',
          'Corazón: β1 estimulador vs. M2 freno vagal',
          'Bronquios: β2 dilatación vs. M3 constricción; GI: M3 activa vs. simpático inhibe',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-lcr-circulacion-cerebral',
    emoji: '💦',
    title: 'LCR • CIRCULACIÓN CEREBRAL',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 62',
    introduction:
      'El cerebro representa apenas el 2 % del peso corporal pero recibe el 15 % del gasto cardíaco y depende minuto a minuto de oxígeno y glucosa sin requerir insulina, perdiendo la conciencia en segundos si cesa el flujo. Acá se estudian la regulación metabólica por CO2, H+ y astrocitos, la autorregulación entre 60 y 150 mmHg, la formación, recorrido y presión del líquido cefalorraquídeo, las hidrocefalias, las barreras cerebrales y el círculo vicioso del edema cerebral. @By.homeo',
    objectives: [
      'Explicar el efecto vasodilatador cerebral de la hipercapnia (↑PaCO₂) y la autorregulación frente a cambios de PAM.',
      'Describir la producción de LCR por los plexos coroideos (~500 mL/día), su recorrido ventricular y su reabsorción por vellosidades aracnoideas.',
      'Aplicar la doctrina de Monro-Kellie y la ecuación de presión de perfusión cerebral (PPC = PAM − PIC).',
    ],
    multipleChoice: [
      {
        id: 'flcr-mc-1',
        question:
          '¿Cuál es el regulador metabólico más potente del flujo sanguíneo cerebral (capaz de casi duplicarlo al elevarse)?',
        options: [
          'La presión parcial arterial de CO₂ (PaCO₂), mediante la formación de H⁺ en el intersticio cerebral',
          'El aumento leve de la PaO₂ por encima de 100 mmHg',
          'La concentración plasmática de colesterol',
          'La secreción de calcitonina',
        ],
        correctIndex: 0,
        explanation:
          'El CO₂ difunde rápidamente al tejido cerebral formando H⁺, que dilata potentemente las arteriolas cerebrales; por eso la hiperventilación aguda reduce el volumen sanguíneo cerebral y la PIC.',
        conceptRef: 'GUYTON • Cap - 62 · Regulación del flujo sanguíneo cerebral',
      },
    ],
    oralQuestions: [
      {
        id: 'flcr-oral-1',
        prompt:
          'Explicá el reflejo de Cushing en un paciente con hipertensión endocraneana severa.',
        expectedAnswer:
          'Cuando la presión intracraneal (PIC) sube aproximándose a la PAM, cae la presión de perfusión cerebral (PPC = PAM − PIC) causando isquemia bulbar. Esto dispara una descarga simpática masiva que eleva drásticamente la PAM (hipertensión arterial) para sostener el flujo cerebral, lo que a su vez activa barorreceptores provocando bradicardia refleja, acompañado de alteración respiratoria (tríada de Cushing).',
        keyCriteria: [
          'PPC = PAM − PIC -> isquemia del centro vasomotor',
          'Descarga simpática -> hipertensión severa',
          'Barorreceptores -> bradicardia refleja + respiración irregular',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sistema-limbico',
    emoji: '😶',
    title: 'SISTEMA LÍMBICO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 4,
    reference: 'GUYTON • Cap - 59',
    introduction:
      'El sistema límbico articula la conducta emocional, la motivación y la selección de lo que merece recordarse alrededor del hipotálamo, su centro vegetativo, endocrino y emocional de apenas cuatro gramos. Este tema reúne los sistemas moduladores del tronco encefálico, las funciones vegetativas del hipotálamo y el reloj circadiano del núcleo supraquiasmático, los circuitos de recompensa y castigo, el papel de la amígdala y el hipocampo y el síndrome de Klüver-Bucy. @By.homeo',
    objectives: [
      'Describir las funciones integradoras del hipotálamo (termorregulación, sed, ingesta, ritmos circadianos y respuesta al estrés).',
      'Explicar el rol de la amígdala en el miedo condicionado, las respuestas emocionales y el síndrome de Klüver-Bucy.',
      'Identificar la vía mesolímbica dopaminérgica (área tegmental ventral → núcleo accumbens) en motivación y recompensa.',
    ],
    multipleChoice: [
      {
        id: 'flim-mc-1',
        question:
          '¿Qué estructura del sistema límbico es clave en el procesamiento del miedo, las respuestas emocionales de alarma y la asignación de valor emocional a los recuerdos?',
        options: ['Amígdala', 'Núcleo rojo', 'Oliva inferior', 'Cuerpo geniculado medial'],
        correctIndex: 0,
        explanation:
          'La amígdala coordina respuestas conductuales, autonómicas y endocrinas ante estímulos amenazantes o emocionales; su lesión bilateral produce el síndrome de Klüver-Bucy.',
        conceptRef: 'GUYTON • Cap - 59 · Funciones de la amígdala',
      },
    ],
    oralQuestions: [
      {
        id: 'flim-oral-1',
        prompt:
          'Resumí las principales funciones homeostáticas que integra el hipotálamo como efector central del sistema límbico.',
        expectedAnswer:
          'El hipotálamo integra respuestas conductuales, autonómicas y endocrinas: regula la temperatura corporal (área preóptica), el balance hídrico y sed (osmorreceptores y ADH), la ingesta calórica (núcleo arcuato), los ritmos circadianos (núcleo supraquiasmático), la función adenohipofisaria y las respuestas autonómicas asociadas a emociones y estrés.',
        keyCriteria: [
          'Control autonómico + control endocrino (eje hipofisario)',
          'Termorregulación, balance hídrico, apetito y ciclo circadiano',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-sentidos-quimicos',
    emoji: '😵‍💫',
    title: 'SENTIDOS QUÍMICOS',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 3,
    reference: 'GUYTON • Cap - 54',
    introduction:
      'Los sentidos químicos protegen al organismo diferenciando nutrientes de sustancias potencialmente letales, activan la digestión y se enlazan con la conducta y las emociones. En este tema se integran los cinco sabores básicos con su transducción por canales iónicos y proteínas G, la vía gustativa hasta la corteza insular-opercular, la codificación combinatoria del olfato vía AMPc, sus proyecciones corticales sin relevo talámico inicial y la adaptación central que apaga la sensación en cerca de un minuto. @By.homeo',
    objectives: [
      'Diferenciar quimiorrecepción directa por canales (salado y ácido) de señalización metabotrópica vía GPCR (dulce, amargo, umami y olfato).',
      'Explicar la interacción entre olfato, gusto y sensibilidad trigeminal en la percepción global del sabor.',
      'Describir la regeneración continua de las células receptoras químicas.',
    ],
    multipleChoice: [
      {
        id: 'fsq-mc-1',
        question:
          '¿Qué característica biológica comparten las células receptoras gustativas y las neuronas receptoras olfatorias debido a su exposición directa al ambiente?',
        options: [
          'Poseen recambio y regeneración continua a partir de células basales madre',
          'No se renuevan nunca tras el nacimiento',
          'Carecen de receptores proteicos en membrana',
          'Se localizan únicamente en el tálamo',
        ],
        correctIndex: 0,
        explanation:
          'Tanto el epitelio olfatorio como los botones gustativos reemplazan periódicamente sus células receptoras a partir de células basales.',
        conceptRef: 'GUYTON • Cap - 54 · Sentidos químicos',
      },
    ],
    oralQuestions: [
      {
        id: 'fsq-oral-1',
        prompt:
          '¿Por qué una congestión nasal intensa reduce drásticamente la percepción del "sabor" de las comidas aunque los botones gustativos estén intactos?',
        expectedAnswer:
          'Porque gran parte de lo que percibimos cotidianamente como sabor depende de los compuestos volátiles que ascienden por la vía retronasal hacia el epitelio olfatorio durante la masticación. La obstrucción nasal bloquea el flujo aéreo retronasal dejando solo las 5 modalidades gustativas básicas.',
        keyCriteria: [
          'Olfacción retronasal durante la masticación',
          'Integración olfato + gusto + trigémino en corteza orbitofrontal',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-gusto-olfato',
    emoji: '👅',
    title: 'GUSTO • OLFATO',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 3,
    reference: 'GUYTON • Cap - 54',
    introduction:
      'El gusto y el olfato combinan receptores químicos de alta sensibilidad que codifican cinco sabores primarios en los botones gustativos y al menos cien sensaciones olfatorias a través de cerca de mil tipos de receptores ciliares. Acá se detallan la renovación y transducción de cada sabor, la distribución de los pares VII, IX y X hacia la ínsula, la cascada olfatoria por AMPc en el epitelio de las glándulas de Bowman, la organización glomerular del bulbo olfatorio y la adaptación por inhibición centrífuga. @By.homeo',
    objectives: [
      'Asociar cada modalidad gustativa con su mecanismo de transducción y los pares craneales encargados según región lingual.',
      'Describir la transducción olfatoria (GPCR → Golf → adenilato ciclasa → AMPc → canales catiónicos y Cl⁻).',
      'Destacar la particularidad anatómica de la vía olfatoria (acceso directo a corteza piriforme y amígdala sin relevo talámico previo).',
    ],
    multipleChoice: [
      {
        id: 'fgo-mc-1',
        question:
          '¿Cuál es la vía sensorial única que alcanza su corteza primaria (piriforme) y la amígdala SIN realizar un relevo previo obligatorio en el tálamo?',
        options: ['La vía olfatoria', 'La vía visual', 'La vía auditiva', 'La vía somatosensorial'],
        correctIndex: 0,
        explanation:
          'Las células mitrales y en penacho del bulbo olfatorio proyectan directamente a la corteza olfatoria primaria y al sistema límbico, explicando la fuerte evocación emocional de los olores.',
        conceptRef: 'GUYTON • Cap - 54 · Vía olfatoria',
      },
    ],
    oralQuestions: [
      {
        id: 'fgo-oral-1',
        prompt:
          'Explicá la inervación sensitiva especial del gusto en la lengua y la faringe, y su destino en el tronco encefálico.',
        expectedAnswer:
          'Los dos tercios anteriores de la lengua están inervados por la cuerda del tímpano del nervio facial (VII par), el tercio posterior por el glosofaríngeo (IX par) y la epiglotis/faringe por el vago (X par). Todas las aferencias hacen sinapsis en la porción rostral (gustativa) del núcleo del tracto solitario, proyectando luego al núcleo VPM del tálamo y la corteza gustativa insular.',
        keyCriteria: [
          'VII (2/3 anteriores), IX (1/3 posterior), X (epiglotis/faringe)',
          'Relevo en núcleo del tracto solitario -> tálamo (VPM) -> corteza insular',
        ],
      },
    ],
  },
  {
    kind: 'topic',
    id: 'fisio-vision',
    emoji: '👁️',
    title: 'VISIÓN',
    tag: '3° ERA',
    era: 'ERA 3',
    difficulty: 5,
    reference: 'GUYTON • Cap - 50–52',
    introduction:
      'El sistema visual enfoca la imagen mediante un poder óptico de 59 dioptrías entre córnea y cristalino, regula la luz con la pupila y mantiene una presión intraocular cercana a 15 mmHg a través del drenaje del humor acuoso. Este tema recorre los errores de refracción y el glaucoma, la fototransducción por hiperpolarización en bastones y conos, la visión del color y adaptación retiniana, la vía visual hasta la corteza primaria con sus rutas dorsal y ventral, y los reflejos pupilares junto al síndrome de Horner. @By.homeo',
    objectives: [
      'Explicar el mecanismo de fototransducción: por qué los fotorreceptores se hiperpolarizan en presencia de luz (corriente oscura y GMPc).',
      'Diferenciar bastones (alta sensibilidad, visión escotópica) de conos (agudeza visual en fóvea y visión cromática).',
      'Localizar defectos campimétricos (hemianopsia bitemporal vs. homónima) según el nivel de lesión en la vía visual.',
    ],
    multipleChoice: [
      {
        id: 'fvis-mc-1',
        question:
          '¿Qué ocurre en el potencial de membrana de un bastón retiniano cuando un fotón de luz isomeriza el 11-cis-retinal de la rodopsina?',
        options: [
          'Activación de transducina y fosfodiesterasa -> ↓GMPc -> cierre de canales de Na⁺/Ca²⁺ -> hiperpolarización y menor liberación de glutamato',
          'Aumento masivo de GMPc con despolarización rápida y potencial de acción',
          'Apertura de canales de sodio con liberación masiva de acetilcolina',
          'No cambia el potencial de membrana',
        ],
        correctIndex: 0,
        explanation:
          'En oscuridad el GMPc mantiene abiertos los canales de Na⁺ (corriente oscura despolarizante). La luz degrada GMPc, cierra esos canales e hiperpolariza el fotorreceptor reduciendo la liberación de glutamato.',
        conceptRef: 'GUYTON • Cap - 51 · Fotoquímica de la visión',
      },
      {
        id: 'fvis-mc-2',
        question:
          'Una lesión compresiva en el centro del quiasma óptico (por ejemplo, un adenoma hipofisario) produce característicamente:',
        options: [
          'Hemianopsia heterónima bitemporal',
          'Ceguera monocular ipsilateral completa',
          'Hemianopsia homónima contralateral',
          'Escotoma central aislado',
        ],
        correctIndex: 0,
        explanation:
          'En el quiasma óptico decusan las fibras provenientes de las hemirretinas nasales (que captan los campos visuales temporales), por lo que su lesión suprime ambos campos temporales.',
        conceptRef: 'GUYTON • Cap - 52 · Vía visual y campimetría',
      },
    ],
    oralQuestions: [
      {
        id: 'fvis-oral-1',
        prompt:
          'Describí paso a paso la cascada de fototransducción desde el impacto del fotón sobre la rodopsina hasta la respuesta de las células bipolares.',
        expectedAnswer:
          'La luz isomeriza el 11-cis-retinal a todo-trans-retinal formando metarrodopsina II, que activa la proteína G transducina. Esta activa la fosfodiesterasa de GMPc, reduciendo los niveles de GMPc citosólico y cerrando los canales catiónicos de la membrana externa. El fotorreceptor se hiperpolariza y disminuye su liberación tónica de glutamato, desinhibiendo a las células bipolares ON e inhibiendo a las células bipolares OFF.',
        keyCriteria: [
          'Isomerización 11-cis -> todo-trans-retinal -> metarrodopsina II',
          'Transducina -> PDE -> ↓GMPc -> cierre canales Na⁺/Ca²⁺ -> hiperpolarización',
          'Disminución de glutamato con respuestas opuestas en bipolares ON y OFF',
        ],
      },
    ],
  },
];
