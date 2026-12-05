export const SALON_INFO = {
  name: 'Nilson Acuña',
  role: 'Estilista & Colorista',
  tagline: 'Designer Looks · Encontrá ese estilo que te hace única',
  yearsExperience: 16,
  address: 'Moreno 739',
  city: 'Pergamino, Buenos Aires',
  hours: '[COMPLETAR: Días y horarios de atención en Moreno 739]',
  phoneDisplay: '+54 2477 556733',
  phoneRaw: '542477556733',
  instagramHandle: '@estilista.nilsonacuna',
  instagramUrl: 'https://www.instagram.com/estilista.nilsonacuna/',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Moreno+739%2C+Pergamino%2C+Buenos+Aires',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Moreno+739,+Pergamino,+Buenos+Aires&output=embed',
};

export const HERO_VISUALS = {
  primary: {
    src: '/images/look-02-soft-beige.webp',
    alt: 'Melena larga iluminada con ondas naturales realizada en el salón de Nilson Acuña en Pergamino',
  },
  secondary: {
    src: '/images/look-03-rubio-manteca.webp',
    alt: 'Perfil de cabello rubio con luz y movimiento natural en el salón de Nilson Acuña',
  },
};

export const MANIFESTO_ITEMS = [
  {
    code: '01',
    myth: '“Traje esta foto de internet, quiero que me quede igual”',
    truth:
      'Una foto es una inspiración, pero cada fibra tiene su propia historia. Mi trabajo no es copiar una imagen, sino diseñar el mejor resultado posible para vos sin comprometer la salud de tu pelo.',
  },
  {
    code: '02',
    myth: '“Me hice un alisado ‘sin formol’, así que me puedo decolorar”',
    truth:
      'Muchos alisados llamados “sin formol” tienen químicos que lo liberan con el calor. Eso daña la fibra y hace que las mechas decoloren desparejas o se laven rápido. No realizamos alisados con formol.',
  },
  {
    code: '03',
    myth: '“Para que el rubio quede lindo hay que seguir aclarando”',
    truth:
      'Cuando el cabello ya no soporta otra decoloración, frenamos y trabajamos con técnicas como balayage inverso para devolver profundidad, suavizar transiciones y recuperar su mejor versión.',
  },
];

export const SERVICES = [
  {
    id: 'colorimetria',
    tag: 'COLOR DE AUTOR',
    title: 'Babylight, Microlight & Rubios Naturales',
    description:
      'Diseño de luz personalizado: Soft Beige Blonde, rubios manteca y transiciones suaves con baño de luz para mantener brillo y movimiento.',
    whatsappPrompt:
      'Hola Nilson, me interesa hacerme un trabajo de color / iluminación. Te cuento cómo tengo el pelo actualmente:',
  },
  {
    id: 'disciplinado',
    tag: 'CERO FORMOL · L’ORÉAL PROFESSIONNEL',
    title: 'Tratamiento Disciplinante Keratin Alpha Sleek',
    description:
      'Controla el frizz, reduce volumen y aporta brillo espejo sin modificar la estructura interna del cabello ni convertirlo en lacio rígido.',
    whatsappPrompt:
      'Hola Nilson, quiero consultar por el tratamiento disciplinante Keratin Alpha Sleek de L’Oréal.',
  },
  {
    id: 'recuperacion',
    tag: 'NUTRICIÓN & SELLADO · WELLA PROFESSIONALS',
    title: 'Recuperación & Balayage Inverso',
    description:
      'Acompañamos cada rubio con diagnóstico previo y nutrición profunda Wella Ultimate Smooth para devolver suavidad y proteger la fibra.',
    whatsappPrompt:
      'Hola Nilson, busco recuperar la salud y el brillo de mi cabello. Me gustaría agendar una evaluación.',
  },
  {
    id: 'corte-diseno',
    tag: 'ESTILISMO INTEGRAL',
    title: 'Designer Looks & Asesoramiento Pre-Cita',
    description:
      'Evaluamos tu historial capilar (tinturas, decoloraciones o tratamientos previos) antes de sentarte en el sillón para proyectar un resultado real.',
    whatsappPrompt:
      'Hola Nilson, quiero pedir un turno para asesoramiento y cambio de look en Moreno 739.',
  },
];

export const GALLERY_WORKS = [
  {
    id: 'work-1',
    image: '/images/look-02-soft-beige.webp',
    alt: 'Melena larga iluminada con ondas suaves realizada en el salón de Nilson Acuña',
  },
  {
    id: 'work-2',
    image: '/images/look-01-disciplinado.webp',
    alt: 'Cabello lacio con brillo y caída natural realizado en el salón de Nilson Acuña',
  },
  {
    id: 'work-3',
    image: '/images/look-03-rubio-manteca.webp',
    alt: 'Perfil de cabello rubio iluminado con movimiento natural en Pergamino',
  },
  {
    id: 'work-4',
    image: '/images/look-04-balayage-inverso.webp',
    alt: 'Ondas definidas con transiciones suaves y brillo realizadas por Nilson Acuña',
  },
];

export const DIAGNOSTIC_HISTORIES = [
  {
    id: 'virgen',
    label: 'Cabello natural (sin tintura ni tratamientos)',
    detail: 'Ideal para proyectar iluminación progresiva o cambios sutiles.',
  },
  {
    id: 'tintura',
    label: 'Tengo tintura o reflejos previos',
    detail: 'Evaluamos altura de tono y porosidad antes de formular.',
  },
  {
    id: 'decolorado',
    label: 'Tengo decoloración / desgaste en puntas',
    detail: 'Priorizamos resistencia de la fibra y armonía de transiciones.',
  },
  {
    id: 'alisado',
    label: 'Me hice un alisado anteriormente',
    detail: 'Dato clave: lo revisamos antes para evitar reacciones o barridos desparejos.',
  },
];

export const DIAGNOSTIC_GOALS = [
  {
    id: 'rubio-natural',
    label: 'Rubio natural (Beige / Manteca / Babylight)',
  },
  {
    id: 'control-frizz',
    label: 'Controlar frizz sin formol (Keratin Alpha Sleek)',
  },
  {
    id: 'recuperar',
    label: 'Recuperar brillo y salud (Balayage inverso / Wella)',
  },
  {
    id: 'corte-asesoria',
    label: 'Cambio de corte y diagnóstico presencial',
  },
];

export const FAQ_ITEMS = [
  {
    question: '¿Puedo hacerme color si tengo un alisado hecho previamente?',
    answer:
      'No es lo recomendable, pero si decidís hacerlo de todos modos, tenés que saber dos cosas: probablemente no lleguemos al color exacto que deseás sino al que tu pelo permita, y las mechas pueden decolorar de manera despareja o lavarse más rápido. Contanos siempre con sinceridad antes del turno para cuidar tu cabello.',
  },
  {
    question: '¿Realizan alisados definitivos o con formol?',
    answer:
      'No. No hacemos alisados con formol ni productos que liberen químicos nocivos con el calor. Como alternativa profesional trabajamos con Keratin Alpha Sleek de L’Oréal Professionnel, un disciplinante progresivo que baja el frizz y el volumen sin alterar la estructura interna del pelo.',
  },
  {
    question: '¿Cómo pido presupuesto o reservo mi turno?',
    answer:
      'Escribinos directo por WhatsApp al +54 2477 556733. Antes de darte turno te hacemos unas preguntas breves sobre el historial de tu cabello (tinturas, alisados o decoloraciones previas) para asesorarte con criterio real.',
  },
  {
    question: '¿Dónde queda el salón en Pergamino?',
    answer:
      'Estamos en Moreno 739, Pergamino (Provincia de Buenos Aires). Podés abrir la ubicación directa en Google Maps desde esta misma página.',
  },
];