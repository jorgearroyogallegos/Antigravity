/**
 * Generador de Prompts Pedagógicos - Universidad de Ecatepec
 * Script de lógica interactiva y estructuración de prompts optimizados para IA.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const themeToggle = document.getElementById('theme-toggle');
  const promptForm = document.getElementById('prompt-form');
  const btnGenerate = document.getElementById('btn-generate');
  
  const resultCard = document.getElementById('result-card');
  const resultPlaceholder = document.getElementById('result-placeholder');
  const resultContent = document.getElementById('result-content');
  const promptOutput = document.getElementById('prompt-output');
  
  const btnCopy = document.getElementById('btn-copy');
  const btnCopyText = document.getElementById('btn-copy-text');
  const copyIcon = btnCopy.querySelector('.copy-icon');
  const successIcon = btnCopy.querySelector('.success-icon');
  
  const tipsList = document.getElementById('pedagogical-tips-list');

  // Input Fields
  const fields = {
    materia: document.getElementById('materia'),
    nivel: document.getElementById('nivel'),
    tema: document.getElementById('tema'),
    tipoActividad: document.getElementById('tipo_actividad')
  };

  // 1. LIGHT/DARK THEME TOGGLE LÓGICA
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'light') {
    document.body.classList.remove('dark-theme');
  } else if (savedTheme === 'dark' || systemPrefersDark) {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme'); // default to light if no preference
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Quick micro-animation feedback
    themeToggle.style.transform = 'scale(0.9) rotate(15deg)';
    setTimeout(() => {
      themeToggle.style.transform = '';
    }, 200);
  });

  // 2. VALIDACIÓN DEL FORMULARIO EN TIEMPO REAL
  const validateField = (inputEl, errorElId) => {
    const isValid = inputEl.value.trim() !== "";
    const formGroup = inputEl.closest('.form-group');
    
    if (!isValid) {
      formGroup.classList.add('invalid');
    } else {
      formGroup.classList.remove('invalid');
    }
    return isValid;
  };

  // Attach input/change event listeners to clear error states dynamically
  Object.keys(fields).forEach(key => {
    const input = fields[key];
    const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
    
    input.addEventListener(eventType, () => {
      validateField(input);
    });
  });

  // 3. ESTRUCTURACIÓN DE PROMPTS Y METADATOS PEDAGÓGICOS
  const nivelConfig = {
    preparatoria: {
      nombre: "Preparatoria (Educación Media Superior)",
      descripcion: "Estudiantes adolescentes de entre 15 y 18 años. Requieren explicaciones muy claras, analogías cotidianas, actividades dinámicas o gamificadas y un lenguaje motivador que evite formalismos excesivos.",
      tips: [
        "Utiliza analogías del entorno cotidiano de un adolescente.",
        "Promueve actividades de corta duración para mantener la atención.",
        "Sugerir elementos de gamificación o recompensas de aprendizaje."
      ]
    },
    licenciatura_escolarizada: {
      nombre: "Licenciatura Escolarizada (Presencial)",
      descripcion: "Estudiantes universitarios en modalidad presencial. Se busca un aprendizaje activo, trabajo colaborativo en el aula física, debates estructurados y la vinculación de la teoría con la práctica profesional inmediata mediante retos o casos prácticos.",
      tips: [
        "Diseña actividades que involucren trabajo colaborativo en clase.",
        "Asegúrate de incluir ejemplos del mercado laboral actual en México.",
        "Establece una rúbrica que califique tanto el proceso como el entregable."
      ]
    },
    licenciatura_onl: {
      nombre: "Licenciatura ONL (En Línea)",
      descripcion: "Estudiantes que a menudo combinan el estudio con el trabajo. Requieren de un diseño instruccional asíncrono sumamente claro, guías paso a paso detalladas, uso de herramientas digitales interactivas, foros de discusión enriquecedores y autogestión del tiempo.",
      tips: [
        "Las instrucciones del entregable deben ser a prueba de ambigüedades.",
        "Diseña dinámicas que involucren foros de discusión asíncronos.",
        "Propón herramientas digitales y recursos multimedia de apoyo."
      ]
    },
    maestrias: {
      nombre: "Maestrías (Posgrado)",
      descripcion: "Estudiantes profesionales con experiencia laboral. Demanda alto rigor académico, pensamiento crítico, análisis de casos empresariales complejos, lecturas de investigación y debates metodológicos profundos de aplicación gerencial u organizacional.",
      tips: [
        "Integra lecturas especializadas o análisis de artículos científicos.",
        "Fomenta el análisis crítico, la resolución de dilemas y la argumentación.",
        "Plantea dinámicas de discusión y debate de alto nivel directivo."
      ]
    }
  };

  const actividadConfig = {
    planeacion: {
      nombre: "Planeación Didáctica Detallada",
      promptTemplate: (materia, nivelDesc, tema) => 
`ACTÚA COMO un Diseñador Instruccional Experto y Docente de Nivel Superior para la Universidad de Ecatepec.

CONTEXTO:
- Materia: ${materia}
- Nivel de los Estudiantes: ${nivelDesc}
- Tema a Planificar: ${tema}

TAREA: 
Diseña una planeación de clase (secuencia didáctica detallada) para una sesión académica de 2 horas sobre el tema indicado.

INSTRUCCIONES PEDAGÓGICAS Y DE ESTRUCTURA:
1. Define un Objetivo de Aprendizaje claro utilizando verbos de la Taxonomía de Bloom adaptado al nivel de los estudiantes.
2. Genera una Secuencia Didáctica dividida en tres etapas:
   - INICIO (15% del tiempo): Activación de conocimientos previos, encuadre y motivación.
   - DESARROLLO (70% del tiempo): Exposición conceptual clave combinada con práctica guiada.
   - CIERRE (15% del tiempo): Síntesis, retroalimentación grupal y evaluación formativa rápida.
3. Especifica los Recursos Didácticos y herramientas de apoyo recomendados.
4. Sugiere una actividad complementaria para realizar fuera de clase (tarea o lectura de refuerzo).

FORMATO DE SALIDA:
Genera la respuesta con un formato limpio en Markdown. Utiliza títulos claros, viñetas para los pasos y una estructura profesional de fácil lectura. Evita introducciones genéricas, ve directo a la planeación.`,
      tips: [
        "Elige verbos de Bloom de niveles altos (analizar, evaluar) para posgrado y medios (aplicar, comprender) para preparatoria.",
        "Asegúrate de detallar el tiempo de cada actividad para completar las 2 horas."
      ]
    },
    actividad_aula: {
      nombre: "Actividad de Aprendizaje para Alumnos",
      promptTemplate: (materia, nivelDesc, tema) => 
`ACTÚA COMO un Docente Universitario de la Universidad de Ecatepec enfocado en metodologías de aprendizaje activo.

CONTEXTO:
- Materia: ${materia}
- Perfil del Alumno: ${nivelDesc}
- Tema de la Actividad: ${tema}

TAREA: 
Diseña una actividad práctica de aprendizaje que los alumnos realizarán de manera autónoma o colaborativa para dominar este tema.

INSTRUCCIONES PEDAGÓGICAS Y DE ESTRUCTURA:
1. Ponle un Título atractivo y claro a la actividad.
2. Redacta el Propósito o Meta que el estudiante alcanzará al finalizar la tarea.
3. Proporciona Instrucciones paso a paso en un lenguaje claro, directo y adecuado a la edad y modalidad de estudio del perfil del alumno.
4. Detalla las Características del Entregable (formato, extensión sugerida, criterios mínimos a cumplir).
5. Describe brevemente el valor de esta actividad para su desarrollo profesional o académico.

FORMATO DE SALIDA:
Utiliza Markdown con títulos y viñetas organizadas. Asegúrate de que las instrucciones sean claras y parezcan listas para copiarse e imprimirse o subirse a la plataforma escolar.`,
      tips: [
        "Redacta las instrucciones pensando en que el alumno las leerá directamente.",
        "Define el formato de entrega de forma precisa (ej. PDF, mapa conceptual digital, video de 2 mins)."
      ]
    },
    examen_evaluacion: {
      nombre: "Examen / Instrumento de Evaluación",
      promptTemplate: (materia, nivelDesc, tema) => 
`ACTÚA COMO un Especialista en Evaluación Educativa y Diseño de Reactivos en la Universidad de Ecatepec.

CONTEXTO:
- Materia: ${materia}
- Nivel Académico: ${nivelDesc}
- Tema a Evaluar: ${tema}

TAREA:
Genera un banco de reactivos de evaluación y una estructura de evaluación para medir de forma efectiva y objetiva el aprendizaje de este tema.

INSTRUCCIONES PEDAGÓGICAS Y DE ESTRUCTURA:
1. Diseña 5 Reactivos de Opción Múltiple que evalúen comprensión y aplicación (no solo memoria). Para cada reactivo:
   - Redacta la pregunta o planteamiento del caso de forma clara.
   - Proporciona 4 opciones de respuesta (A, B, C, D).
   - Señala claramente la respuesta correcta y redacta una breve justificación pedagógica de por qué lo es.
2. Diseña 2 Preguntas Abiertas de Desarrollo que fomenten el pensamiento crítico, análisis de escenarios o argumentación propia de los alumnos.
3. Propón una Rúbrica Analítica simplificada para evaluar las preguntas de desarrollo, definiendo 3 niveles de logro (Excelente, Satisfactorio, Requiere Mejora).

FORMATO DE SALIDA:
Entrega la información estructurada en Markdown. Organiza los reactivos con números y las opciones con incisos. Utiliza una tabla en Markdown para la rúbrica analítica.`,
      tips: [
        "Evita distractores obvios en las preguntas de opción múltiple; diseña opciones realistas.",
        "La rúbrica debe tener criterios medibles y observables."
      ]
    },
    dinamica_grupal: {
      nombre: "Dinámica de Integración y Debate",
      promptTemplate: (materia, nivelDesc, tema) => 
`ACTÚA COMO un Diseñador de Experiencias de Aprendizaje y Experto en Dinámicas Grupales en la Universidad de Ecatepec.

CONTEXTO:
- Materia: ${materia}
- Nivel de los Estudiantes: ${nivelDesc}
- Tema a Abordar: ${tema}

TAREA:
Diseña una dinámica grupal interactiva, técnica activa o estructura de debate para llevar a cabo durante la sesión presencial u online sobre el tema sugerido.

INSTRUCCIONES PEDAGÓGICAS Y DE ESTRUCTURA:
1. Título de la dinámica.
2. Duración estimada total y de cada fase.
3. Metodología de organización (ej. equipos de 4 personas, parejas, plenaria).
4. Instrucciones detalladas de la ejecución para el docente (cómo iniciar, cómo guiar y cómo concluir).
5. Diseña 3 Preguntas Detonantes y provocadoras para generar discusión reflexiva.
6. Propón un método rápido para consolidar el aprendizaje y obtener conclusiones en grupo.

FORMATO DE SALIDA:
Genera una estructura atractiva en Markdown con pasos claros e instrucciones prácticas.`,
      tips: [
        "Si el nivel es ONL, adapta la dinámica a herramientas como Jamboard, Miro, o foros sincrónicos en Zoom/Teams.",
        "Las preguntas detonantes deben retar los supuestos de los estudiantes para generar discusión rica."
      ]
    }
  };

  // 4. LÓGICA DE ENVÍO Y GENERACIÓN
  promptForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validar todos los campos antes de continuar
    let formIsValid = true;
    Object.keys(fields).forEach(key => {
      const fieldValid = validateField(fields[key]);
      if (!fieldValid) formIsValid = false;
    });

    if (!formIsValid) {
      // Enfocar el primer campo inválido
      const firstInvalid = document.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Activar estado de carga (UX Premium)
    btnGenerate.classList.add('loading');
    btnGenerate.disabled = true;
    
    // Ocultar resultados previos para dar sentido de procesamiento
    resultContent.classList.add('hidden');
    resultPlaceholder.classList.remove('hidden');

    // Simular un procesamiento de IA sutil para mejorar la experiencia de usuario (450ms)
    setTimeout(() => {
      const materiaVal = fields.materia.value.trim();
      const nivelKey = fields.nivel.value;
      const temaVal = fields.tema.value.trim();
      const tipoActividadKey = fields.tipoActividad.value;

      const nivelInfo = nivelConfig[nivelKey];
      const actividadInfo = actividadConfig[tipoActividadKey];

      // Generar el Prompt Optimizado
      const generatedPrompt = actividadInfo.promptTemplate(materiaVal, nivelInfo.descripcion, temaVal);
      
      // Mostrar en pantalla
      promptOutput.value = generatedPrompt;

      // Cargar Tips Pedagógicos Dinámicos
      tipsList.innerHTML = '';
      const combinedTips = [...actividadInfo.tips, ...nivelInfo.tips];
      combinedTips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        tipsList.appendChild(li);
      });

      // Transición visual suave para mostrar resultados
      resultPlaceholder.classList.add('hidden');
      resultContent.classList.remove('hidden');
      
      // Scroll hacia la tarjeta de resultado en móvil
      if (window.innerWidth <= 900) {
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // Restablecer botón
      btnGenerate.classList.remove('loading');
      btnGenerate.disabled = false;
    }, 450);
  });

  // 5. ACCIÓN DE COPIADO AL PORTAPAPELES CON MICRO-ANIMACIÓN
  btnCopy.addEventListener('click', async () => {
    const textToCopy = promptOutput.value;
    
    if (!textToCopy) return;

    try {
      await navigator.clipboard.writeText(textToCopy);
      
      // Retroalimentación de éxito
      btnCopy.classList.add('btn-success-active');
      btnCopyText.textContent = '¡Copiado con Éxito!';
      copyIcon.classList.add('hidden');
      successIcon.classList.remove('hidden');
      
      // Feedback táctil/auditivo visual sutil
      btnCopy.style.transform = 'scale(0.96)';
      
      setTimeout(() => {
        btnCopy.classList.remove('btn-success-active');
        btnCopyText.textContent = 'Copiar al Portapapeles';
        copyIcon.classList.remove('hidden');
        successIcon.classList.add('hidden');
        btnCopy.style.transform = '';
      }, 2000);

    } catch (err) {
      console.error('Error al copiar al portapapeles: ', err);
      // Fallback si falla la API moderna
      promptOutput.select();
      document.execCommand('copy');
      
      btnCopyText.textContent = 'Seleccionado. ¡Copie manualmente (Ctrl+C)!';
      setTimeout(() => {
        btnCopyText.textContent = 'Copiar al Portapapeles';
      }, 3000);
    }
  });
});
