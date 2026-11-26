export interface Activity {
  id: number;
  title: string;
  category: ActivityCategoryName;
  description: string;
  link: string;
  imagem: string;
}

export type ActivityCategoryName =
  | 'Matemáticas'
  | 'Lectura y Escritura'
  | 'Formas y Colores'
  | 'Motricidad y Coordinación'
  | 'Atención, Memoria y Cognición'
  | 'Rutina, Emociones y Comunicación'
  | 'Guías para Padres (Autismo)';

export interface CategoryMeta {
  name: ActivityCategoryName;
  emoji: string;
  badgeBg: string;
  badgeText: string;
  borderAccent: string;
  iconBg: string;
  btnBg: string;
}

export const categoryMetaMap: Record<ActivityCategoryName, CategoryMeta> = {
  'Matemáticas': {
    name: 'Matemáticas',
    emoji: '🔢',
    badgeBg: 'bg-blue-100 dark:bg-blue-950/60',
    badgeText: 'text-blue-700 dark:text-blue-300',
    borderAccent: 'border-blue-200 hover:border-blue-400 dark:border-blue-900',
    iconBg: 'bg-blue-500/10 text-blue-600',
    btnBg: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  'Lectura y Escritura': {
    name: 'Lectura y Escritura',
    emoji: '✏️',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    borderAccent: 'border-emerald-200 hover:border-emerald-400 dark:border-emerald-900',
    iconBg: 'bg-emerald-500/10 text-emerald-600',
    btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  'Formas y Colores': {
    name: 'Formas y Colores',
    emoji: '🎨',
    badgeBg: 'bg-amber-100 dark:bg-amber-950/60',
    badgeText: 'text-amber-800 dark:text-amber-300',
    borderAccent: 'border-amber-200 hover:border-amber-400 dark:border-amber-900',
    iconBg: 'bg-amber-500/10 text-amber-600',
    btnBg: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
  'Motricidad y Coordinación': {
    name: 'Motricidad y Coordinación',
    emoji: '✂️',
    badgeBg: 'bg-purple-100 dark:bg-purple-950/60',
    badgeText: 'text-purple-700 dark:text-purple-300',
    borderAccent: 'border-purple-200 hover:border-purple-400 dark:border-purple-900',
    iconBg: 'bg-purple-500/10 text-purple-600',
    btnBg: 'bg-purple-600 hover:bg-purple-700 text-white',
  },
  'Atención, Memoria y Cognición': {
    name: 'Atención, Memoria y Cognición',
    emoji: '🧠',
    badgeBg: 'bg-rose-100 dark:bg-rose-950/60',
    badgeText: 'text-rose-700 dark:text-rose-300',
    borderAccent: 'border-rose-200 hover:border-rose-400 dark:border-rose-900',
    iconBg: 'bg-rose-500/10 text-rose-600',
    btnBg: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  'Rutina, Emociones y Comunicación': {
    name: 'Rutina, Emociones y Comunicación',
    emoji: '💛',
    badgeBg: 'bg-teal-100 dark:bg-teal-950/60',
    badgeText: 'text-teal-700 dark:text-teal-300',
    borderAccent: 'border-teal-200 hover:border-teal-400 dark:border-teal-900',
    iconBg: 'bg-teal-500/10 text-teal-600',
    btnBg: 'bg-teal-600 hover:bg-teal-700 text-white',
  },
  'Guías para Padres (Autismo)': {
    name: 'Guías para Padres (Autismo)',
    emoji: '📘',
    badgeBg: 'bg-indigo-100 dark:bg-indigo-950/60',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    borderAccent: 'border-indigo-200 hover:border-indigo-400 dark:border-indigo-900',
    iconBg: 'bg-indigo-500/10 text-indigo-600',
    btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
};

export const activitiesData: Activity[] = [
  // ==========================================
  // 01 - MATEMÁTICAS (20 cards)
  // ==========================================
  {
    id: 1,
    title: 'Números y Manos',
    category: 'Matemáticas',
    description: 'Aprende a contar asociando cantidades con los dedos de las manos.',
    link: 'https://drive.google.com/drive/folders/1bBYE3W4BLWRPXZpTqEgIjYdQ_oWdoVL4',
    imagem: 'numeros-y-manos.jpg',
  },
  {
    id: 2,
    title: 'Números por Escrito',
    category: 'Matemáticas',
    description: 'Fichas guiadas para reconocer y escribir los números con confianza.',
    link: 'https://drive.google.com/drive/folders/1I7Vq00cfr3vMEp4rwsx6_eAO94xPLFau',
    imagem: 'numeros-por-escrito.jpg',
  },
  {
    id: 3,
    title: 'Dominó Numérico',
    category: 'Matemáticas',
    description: 'Juego dinámico de dominó para emparejar cifras y cantidades visuales.',
    link: 'https://drive.google.com/drive/folders/1r1PkVpl5IRV375IxPYxq6TkTobxTAriJ',
    imagem: 'domino-numerico.jpg',
  },
  {
    id: 4,
    title: 'Números Punteados',
    category: 'Matemáticas',
    description: 'Actividades de trazo con líneas de puntos para dominar el trazo numérico.',
    link: 'https://drive.google.com/drive/folders/1aZ5DhpR4zVycGcJE683bdfyg-1s0zN5m',
    imagem: 'numeros-punteados.jpg',
  },
  {
    id: 5,
    title: 'Problemas Matemáticos',
    category: 'Matemáticas',
    description: 'Desafíos cotidianos con dibujos para ejercitar el razonamiento lógico.',
    link: 'https://drive.google.com/drive/folders/1qZ0PcrelbLX5wrl8Hxb6aTP-GL9RbqfL',
    imagem: 'problemas-matematicos.jpg',
  },
  {
    id: 6,
    title: 'Rompecabezas Matemático',
    category: 'Matemáticas',
    description: 'Arma rompecabezas mientras resuelves divertidas sumas y números.',
    link: 'https://drive.google.com/drive/folders/1Upfz-3-o2paIIzB0-Sc0IC5aLX8ppuic',
    imagem: 'rompecabezas-matematico.jpg',
  },
  {
    id: 7,
    title: 'Cantidades',
    category: 'Matemáticas',
    description: 'Ejercicios visuales para identificar, comparar y contar objetos.',
    link: 'https://drive.google.com/drive/folders/18ux8uFF6MB-b4E5HsSRsTF8ferDlHNDJ',
    imagem: 'cantidades.jpg',
  },
  {
    id: 8,
    title: 'Rompecabezas Numérico',
    category: 'Matemáticas',
    description: 'Fichas recortables para ordenar secuencias numéricas mientras juegas.',
    link: 'https://drive.google.com/drive/folders/1kpIm2eReyt9WWXHJrvyPAwv3MmmE7l7A',
    imagem: 'rompecabezas-numerico.jpg',
  },
  {
    id: 9,
    title: 'Cuantificación',
    category: 'Matemáticas',
    description: 'Aprende a cuantificar grupos de elementos con ilustraciones atractivas.',
    link: 'https://drive.google.com/drive/folders/1oNxh37HYwvQ8N3lWstVhtrk5T37LpTOH',
    imagem: 'cuantificacion.jpg',
  },
  {
    id: 10,
    title: 'Antecesor y Sucesor',
    category: 'Matemáticas',
    description: 'Descubre qué número viene antes y después jugando en cada tarjeta.',
    link: 'https://drive.google.com/drive/folders/1Slg4RiRHbuiUlY8KKOAfd4vRIiLx03pR',
    imagem: 'antecesor-y-sucesor.jpg',
  },
  {
    id: 11,
    title: 'Números del 1 al 10',
    category: 'Matemáticas',
    description: 'Iniciación lúdica a la numeración básica del 1 al 10 con actividades.',
    link: 'https://drive.google.com/drive/folders/1bbg--gsMZK9l2mtHqPYV3q_n0ov0127T',
    imagem: 'numeros-del-1-al-10.jpg',
  },
  {
    id: 12,
    title: 'Carteles de Unidades, Decenas y Centenas',
    category: 'Matemáticas',
    description: 'Pósteres visuales claros para entender el sistema de numeración decimal.',
    link: 'https://drive.google.com/drive/folders/1M5wVBtAGqoJqHXd9pf41dI3fkzsvUL4U',
    imagem: 'carteles-de-unidades-decenas-y-centenas.jpg',
  },
  {
    id: 13,
    title: 'Cálculos con Unidades, Decenas y Centenas',
    category: 'Matemáticas',
    description: 'Ejercicios prácticos paso a paso para sumar y restar con valor posicional.',
    link: 'https://drive.google.com/drive/folders/1yOxwuwWZtkd5MTSj4gDtllTPhiur_wNS',
    imagem: 'calculos-con-unidades-decenas-y-centenas.jpg',
  },
  {
    id: 14,
    title: 'Conceptos de Magnitudes',
    category: 'Matemáticas',
    description: 'Comprende grande, pequeño, alto, bajo y medidas de forma intuitiva.',
    link: 'https://drive.google.com/drive/folders/1Yi5qoWdBw7zHoOroDJNheSBq9mqkhWVT',
    imagem: 'conceptos-de-magnitudes.jpg',
  },
  {
    id: 15,
    title: 'División',
    category: 'Matemáticas',
    description: 'Introducción fácil y visual a repartir en partes iguales sin frustración.',
    link: 'https://drive.google.com/drive/folders/1ROQl7DzWXbRYVShQLRQXuYod-VXBwdj3',
    imagem: 'division.jpg',
  },
  {
    id: 16,
    title: 'Multiplicación',
    category: 'Matemáticas',
    description: 'Tablas y sumas repetidas con apoyo gráfico para multiplicar jugando.',
    link: 'https://drive.google.com/drive/folders/1_O1CRZ4d8FkU68W5E87r3EpnQIN3S57q',
    imagem: 'multiplicacion.jpg',
  },
  {
    id: 17,
    title: 'Resta',
    category: 'Matemáticas',
    description: 'Actividades ilustradas para entender cómo quitar y restar paso a paso.',
    link: 'https://drive.google.com/drive/folders/14KZIDlc9dncVIxTTTzDDkRRhCnCGmbMi',
    imagem: 'resta.jpg',
  },
  {
    id: 18,
    title: 'Números Arcoíris',
    category: 'Matemáticas',
    description: 'Divertidos números con los colores del arcoíris para pintar y recordar.',
    link: 'https://drive.google.com/drive/folders/1rwftc17cyYcGHhPzuAoCOdCmp-0HpOjt',
    imagem: 'numeros-arcoiris.jpg',
  },
  {
    id: 19,
    title: 'Las Horas',
    category: 'Matemáticas',
    description: 'Aprende a leer el reloj analógico y digital con ejercicios muy prácticos.',
    link: 'https://drive.google.com/drive/folders/16SDXNPBuaDFMM9JkcBIF-fcaWQo7nZ0B',
    imagem: 'las-horas.jpg',
  },
  {
    id: 20,
    title: 'Escritura de Números',
    category: 'Matemáticas',
    description: 'Práctica de caligrafía numérica para perfeccionar el trazo de cada cifra.',
    link: 'https://drive.google.com/drive/folders/1dcLQ1NpBXkG1kEJxqgfN1e3bc8znfPVF',
    imagem: 'escritura-de-numeros.jpg',
  },

  // ==========================================
  // 02 - LECTURA Y ESCRITURA (22 cards)
  // ==========================================
  {
    id: 21,
    title: 'Dominó del Alfabeto',
    category: 'Lectura y Escritura',
    description: 'Empareja letras con dibujos divertidos en un emocionante juego de dominó.',
    link: 'https://drive.google.com/drive/folders/1oYohcxasY-vO39-1-sKUziM5EqtIf5tt',
    imagem: 'domino-del-alfabeto.jpg',
  },
  {
    id: 22,
    title: 'Bingo del Alfabeto',
    category: 'Lectura y Escritura',
    description: 'Lotería divertida para reconocer letras del abecedario en grupo o en casa.',
    link: 'https://drive.google.com/drive/folders/1qnMVZJu-xlZF3FLWdtkLXka95cEau8Sa',
    imagem: 'bingo-del-alfabeto.jpg',
  },
  {
    id: 23,
    title: 'Alfabeto Sensorial',
    category: 'Lectura y Escritura',
    description: 'Letras texturizadas y visuales para estimular la memoria táctil y visual.',
    link: 'https://drive.google.com/drive/folders/1s3vocfiG_-KfYHYAGGKxFssmPqxVJ86q',
    imagem: 'alfabeto-sensorial.jpg',
  },
  {
    id: 24,
    title: 'La Letra de Mi Nombre',
    category: 'Lectura y Escritura',
    description: 'Actividad especial para que cada niño identifique y escriba su inicial.',
    link: 'https://drive.google.com/drive/folders/1c13X6nEmiByVvOFyTeb1efHxYbpn_9Z3',
    imagem: 'la-letra-de-mi-nombre.jpg',
  },
  {
    id: 25,
    title: 'La Palabra del Día',
    category: 'Lectura y Escritura',
    description: 'Rutina diaria para descubrir, leer y escribir una nueva palabra mágica.',
    link: 'https://drive.google.com/drive/folders/1yMSTDG1yYSryrXRrajYSFTzUm6JT-YLz',
    imagem: 'la-palabra-del-dia.jpg',
  },
  {
    id: 26,
    title: 'Escritura por Asimilación',
    category: 'Lectura y Escritura',
    description: 'Método gradual para relacionar imágenes con sus palabras correspondientes.',
    link: 'https://drive.google.com/drive/folders/1APjGnIZ29lJn6iLqWN7VIwkJ0IKVJjcK',
    imagem: 'escritura-por-asimilacion.jpg',
  },
  {
    id: 27,
    title: 'Lectura y Fluidez en el Habla',
    category: 'Lectura y Escritura',
    description: 'Fichas rítmicas para hablar con soltura y desarrollar seguridad al leer.',
    link: 'https://drive.google.com/drive/folders/1muZ1XclQIy-ePwcDDSoR-EIKhtbBqWK-',
    imagem: 'lectura-y-fluidez-en-el-habla.jpg',
  },
  {
    id: 28,
    title: 'Fluidez Lectora',
    category: 'Lectura y Escritura',
    description: 'Textos cortos y entretenidos diseñados para ganar rapidez y entonación.',
    link: 'https://drive.google.com/drive/folders/1MYZ3VD6sZhp5a2Z4VfoOcLs_GhyG5crp',
    imagem: 'fluidez-lectora.jpg',
  },
  {
    id: 29,
    title: 'Estimulación del Habla y la Lectura',
    category: 'Lectura y Escritura',
    description: 'Ejercicios dinámicos que motivan la pronunciación correcta de sonidos.',
    link: 'https://drive.google.com/drive/folders/1qO_YY1wdtUylnLZHB0eFr55Ss5OzGzTK',
    imagem: 'estimulacion-del-habla-y-la-lectura.jpg',
  },
  {
    id: 30,
    title: '80 Historias para Leer e Interpretar',
    category: 'Lectura y Escritura',
    description: 'Colección de 80 cuentos breves con preguntas de comprensión lectora.',
    link: 'https://drive.google.com/drive/folders/1IndEWMvEsN_2RJ_rAtJgrQ1duuN4MTSp',
    imagem: '80-historias-para-leer-e-interpretar.jpg',
  },
  {
    id: 31,
    title: 'Conciencia de Palabras',
    category: 'Lectura y Escritura',
    description: 'Aprende a contar y separar palabras dentro de oraciones sencillas.',
    link: 'https://drive.google.com/drive/folders/19ZmZ1kWMg22DDg8wbzl7fcmg-1ms9WCF',
    imagem: 'conciencia-de-palabras.jpg',
  },
  {
    id: 32,
    title: 'Alfabeto Fonético',
    category: 'Lectura y Escritura',
    description: 'Asocia cada letra con su sonido natural para facilitar la lectoescritura.',
    link: 'https://drive.google.com/drive/folders/1Qt7gMo4CCry9TnN8fnPLrE5F94sQAc_e',
    imagem: 'alfabeto-fonetico.jpg',
  },
  {
    id: 33,
    title: 'Conciencia Silábica',
    category: 'Lectura y Escritura',
    description: 'Juegos con aplausos y fichas para dividir y reconocer sílabas fácilmente.',
    link: 'https://drive.google.com/drive/folders/10FMr9LxJeOnWM476VYm6Kd4VZ0nKsUxt',
    imagem: 'conciencia-silabica.jpg',
  },
  {
    id: 34,
    title: 'Conciencia Fonética',
    category: 'Lectura y Escritura',
    description: 'Identifica sonidos iniciales, intermedios y finales en cada palabra.',
    link: 'https://drive.google.com/drive/folders/1mitZ9aqVAHQNKOlUme1Hv_7R4nyCjUA-',
    imagem: 'conciencia-fonetica.jpg',
  },
  {
    id: 35,
    title: 'Rimas',
    category: 'Lectura y Escritura',
    description: 'Poemas y versos con pares de palabras para rimar y jugar con el sonido.',
    link: 'https://drive.google.com/drive/folders/1XjDWRuKNUyaAJoSXHW3JvEnv2SEC5A9x',
    imagem: 'rimas.jpg',
  },
  {
    id: 36,
    title: 'Frases Misteriosas',
    category: 'Lectura y Escritura',
    description: 'Descifra oraciones secretas reemplazando símbolos e imágenes por letras.',
    link: 'https://drive.google.com/drive/folders/1u2LmLLFiDReBawOogFEL0kHTCyXNL8Pu',
    imagem: 'frases-misteriosas.jpg',
  },
  {
    id: 37,
    title: 'Escritura Divertida',
    category: 'Lectura y Escritura',
    description: 'Retos creativos y propuestas entretenidas para motivar el gusto por escribir.',
    link: 'https://drive.google.com/drive/folders/1ZIXCtb0a45Q9TC0ELP3wrxyzic5Y7UQ_',
    imagem: 'escritura-divertida.jpg',
  },
  {
    id: 38,
    title: 'Escribe las Sílabas',
    category: 'Lectura y Escritura',
    description: 'Completa las sílabas que faltan en cada ilustración para formar palabras.',
    link: 'https://drive.google.com/drive/folders/1oo-KuZWmrT2cqfzHGPOePPWdWVF3tKM4',
    imagem: 'escribe-las-silabas.jpg',
  },
  {
    id: 39,
    title: 'Cuaderno de Caligrafía',
    category: 'Lectura y Escritura',
    description: 'Páginas con pauta clara para lograr una letra prolija, clara y legible.',
    link: 'https://drive.google.com/drive/folders/1JRt0Z8ukFVDzTbqBpjHabS_VvC8aRzn0',
    imagem: 'cuaderno-de-caligrafia.jpg',
  },
  {
    id: 40,
    title: 'Actividades de Caligrafía',
    category: 'Lectura y Escritura',
    description: 'Trazos y patrones previos a la escritura que fortalecen la mano.',
    link: 'https://drive.google.com/drive/folders/10LpnWGuAle_YQYH6kw6pF-kUXZN8gw2b',
    imagem: 'actividades-de-caligrafia.jpg',
  },
  {
    id: 41,
    title: 'Oraciones en Letra Cursiva',
    category: 'Lectura y Escritura',
    description: 'Modelos de frases completas en letra cursiva para copiar y practicar.',
    link: 'https://drive.google.com/drive/folders/1VoP-i2DWtte6G6RkcrQmBsH7_XRxDqOb',
    imagem: 'oraciones-en-letra-cursiva.jpg',
  },
  {
    id: 42,
    title: 'Vamos a Escribir',
    category: 'Lectura y Escritura',
    description: 'Guía estimulante para dar los primeros pasos en la redacción autónoma.',
    link: 'https://drive.google.com/drive/folders/1N7wENqv9wQAu3-NqwoIlx07J1j2gMgqn',
    imagem: 'vamos-a-escribir.jpg',
  },

  // ==========================================
  // 03 - FORMAS Y COLORES (6 cards)
  // ==========================================
  {
    id: 43,
    title: 'Paraguas y Gotas de Colores',
    category: 'Formas y Colores',
    description: 'Asocia y clasifica gotas de colores bajo divertidos paraguas temáticos.',
    link: 'https://drive.google.com/drive/folders/14TNIKPwzmiFhS97Jf1napcCEmC9l4R02',
    imagem: 'paraguas-y-gotas-de-colores.jpg',
  },
  {
    id: 44,
    title: 'Organiza las Formas',
    category: 'Formas y Colores',
    description: 'Fichas recortables para ordenar figuras según tamaño, forma y color.',
    link: 'https://drive.google.com/drive/folders/1o-yaVGDuUvhSBDZOK65M0xxzpHf4cRAA',
    imagem: 'organiza-las-formas.jpg',
  },
  {
    id: 45,
    title: 'Clasificación de Formas y Colores',
    category: 'Formas y Colores',
    description: 'Ejercicios de selección múltiple para agrupar figuras con criterio.',
    link: 'https://drive.google.com/drive/folders/1VGgU13lxvhvnUEONMdKIwRxuEZ88BvR6',
    imagem: 'clasificacion-de-formas-y-colores.jpg',
  },
  {
    id: 46,
    title: 'Encaja las Formas',
    category: 'Formas y Colores',
    description: 'Tableros tipo puzzle donde cada silueta encuentra su figura exacta.',
    link: 'https://drive.google.com/drive/folders/1MUanTuXctFo_A7_rpIX7o19WjSI02VNa',
    imagem: 'encaja-las-formas.jpg',
  },
  {
    id: 47,
    title: 'Tarjetas de Formas Geométricas',
    category: 'Formas y Colores',
    description: 'Tarjetas flashcards con círculos, cuadrados, triángulos y más.',
    link: 'https://drive.google.com/drive/folders/1AGlu8U7aPmAGAq21Jj2Fz_6pHOmycYBn',
    imagem: 'tarjetas-de-formas-geometricas.jpg',
  },
  {
    id: 48,
    title: 'Encaja Círculos y Rectángulos',
    category: 'Formas y Colores',
    description: 'Actividad de emparejamiento focalizada en círculos y rectángulos.',
    link: 'https://drive.google.com/drive/folders/1b49T9d5-4a10gz0UU8aZoEr_TPnRP5ul',
    imagem: 'encaja-circulos-y-rectangulos.jpg',
  },

  // ==========================================
  // 04 - MOTRICIDAD Y COORDINACIÓN (11 cards)
  // ==========================================
  {
    id: 49,
    title: 'Coordinación Motriz',
    category: 'Motricidad y Coordinación',
    description: 'Líneas, curvas y laberintos para afinar el control de la mano y el lápiz.',
    link: 'https://drive.google.com/drive/folders/1Arpd0o8C6ukJVJFxnlKJQ0bUwUFZPc_r',
    imagem: 'coordinacion-motriz.jpg',
  },
  {
    id: 50,
    title: 'Coordinación Rítmica',
    category: 'Motricidad y Coordinación',
    description: 'Sigue secuencias de movimientos y palmadas para coordinar ojos y manos.',
    link: 'https://drive.google.com/drive/folders/1l5BYOXuOEE_qgo7dizFVTEWbzD2D-imH',
    imagem: 'coordinacion-ritmica.jpg',
  },
  {
    id: 51,
    title: 'Recortes Divertidos',
    category: 'Motricidad y Coordinación',
    description: 'Líneas rectas, en zigzag y ondas para aprender a usar las tijeras jugando.',
    link: 'https://drive.google.com/drive/folders/16xI7g88EyLNHjluojVxsmOO9jImd2v4I',
    imagem: 'recortes-divertidos.jpg',
  },
  {
    id: 52,
    title: 'Tiras para Recortar',
    category: 'Motricidad y Coordinación',
    description: 'Tiras individuales graduadas para practicar tijeras con máxima seguridad.',
    link: 'https://drive.google.com/drive/folders/1Sn1kGBdHxYF6oks-EgOD8-Yd145ebxpS',
    imagem: 'tiras-para-recortar.jpg',
  },
  {
    id: 53,
    title: 'Pez Punteado',
    category: 'Motricidad y Coordinación',
    description: 'Une los puntos del simpático pez y colorea para afianzar la precisión.',
    link: 'https://drive.google.com/drive/folders/1oLzE53QxWbCjXVkCwr8iQ378H35j6ydf',
    imagem: 'pez-punteado.jpg',
  },
  {
    id: 54,
    title: 'Tableta de Coordinación',
    category: 'Motricidad y Coordinación',
    description: 'Guías con patrones continuos para ejercitar la destreza bimanual.',
    link: 'https://drive.google.com/drive/folders/1SgjVBCBNIaV8GuHQuBtGhb18MjoybTD2',
    imagem: 'tableta-de-coordinacion.jpg',
  },
  {
    id: 55,
    title: 'Panel de Lateralidad',
    category: 'Motricidad y Coordinación',
    description: 'Distingue izquierda y derecha con divertidos ejercicios direccionales.',
    link: 'https://drive.google.com/drive/folders/1hsNEojyAYr2ppAbEUUueNYWMGE51FhLD',
    imagem: 'panel-de-lateralidad.jpg',
  },
  {
    id: 56,
    title: 'Enhebrado de Animales',
    category: 'Motricidad y Coordinación',
    description: 'Plantillas perforadas de animalitos para pasar cordones y coser.',
    link: 'https://drive.google.com/drive/folders/1gcNA0EpNy-UOp2Uvreh8JG9WvZSF9tUi',
    imagem: 'enhebrado-de-animales.jpg',
  },
  {
    id: 57,
    title: 'Enhebrado de Formas Geométricas',
    category: 'Motricidad y Coordinación',
    description: 'Fortalece la pinza digital enhebrando figuras geométricas perforadas.',
    link: 'https://drive.google.com/drive/folders/1naCeHpfSZEa8IeqPVPt78i8ScXjXjxxC',
    imagem: 'enhebrado-de-formas-geometricas.jpg',
  },
  {
    id: 58,
    title: 'Enhebrado de Frutas y Verduras',
    category: 'Motricidad y Coordinación',
    description: 'Coloridas figuras de alimentos para coser y mejorar la concentración.',
    link: 'https://drive.google.com/drive/folders/1oIpLqIJ0i3X94oryDKoDc8pYTLHu6Je6',
    imagem: 'enhebrado-de-frutas-y-verduras.jpg',
  },
  {
    id: 59,
    title: 'Enhebrado de Números',
    category: 'Motricidad y Coordinación',
    description: 'Aprende el orden numérico pasando un hilo por cada tarjeta numerada.',
    link: 'https://drive.google.com/drive/folders/1pLwqskRKFk2OmXVVuS1lS-mwDE1M2otG',
    imagem: 'enhebrado-de-numeros.jpg',
  },

  // ==========================================
  // 05 - ATENCIÓN, MEMORIA Y COGNICIÓN (6 cards)
  // ==========================================
  {
    id: 60,
    title: 'Estimulación Cognitiva',
    category: 'Atención, Memoria y Cognición',
    description: 'Ejercicios variados para despertar el pensamiento analítico y la agilidad.',
    link: 'https://drive.google.com/drive/folders/1BM-eLvk0IOrB4Lu0-CIC0zm8cWRLSoni',
    imagem: 'estimulacion-cognitiva.jpg',
  },
  {
    id: 61,
    title: 'Percepción Visual',
    category: 'Atención, Memoria y Cognición',
    description: 'Encuentra diferencias, sombras iguales y detalles ocultos en las láminas.',
    link: 'https://drive.google.com/drive/folders/1QQHFMWcmKJz-6np9VjRazRRJkKjoYYJY',
    imagem: 'percepcion-visual.jpg',
  },
  {
    id: 62,
    title: 'Juegos de Memoria',
    category: 'Atención, Memoria y Cognición',
    description: 'Pares de cartas temáticas para ejercitar la retención visual y el foco.',
    link: 'https://drive.google.com/drive/folders/1u0l9fKz9V8OqY892uRYzfjB1g6xXyzYj',
    imagem: 'juegos-de-memoria.jpg',
  },
  {
    id: 63,
    title: 'Rompecabezas',
    category: 'Atención, Memoria y Cognición',
    description: 'Puzzles por piezas que desarrollan la visión espacial y la paciencia.',
    link: 'https://drive.google.com/drive/folders/14NZY17tRJLHQPbXy6LNQKUzv8CW9vwvG',
    imagem: 'rompecabezas.jpg',
  },
  {
    id: 64,
    title: 'Enfoque y Concentración',
    category: 'Atención, Memoria y Cognición',
    description: 'Desafíos de atención sostenida ideales para canalizar la energía infantil.',
    link: 'https://drive.google.com/drive/folders/1KTgJS-cW5BMZhOOFOIbysXq99EgWy5EP',
    imagem: 'enfoque-y-concentracion.jpg',
  },
  {
    id: 65,
    title: 'Adivina Qué Es',
    category: 'Atención, Memoria y Cognición',
    description: 'Pistas y siluetas intrigantes para deducir objetos, animales y profesiones.',
    link: 'https://drive.google.com/drive/folders/1nfHKTqttzTsy4R0zbt0EDoghS6-xGSMf',
    imagem: 'adivina-que-es.jpg',
  },

  // ==========================================
  // 06 - RUTINA, EMOCIONES Y COMUNICACIÓN (4 cards)
  // ==========================================
  {
    id: 66,
    title: 'Rutina Diaria',
    category: 'Rutina, Emociones y Comunicación',
    description: 'Pictogramas visuales para organizar el día a día y anticipar actividades.',
    link: 'https://drive.google.com/drive/folders/1yMA2APbugTqJVg86tQ4DGoBDkHa32zMR',
    imagem: 'rutina-diaria.jpg',
  },
  {
    id: 67,
    title: 'Emociones y Sentimientos',
    category: 'Rutina, Emociones y Comunicación',
    description: 'Tarjetas ilustradas para identificar, nombrar y gestionar lo que sentimos.',
    link: 'https://drive.google.com/drive/folders/1bD-uLVhz55uzGE5YuEVjkvFA09KK69rS',
    imagem: 'emociones-y-sentimientos.jpg',
  },
  {
    id: 68,
    title: 'Comunicación en Situaciones Cotidianas',
    category: 'Rutina, Emociones y Comunicación',
    description: 'Guías visuales para expresar necesidades y convivir en la escuela y el hogar.',
    link: 'https://drive.google.com/drive/folders/10K3rY9pykxjxXUXBgWxWODwxLwMZztV_',
    imagem: 'comunicacion-en-situaciones-cotidianas.jpg',
  },
  {
    id: 69,
    title: 'Canciones Infantiles para Estimular el Habla',
    category: 'Rutina, Emociones y Comunicación',
    description: 'Letras y pictogramas de canciones populares para cantar y expresarse.',
    link: 'https://drive.google.com/drive/folders/1RV9xSfNiXQKq-tO6Y2a8rsHfpVEUtpeb',
    imagem: 'canciones-infantiles-para-estimular-el-habla.jpg',
  },

  // ==========================================
  // 07 - GUÍAS PARA PADRES (AUTISMO) (3 cards)
  // ==========================================
  {
    id: 70,
    title: 'Manejo de Crisis',
    category: 'Guías para Padres (Autismo)',
    description: 'Estrategias prácticas de autorregulación y calma respetuosa paso a paso.',
    link: 'https://drive.google.com/drive/folders/1k-7150N4dJ7rgJyDSsJ_5GMdY1kXAISK',
    imagem: 'manejo-de-crisis.jpg',
  },
  {
    id: 71,
    title: 'Lista de Verificación del Habla y el Lenguaje',
    category: 'Guías para Padres (Autismo)',
    description: 'Checklist detallado para monitorear hitos y avances en la comunicación.',
    link: 'https://drive.google.com/drive/folders/1_tYlRRU2EQoqBw09zZ-sO2NB4ysZadAt',
    imagem: 'lista-de-verificacion-del-habla-y-el-lenguaje.jpg',
  },
  {
    id: 72,
    title: 'Método Buenos Comportamientos',
    category: 'Guías para Padres (Autismo)',
    description: 'Técnicas de refuerzo positivo y rutinas para el bienestar en familia.',
    link: 'https://drive.google.com/drive/folders/1LmvjqZU3oQk1GsqJ-nAFzECxNMSJms3f',
    imagem: 'metodo-buenos-comportamientos.jpg',
  },
];
