/**
 * ==============================================================================
 * AVENTURA FINANCIERA — SISTEMA MULTILINGÜE DE LENGUAS ORIGINARIAS (I18N)
 * ==============================================================================
 * Soporta:
 *  - es       : Español
 *  - yokotan  : Yokot'an (Chontal de Tabasco)
 *  - chol     : Ch'ol (Lakty'añ)
 *  - tseltal  : Tseltal (Bats'il k'op)
 *  - tsotsil  : Tsotsil (Bats'i k'op)
 *  - zoque    : Zoque (O'de püt)
 *  - ayapaneco: Ayapaneco (Nuumte Oote)
 *  - nahuatl  : Náhuatl (Macehuallahtolli)
 *
 * Motor no destructivo: guarda el texto original en español (data-i18n-orig)
 * y aplica traducciones exactas + sustitución bilingüe inteligente en tiempo real
 * sobre toda la interfaz, pantallas, mapas, preguntas, botones y modales.
 */

window.AF = window.AF || {};

(function() {
  const INTL_PACK = window.AF.i18nIntl || { LANGUAGES_INTL: {}, DICTIONARIES_INTL: {} };

  const LANGUAGES = {
    es: {
      code: 'es',
      name: 'Español',
      nativeName: 'Español',
      region: 'Idioma base',
      badge: 'ES',
      speechLang: 'es-ES',
      group: 'international',
      color: '#0284c7',
      note: 'Idioma predeterminado del videojuego.'
    },
    ...(INTL_PACK.LANGUAGES_INTL || {}),
    yokotan: {
      code: 'yokotan',
      name: "Chontal de Tabasco (Yokot'an)",
      nativeName: "Yokot'an",
      region: 'Tabasco',
      badge: 'YOK',
      color: '#16a34a',
      note: "Variante educativa comunitaria del Yokot'an (Chontal de Tabasco) con apoyo bilingüe para términos técnicos."
    },
    chol: {
      code: 'chol',
      name: "Ch'ol (Lakty'añ)",
      nativeName: "Ch'ol / Lakty'añ",
      region: 'Tabasco y Chiapas',
      badge: 'CHO',
      color: '#0d9488',
      note: "Traducción educativa en Ch'ol (Lakty'añ) con glosario financiero bilingüe."
    },
    tseltal: {
      code: 'tseltal',
      name: "Tseltal (Bats'il k'op)",
      nativeName: "Tseltal",
      region: 'Chiapas',
      badge: 'TSE',
      color: '#d97706',
      note: "Traducción educativa en Tseltal (Bats'il k'op) con apoyo bilingüe en conceptos económicos."
    },
    tsotsil: {
      code: 'tsotsil',
      name: "Tsotsil (Bats'i k'op)",
      nativeName: "Tsotsil",
      region: 'Chiapas',
      badge: 'TSO',
      color: '#ea580c',
      note: "Traducción educativa en Tsotsil (Bats'i k'op) con apoyo bilingüe en conceptos económicos."
    },
    zoque: {
      code: 'zoque',
      name: "Zoque (O'de püt)",
      nativeName: "O'de püt (Zoque)",
      region: 'Tabasco, Chiapas y Oaxaca',
      badge: 'ZOQ',
      color: '#7c3aed',
      note: "Traducción educativa en Zoque (O'de püt) orientada a la inclusión comunitaria."
    },
    ayapaneco: {
      code: 'ayapaneco',
      name: 'Ayapaneco (Nuumte Oote)',
      nativeName: 'Nuumte Oote',
      region: 'Ayapa, Jalpa de Méndez, Tabasco',
      badge: 'AYA',
      color: '#db2777',
      note: 'Edición cultural de preservación del Ayapaneco (Nuumte Oote) con apoyo bilingüe en español para cuidar la autenticidad de la lengua.'
    },
    nahuatl: {
      code: 'nahuatl',
      name: 'Náhuatl (Macehuallahtolli)',
      nativeName: 'Nāhuatl',
      region: 'México (variante educativa general)',
      badge: 'NAH',
      color: '#059669',
      note: 'Traducción educativa en Náhuatl con léxico cultural y financiero.'
    }
  };

  // ============================================================================
  // DICCIONARIOS DE INTERFAZ, PANTALLAS, BOTONES Y CONCEPTOS FINANCIEROS
  // Cada diccionario traduce frases exactas y también términos clave dentro de textos dinámicos
  // ============================================================================
  const DICTIONARIES = {
    ...(INTL_PACK.DICTIONARIES_INTL || {}),
    yokotan: {
      exact: {
        'AVENTURA FINANCIERA': "K'UXU TA'K'IN (AVENTURA FINANCIERA)",
        'Aventura Financiera': "K'uxu Ta'k'in (Aventura Financiera)",
        '¡Comenzar la Aventura!': "¡Kajon ta K'uxu!",
        'Continuar Partida': "K'otikon ta K'uxu",
        '¡Hola!': "¡K'a' a wut!",
        '¡Hola! Soy Pigcoin': "¡K'a' a wut! No'on Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Ts'ibän a k'aba' tuba a kajon:",
        'Siguiente paso ➔': "Ch'ok'o t'an ➔",
        'Volver al inicio': "Suton ta kajib",
        '¡Entrar al Mapa! 🗺️': "¡Ochon ta Mapa! 🗺️",
        '☰ Menú': "☰ K'exib",
        'Aventurero:': "Ajk'uxu:",
        'Novato Financiero': "Kajon ajta'k'in",
        'Mapa Actual': "Mapa Bada",
        '5 Mundos': "5 Lumk'inal",
        'Misiones': "Pätanob",
        'Presupuesto': "T'ox ta'k'in",
        'Tienda': "Chonib",
        'Mi Mascota': "Kälak'",
        'Inventario y Plaza': "K'ubän & K'iwik",
        'Mis Cartas': "Käjunob",
        'Sala de Minijuegos': "Najte' K'uxu",
        'Perfil y Boleta': "Käpats' & Boleta",
        'Vocabulario': "T'anob",
        'Cultura': "K'uxlejal",
        'Música': "Son",
        'Descargar .ZIP': "Yälo .ZIP",
        'Más': "Uts'ak (Más)",
        'EXPLORACIÓN Y AVENTURA': "K'UXU BÄ LUMK'INAL",
        'MASCOTA, TIENDA Y ÁLBUM': "ALAK', CHONIB BÄ JUNOB",
        'ARCADE, PERFIL Y BIBLIOTECA': "K'UXU, PATS' BÄ T'ANOB",
        'Volver al mapa': "Suton ta Mapa",
        '🗺️ Volver al Mapa': "🗺️ Suton ta Mapa",
        '🗺️ Volver al Mapa Actual': "🗺️ Suton ta Mapa",
        'Modo Noche': "Ak'äb",
        'Modo Día': "K'in",
        '🌙 Tema oscuro': "🌙 Ak'äb",
        '☀️ Tema claro': "☀️ K'in",
        '🎵 Música ON': "🎵 Son ON",
        '🔇 Música OFF': "🔇 Son OFF",
        '🔔 Efectos ON': "🔔 T'an ON",
        '🗣️ Voz ON': "🗣️ T'an ON",
        'Reiniciar progreso': "Kajon t'ok'o",
        'Selector de Jugador / Modo Escuela (4 Perfiles)': "Yäyä ajk'uxu / Najte' Känan (4 Perfiles)",
        'Descargar Sin Conexión (.ZIP)': "Yälo Sin Internet (.ZIP)",
        'Exportar Progreso': "Päsbän Käpätan",
        'Importar Partida': "Ochesän Käpätan",
        '5 Mundos y Exámenes': "5 Lumk'inal",
        '11 Mascotas Vestibles': "11 Alak'ob",
        '20 Cartas Coleccionables': "20 Junob",
        'Diplomas y Boleta PDF': "Junob & Boleta",
        '🗂️ Misiones Diarias del Gremio': "🗂️ Pätanob tuba K'in",
        '💬 Hablar con el Mentor': "💬 T'an t'ok Ajkänan",
        '⚡ ¡Disponible!': "⚡ ¡Uts'ak!",
        '🔒 Bloqueada': "🔒 Mäkäl",
        'Bloqueada': "Mäkäl",
        '¡Comenzar Nivel! 🌱': "¡Kajon! 🌱",
        'Repasar Isla 🔁': "Chä'känan 🔁",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡UTS'AK A T'AN!",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡KÄLÄN UTS'AK!",
        'Acariciar': "Päk'tän",
        'Snack Saludable': "Waj uts",
        'Jugar Pelota': "K'uxu pelota",
        'Necesidad': "K'änä",
        'Deseo': "K'uxbän",
        'Ahorro': "K'ubän ta'k'in",
        'Monedas': "Ta'k'in",
        // Mundos y títulos de islas (Mundo 1 a 5)
        'El Archipiélago Original': "Kajib Lumk'inal",
        'Isla del Comercio': "Petén tuba Chonib",
        'Ciudad del Ahorro': "Kaj tuba K'ubän Ta'k'in",
        'Puerto de las Oportunidades': "Kajib tuba Pätanob",
        'Metrópolis Financiera': "Nuk Kaj tuba Ta'k'in",
        '¿Necesidad o Deseo?': "¿K'änä o K'uxbän?",
        'Mi Presupuesto': "Kä T'ox Ta'k'in",
        'Decidir con Calma': "Kälän Uts'ak",
        'Monedas en Acción': "Ta'k'in ta Pätan",
        'Ahorrar para una Meta': "K'ubän Ta'k'in tuba Meta",
        'Comparar Precios': "Kälän T'ox",
        'Plan de 30 Días': "Pätan tuba 30 K'in",
        'Compras Inteligentes': "Män Uts'ak",
        'Elegir lo Mejor': "Yäyä Uts'ak",
        'Memoria del Ahorro': "Näts'än K'ubän Ta'k'in",
        'Resumen Maestro': "Nuk Pätan",
        'Gran Mercado': "Nuk K'iwik",
        'Plaza de los Comerciantes': "K'iwik tuba Ajchonob",
        'Tienda de los Inventos': "Chonib tuba Yäyä",
        'Puerto Mercantil': "Kajib Chonib",
        'Calle de las Ofertas': "Bi tuba Ofertas",
        'Centro de Intercambio': "Nuk K'exib",
        'Banco de las Metas': "Najte' Ta'k'in",
        'Plaza del Ahorro': "K'iwik tuba K'ubän",
        'Torre del Presupuesto': "Nuk Najte' T'ox",
        'Casa de las Alcancías': "Najte' Alcancías",
        'Parque de los Sueños': "K'iwik tuba Wayäl",
        'Centro de Planificación': "Nuk Pätan T'ox",
        // Opciones frecuentes en minijuegos y pantallas
        '🎁 Es un Deseo': "🎁 K'uxbän (Deseo)",
        '🍎 Es una Necesidad': "🍎 K'änä (Necesidad)",
        '¡Comenzar Desafío! 🚀': "¡Kajon ta Pätan! 🚀",
        'Todas': "Tupet",
        'Mascotas': "Alak'ob",
        'Personajes': "Ajk'uxuob",
        'Accesorios': "Päk'ob",
        'Decoraciones': "Uts'akob",
        'Diarias': "Tuba K'in",
        'Semanales': "Tuba Semana",
        'Especiales': "Nukob",
        'Eventos': "K'inob",
        '🏦 Mi Plaza Personal': "🏦 Kä K'iwik",
        '🏛️ Mi Plaza Personal': "🏛️ Kä K'iwik",
        '🐾 Cuartel Interactivo de Mascotas Compañeras': "🐾 Najte' tuba Kälak'ob",
        '📚 Diccionario del Joven Financiero': "📚 T'anob tuba Ta'k'in",
        '🎶 Ambiente Musical': "🎶 Sonob",
        '🃏 Álbum de Cartas Financieras': "🃏 Käjunob tuba Ta'k'in",
        '🌍 Mapa de los 5 Mundos': "🌍 Mapa tuba 5 Lumk'inal",
        '🎒 Mi Inventario y Mi Plaza': "🎒 Kä K'ubän & Kä K'iwik",
        '🎯 Misiones y Eventos Especiales': "🎯 Pätanob & K'inob",
        '🕹️ Sala de Minijuegos, Ruleta & Duelo 1 vs 1': "🕹️ Najte' K'uxu, Ruleta & 1 vs 1",
        'Duelo Financiero 1 vs 1': "K'uxu 1 vs 1",
        'Torre del Tesoro': "Nuk Najte' Ta'k'in",
        'Pesca del Tesoro Marino': "Chuk Ta'k'in ta Ja'",
        'Ruleta de la Fortuna': "Ruleta tuba Pigcoin"
      },
      words: [
        [/\bMundo (\d)/gi, "Lumk'inal $1"],
        [/\bIsla (\d+)/gi, "Petén $1"],
        [/\bEtapa (\d+)/gi, "Pätan $1"],
        [/\bSubnivel (\d)/gi, "Pätan $1"],
        [/\bmonedas\b/gi, "ta'k'in"],
        [/\bMonedas\b/g, "Ta'k'in"],
        [/\bdinero\b/gi, "ta'k'in"],
        [/\bDinero\b/g, "Ta'k'in"],
        [/\bRacha\b/g, "Ts'ak"],
        [/\bMejor\b/g, "Uts"],
        [/\bTienda\b/g, "Chonib"],
        [/\bMercado\b/g, "K'iwik"],
        [/\bAhorro\b/g, "K'ubän ta'k'in"],
        [/\bAhorrar\b/g, "K'ubän ta'k'in"],
        [/\bPresupuesto\b/g, "T'ox ta'k'in"],
        [/\bNecesidad\b/g, "K'änä"],
        [/\bDeseo\b/g, "K'uxbän"],
        [/\bComprar\b/g, "Män"],
        [/\bVender\b/g, "Chon"],
        [/\bGanancia\b/g, "Uts'ak ta'k'in"],
        [/\bMascota\b/g, "Alak'"],
        [/\bCartas\b/g, "Junob"],
        [/\bAgua\b/g, "Ja'"],
        [/\bComida\b/g, "Waj"],
        [/\bAlimento\b/g, "Waj"],
        [/\bCasa\b/g, "Najte'"],
        [/\bEscuela\b/g, "Najte' Känan"],
        [/\bAmigo\b/g, "Käpi'"],
        [/\bCancelar\b/g, "Mä'"],
        [/\bCerrar\b/g, "Mäke'"],
        [/\bPerfil (\d)/gi, "Ajk'uxu $1"]
      ]
    },

    chol: {
      exact: {
        'AVENTURA FINANCIERA': "XÄMBAL TYI TYAK'IN (AVENTURA FINANCIERA)",
        'Aventura Financiera': "Xämbal tyi Tyak'in",
        '¡Comenzar la Aventura!': "¡Kajel tyi Xämbal!",
        'Continuar Partida': "Yajlel tyi Xämbal",
        '¡Hola!': "¡Kuxuläch!",
        '¡Hola! Soy Pigcoin': "¡Kuxuläch! Joñon Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Ts'ijbun a k'aba' cha'añ a kajel:",
        'Siguiente paso ➔': "Yambä xämbal ➔",
        'Volver al inicio': "Sujtyel tyi kajibäl",
        '¡Entrar al Mapa! 🗺️': "¡Ochel tyi Mapa! 🗺️",
        '☰ Menú': "☰ Yajk'ib",
        'Aventurero:': "Ajxämbal:",
        'Novato Financiero': "Kajel ajtyak'in",
        'Mapa Actual': "Mapa Wale",
        '5 Mundos': "5 Pañimil",
        'Misiones': "E'tyelob",
        'Presupuesto': "T'ox tyak'in",
        'Tienda': "Chonojibäl",
        'Mi Mascota': "Kälak'",
        'Inventario y Plaza': "K'ejtyak'in & K'iwik",
        'Mis Cartas': "Käjunob",
        'Sala de Minijuegos': "Otyoty Alas",
        'Perfil y Boleta': "Käbä & Boleta",
        'Vocabulario': "T'añob",
        'Cultura': "Kuxtyälel",
        'Música': "Son",
        'Descargar .ZIP': "Jubsan .ZIP",
        'Más': "Yambä (Más)",
        'EXPLORACIÓN Y AVENTURA': "XÄMBAL TYI PAÑIMIL",
        'MASCOTA, TIENDA Y ÁLBUM': "ALAK', CHONOJIBÄL & JUNOB",
        'ARCADE, PERFIL Y BIBLIOTECA': "ALAS, KÄBÄ & T'AÑOB",
        'Volver al mapa': "Sujtyel tyi Mapa",
        '🗺️ Volver al Mapa': "🗺️ Sujtyel tyi Mapa",
        '🗺️ Volver al Mapa Actual': "🗺️ Sujtyel tyi Mapa",
        'Modo Noche': "Ak'älel",
        'Modo Día': "K'iñil",
        '🌙 Tema oscuro': "🌙 Ak'älel",
        '☀️ Tema claro': "☀️ K'iñil",
        '🎵 Música ON': "🎵 Son ON",
        '🔇 Música OFF': "🔇 Son OFF",
        '🔔 Efectos ON': "🔔 Sonido ON",
        '🗣️ Voz ON': "🗣️ T'añ ON",
        'Reiniciar progreso': "Kajel yambä",
        'Selector de Jugador / Modo Escuela (4 Perfiles)': "Yajkan aj-alas / Otyoty Känjun (4 Perfiles)",
        'Descargar Sin Conexión (.ZIP)': "Jubsan Sin Internet (.ZIP)",
        'Exportar Progreso': "Lok'san Kä-e'tyel",
        'Importar Partida': "Ochesan Kä-e'tyel",
        '5 Mundos y Exámenes': "5 Pañimil",
        '11 Mascotas Vestibles': "11 Alak'ob",
        '20 Cartas Coleccionables': "20 Junob",
        'Diplomas y Boleta PDF': "Junob & Boleta",
        '🗂️ Misiones Diarias del Gremio': "🗂️ E'tyelob tyi K'in",
        '💬 Hablar con el Mentor': "💬 T'añ yik'oty Ajkäntyesaj",
        '⚡ ¡Disponible!': "⚡ ¡Uts'aty!",
        '🔒 Bloqueada': "🔒 Mäkäl",
        'Bloqueada': "Mäkäl",
        '¡Comenzar Nivel! 🌱': "¡Kajel! 🌱",
        'Repasar Isla 🔁': "Chä'känan 🔁",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡UTS'ATY A T'AÑ!",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡KÄLÄN UYÄN!",
        'Acariciar': "Mek'tyañ",
        'Snack Saludable': "Waj uts'aty",
        'Jugar Pelota': "Alas pelota",
        'Necesidad': "K'äñbäl",
        'Deseo': "Mulal",
        'Ahorro': "K'ej tyak'in",
        'Monedas': "Tyak'in",
        'El Archipiélago Original': "Kajibäl Pañimil",
        'Isla del Comercio': "Lum tyi Chonojibäl",
        'Ciudad del Ahorro': "Lum tyi K'ej Tyak'in",
        'Puerto de las Oportunidades': "Lum tyi E'tyelob",
        'Metrópolis Financiera': "Nuk Lum tyi Tyak'in",
        '¿Necesidad o Deseo?': "¿K'äñbäl o Mulal?",
        'Mi Presupuesto': "Kä T'ox Tyak'in",
        'Decidir con Calma': "Kälän Uts'aty",
        'Monedas en Acción': "Tyak'in tyi E'tyel",
        'Ahorrar para una Meta': "K'ej Tyak'in cha'añ Meta",
        'Comparar Precios': "Kälän Tyojol",
        'Plan de 30 Días': "E'tyel tyi 30 K'in",
        'Compras Inteligentes': "Mäñ Uts'aty",
        'Elegir lo Mejor': "Yajkan Uts'aty",
        'Memoria del Ahorro': "K'ejel tyi Käjol",
        'Resumen Maestro': "Nuk E'tyel",
        'Gran Mercado': "Nuk K'iwik",
        '🎁 Es un Deseo': "🎁 Mulal (Deseo)",
        '🍎 Es una Necesidad': "🍎 K'äñbäl (Necesidad)",
        '¡Comenzar Desafío! 🚀': "¡Kajel tyi E'tyel! 🚀",
        'Todas': "Pejtyelel",
        'Mascotas': "Alak'ob",
        'Personajes': "Aj-alasob",
        'Accesorios': "Päk'ob",
        'Decoraciones': "Uts'atyob",
        'Diarias': "Tyi K'in",
        'Semanales': "Tyi Semana",
        'Especiales': "Nukob",
        'Eventos': "K'iñijelob",
        '🐾 Cuartel Interactivo de Mascotas Compañeras': "🐾 Otyoty tyi Kälak'ob",
        '📚 Diccionario del Joven Financiero': "📚 T'añob tyi Tyak'in",
        '🎶 Ambiente Musical': "🎶 Sonob",
        '🃏 Álbum de Cartas Financieras': "🃏 Käjunob tyi Tyak'in",
        '🌍 Mapa de los 5 Mundos': "🌍 Mapa tyi 5 Pañimil",
        '🎒 Mi Inventario y Mi Plaza': "🎒 Kä K'ej & Kä K'iwik",
        '🎯 Misiones y Eventos Especiales': "🎯 E'tyelob & K'iñijelob",
        '🕹️ Sala de Minijuegos, Ruleta & Duelo 1 vs 1': "🕹️ Otyoty Alas, Ruleta & 1 vs 1",
        'Duelo Financiero 1 vs 1': "Alas 1 vs 1",
        'Torre del Tesoro': "Nuk Otyoty Tyak'in",
        'Pesca del Tesoro Marino': "Chuk Tyak'in tyi Ja'",
        'Ruleta de la Fortuna': "Ruleta tyi Pigcoin"
      },
      words: [
        [/\bMundo (\d)/gi, "Pañimil $1"],
        [/\bIsla (\d+)/gi, "Lum $1"],
        [/\bEtapa (\d+)/gi, "E'tyel $1"],
        [/\bSubnivel (\d)/gi, "E'tyel $1"],
        [/\bmonedas\b/gi, "tyak'in"],
        [/\bMonedas\b/g, "Tyak'in"],
        [/\bdinero\b/gi, "tyak'in"],
        [/\bDinero\b/g, "Tyak'in"],
        [/\bRacha\b/g, "Ts'äkel"],
        [/\bMejor\b/g, "Uts'aty"],
        [/\bTienda\b/g, "Chonojibäl"],
        [/\bMercado\b/g, "K'iwik"],
        [/\bAhorro\b/g, "K'ej tyak'in"],
        [/\bAhorrar\b/g, "K'ej tyak'in"],
        [/\bPresupuesto\b/g, "T'ox tyak'in"],
        [/\bNecesidad\b/g, "K'äñbäl"],
        [/\bDeseo\b/g, "Mulal"],
        [/\bComprar\b/g, "Mäñ"],
        [/\bVender\b/g, "Chon"],
        [/\bMascota\b/g, "Alak'"],
        [/\bCartas\b/g, "Junob"],
        [/\bAgua\b/g, "Ja'"],
        [/\bComida\b/g, "Waj"],
        [/\bCasa\b/g, "Otyoty"],
        [/\bEscuela\b/g, "Otyoty Känjun"],
        [/\bCancelar\b/g, "Ma'añ"],
        [/\bCerrar\b/g, "Mäkä"],
        [/\bPerfil (\d)/gi, "Aj-alas $1"]
      ]
    },

    tseltal: {
      exact: {
        'AVENTURA FINANCIERA': "BEEL TA TAK'IN (AVENTURA FINANCIERA)",
        'Aventura Financiera': "Beel ta Tak'in",
        '¡Comenzar la Aventura!': "¡Jachuk ta Beel!",
        'Continuar Partida': "Beel xan",
        '¡Hola!': "¡Binti awal!",
        '¡Hola! Soy Pigcoin': "¡Binti awal! Jo'on Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Ts'ibaya abiil yu'un ya xjach:",
        'Siguiente paso ➔': "Yantik beel ➔",
        'Volver al inicio': "Suhtel ta jachib",
        '¡Entrar al Mapa! 🗺️': "¡Ochel ta Mapa! 🗺️",
        '☰ Menú': "☰ Tsa'jib",
        'Aventurero:': "Jbeel:",
        'Novato Financiero': "Jachib jtak'in",
        'Mapa Actual': "Mapa Yo'tik",
        '5 Mundos': "5 Balumilal",
        'Misiones': "A'teliletik",
        'Presupuesto': "Pukel tak'in",
        'Tienda': "Chonbajibal",
        'Mi Mascota': "Kalak'",
        'Inventario y Plaza': "K'ejel & Ch'iwich",
        'Mis Cartas': "Jjunetik",
        'Sala de Minijuegos': "Na' Tajimal",
        'Perfil y Boleta': "Jbiil & Boleta",
        'Vocabulario': "K'opetik",
        'Cultura': "Kuxlejal",
        'Música': "Son",
        'Descargar .ZIP': "Yalesel .ZIP",
        'Más': "Yantik (Más)",
        'EXPLORACIÓN Y AVENTURA': "BEEL TA BALUMILAL",
        'MASCOTA, TIENDA Y ÁLBUM': "ALAK', CHONBAJIBAL & JUNETIK",
        'ARCADE, PERFIL Y BIBLIOTECA': "TAJIMAL, JBIIL & K'OPETIK",
        'Volver al mapa': "Suhtel ta Mapa",
        '🗺️ Volver al Mapa': "🗺️ Suhtel ta Mapa",
        '🗺️ Volver al Mapa Actual': "🗺️ Suhtel ta Mapa",
        'Modo Noche': "Ajk'ubal",
        'Modo Día': "K'aal",
        '🌙 Tema oscuro': "🌙 Ajk'ubal",
        '☀️ Tema claro': "☀️ K'aal",
        '🎵 Música ON': "🎵 Son ON",
        '🔇 Música OFF': "🔇 Son OFF",
        '🔔 Efectos ON': "🔔 Sonido ON",
        '🗣️ Voz ON': "🗣️ K'op ON",
        'Reiniciar progreso': "Jachuk yantik",
        'Selector de Jugador / Modo Escuela (4 Perfiles)': "Tsa'a jtajimal / Na' Nopjun (4 Perfiles)",
        'Descargar Sin Conexión (.ZIP)': "Yalesel Sin Internet (.ZIP)",
        'Exportar Progreso': "Lok'esel A'tel",
        'Importar Partida': "Ochesel A'tel",
        '5 Mundos y Exámenes': "5 Balumilal",
        '11 Mascotas Vestibles': "11 Alak'etik",
        '20 Cartas Coleccionables': "20 Junetik",
        'Diplomas y Boleta PDF': "Junetik & Boleta",
        '🗂️ Misiones Diarias del Gremio': "🗂️ A'teliletik ta K'aal",
        '💬 Hablar con el Mentor': "💬 K'op sok Jp'ijubteswanej",
        '⚡ ¡Disponible!': "⚡ ¡Lek!",
        '🔒 Bloqueada': "🔒 Makal",
        'Bloqueada': "Makal",
        '¡Comenzar Nivel! 🌱': "¡Jachuk! 🌱",
        'Repasar Isla 🔁': "Nop xan 🔁",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡LEK A K'OP!",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡ILAWIL XAN!",
        'Acariciar': "Mek'el",
        'Snack Saludable': "We'elil lek",
        'Jugar Pelota': "Tajimal pelota",
        'Necesidad': "K'anbil",
        'Deseo': "Mulanel",
        'Ahorro': "K'ejel tak'in",
        'Monedas': "Tak'in",
        'El Archipiélago Original': "Jachib Balumilal",
        'Isla del Comercio': "Lum yu'un Chonbajibal",
        'Ciudad del Ahorro': "Lum yu'un K'ejel Tak'in",
        'Puerto de las Oportunidades': "Lum yu'un A'teliletik",
        'Metrópolis Financiera': "Muk'ul Lum yu'un Tak'in",
        '¿Necesidad o Deseo?': "¿K'anbil o Mulanel?",
        'Mi Presupuesto': "Jpukel Tak'in",
        'Decidir con Calma': "Nopel ta Lek",
        'Monedas en Acción': "Tak'in ta A'tel",
        'Ahorrar para una Meta': "K'ejel Tak'in yu'un Meta",
        'Comparar Precios': "Ilel Stojol",
        'Plan de 30 Días': "A'tel ta 30 K'aal",
        'Compras Inteligentes': "Manel ta Lek",
        'Elegir lo Mejor': "Tsa'el te Lek",
        'Memoria del Ahorro': "Na'el K'ejel Tak'in",
        'Resumen Maestro': "Muk'ul A'tel",
        'Gran Mercado': "Muk'ul Ch'iwich",
        '🎁 Es un Deseo': "🎁 Mulanel (Deseo)",
        '🍎 Es una Necesidad': "🍎 K'anbil (Necesidad)",
        '¡Comenzar Desafío! 🚀': "¡Jachuk ta A'tel! 🚀",
        'Todas': "Spisil",
        'Mascotas': "Alak'etik",
        'Personajes': "Jtajimaletik",
        'Accesorios': "K'u'il",
        'Decoraciones': "Lekil Tlamantli",
        'Diarias': "Ta K'aal",
        'Semanales': "Ta Semana",
        'Especiales': "Muk'ul",
        'Eventos': "K'iniletik",
        '🐾 Cuartel Interactivo de Mascotas Compañeras': "🐾 Na' yu'un Kalak'etik",
        '📚 Diccionario del Joven Financiero': "📚 K'opetik yu'un Tak'in",
        '🎶 Ambiente Musical': "🎶 Sonetik",
        '🃏 Álbum de Cartas Financieras': "🃏 Jjunetik yu'un Tak'in",
        '🌍 Mapa de los 5 Mundos': "🌍 Mapa yu'un 5 Balumilal",
        '🎒 Mi Inventario y Mi Plaza': "🎒 K'ejel & Ch'iwich",
        '🎯 Misiones y Eventos Especiales': "🎯 A'teliletik & K'iniletik",
        '🕹️ Sala de Minijuegos, Ruleta & Duelo 1 vs 1': "🕹️ Na' Tajimal, Ruleta & 1 vs 1"
      },
      words: [
        [/\bMundo (\d)/gi, "Balumilal $1"],
        [/\bIsla (\d+)/gi, "Lum $1"],
        [/\bEtapa (\d+)/gi, "A'tel $1"],
        [/\bSubnivel (\d)/gi, "A'tel $1"],
        [/\bmonedas\b/gi, "tak'in"],
        [/\bMonedas\b/g, "Tak'in"],
        [/\bdinero\b/gi, "tak'in"],
        [/\bDinero\b/g, "Tak'in"],
        [/\bRacha\b/g, "Ts'akal"],
        [/\bMejor\b/g, "Lek"],
        [/\bTienda\b/g, "Chonbajibal"],
        [/\bMercado\b/g, "Ch'iwich"],
        [/\bAhorro\b/g, "K'ejel tak'in"],
        [/\bAhorrar\b/g, "K'ejel tak'in"],
        [/\bPresupuesto\b/g, "Pukel tak'in"],
        [/\bNecesidad\b/g, "K'anbil"],
        [/\bDeseo\b/g, "Mulanel"],
        [/\bComprar\b/g, "Manel"],
        [/\bVender\b/g, "Chonel"],
        [/\bMascota\b/g, "Alak'"],
        [/\bCartas\b/g, "Junetik"],
        [/\bAgua\b/g, "Ja'"],
        [/\bComida\b/g, "We'elil"],
        [/\bCasa\b/g, "Na"],
        [/\bEscuela\b/g, "Na' Nopjun"],
        [/\bCancelar\b/g, "Ma'yuk"],
        [/\bCerrar\b/g, "Maka"],
        [/\bPerfil (\d)/gi, "Jtajimal $1"]
      ]
    },

    tsotsil: {
      exact: {
        'AVENTURA FINANCIERA': "XANAVEL TA TAK'IN (AVENTURA FINANCIERA)",
        'Aventura Financiera': "Xanavel ta Tak'in",
        '¡Comenzar la Aventura!': "¡Likuk ta Xanavel!",
        'Continuar Partida': "Xanavuk to",
        '¡Hola!': "¡K'usi xachi!",
        '¡Hola! Soy Pigcoin': "¡K'usi xachi! Vo'on Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Ts'ibao abi yu'un chlik:",
        'Siguiente paso ➔': "Yan xanavel ➔",
        'Volver al inicio': "Sutuk ta slikel",
        '¡Entrar al Mapa! 🗺️': "¡Ochan ta Mapa! 🗺️",
        '☰ Menú': "☰ T'ujob",
        'Aventurero:': "Jxanavel:",
        'Novato Financiero': "Likem jtak'in",
        'Mapa Actual': "Mapa Tavi",
        '5 Mundos': "5 Balamil",
        'Misiones': "Abteletik",
        'Presupuesto': "Ch'akel tak'in",
        'Tienda': "Chonolajebal",
        'Mi Mascota': "Kts'unub",
        'Inventario y Plaza': "K'ejel & Ch'ivit",
        'Mis Cartas': "Jvunetik",
        'Sala de Minijuegos': "Na Tajimol",
        'Perfil y Boleta': "Jbi & Boleta",
        'Vocabulario': "K'opetik",
        'Cultura': "Kuxlejal",
        'Música': "Son",
        'Descargar .ZIP': "Yalesel .ZIP",
        'Más': "Yan (Más)",
        'EXPLORACIÓN Y AVENTURA': "XANAVEL TA BALAMIL",
        'MASCOTA, TIENDA Y ÁLBUM': "TS'UNUB, CHONOLAJEBAL & VUNETIK",
        'ARCADE, PERFIL Y BIBLIOTECA': "TAJIMOL, JBI & K'OPETIK",
        'Volver al mapa': "Sutuk ta Mapa",
        '🗺️ Volver al Mapa': "🗺️ Sutuk ta Mapa",
        '🗺️ Volver al Mapa Actual': "🗺️ Sutuk ta Mapa",
        'Modo Noche': "Ak'obal",
        'Modo Día': "K'ak'al",
        '🌙 Tema oscuro': "🌙 Ak'obal",
        '☀️ Tema claro': "☀️ K'ak'al",
        '🎵 Música ON': "🎵 Son ON",
        '🔇 Música OFF': "🔇 Son OFF",
        '🔔 Efectos ON': "🔔 Sonido ON",
        '🗣️ Voz ON': "🗣️ K'op ON",
        'Reiniciar progreso': "Likuk yan velta",
        'Selector de Jugador / Modo Escuela (4 Perfiles)': "T'ujo jtajimol / Chanobvun (4 Perfiles)",
        'Descargar Sin Conexión (.ZIP)': "Yalesel Sin Internet (.ZIP)",
        'Exportar Progreso': "Lok'esel Abtel",
        'Importar Partida': "Ochesel Abtel",
        '5 Mundos y Exámenes': "5 Balamil",
        '11 Mascotas Vestibles': "11 Ts'unubetik",
        '20 Cartas Coleccionables': "20 Vunetik",
        'Diplomas y Boleta PDF': "Vunetik & Boleta",
        '🗂️ Misiones Diarias del Gremio': "🗂️ Abteletik ta K'ak'al",
        '💬 Hablar con el Mentor': "💬 K'opojel xchi'uk Jchanubtasvanej",
        '⚡ ¡Disponible!': "⚡ ¡Lek!",
        '🔒 Bloqueada': "🔒 Makal",
        'Bloqueada': "Makal",
        '¡Comenzar Nivel! 🌱': "¡Likuk! 🌱",
        'Repasar Isla 🔁': "Chano yan 🔁",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡LEK A K'OP!",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡K'ELO YAN VELTA!",
        'Acariciar': "Mek'el",
        'Snack Saludable': "Ve'elil lek",
        'Jugar Pelota': "Tajimol pelota",
        'Necesidad': "K'anbil",
        'Deseo': "K'upinel",
        'Ahorro': "K'ejel tak'in",
        'Monedas': "Tak'in",
        'El Archipiélago Original': "Slikel Balamil",
        'Isla del Comercio': "Lum yu'un Chonolajebal",
        'Ciudad del Ahorro': "Lum yu'un K'ejel Tak'in",
        'Puerto de las Oportunidades': "Lum yu'un Abteletik",
        'Metrópolis Financiera': "Muk'ta Lum yu'un Tak'in",
        '¿Necesidad o Deseo?': "¿K'anbil o K'upinel?",
        'Mi Presupuesto': "Jch'akel Tak'in",
        'Decidir con Calma': "Nopel ta Lek",
        'Monedas en Acción': "Tak'in ta Abtel",
        'Ahorrar para una Meta': "K'ejel Tak'in yu'un Meta",
        'Comparar Precios': "K'elel Stojol",
        'Plan de 30 Días': "Abtel ta 30 K'ak'al",
        'Compras Inteligentes': "Manel ta Lek",
        'Elegir lo Mejor': "T'ujel te Lek",
        'Memoria del Ahorro': "Na'el K'ejel Tak'in",
        'Resumen Maestro': "Muk'ta Abtel",
        'Gran Mercado': "Muk'ta Ch'ivit",
        '🎁 Es un Deseo': "🎁 K'upinel (Deseo)",
        '🍎 Es una Necesidad': "🍎 K'anbil (Necesidad)",
        '¡Comenzar Desafío! 🚀': "¡Likuk ta Abtel! 🚀",
        'Todas': "Skotol",
        'Mascotas': "Ts'unubetik",
        'Personajes': "Jtajimoletik",
        'Accesorios': "K'u'il",
        'Decoraciones': "Lekil K'usitik",
        'Diarias': "Ta K'ak'al",
        'Semanales': "Ta Semana",
        'Especiales': "Muk'ta",
        'Eventos': "K'inetik",
        '🐾 Cuartel Interactivo de Mascotas Compañeras': "🐾 Na yu'un Kts'unubetik",
        '📚 Diccionario del Joven Financiero': "📚 K'opetik yu'un Tak'in",
        '🎶 Ambiente Musical': "🎶 Sonetik",
        '🃏 Álbum de Cartas Financieras': "🃏 Jvunetik yu'un Tak'in",
        '🌍 Mapa de los 5 Mundos': "🌍 Mapa yu'un 5 Balamil",
        '🎒 Mi Inventario y Mi Plaza': "🎒 K'ejel & Ch'ivit",
        '🎯 Misiones y Eventos Especiales': "🎯 Abteletik & K'inetik",
        '🕹️ Sala de Minijuegos, Ruleta & Duelo 1 vs 1': "🕹️ Na Tajimol, Ruleta & 1 vs 1"
      },
      words: [
        [/\bMundo (\d)/gi, "Balamil $1"],
        [/\bIsla (\d+)/gi, "Lum $1"],
        [/\bEtapa (\d+)/gi, "Abtel $1"],
        [/\bSubnivel (\d)/gi, "Abtel $1"],
        [/\bmonedas\b/gi, "tak'in"],
        [/\bMonedas\b/g, "Tak'in"],
        [/\bdinero\b/gi, "tak'in"],
        [/\bDinero\b/g, "Tak'in"],
        [/\bRacha\b/g, "Ts'akal"],
        [/\bMejor\b/g, "Lek"],
        [/\bTienda\b/g, "Chonolajebal"],
        [/\bMercado\b/g, "Ch'ivit"],
        [/\bAhorro\b/g, "K'ejel tak'in"],
        [/\bAhorrar\b/g, "K'ejel tak'in"],
        [/\bPresupuesto\b/g, "Ch'akel tak'in"],
        [/\bNecesidad\b/g, "K'anbil"],
        [/\bDeseo\b/g, "K'upinel"],
        [/\bComprar\b/g, "Manel"],
        [/\bVender\b/g, "Chonel"],
        [/\bMascota\b/g, "Ts'unub"],
        [/\bCartas\b/g, "Vunetik"],
        [/\bAgua\b/g, "Vo'"],
        [/\bComida\b/g, "Ve'elil"],
        [/\bCasa\b/g, "Na"],
        [/\bEscuela\b/g, "Chanobvun"],
        [/\bCancelar\b/g, "Mu'yuk"],
        [/\bCerrar\b/g, "Mako"],
        [/\bPerfil (\d)/gi, "Jtajimol $1"]
      ]
    },

    zoque: {
      exact: {
        'AVENTURA FINANCIERA': "TUMIN KUYUJ (AVENTURA FINANCIERA)",
        'Aventura Financiera': "Tumin Kuyuj",
        '¡Comenzar la Aventura!': "¡Kajpa Tumin Kuyuj!",
        'Continuar Partida': "Witpa Tumin Kuyuj",
        '¡Hola!': "¡Wüjü!",
        '¡Hola! Soy Pigcoin': "¡Wüjü! Üjts Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Jayü mi ney kä kajpa:",
        'Siguiente paso ➔': "Tuka witpa ➔",
        'Volver al inicio': "Witu kajkuy",
        '¡Entrar al Mapa! 🗺️': "¡Täkä Mapa! 🗺️",
        '☰ Menú': "☰ Tsa'kuy",
        'Aventurero:': "Witpabä:",
        'Novato Financiero': "Kajpabä tumin",
        'Mapa Actual': "Mapa Yäti",
        '5 Mundos': "5 Nasakobak",
        'Misiones': "Yoskuy",
        'Presupuesto': "Päk tumin",
        'Tienda': "Mä'kuy",
        'Mi Mascota': "Än koya",
        'Inventario y Plaza': "K'ej tumin & K'iwik",
        'Mis Cartas': "Än totoyaj",
        'Sala de Minijuegos': "Täk Müjsäykuy",
        'Perfil y Boleta': "Än ney & Boleta",
        'Vocabulario': "O'de",
        'Cultura': "Itkuy",
        'Música': "Son",
        'Descargar .ZIP': "Wänä .ZIP",
        'Más': "Tuka (Más)",
        'EXPLORACIÓN Y AVENTURA': "WITKUY NASAKOBAK",
        'MASCOTA, TIENDA Y ÁLBUM': "KOYA, MÄ'KUY & TOTOYAJ",
        'ARCADE, PERFIL Y BIBLIOTECA': "MÜJSÄYKUY, NEY & O'DE",
        'Volver al mapa': "Witu Mapa",
        '🗺️ Volver al Mapa': "🗺️ Witu Mapa",
        '🗺️ Volver al Mapa Actual': "🗺️ Witu Mapa",
        'Modo Noche': "Tsu'",
        'Modo Día': "Jama",
        '🌙 Tema oscuro': "🌙 Tsu'",
        '☀️ Tema claro': "☀️ Jama",
        '🎵 Música ON': "🎵 Son ON",
        '🔇 Música OFF': "🔇 Son OFF",
        '🔔 Efectos ON': "🔔 Sonido ON",
        '🗣️ Voz ON': "🗣️ O'de ON",
        'Reiniciar progreso': "Kajpa tuka",
        'Selector de Jugador / Modo Escuela (4 Perfiles)': "Tsa'ü müjsäypabä / Kuyuj Täk (4 Perfiles)",
        'Descargar Sin Conexión (.ZIP)': "Wänä Sin Internet (.ZIP)",
        'Exportar Progreso': "Putsü Yoskuy",
        'Importar Partida': "Täkä Yoskuy",
        '5 Mundos y Exámenes': "5 Nasakobak",
        '11 Mascotas Vestibles': "11 Koyaj",
        '20 Cartas Coleccionables': "20 Totoyaj",
        'Diplomas y Boleta PDF': "Totoyaj & Boleta",
        '🗂️ Misiones Diarias del Gremio': "🗂️ Yoskuy Jama",
        '💬 Hablar con el Mentor': "💬 Chamü Jäypabä",
        '⚡ ¡Disponible!': "⚡ ¡Wüjü!",
        '🔒 Bloqueada': "🔒 Angmakü",
        'Bloqueada': "Angmakü",
        '¡Comenzar Nivel! 🌱': "¡Kajpa! 🌱",
        'Repasar Isla 🔁': "Kuyuj tuka 🔁",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡WÜJÜ MI CHAMKUI!",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡ISÜ TUKA!",
        'Acariciar': "Sunjpa",
        'Snack Saludable': "Wikuy wüjü",
        'Jugar Pelota': "Müjsäy pelota",
        'Necesidad': "Yoskuy",
        'Deseo': "Sunpa",
        'Ahorro': "K'ej tumin",
        'Monedas': "Tumin",
        'El Archipiélago Original': "Kajkuy Nasakobak",
        'Isla del Comercio': "Nasa Mä'kuy",
        'Ciudad del Ahorro': "Kumkuy K'ej Tumin",
        'Puerto de las Oportunidades': "Kajkuy Yoskuy",
        'Metrópolis Financiera': "Mäj Kumkuy Tumin",
        '¿Necesidad o Deseo?': "¿Yoskuy o Sunpa?",
        'Mi Presupuesto': "Än Päk Tumin",
        'Decidir con Calma': "Maykuy Wüjü",
        'Monedas en Acción': "Tumin Yoskuy",
        'Ahorrar para una Meta': "K'ej Tumin Meta",
        'Comparar Precios': "Isü Päj",
        'Plan de 30 Días': "Yoskuy 30 Jama",
        'Compras Inteligentes': "Juy Wüjü",
        'Elegir lo Mejor': "Tsa'ü Wüjü",
        'Memoria del Ahorro': "Jamyä K'ej Tumin",
        'Resumen Maestro': "Mäj Yoskuy",
        'Gran Mercado': "Mäj Mä'kuy",
        '🎁 Es un Deseo': "🎁 Sunpa (Deseo)",
        '🍎 Es una Necesidad': "🍎 Yoskuy (Necesidad)",
        '¡Comenzar Desafío! 🚀': "¡Kajpa Yoskuy! 🚀",
        'Todas': "Mumu",
        'Mascotas': "Koyaj",
        'Personajes': "Müjsäypabä",
        'Accesorios': "Päk",
        'Decoraciones': "Wüjü Kuy",
        'Diarias': "Jama",
        'Semanales': "Semana",
        'Especiales': "Mäj",
        'Eventos': "Säng",
        '🐾 Cuartel Interactivo de Mascotas Compañeras': "🐾 Täk Än Koyaj",
        '📚 Diccionario del Joven Financiero': "📚 O'de Tumin",
        '🎶 Ambiente Musical': "🎶 Son",
        '🃏 Álbum de Cartas Financieras': "🃏 Än Totoyaj Tumin",
        '🌍 Mapa de los 5 Mundos': "🌍 Mapa 5 Nasakobak",
        '🎒 Mi Inventario y Mi Plaza': "🎒 K'ej & Mä'kuy",
        '🎯 Misiones y Eventos Especiales': "🎯 Yoskuy & Säng",
        '🕹️ Sala de Minijuegos, Ruleta & Duelo 1 vs 1': "🕹️ Täk Müjsäykuy, Ruleta & 1 vs 1"
      },
      words: [
        [/\bMundo (\d)/gi, "Nasakobak $1"],
        [/\bIsla (\d+)/gi, "Nasa $1"],
        [/\bEtapa (\d+)/gi, "Yoskuy $1"],
        [/\bSubnivel (\d)/gi, "Yoskuy $1"],
        [/\bmonedas\b/gi, "tumin"],
        [/\bMonedas\b/g, "Tumin"],
        [/\bdinero\b/gi, "tumin"],
        [/\bDinero\b/g, "Tumin"],
        [/\bTienda\b/g, "Mä'kuy"],
        [/\bMercado\b/g, "Mä'kuy"],
        [/\bAhorro\b/g, "K'ej tumin"],
        [/\bAhorrar\b/g, "K'ej tumin"],
        [/\bPresupuesto\b/g, "Päk tumin"],
        [/\bNecesidad\b/g, "Yoskuy"],
        [/\bDeseo\b/g, "Sunpa"],
        [/\bComprar\b/g, "Juy"],
        [/\bVender\b/g, "Mä'"],
        [/\bAgua\b/g, "Nü'"],
        [/\bComida\b/g, "Wikuy"],
        [/\bCasa\b/g, "Täk"],
        [/\bEscuela\b/g, "Kuyuj Täk"],
        [/\bCancelar\b/g, "Ja'n"],
        [/\bCerrar\b/g, "Angmak"],
        [/\bPerfil (\d)/gi, "Jugador $1"]
      ]
    },

    ayapaneco: {
      exact: {
        'AVENTURA FINANCIERA': "NUUMTE OOTE • AVENTURA FINANCIERA",
        'Aventura Financiera': "Nuumte Oote • Aventura Financiera",
        '¡Comenzar la Aventura!': "¡Kajpa! (Comenzar)",
        'Continuar Partida': "Continuar Partida",
        '¡Hola!': "¡Mäyä! (¡Hola!)",
        '¡Hola! Soy Pigcoin': "¡Mäyä! Äts Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Escribe tu nombre (Nuumte Oote / Español):",
        'Siguiente paso ➔': "Siguiente paso ➔",
        'Volver al inicio': "Volver al inicio",
        '☰ Menú': "☰ Menú",
        'Aventurero:': "Viajero:",
        'Mapa Actual': "Mapa",
        '5 Mundos': "5 Nas (Mundos)",
        'Misiones': "Misiones",
        'Presupuesto': "Presupuesto",
        'Tienda': "Tienda",
        'Mi Mascota': "Mi Mascota",
        'Inventario y Plaza': "Inventario y Plaza",
        'Mis Cartas': "Mis Cartas",
        'Sala de Minijuegos': "Sala de Minijuegos",
        'Perfil y Boleta': "Perfil y Boleta",
        'Vocabulario': "Oote (Vocabulario)",
        'Cultura': "Cultura",
        'Música': "Música",
        'Más': "Más (Idiomas)",
        'Modo Noche': "Tsu' (Noche)",
        'Modo Día': "Jama (Día)",
        '🌙 Tema oscuro': "🌙 Tsu' (Oscuro)",
        '☀️ Tema claro': "☀️ Jama (Claro)",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡WÜJÜ! (¡Correcto!)",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡Revisa tu decisión!",
        'Monedas': "Tumin (Monedas)"
      },
      words: [
        [/\bMundo (\d)/gi, "Nas / Mundo $1"],
        [/\bmonedas\b/gi, "tumin"],
        [/\bMonedas\b/g, "Tumin"]
      ]
    },

    nahuatl: {
      exact: {
        'AVENTURA FINANCIERA': "TOMIN NENEMILIZTLI (AVENTURA FINANCIERA)",
        'Aventura Financiera': "Tomin Nenemiliztli",
        '¡Comenzar la Aventura!': "¡Ma Tipehuacan!",
        'Continuar Partida': "Tonenemiliz",
        '¡Hola!': "¡Niltze!",
        '¡Hola! Soy Pigcoin': "¡Niltze! Nehuatl ni Pigcoin",
        'Escribe tu nombre o apodo para comenzar:': "Xiquihcuilo motoca ic tipehuaz:",
        'Siguiente paso ➔': "Occe tlachihualli ➔",
        'Volver al inicio': "Mocuepa pehualizpan",
        '¡Entrar al Mapa! 🗺️': "¡Xicalaqui Amoxpan! 🗺️",
        '☰ Menú': "☰ Tlapohualiztli",
        'Aventurero:': "Nenemini:",
        'Novato Financiero': "Yancuic Tominpixqui",
        'Mapa Actual': "Axcan Amoxtli",
        '5 Mundos': "5 Cemanahuac",
        'Misiones': "Tequitl",
        'Presupuesto': "Tomin Tlapohualiztli",
        'Tienda': "Tianquiztli",
        'Mi Mascota': "Noyolcatl",
        'Inventario y Plaza': "Tlapixcalli & Tianquiztli",
        'Mis Cartas': "Noamoxhuan",
        'Sala de Minijuegos': "Mahuiltilcalli",
        'Perfil y Boleta': "Notoca & Amoxtli",
        'Vocabulario': "Tlahtolli",
        'Cultura': "Toltecayotl",
        'Música': "Cuicatl",
        'Descargar .ZIP': "Temohuia .ZIP",
        'Más': "Ocachi (Más)",
        'EXPLORACIÓN Y AVENTURA': "NENEMILIZTLI CEMANAHUAC",
        'MASCOTA, TIENDA Y ÁLBUM': "YOLCATL, TIANQUIZTLI & AMOXTLI",
        'ARCADE, PERFIL Y BIBLIOTECA': "MAHUILTIA, TOCA & TLAHTOLLI",
        'Volver al mapa': "Mocuepa Amoxpan",
        '🗺️ Volver al Mapa': "🗺️ Mocuepa Amoxpan",
        '🗺️ Volver al Mapa Actual': "🗺️ Mocuepa Amoxpan",
        'Modo Noche': "Yohualli",
        'Modo Día': "Tonatiuh",
        '🌙 Tema oscuro': "🌙 Yohualli",
        '☀️ Tema claro': "☀️ Tonatiuh",
        '🎵 Música ON': "🎵 Cuicatl ON",
        '🔇 Música OFF': "🔇 Cuicatl OFF",
        '🔔 Efectos ON': "🔔 Caquiztli ON",
        '🗣️ Voz ON': "🗣️ Tlahtolli ON",
        'Reiniciar progreso': "Occepa pehua",
        'Selector de Jugador / Modo Escuela (4 Perfiles)': "Xicpehpena Mahuiltini / Calmécac (4 Perfiles)",
        'Descargar Sin Conexión (.ZIP)': "Temohuia Sin Internet (.ZIP)",
        'Exportar Progreso': "Quixtia Notequiuh",
        'Importar Partida': "Calaquia Notequiuh",
        '5 Mundos y Exámenes': "5 Cemanahuac",
        '11 Mascotas Vestibles': "11 Yolcatl",
        '20 Cartas Coleccionables': "20 Amoxtli",
        'Diplomas y Boleta PDF': "Amoxtli & Boleta",
        '🗂️ Misiones Diarias del Gremio': "🗂️ Tequitl Cemonahuac",
        '💬 Hablar con el Mentor': "💬 Tlahtoa ica Temachtiani",
        '⚡ ¡Disponible!': "⚡ ¡Cualli!",
        '🔒 Bloqueada': "🔒 Tzactoc",
        'Bloqueada': "Tzactoc",
        '¡Comenzar Nivel! 🌱': "¡Ma Tipehuacan! 🌱",
        'Repasar Isla 🔁': "Occepa momachtia 🔁",
        '✅ ¡RESPUESTA CORRECTA!': "✅ ¡CUALLI MOTLAHTOL!",
        '❌ ¡REVISA TU DECISIÓN!': "❌ ¡XICTTA OCCEPA!",
        'Acariciar': "Tlazohcamati",
        'Snack Saludable': "Cualli Tlacualli",
        'Jugar Pelota': "Mahuiltia Olli",
        'Necesidad': "Monequi",
        'Deseo': "Elahuiliztli",
        'Ahorro': "Tominpixquiliztli",
        'Monedas': "Tomin",
        'El Archipiélago Original': "Achtopa Tlalhuactli",
        'Isla del Comercio': "Tianquiztli Tlalhuactli",
        'Ciudad del Ahorro': "Altepetl Tominpixquiliztli",
        'Puerto de las Oportunidades': "Acalco Tequitl",
        'Metrópolis Financiera': "Huey Altepetl Tomin",
        '¿Necesidad o Deseo?': "¿Monequi nozo Elahuiliztli?",
        'Mi Presupuesto': "Notomin Tlapohualiztli",
        'Decidir con Calma': "Nemilia ica Yolic",
        'Monedas en Acción': "Tomin ipan Tequitl",
        'Ahorrar para una Meta': "Tominpixqui ic Ce Tequitl",
        'Comparar Precios': "Tlapohua Patiyotl",
        'Plan de 30 Días': "Tequitl ic 30 Tonalli",
        'Compras Inteligentes': "Cualli Cohualiztli",
        'Elegir lo Mejor': "Pehpena in Cualli",
        'Memoria del Ahorro': "Ilnamiquiliztli Tomin",
        'Resumen Maestro': "Huey Tequitl",
        'Gran Mercado': "Huey Tianquiztli",
        '🎁 Es un Deseo': "🎁 Elahuiliztli (Deseo)",
        '🍎 Es una Necesidad': "🍎 Monequi (Necesidad)",
        '¡Comenzar Desafío! 🚀': "¡Ma Tipehuacan! 🚀",
        'Todas': "Mochintin",
        'Mascotas': "Yolcah",
        'Personajes': "Mahuiltinimeh",
        'Accesorios': "Tlatquitl",
        'Decoraciones': "Cualli Tlamantli",
        'Diarias': "Momoztla",
        'Semanales': "Chicome Tonalli",
        'Especiales': "Huey",
        'Eventos': "Ilhuitl",
        '🐾 Cuartel Interactivo de Mascotas Compañeras': "🐾 Inchan Noyolcahuan",
        '📚 Diccionario del Joven Financiero': "📚 Tlahtolamoxtli Tomin",
        '🎶 Ambiente Musical': "🎶 Cuicatl",
        '🃏 Álbum de Cartas Financieras': "🃏 Noamoxhuan Tomin",
        '🌍 Mapa de los 5 Mundos': "🌍 Amoxtli ic 5 Cemanahuac",
        '🎒 Mi Inventario y Mi Plaza': "🎒 Tlapixcalli & Tianquiztli",
        '🎯 Misiones y Eventos Especiales': "🎯 Tequitl & Ilhuitl",
        '🕹️ Sala de Minijuegos, Ruleta & Duelo 1 vs 1': "🕹️ Mahuiltilcalli, Ruleta & 1 vs 1",
        'Duelo Financiero 1 vs 1': "Mahuiltia 1 vs 1",
        'Torre del Tesoro': "Huey Calli Tomin",
        'Pesca del Tesoro Marino': "Amatlacui ipan Atl",
        'Ruleta de la Fortuna': "Ruleta ic Pigcoin"
      },
      words: [
        [/\bMundo (\d)/gi, "Cemanahuac $1"],
        [/\bIsla (\d+)/gi, "Tlalhuactli $1"],
        [/\bEtapa (\d+)/gi, "Tequitl $1"],
        [/\bSubnivel (\d)/gi, "Tequitl $1"],
        [/\bmonedas\b/gi, "tomin"],
        [/\bMonedas\b/g, "Tomin"],
        [/\bdinero\b/gi, "tomin"],
        [/\bDinero\b/g, "Tomin"],
        [/\bRacha\b/g, "Tequitl"],
        [/\bMejor\b/g, "Cualli"],
        [/\bTienda\b/g, "Tianquiztli"],
        [/\bMercado\b/g, "Tianquiztli"],
        [/\bAhorro\b/g, "Tominpixquiliztli"],
        [/\bAhorrar\b/g, "Tominpixqui"],
        [/\bPresupuesto\b/g, "Tomin Tlapohualiztli"],
        [/\bNecesidad\b/g, "Monequi"],
        [/\bDeseo\b/g, "Elahuiliztli"],
        [/\bComprar\b/g, "Cohua"],
        [/\bVender\b/g, "Namaca"],
        [/\bPrecio\b/g, "Patiyotl"],
        [/\bMascota\b/g, "Yolcatl"],
        [/\bCartas\b/g, "Amoxtli"],
        [/\bAgua\b/g, "Atl"],
        [/\bComida\b/g, "Tlacualli"],
        [/\bCasa\b/g, "Calli"],
        [/\bEscuela\b/g, "Calmécac"],
        [/\bAmigo\b/g, "Icniuhtli"],
        [/\bCancelar\b/g, "Ahmo"],
        [/\bCerrar\b/g, "Tzacua"],
        [/\bPerfil (\d)/gi, "Mahuiltini $1"]
      ]
    }
  };

  let currentLang = 'es';
  let observer = null;
  let isApplying = false;

  function getSavedLang() {
    try {
      const fromState = window.AF?.gameState?.settings?.language;
      if (fromState && LANGUAGES[fromState]) return fromState;
      const fromLs = localStorage.getItem('af_language');
      if (fromLs && LANGUAGES[fromLs]) return fromLs;
    } catch (e) {}
    return 'es';
  }

  function translateText(origText, langCode) {
    if (!origText || langCode === 'es') return origText;
    const dict = DICTIONARIES[langCode];
    if (!dict) return origText;

    const trimmed = origText.trim();
    if (!trimmed) return origText;

    // 1. Coincidencia exacta
    if (dict.exact && dict.exact[trimmed]) {
      return origText.replace(trimmed, dict.exact[trimmed]);
    }

    // 2. Patrones dinámicos con números, mundos, niveles, pisos o variables
    let out = origText;
    if (Array.isArray(dict.patterns)) {
      for (const [regex, repl] of dict.patterns) {
        if (regex.test(trimmed)) {
          const replaced = typeof repl === 'function'
            ? trimmed.replace(regex, (...args) => repl(...args))
            : trimmed.replace(regex, repl);
          // Traducir también posibles subtítulos internos (ej. nombres de mundos)
          let polished = replaced;
          if (Array.isArray(dict.words)) {
            for (const [wRx, wRepl] of dict.words) {
              polished = polished.replace(wRx, wRepl);
            }
          }
          return origText.replace(trimmed, polished);
        }
      }
    }

    // 3. Sustitución inteligente de frases y términos clave sin romper números ni estructura
    if (Array.isArray(dict.words)) {
      for (const [regex, replacement] of dict.words) {
        out = out.replace(regex, replacement);
      }
    }
    return out;
  }

  function getSpeechLang() {
    const info = LANGUAGES[currentLang] || LANGUAGES.es;
    return info.speechLang || 'es-ES';
  }

  function walkAndTranslate(rootEl, langCode) {
    if (!rootEl) return;
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') {
          return NodeFilter.FILTER_REJECT;
        }
        // No alterar el modal selector de idiomas para que los nombres de lenguas siempre sean claros
        if (parent.closest('#language-more-modal')) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    for (const textNode of nodes) {
      if (textNode._afOrigText === undefined) {
        textNode._afOrigText = textNode.nodeValue;
      }
      const orig = textNode._afOrigText;
      const nextVal = langCode === 'es' ? orig : translateText(orig, langCode);
      if (textNode.nodeValue !== nextVal) {
        textNode.nodeValue = nextVal;
      }
    }

    // Traducir también placeholders en inputs
    rootEl.querySelectorAll('input[placeholder]').forEach(inp => {
      if (inp.closest('#language-more-modal')) return;
      if (inp._afOrigPh === undefined) inp._afOrigPh = inp.getAttribute('placeholder') || '';
      const nextPh = langCode === 'es' ? inp._afOrigPh : translateText(inp._afOrigPh, langCode);
      if (inp.getAttribute('placeholder') !== nextPh) inp.setAttribute('placeholder', nextPh);
    });
  }

  function updateLanguageBadgeUI() {
    const info = LANGUAGES[currentLang] || LANGUAGES.es;
    const badgeEl = document.getElementById('more-lang-active-badge');
    if (badgeEl) {
      badgeEl.innerText = info.badge;
      badgeEl.style.background = info.color;
    }
    const homeChip = document.getElementById('home-lang-chip-label');
    if (homeChip) {
      const prefix = currentLang === 'en' ? 'Language' : currentLang === 'fr' ? 'Langue' : 'Idioma';
      homeChip.innerText = `${prefix}: ${info.nativeName}`;
    }
    if (document.documentElement) {
      document.documentElement.lang = (currentLang === 'en' || currentLang === 'fr' || currentLang === 'pt') ? currentLang : 'es';
    }
  }

  function setLanguage(langCode, announce = true) {
    if (!LANGUAGES[langCode]) langCode = 'es';
    currentLang = langCode;

    try {
      localStorage.setItem('af_language', langCode);
      if (window.AF?.gameState?.settings) {
        window.AF.gameState.settings.language = langCode;
        if (window.AF.saveSystem?.saveState) window.AF.saveSystem.saveState();
      }
    } catch (e) {}

    isApplying = true;
    try {
      walkAndTranslate(document.body, currentLang);
      updateLanguageBadgeUI();
    } finally {
      setTimeout(() => { isApplying = false; }, 60);
    }

    if (announce) {
      const info = LANGUAGES[langCode];
      showLanguageToast(info);
    }
  }

  function showLanguageToast(info) {
    document.querySelectorAll('#af-lang-toast').forEach(el => el.remove());
    const toast = document.createElement('div');
    toast.id = 'af-lang-toast';
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      background: linear-gradient(135deg, ${info.color}, #0f172a);
      color: #ffffff;
      border: 2px solid rgba(255,255,255,0.45);
      border-radius: 18px;
      padding: 12px 22px;
      box-shadow: 0 12px 30px rgba(0,0,0,0.32);
      font-family: var(--font-game);
      font-size: 0.95rem;
      font-weight: 800;
      text-align: center;
      max-width: 90vw;
      animation: popIn 0.25s ease-out;
    `;
    const label = info.code === 'en' ? 'Language updated:' : info.code === 'fr' ? 'Langue mise à jour :' : info.code === 'pt' ? 'Idioma atualizado:' : 'Idioma actualizado:';
    toast.innerHTML = `🌍 ${label} <span style="color:#fef08a;">${info.name}</span>`;
    document.body.appendChild(toast);
    if (window.AF.audio?.playTone) window.AF.audio.playTone(660, 80);
    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 320);
    }, 2600);
  }

  function openMoreMenuModal() {
    document.querySelectorAll('#language-more-modal').forEach(el => el.remove());

    const modal = document.createElement('div');
    modal.id = 'language-more-modal';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-dialog-box" style="max-width:640px;text-align:left;max-height:88vh;overflow-y:auto;">
        <button class="modal-close-btn" type="button" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        <div style="text-align:center;margin-bottom:14px;">
          <div style="width:52px;height:52px;margin:0 auto 8px;border-radius:16px;background:linear-gradient(135deg,#0ea5e9,#0284c7);color:#fff;display:flex;align-items:center;justify-content:center;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <h3 style="font-family:var(--font-game);font-size:1.5rem;color:var(--navy-dark);margin:0;">
            🌍 Idiomas Internacionales & Lenguas Originarias
          </h3>
          <p style="font-size:0.88rem;color:var(--text-muted);margin:6px 0 0;">
            Elige Español, English, Français, Português o cualquiera de las 7 lenguas originarias de México (100% sin internet + narración de voz multilingüe).
          </p>
        </div>

        <div style="font-family:var(--font-game);font-size:0.78rem;font-weight:900;color:#0284c7;letter-spacing:0.06em;margin:4px 0 8px;">
          🌍 IDIOMAS INTERNACIONALES
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:10px;margin-bottom:16px;">
          ${Object.values(LANGUAGES).filter(l => l.group === 'international').map(lang => {
            const isAct = currentLang === lang.code;
            return `
              <button type="button"
                      onclick="window.AF.i18n.setLanguage('${lang.code}'); this.closest('.modal-backdrop').remove();"
                      style="display:flex;align-items:center;gap:10px;text-align:left;padding:11px 12px;border-radius:16px;border:2.5px solid ${isAct ? lang.color : 'var(--border-subtle)'};background:${isAct ? lang.color + '18' : 'var(--surface-subtle)'};cursor:pointer;transition:transform 0.15s;">
                <span style="min-width:40px;height:40px;border-radius:12px;background:${lang.color};color:#fff;font-family:var(--font-game);font-size:0.86rem;font-weight:900;display:flex;align-items:center;justify-content:center;">
                  ${lang.badge}
                </span>
                <div style="flex:1;">
                  <strong style="display:block;font-family:var(--font-game);font-size:0.92rem;color:var(--text-main);">
                    ${lang.nativeName} ${isAct ? '✓' : ''}
                  </strong>
                  <small style="display:block;font-size:0.72rem;color:var(--text-muted);">${lang.region}</small>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <div style="font-family:var(--font-game);font-size:0.78rem;font-weight:900;color:#15803d;letter-spacing:0.06em;margin:4px 0 8px;">
          🌿 LENGUAS ORIGINARIAS DE MÉXICO (INCLUSIÓN CULTURAL)
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(245px, 1fr));gap:10px;margin-bottom:14px;">
          ${Object.values(LANGUAGES).filter(l => l.group !== 'international').map(lang => {
            const isAct = currentLang === lang.code;
            return `
              <button type="button"
                      onclick="window.AF.i18n.setLanguage('${lang.code}'); this.closest('.modal-backdrop').remove();"
                      style="display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border-radius:16px;border:2.5px solid ${isAct ? lang.color : 'var(--border-subtle)'};background:${isAct ? lang.color + '16' : 'var(--surface-subtle)'};cursor:pointer;transition:transform 0.15s;">
                <span style="min-width:44px;height:44px;border-radius:12px;background:${lang.color};color:#fff;font-family:var(--font-game);font-size:0.82rem;font-weight:900;display:flex;align-items:center;justify-content:center;">
                  ${lang.badge}
                </span>
                <div style="flex:1;">
                  <strong style="display:block;font-family:var(--font-game);font-size:0.92rem;color:var(--text-main);">
                    ${lang.name} ${isAct ? '✓' : ''}
                  </strong>
                  <small style="display:block;font-size:0.74rem;color:var(--text-muted);">${lang.region}</small>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <div style="background:var(--surface-subtle);border:1.5px dashed var(--border-highlight);border-radius:14px;padding:10px 14px;font-size:0.8rem;color:var(--text-muted);line-height:1.45;">
          <strong>Nota cultural y pedagógica:</strong> Este sistema multilingüe está diseñado para promover la inclusión de niños hablantes de <em>Yokot'an (Chontal de Tabasco), Ch'ol, Tseltal, Tsotsil, Zoque, Ayapaneco y Náhuatl</em>. Los diccionarios viven en <code>js/i18n.js</code> para que docentes bilingües y hablantes nativos puedan enriquecer o adaptar variantes locales fácilmente.
        </div>

        <div style="text-align:center;margin-top:14px;">
          <button class="btn small" type="button" onclick="this.closest('.modal-backdrop').remove()">Cerrar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function initI18n() {
    currentLang = getSavedLang();
    updateLanguageBadgeUI();

    if (currentLang !== 'es') {
      setLanguage(currentLang, false);
    }

    // Reaplicar traducción automáticamente cuando el juego renderice contenido dinámico (mapas, tienda, retos, etc.)
    if (typeof MutationObserver !== 'undefined') {
      let mutTimer = null;
      observer = new MutationObserver(() => {
        if (isApplying || currentLang === 'es') return;
        clearTimeout(mutTimer);
        mutTimer = setTimeout(() => {
          isApplying = true;
          try {
            walkAndTranslate(document.body, currentLang);
          } finally {
            setTimeout(() => { isApplying = false; }, 50);
          }
        }, 70);
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  window.AF.i18n = {
    LANGUAGES,
    DICTIONARIES,
    getLanguage: () => currentLang,
    getSpeechLang,
    setLanguage,
    openMoreMenuModal,
    translateText
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(initI18n, 160));
  } else {
    setTimeout(initI18n, 160);
  }
})();
