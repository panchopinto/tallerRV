const STORAGE_KEYS = {
  theme: 'vr_taller_theme',
  font: 'vr_taller_font',
  grayscale: 'vr_taller_grayscale',
  language: 'vr_taller_language'
};

const translations = {
  es: {
    tool_home: 'Inicio',
    tool_read: 'Lee todo el contenido de la página',
    tool_theme: 'Tema claro / oscuro',
    tool_font_up: 'Tamaño letra',
    tool_font_down: 'Tamaño letra',
    tool_gray: 'Escala de grises',
    tool_language: 'Traducción del sitio (ES/EN/FR)',
    tool_guide: 'Guía rápida para usar el sitio',
    tool_search: '¿Qué quieres buscar en esta página?',
    tool_close: 'Cerrar panel',
    guide_title: 'Guía rápida',
    guide_text: 'Explora el paso a paso para crear la cuenta Meta, preparar el visor Meta Quest 2 y registrar la participación de cada estudiante en la clase.',
    guide_li_1: 'Usa el botón “Ver registro de clase” para ingresar alumnos y la actividad del día.',
    guide_li_2: 'Activa el engranaje para cambiar tema, narrar el contenido o ajustar el tamaño de letra.',
    guide_li_3: 'Puedes ocupar este sitio como apoyo visual durante el taller o proyectarlo en la sala.',
    brand_subtitle: 'Taller de Realidad Virtual',
    nav_steps: 'Pasos',
    nav_infographic: 'Infografía',
    nav_tips: 'Recomendaciones',
    nav_register: 'Registro de clase',
    hero_eyebrow: 'Experiencia inmersiva para el liceo',
    hero_title: 'Aprende a crear una cuenta y preparar un Meta Quest 2 paso a paso',
    hero_text: 'Este sitio está pensado para apoyar un taller de realidad virtual en el liceo. Incluye una infografía clara, recomendaciones de uso seguro y una página moderna para registrar alumnos, curso, visor utilizado y actividad del día.',
    hero_btn_1: 'Ver paso a paso',
    hero_btn_2: 'Ver registro de clase',
    note_1_title: 'Cuenta y app',
    note_1_text: 'El estudiante o docente puede iniciar la configuración desde el teléfono.',
    note_2_title: 'Uso pedagógico',
    note_2_text: 'Ideal para talleres, estaciones de aprendizaje y demostraciones guiadas.',
    steps_eyebrow: 'Paso a paso guiado',
    steps_title: 'Cómo crear la cuenta y usar el dispositivo Meta Quest 2',
    steps_text: 'Sigue esta secuencia durante el taller para evitar bloqueos, ahorrar tiempo y dejar cada visor listo para la experiencia inmersiva.',
    step1_title: 'Prepara el teléfono y el visor',
    step1_text: 'Verifica que el Meta Quest 2 tenga batería, activa Bluetooth y conecta el teléfono a internet antes de iniciar.',
    step2_title: 'Instala la app Meta Horizon',
    step2_text: 'Descarga la app oficial Meta Horizon en Android o iPhone. Esa app se usa para vincular el visor y completar la configuración inicial.',
    step3_title: 'Crea o inicia sesión con una cuenta Meta',
    step3_text: 'Abre la app y crea una cuenta Meta con correo electrónico o usa una cuenta existente para continuar.',
    step4_title: 'Enciende el Meta Quest 2',
    step4_text: 'Presiona el botón de encendido del visor. Espera a que aparezca la pantalla de bienvenida y las instrucciones iniciales.',
    step5_title: 'Vincula el visor con la app',
    step5_text: 'Desde la app, elige agregar o emparejar un dispositivo nuevo. Sigue los pasos para vincular el Meta Quest 2 con el teléfono.',
    step6_title: 'Configura Wi‑Fi, mandos y zona segura',
    step6_text: 'Coloca el visor, vincula los controles, conéctalo a la red Wi‑Fi y define el espacio seguro para moverte con tranquilidad.',
    step7_title: 'Ajusta comodidad y visión',
    step7_text: 'Regula la correa, limpia lentes, ajusta el visor y verifica que la imagen se vea cómoda antes de comenzar la actividad.',
    step8_title: 'Inicia la experiencia educativa',
    step8_text: 'Abre la aplicación o recurso del taller, explica normas de seguridad y registra quién ocupa cada Meta Quest 2 durante la clase.',
    infographic_eyebrow: 'Infografía del taller',
    infographic_title: 'Material visual para proyectar en clase',
    infographic_text: 'Además del afiche principal, el sitio resume los momentos críticos del proceso: instalación, cuenta, vinculación, seguridad y uso pedagógico del visor.',
    mini_1: 'Secuencia clara para estudiantes y docentes.',
    mini_2: 'Énfasis en cuenta, emparejamiento y uso responsable.',
    mini_3: 'Conexión directa con la página de registro de clase.',
    tips_eyebrow: 'Buenas prácticas del taller',
    tips_title: 'Recomendaciones para una experiencia segura, ordenada y pedagógica',
    tip1_title: 'Antes de comenzar',
    tip1_li1: 'Revisa batería del visor y controles.',
    tip1_li2: 'Ten lista la actividad del día y el objetivo pedagógico.',
    tip1_li3: 'Asigna un número de visor por estudiante para ordenar el uso.',
    tip2_title: 'Durante la experiencia',
    tip2_li1: 'Supervisa desplazamientos y espacio libre alrededor.',
    tip2_li2: 'Guía a los alumnos en tiempos breves y con instrucciones claras.',
    tip2_li3: 'Promueve pausas cortas entre turnos.',
    tip3_title: 'Al finalizar',
    tip3_li1: 'Limpia el equipo y deja cargando si corresponde.',
    tip3_li2: 'Registra participación, actividad y observaciones relevantes.',
    tip3_li3: 'Recoge evidencias o reflexiones del aprendizaje.',
    cta_eyebrow: 'Gestión de la sesión',
    cta_title: 'Abre la página de registro y organiza tu taller en tiempo real',
    cta_text: 'Guarda nombres, apellidos, curso, número de Meta Quest 2, actividad del día y observaciones del trabajo con realidad virtual.',
    cta_btn: 'Ir al registro de clase',
    footer_text: 'Sitio de apoyo para taller de realidad virtual con Meta Quest 2 en el liceo.',
    register_subtitle: 'Taller Meta Quest 2',
    nav_back: 'Volver al inicio',
    nav_form: 'Formulario',
    nav_list: 'Listado',
    register_eyebrow: 'Control del taller',
    register_title: 'Registra alumnos, curso, visor asignado y actividad del día',
    register_text: 'Esta página guarda la información localmente en el navegador para llevar el control de la clase, exportar el listado a CSV y revisar rápidamente qué Meta Quest 2 está usando cada estudiante.',
    stats_total: 'Total registros',
    stats_headsets: 'Visores usados',
    stats_last: 'Última actividad',
    form_eyebrow: 'Formulario de ingreso',
    form_title: 'Nuevo registro',
    field_date: 'Fecha',
    field_name: 'Nombres',
    field_lastname: 'Apellidos',
    field_course: 'Curso',
    field_headset: 'N° de Meta Quest 2',
    field_activity: 'Actividad del día',
    field_notes: 'Observaciones',
    form_save: 'Guardar registro',
    form_reset: 'Limpiar formulario',
    manage_eyebrow: 'Gestión rápida',
    manage_title: 'Acciones del registro',
    manage_export: 'Exportar CSV',
    manage_print: 'Imprimir listado',
    manage_clear: 'Borrar todo',
    manage_box_title: 'Sugerencia de uso',
    manage_box_text: 'Puedes registrar un estudiante por turno o por estación. El archivo CSV luego se puede abrir en Excel o Google Sheets.',
    list_eyebrow: 'Seguimiento de la sesión',
    list_title: 'Listado de estudiantes registrados',
    th_date: 'Fecha',
    th_student: 'Estudiante',
    th_course: 'Curso',
    th_headset: 'Meta Quest 2',
    th_activity: 'Actividad',
    th_notes: 'Observaciones',
    th_actions: 'Acciones'
  },
  en: {
    tool_home: 'Home',
    tool_read: 'Read all page content',
    tool_theme: 'Light / dark theme',
    tool_font_up: 'Increase font size',
    tool_font_down: 'Decrease font size',
    tool_gray: 'Grayscale mode',
    tool_language: 'Translate site (ES/EN/FR)',
    tool_guide: 'Quick site guide',
    tool_search: 'What do you want to search on this page?',
    tool_close: 'Close panel',
    guide_title: 'Quick guide',
    guide_text: 'Explore the step-by-step flow to create a Meta account, prepare the Meta Quest 2 headset and register each student during class.',
    guide_li_1: 'Use “Class register” to add students and the day activity.',
    guide_li_2: 'Open the gear menu to switch theme, read the page aloud or adjust font size.',
    guide_li_3: 'You can project this site during the workshop as a visual guide.',
    brand_subtitle: 'Virtual Reality Workshop',
    nav_steps: 'Steps',
    nav_infographic: 'Infographic',
    nav_tips: 'Tips',
    nav_register: 'Class register',
    hero_eyebrow: 'Immersive experience for school',
    hero_title: 'Learn how to create an account and prepare a Meta Quest 2 step by step',
    hero_text: 'This site supports a virtual reality workshop at school. It includes a clear infographic, safe-use recommendations and a modern page to register students, class, headset number and the activity of the day.',
    hero_btn_1: 'View steps',
    hero_btn_2: 'View class register',
    note_1_title: 'Account and app',
    note_1_text: 'Students or teachers can start the setup from a phone.',
    note_2_title: 'Pedagogical use',
    note_2_text: 'Ideal for workshops, learning stations and guided demos.',
    steps_eyebrow: 'Guided step by step',
    steps_title: 'How to create the account and use the Meta Quest 2 headset',
    steps_text: 'Follow this sequence during the workshop to save time and get each headset ready for the immersive experience.',
    step1_title: 'Prepare the phone and headset',
    step1_text: 'Check battery, turn on Bluetooth and make sure the phone has internet access before starting.',
    step2_title: 'Install the Meta Horizon app',
    step2_text: 'Download the official Meta Horizon app on Android or iPhone. It is used to pair the headset and finish the initial setup.',
    step3_title: 'Create or sign in with a Meta account',
    step3_text: 'Open the app and create a Meta account with email, or sign in with an existing account.',
    step4_title: 'Turn on the Meta Quest 2',
    step4_text: 'Press the headset power button and wait for the welcome instructions.',
    step5_title: 'Pair the headset with the app',
    step5_text: 'In the app, choose to add or pair a new device and follow the instructions.',
    step6_title: 'Set Wi‑Fi, controllers and safe boundary',
    step6_text: 'Put on the headset, pair the controllers, connect to Wi‑Fi and define the safe play area.',
    step7_title: 'Adjust comfort and vision',
    step7_text: 'Adjust the strap, clean the lenses and make sure the image feels comfortable.',
    step8_title: 'Start the learning experience',
    step8_text: 'Open the workshop app or resource, explain safety rules and register who is using each headset.',
    infographic_eyebrow: 'Workshop infographic',
    infographic_title: 'Visual material to project in class',
    infographic_text: 'Along with the main poster, the site summarizes key moments in the process: installation, account, pairing, safety and educational use.',
    mini_1: 'Clear sequence for students and teachers.',
    mini_2: 'Focus on account, pairing and responsible use.',
    mini_3: 'Direct link with the class register page.',
    tips_eyebrow: 'Workshop good practices',
    tips_title: 'Recommendations for a safe, organized and pedagogical experience',
    tip1_title: 'Before starting',
    tip1_li1: 'Check headset and controller battery.',
    tip1_li2: 'Prepare the activity and learning objective.',
    tip1_li3: 'Assign a headset number to each student.',
    tip2_title: 'During the experience',
    tip2_li1: 'Supervise movement and clear space around students.',
    tip2_li2: 'Give short and clear instructions.',
    tip2_li3: 'Promote short breaks between turns.',
    tip3_title: 'At the end',
    tip3_li1: 'Clean the equipment and charge it if needed.',
    tip3_li2: 'Register participation, activity and observations.',
    tip3_li3: 'Collect evidence or reflections about learning.',
    cta_eyebrow: 'Session management',
    cta_title: 'Open the register page and organize your workshop in real time',
    cta_text: 'Save names, surnames, class, Meta Quest 2 number, activity of the day and observations.',
    cta_btn: 'Go to class register',
    footer_text: 'Support site for a school virtual reality workshop with Meta Quest 2.',
    register_subtitle: 'Meta Quest 2 Workshop',
    nav_back: 'Back to home',
    nav_form: 'Form',
    nav_list: 'List',
    register_eyebrow: 'Workshop control',
    register_title: 'Register students, class, assigned headset and daily activity',
    register_text: 'This page saves information locally in the browser to help manage the class, export the list to CSV and review which Meta Quest 2 each student is using.',
    stats_total: 'Total records',
    stats_headsets: 'Headsets used',
    stats_last: 'Last activity',
    form_eyebrow: 'Entry form',
    form_title: 'New record',
    field_date: 'Date',
    field_name: 'First names',
    field_lastname: 'Last names',
    field_course: 'Class',
    field_headset: 'Meta Quest 2 number',
    field_activity: 'Activity of the day',
    field_notes: 'Notes',
    form_save: 'Save record',
    form_reset: 'Clear form',
    manage_eyebrow: 'Quick management',
    manage_title: 'Register actions',
    manage_export: 'Export CSV',
    manage_print: 'Print list',
    manage_clear: 'Delete all',
    manage_box_title: 'Usage tip',
    manage_box_text: 'You can register one student per turn or per station. The CSV file can then be opened in Excel or Google Sheets.',
    list_eyebrow: 'Session tracking',
    list_title: 'Registered students list',
    th_date: 'Date',
    th_student: 'Student',
    th_course: 'Class',
    th_headset: 'Meta Quest 2',
    th_activity: 'Activity',
    th_notes: 'Notes',
    th_actions: 'Actions'
  },
  fr: {
    tool_home: 'Accueil',
    tool_read: 'Lire tout le contenu de la page',
    tool_theme: 'Thème clair / sombre',
    tool_font_up: 'Augmenter la taille du texte',
    tool_font_down: 'Réduire la taille du texte',
    tool_gray: 'Mode niveaux de gris',
    tool_language: 'Traduire le site (ES/EN/FR)',
    tool_guide: 'Guide rapide du site',
    tool_search: 'Que voulez-vous rechercher sur cette page ?',
    tool_close: 'Fermer le panneau',
    guide_title: 'Guide rapide',
    guide_text: 'Découvrez les étapes pour créer un compte Meta, préparer le casque Meta Quest 2 et enregistrer chaque élève pendant le cours.',
    guide_li_1: 'Utilisez “Registre de classe” pour ajouter les élèves et l’activité du jour.',
    guide_li_2: 'Ouvrez le menu avec l’engrenage pour changer le thème, lire la page ou ajuster la taille du texte.',
    guide_li_3: 'Vous pouvez projeter ce site pendant l’atelier comme guide visuel.',
    brand_subtitle: 'Atelier de Réalité Virtuelle',
    nav_steps: 'Étapes',
    nav_infographic: 'Infographie',
    nav_tips: 'Recommandations',
    nav_register: 'Registre de classe',
    hero_eyebrow: 'Expérience immersive pour le lycée',
    hero_title: 'Apprenez à créer un compte et préparer un Meta Quest 2 étape par étape',
    hero_text: 'Ce site aide à animer un atelier de réalité virtuelle au lycée. Il comprend une infographie claire, des conseils de sécurité et une page moderne pour enregistrer les élèves, la classe, le casque utilisé et l’activité du jour.',
    hero_btn_1: 'Voir les étapes',
    hero_btn_2: 'Voir le registre',
    note_1_title: 'Compte et application',
    note_1_text: 'Les élèves ou enseignants peuvent commencer la configuration depuis un téléphone.',
    note_2_title: 'Usage pédagogique',
    note_2_text: 'Idéal pour des ateliers, stations d’apprentissage et démonstrations guidées.',
    steps_eyebrow: 'Étapes guidées',
    steps_title: 'Comment créer le compte et utiliser le Meta Quest 2',
    steps_text: 'Suivez cette séquence pendant l’atelier pour gagner du temps et préparer chaque casque.',
    step1_title: 'Préparez le téléphone et le casque',
    step1_text: 'Vérifiez la batterie, activez le Bluetooth et assurez-vous que le téléphone a internet.',
    step2_title: 'Installez l’application Meta Horizon',
    step2_text: 'Téléchargez l’application officielle Meta Horizon sur Android ou iPhone. Elle sert à associer le casque et terminer la configuration.',
    step3_title: 'Créez ou connectez un compte Meta',
    step3_text: 'Ouvrez l’application et créez un compte Meta avec une adresse e-mail ou connectez-vous à un compte existant.',
    step4_title: 'Allumez le Meta Quest 2',
    step4_text: 'Appuyez sur le bouton d’alimentation du casque et attendez les instructions d’accueil.',
    step5_title: 'Associez le casque avec l’application',
    step5_text: 'Dans l’application, choisissez d’ajouter un nouvel appareil et suivez les instructions.',
    step6_title: 'Configurez le Wi‑Fi, les manettes et la zone sécurisée',
    step6_text: 'Mettez le casque, associez les manettes, connectez-le au Wi‑Fi et définissez la zone sécurisée.',
    step7_title: 'Ajustez le confort et la vision',
    step7_text: 'Réglez la sangle, nettoyez les lentilles et vérifiez que l’image est confortable.',
    step8_title: 'Commencez l’expérience éducative',
    step8_text: 'Ouvrez l’application ou la ressource de l’atelier, expliquez les règles de sécurité et enregistrez qui utilise chaque casque.',
    infographic_eyebrow: 'Infographie de l’atelier',
    infographic_title: 'Matériel visuel à projeter en classe',
    infographic_text: 'En plus de l’affiche principale, le site résume les moments clés du processus : installation, compte, association, sécurité et usage éducatif.',
    mini_1: 'Séquence claire pour élèves et enseignants.',
    mini_2: 'Accent sur le compte, l’association et l’usage responsable.',
    mini_3: 'Lien direct avec la page de registre.',
    tips_eyebrow: 'Bonnes pratiques',
    tips_title: 'Recommandations pour une expérience sûre, organisée et pédagogique',
    tip1_title: 'Avant de commencer',
    tip1_li1: 'Vérifiez la batterie du casque et des manettes.',
    tip1_li2: 'Préparez l’activité et l’objectif pédagogique.',
    tip1_li3: 'Attribuez un numéro de casque à chaque élève.',
    tip2_title: 'Pendant l’expérience',
    tip2_li1: 'Surveillez les déplacements et l’espace autour des élèves.',
    tip2_li2: 'Donnez des consignes courtes et claires.',
    tip2_li3: 'Prévoyez de courtes pauses entre les tours.',
    tip3_title: 'À la fin',
    tip3_li1: 'Nettoyez l’équipement et rechargez-le si nécessaire.',
    tip3_li2: 'Enregistrez la participation, l’activité et les observations.',
    tip3_li3: 'Recueillez des traces ou réflexions sur l’apprentissage.',
    cta_eyebrow: 'Gestion de séance',
    cta_title: 'Ouvrez la page de registre et organisez votre atelier en temps réel',
    cta_text: 'Enregistrez les prénoms, noms, classe, numéro de Meta Quest 2, activité du jour et observations.',
    cta_btn: 'Aller au registre',
    footer_text: 'Site d’appui pour un atelier scolaire de réalité virtuelle avec Meta Quest 2.',
    register_subtitle: 'Atelier Meta Quest 2',
    nav_back: 'Retour à l’accueil',
    nav_form: 'Formulaire',
    nav_list: 'Liste',
    register_eyebrow: 'Contrôle de l’atelier',
    register_title: 'Enregistrez les élèves, la classe, le casque attribué et l’activité du jour',
    register_text: 'Cette page enregistre les informations localement dans le navigateur pour gérer la classe, exporter la liste en CSV et vérifier quel Meta Quest 2 est utilisé par chaque élève.',
    stats_total: 'Total des enregistrements',
    stats_headsets: 'Casques utilisés',
    stats_last: 'Dernière activité',
    form_eyebrow: 'Formulaire',
    form_title: 'Nouvel enregistrement',
    field_date: 'Date',
    field_name: 'Prénoms',
    field_lastname: 'Noms',
    field_course: 'Classe',
    field_headset: 'N° de Meta Quest 2',
    field_activity: 'Activité du jour',
    field_notes: 'Observations',
    form_save: 'Enregistrer',
    form_reset: 'Effacer le formulaire',
    manage_eyebrow: 'Gestion rapide',
    manage_title: 'Actions du registre',
    manage_export: 'Exporter CSV',
    manage_print: 'Imprimer la liste',
    manage_clear: 'Tout supprimer',
    manage_box_title: 'Conseil d’usage',
    manage_box_text: 'Vous pouvez enregistrer un élève par tour ou par station. Le fichier CSV peut ensuite être ouvert dans Excel ou Google Sheets.',
    list_eyebrow: 'Suivi de séance',
    list_title: 'Liste des élèves enregistrés',
    th_date: 'Date',
    th_student: 'Élève',
    th_course: 'Classe',
    th_headset: 'Meta Quest 2',
    th_activity: 'Activité',
    th_notes: 'Observations',
    th_actions: 'Actions'
  }
};

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  setTheme(current === 'dark' ? 'light' : 'dark');
}

function setFontScale(scale) {
  const bounded = Math.min(1.35, Math.max(0.9, scale));
  document.documentElement.style.setProperty('--font-scale', bounded);
  localStorage.setItem(STORAGE_KEYS.font, bounded.toString());
}

function toggleGrayscale() {
  document.body.classList.toggle('grayscale');
  localStorage.setItem(STORAGE_KEYS.grayscale, document.body.classList.contains('grayscale') ? '1' : '0');
}

function speakPage() {
  if (!('speechSynthesis' in window)) {
    alert('La lectura por voz no está disponible en este navegador.');
    return;
  }
  const text = document.querySelector('main')?.innerText?.replace(/\s+/g, ' ').trim();
  if (!text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = localStorage.getItem(STORAGE_KEYS.language) || 'es';
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

function clearSearchHighlights() {
  document.querySelectorAll('.highlight-mark').forEach(mark => {
    const parent = mark.parentNode;
    if (!parent) return;
    parent.replaceChild(document.createTextNode(mark.textContent), mark);
    parent.normalize();
  });
}

function highlightText(root, term) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (node.parentElement && ['SCRIPT', 'STYLE'].includes(node.parentElement.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue.toLowerCase().includes(term.toLowerCase())) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const value = node.nodeValue;
    const regex = new RegExp(`(${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
    const wrapper = document.createElement('span');
    wrapper.innerHTML = value.replace(regex, '<mark class="highlight-mark">$1</mark>');
    node.parentNode.replaceChild(wrapper, node);
  });
}

function searchInPage() {
  clearSearchHighlights();
  const question = localStorage.getItem(STORAGE_KEYS.language) === 'en'
    ? 'What text do you want to search for?'
    : localStorage.getItem(STORAGE_KEYS.language) === 'fr'
      ? 'Quel texte voulez-vous rechercher ?'
      : '¿Qué texto quieres buscar?';
  const term = prompt(question);
  if (!term) return;
  highlightText(document.querySelector('main') || document.body, term.trim());
}

function applyTranslations(lang) {
  const dictionary = translations[lang] || translations.es;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dictionary[key]) el.textContent = dictionary[key];
  });

  const searchInput = document.getElementById('tablaBusqueda');
  if (searchInput) {
    searchInput.placeholder = searchInput.dataset[`placeholder${lang.charAt(0).toUpperCase() + lang.slice(1)}`] || searchInput.dataset.placeholderEs || searchInput.placeholder;
  }

  localStorage.setItem(STORAGE_KEYS.language, lang);
  document.documentElement.lang = lang;
}

function cycleLanguage() {
  const langs = ['es', 'en', 'fr'];
  const current = localStorage.getItem(STORAGE_KEYS.language) || 'es';
  const next = langs[(langs.indexOf(current) + 1) % langs.length];
  applyTranslations(next);
}

function openGuide() {
  document.getElementById('guideModal')?.classList.add('open');
}

function closeGuide() {
  document.getElementById('guideModal')?.classList.remove('open');
}

function openPanel() {
  const panel = document.getElementById('accessibilityPanel');
  if (!panel) return;
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
}

function closePanel() {
  const panel = document.getElementById('accessibilityPanel');
  if (!panel) return;
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
}

function applySavedPreferences() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
  const savedFont = Number(localStorage.getItem(STORAGE_KEYS.font) || 1);
  const grayscale = localStorage.getItem(STORAGE_KEYS.grayscale) === '1';
  const language = localStorage.getItem(STORAGE_KEYS.language) || 'es';

  setTheme(savedTheme);
  setFontScale(savedFont);
  document.body.classList.toggle('grayscale', grayscale);
  applyTranslations(language);
}

function setupAccessibilityTools() {
  document.getElementById('accessibilityGear')?.addEventListener('click', () => {
    const panel = document.getElementById('accessibilityPanel');
    if (panel?.classList.contains('open')) {
      closePanel();
    } else {
      openPanel();
    }
  });

  document.getElementById('closeAccessibilityPanel')?.addEventListener('click', closePanel);
  document.getElementById('closeGuideModal')?.addEventListener('click', closeGuide);
  document.getElementById('guideModal')?.addEventListener('click', (event) => {
    if (event.target.id === 'guideModal') closeGuide();
  });

  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      switch (action) {
        case 'home':
          window.location.href = 'index.html';
          break;
        case 'read':
          speakPage();
          break;
        case 'theme':
          toggleTheme();
          break;
        case 'font-up': {
          const current = Number(localStorage.getItem(STORAGE_KEYS.font) || 1);
          setFontScale(current + 0.05);
          break;
        }
        case 'font-down': {
          const current = Number(localStorage.getItem(STORAGE_KEYS.font) || 1);
          setFontScale(current - 0.05);
          break;
        }
        case 'grayscale':
          toggleGrayscale();
          break;
        case 'language':
          cycleLanguage();
          break;
        case 'guide':
          openGuide();
          break;
        case 'search':
          searchInPage();
          break;
        case 'close':
          closePanel();
          break;
      }
    });
  });
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applySavedPreferences();
  setupAccessibilityTools();
  setupReveal();
  registerServiceWorker();
});
