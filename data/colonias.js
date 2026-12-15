/**
 * Base de datos académica: Análisis Criminológico Territorial — Los Mochis, Sinaloa (Ahome)
 *
 * Nota metodológica:
 * - Las colonias, fraccionamientos y ejidos aquí listados corresponden a sectores reales de Los Mochis
 *   mencionados en reportes hemerográficos y mapeos de atención al 911 / SSyPC Ahome / Secretaría de las Mujeres.
 * - Las coordenadas son aproximaciones al centroide de cada asentamiento para fines cartográficos.
 * - Los valores numéricos (indiceRiesgo, factores CPTED y distribución horaria) representan una
 *   ponderación didáctica multidimensional para análisis criminológico escolar, NO estadísticas oficiales brutas.
 */

window.OBSERVATORIO_DATA = {
  ciudad: "Los Mochis, Sinaloa (Municipio de Ahome)",
  centroMapa: [25.788, -108.995],
  zoomInicial: 13,
  contextoEnsu: {
    titulo: "Contexto General de Percepción (INEGI ENSU)",
    resumen:
      "A nivel nacional, Los Mochis se ha mantenido de manera constante entre las ciudades mexicanas con menor percepción de inseguridad según la Encuesta Nacional de Seguridad Pública Urbana (ENSU) del INEGI. Sin embargo, el análisis criminológico intraurbano demuestra que la incidencia delictiva no se distribuye de forma homogénea, sino que se concentra en micro-polígonos específicos."
  },
  categorias: {
    alto_impacto: {
      label: "Alto impacto y privación",
      color: "#b91c1c"
    },
    robo_casa: {
      label: "Robo a casa habitación",
      color: "#c2410c"
    },
    robo_vehiculo: {
      label: "Robo de vehículo",
      color: "#a16207"
    },
    violencia_narco: {
      label: "Violencia familiar y narcomenudeo",
      color: "#6d28d9"
    },
    faltas_rinas: {
      label: "Faltas, riñas y robo menor",
      color: "#0369a1"
    }
  },
  colonias: [
    {
      id: "las-canteras",
      nombre: "Fracc. Las Canteras",
      sector: "Sur",
      cp: "81294",
      lat: 25.7497,
      lng: -108.9850,
      categoria: "alto_impacto",
      riesgoNivel: "Alto",
      indiceRiesgo: 88,
      problematicaPrincipal: "Eventos de alto impacto, violencia familiar y narcomenudeo",
      delitosAsociados: ["Homicidios / alto impacto", "Violencia familiar", "Narcomenudeo", "Riñas"],
      horarioCritico: "21:00 - 03:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 85,
        deficitCpted: 82,
        incidenciaPatrimonial: 64,
        narcomenudeoAdicciones: 86,
        violenciaIntrafamiliar: 88
      },
      analisis:
        "Polígono prioritario en la zona sur. Concentra reportes recurrentes tanto de violencia intrafamiliar y consumo de sustancias como de hechos de alto impacto en la periferia urbana.",
      recomendacionCpted:
        "Reforzar alumbrado público en calles secundarias y lotes baldíos, intervención comunitaria juvenil y patrullaje de proximidad nocturno."
    },
    {
      id: "nuevo-siglo",
      nombre: "Fracc. Nuevo Siglo",
      sector: "Sur",
      cp: "81294",
      lat: 25.7514,
      lng: -108.9942,
      categoria: "violencia_narco",
      riesgoNivel: "Alto",
      indiceRiesgo: 82,
      problematicaPrincipal: "Violencia familiar, adicciones y conflictos vecinales",
      delitosAsociados: ["Violencia intrafamiliar", "Narcomenudeo", "Faltas administrativas"],
      horarioCritico: "20:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 82,
        deficitCpted: 76,
        incidenciaPatrimonial: 58,
        narcomenudeoAdicciones: 80,
        violenciaIntrafamiliar: 89
      },
      analisis:
        "Sector habitacional de alta densidad en el sur de la ciudad con alta demanda de atención por violencia doméstica y reportes de consumo/venta al menudeo.",
      recomendacionCpted:
        "Redes vecinales de alerta temprana, recuperación de parques de bolsillo y atención psicosocial focalizada."
    },
    {
      id: "siglo-xxi",
      nombre: "Fracc. Siglo XXI",
      sector: "Sur",
      cp: "81294",
      lat: 25.7544,
      lng: -108.9975,
      categoria: "violencia_narco",
      riesgoNivel: "Alto",
      indiceRiesgo: 79,
      problematicaPrincipal: "Violencia doméstica, riñas y puntos de riesgo social",
      delitosAsociados: ["Violencia familiar", "Narcomenudeo", "Lesiones en riña"],
      horarioCritico: "19:00 - 01:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 80,
        deficitCpted: 74,
        incidenciaPatrimonial: 55,
        narcomenudeoAdicciones: 78,
        violenciaIntrafamiliar: 86
      },
      analisis:
        "Colindante con Nuevo Siglo y Las Canteras; comparte dinámicas de vulnerabilidad socioeconómica y necesidad de prevención social del delito.",
      recomendacionCpted:
        "Vigilancia natural en andadores peatonales, activación deportiva vespertina y vinculación con la Secretaría de las Mujeres."
    },
    {
      id: "ejido-mexico",
      nombre: "Ejido México",
      sector: "Poniente / Periurbano",
      cp: "81369",
      lat: 25.8000,
      lng: -109.0170,
      categoria: "alto_impacto",
      riesgoNivel: "Alto",
      indiceRiesgo: 80,
      problematicaPrincipal: "Hechos violentos y delitos de alto impacto en zona periurbana",
      delitosAsociados: ["Alto impacto", "Privación de la libertad", "Faltas en vía pública"],
      horarioCritico: "22:00 - 04:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 74,
        deficitCpted: 85,
        incidenciaPatrimonial: 52,
        narcomenudeoAdicciones: 75,
        violenciaIntrafamiliar: 68
      },
      analisis:
        "Zona de transición urbano-ejidal donde las vías de rápida salida y tramos con baja vigilancia facilitan la ocurrencia de eventos graves.",
      recomendacionCpted:
        "Control de accesos viales, videovigilancia en entronques principales e iluminación en brechas y caminos."
    },
    {
      id: "los-virreyes",
      nombre: "Fracc. Los Virreyes",
      sector: "Poniente",
      cp: "81233",
      lat: 25.7842,
      lng: -109.0311,
      categoria: "violencia_narco",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 74,
      problematicaPrincipal: "Violencia familiar, adicciones y robo oportunidad",
      delitosAsociados: ["Violencia familiar", "Consumo de sustancias", "Robo a transeúnte"],
      horarioCritico: "19:00 - 01:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 76,
        deficitCpted: 70,
        incidenciaPatrimonial: 62,
        narcomenudeoAdicciones: 77,
        violenciaIntrafamiliar: 81
      },
      analisis:
        "Sector poniente señalado en mapeos preventivos municipales por llamadas recurrentes al 911 relacionadas con conflictos familiares y faltas por adicciones.",
      recomendacionCpted:
        "Iluminación peatonal en paradas de transporte, mantenimiento de espacios públicos y mediación comunitaria."
    },
    {
      id: "ferrusquilla",
      nombre: "Col. Ferrusquilla",
      sector: "Norte",
      cp: "81210",
      lat: 25.8319,
      lng: -108.9908,
      categoria: "violencia_narco",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 73,
      problematicaPrincipal: "Violencia intrafamiliar, riñas y desorden público",
      delitosAsociados: ["Violencia familiar", "Narcomenudeo", "Riñas vecinales"],
      horarioCritico: "20:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 78,
        deficitCpted: 73,
        incidenciaPatrimonial: 56,
        narcomenudeoAdicciones: 74,
        violenciaIntrafamiliar: 82
      },
      analisis:
        "Asentamiento al norte de la mancha urbana con problemáticas de cohesión social, infraestructura discontinua y reportes de violencia doméstica.",
      recomendacionCpted:
        "Jornadas de prevención escolar y familiar, mejora de pavimentación e iluminación en áreas comunes."
    },
    {
      id: "miguel-hidalgo",
      nombre: "Col. Miguel Hidalgo (Los Cocos)",
      sector: "Norte-Oriente",
      cp: "81210",
      lat: 25.8219,
      lng: -108.9714,
      categoria: "robo_casa",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 72,
      problematicaPrincipal: "Robo a casa habitación y robo menor",
      delitosAsociados: ["Robo a casa habitación", "Robo en patio/cochera", "Daños"],
      horarioCritico: "11:00 - 16:00 y 01:00 - 04:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 66,
        deficitCpted: 72,
        incidenciaPatrimonial: 85,
        narcomenudeoAdicciones: 64,
        violenciaIntrafamiliar: 60
      },
      analisis:
        "De acuerdo con la teoría de las actividades cotidianas, la ausencia de guardianes capaces durante horarios laborales incrementa la vulnerabilidad habitacional.",
      recomendacionCpted:
        "Seguridad física en accesos, poda de arbustos que obstruyen visibilidad y comunicación vecinal en horarios laborales."
    },
    {
      id: "valle-de-la-rosa",
      nombre: "Fracc. Valle de la Rosa",
      sector: "Poniente",
      cp: "81234",
      lat: 25.7980,
      lng: -109.0407,
      categoria: "robo_casa",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 70,
      problematicaPrincipal: "Robo a casa habitación y viviendas deshabitadas",
      delitosAsociados: ["Robo a casa habitación", "Allanamiento", "Vandalismo"],
      horarioCritico: "10:00 - 15:00 y 00:00 - 04:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 62,
        deficitCpted: 79,
        incidenciaPatrimonial: 84,
        narcomenudeoAdicciones: 58,
        violenciaIntrafamiliar: 55
      },
      analisis:
        "La presencia de casas abandonadas o en deterioro (fenómeno de 'ventanas rotas') favorece el ocultamiento y el robo patrimonial.",
      recomendacionCpted:
        "Recuperación o tapiado seguro de viviendas deshabitadas, alumbrado perimetral y rondines preventivos."
    },
    {
      id: "las-fuentes",
      nombre: "Fracc. Las Fuentes",
      sector: "Norte-Centro",
      cp: "81223",
      lat: 25.8064,
      lng: -108.9794,
      categoria: "robo_casa",
      riesgoNivel: "Medio",
      indiceRiesgo: 64,
      problematicaPrincipal: "Robo a casa habitación y cristalazos",
      delitosAsociados: ["Robo a casa habitación", "Robo de accesorios", "Hurto oportunidad"],
      horarioCritico: "12:00 - 18:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 42,
        deficitCpted: 58,
        incidenciaPatrimonial: 81,
        narcomenudeoAdicciones: 40,
        violenciaIntrafamiliar: 45
      },
      analisis:
        "Zona residencial con mayor atractivo patrimonial para delincuencia oportunista; los delitos suelen ocurrir sin violencia cuando los domicilios quedan solos.",
      recomendacionCpted:
        "Control de accesos, sensores de movimiento, cámaras vecinales conectadas y vigilancia preventiva en horas pico."
    },
    {
      id: "jardines-de-fatima",
      nombre: "Fracc. Jardines de Fátima",
      sector: "Centro-Norte",
      cp: "81226",
      lat: 25.8088,
      lng: -108.9916,
      categoria: "robo_vehiculo",
      riesgoNivel: "Medio",
      indiceRiesgo: 66,
      problematicaPrincipal: "Robo de vehículo estacionado y autopartes",
      delitosAsociados: ["Robo de vehículo", "Robo de autopartes", "Cristalazo"],
      horarioCritico: "18:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 45,
        deficitCpted: 63,
        incidenciaPatrimonial: 83,
        narcomenudeoAdicciones: 44,
        violenciaIntrafamiliar: 42
      },
      analisis:
        "La concentración de vehículos estacionados en vía pública y la cercanía a vialidades de escape rápido elevan el riesgo de robo vehicular.",
      recomendacionCpted:
        "Estacionamiento en áreas iluminadas, disuasores mecánicos/GPS y cámaras orientadas a la vía pública."
    },
    {
      id: "el-parque",
      nombre: "Fracc. El Parque",
      sector: "Centro-Oriente",
      cp: "81259",
      lat: 25.7947,
      lng: -108.9782,
      categoria: "robo_vehiculo",
      riesgoNivel: "Medio",
      indiceRiesgo: 65,
      problematicaPrincipal: "Robo de vehículo y robo a interior de automóvil",
      delitosAsociados: ["Robo de vehículo", "Robo interior de auto", "Robo a transeúnte"],
      horarioCritico: "14:00 - 22:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 44,
        deficitCpted: 60,
        incidenciaPatrimonial: 82,
        narcomenudeoAdicciones: 42,
        violenciaIntrafamiliar: 40
      },
      analisis:
        "Flujo vehicular y peatonal constante por cercanía a parques y zonas comerciales, lo que genera oportunidades para el robo de vehículos.",
      recomendacionCpted:
        "Señalización preventiva, patrullaje ciclista o motorizado y vigilancia en perímetros recreativos."
    },
    {
      id: "ruben-jaramillo",
      nombre: "Col. Rubén Jaramillo",
      sector: "Poniente",
      cp: "81230",
      lat: 25.7959,
      lng: -109.0168,
      categoria: "faltas_rinas",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 71,
      problematicaPrincipal: "Faltas administrativas, riñas y robos menores",
      delitosAsociados: ["Riñas en vía pública", "Faltas administrativas", "Robo menor"],
      horarioCritico: "20:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 74,
        deficitCpted: 69,
        incidenciaPatrimonial: 67,
        narcomenudeoAdicciones: 72,
        violenciaIntrafamiliar: 70
      },
      analisis:
        "Colonia tradicional con alta actividad callejera nocturna donde predominan reportes por alteración del orden, riñas y hurtos menores.",
      recomendacionCpted:
        "Policía de proximidad, ordenamiento del espacio público y programas de prevención de adicciones."
    },
    {
      id: "infonavit-mochicahui",
      nombre: "Fracc. Infonavit Mochicahui",
      sector: "Centro-Sur",
      cp: "81256",
      lat: 25.7855,
      lng: -108.9910,
      categoria: "faltas_rinas",
      riesgoNivel: "Medio",
      indiceRiesgo: 67,
      problematicaPrincipal: "Faltas administrativas, daños y robo en andadores",
      delitosAsociados: ["Faltas administrativas", "Riñas", "Robo menor / bicicleta"],
      horarioCritico: "19:00 - 01:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 65,
        deficitCpted: 71,
        incidenciaPatrimonial: 69,
        narcomenudeoAdicciones: 66,
        violenciaIntrafamiliar: 64
      },
      analisis:
        "Diseño urbano con andadores estrechos y puntos ciegos entre edificios multifamiliares que reducen la vigilancia natural.",
      recomendacionCpted:
        "Mejora de visibilidad en andadores (CPTED), luminarias LED y comités de mantenimiento vecinal."
    },
    {
      id: "tabachines",
      nombre: "Col. Tabachines",
      sector: "Sur-Oriente",
      cp: "81257",
      lat: 25.7844,
      lng: -108.9781,
      categoria: "faltas_rinas",
      riesgoNivel: "Medio",
      indiceRiesgo: 63,
      problematicaPrincipal: "Riñas, faltas administrativas y consumo en vía pública",
      delitosAsociados: ["Faltas administrativas", "Riñas", "Robo oportunidad"],
      horarioCritico: "21:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 63,
        deficitCpted: 65,
        incidenciaPatrimonial: 60,
        narcomenudeoAdicciones: 68,
        violenciaIntrafamiliar: 62
      },
      analisis:
        "Sector popular donde el patrullaje preventivo atiende con frecuencia reportes vecinales por ruido, consumo en la vía pública y altercados.",
      recomendacionCpted:
        "Mediación comunitaria, iluminación de áreas verdes y presencia disuasiva en fines de semana."
    },
    {
      id: "las-flores",
      nombre: "Fracc. Las Flores",
      sector: "Sur",
      cp: "81290",
      lat: 25.7533,
      lng: -108.9883,
      categoria: "violencia_narco",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 72,
      problematicaPrincipal: "Violencia familiar y consumo de sustancias",
      delitosAsociados: ["Violencia familiar", "Narcomenudeo", "Faltas administrativas"],
      horarioCritico: "20:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 75,
        deficitCpted: 71,
        incidenciaPatrimonial: 56,
        narcomenudeoAdicciones: 76,
        violenciaIntrafamiliar: 80
      },
      analisis:
        "Ubicado en el corredor sur junto a Las Canteras; presenta factores de vulnerabilidad similares asociados a violencia intrafamiliar y adicciones.",
      recomendacionCpted:
        "Atención integral a familias en riesgo, rescate de áreas deportivas y alumbrado continuo."
    },
    {
      id: "centro",
      nombre: "Colonia Centro",
      sector: "Centro",
      cp: "81200",
      lat: 25.7909,
      lng: -108.9908,
      categoria: "robo_vehiculo",
      riesgoNivel: "Medio",
      indiceRiesgo: 61,
      problematicaPrincipal: "Robo a comercio, fardería y robo de vehículos/accesorios",
      delitosAsociados: ["Robo a comercio / fardería", "Cristalazo", "Robo a transeúnte"],
      horarioCritico: "11:00 - 20:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 40,
        deficitCpted: 48,
        incidenciaPatrimonial: 80,
        narcomenudeoAdicciones: 46,
        violenciaIntrafamiliar: 38
      },
      analisis:
        "Alta población flotante diurna y actividad comercial. El delito sigue patrones de oportunidad (horarios comerciales) más que de vulnerabilidad habitacional.",
      recomendacionCpted:
        "Cámaras comerciales enlazadas al C4, vigilancia peatonal en zonas bancarias y ordenamiento de estacionamientos."
    },
    {
      id: "toledo-corro",
      nombre: "Col. Antonio Toledo Corro",
      sector: "Sur-Oriente",
      cp: "81270",
      lat: 25.7762,
      lng: -108.9801,
      categoria: "faltas_rinas",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 71,
      problematicaPrincipal: "Faltas urbanas, asaltos menores y reportes vecinales",
      delitosAsociados: ["Asalto en vía pública", "Faltas administrativas", "Robo oportunidad"],
      horarioCritico: "20:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 70,
        deficitCpted: 68,
        incidenciaPatrimonial: 69,
        narcomenudeoAdicciones: 67,
        violenciaIntrafamiliar: 66
      },
      analisis:
        "Colonia consolidada del sector sur-oriente con reportes recurrentes del fuero común atendidos por patrullaje preventivo municipal.",
      recomendacionCpted:
        "Reforzar iluminación en esquinas y paradas de camión, además de reactivar comités de vecinos vigilantes."
    },
    {
      id: "las-mananitas",
      nombre: "Fracc. Las Mañanitas",
      sector: "Oriente",
      cp: "81274",
      lat: 25.7768,
      lng: -108.9657,
      categoria: "robo_casa",
      riesgoNivel: "Medio",
      indiceRiesgo: 65,
      problematicaPrincipal: "Robo domiciliario y robo de autopartes",
      delitosAsociados: ["Robo a casa habitación", "Robo de autopartes", "Faltas menores"],
      horarioCritico: "12:00 - 17:00 y 00:00 - 04:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 58,
        deficitCpted: 64,
        incidenciaPatrimonial: 77,
        narcomenudeoAdicciones: 54,
        violenciaIntrafamiliar: 56
      },
      analisis:
        "Fraccionamiento habitacional en la zona oriente donde los reportes se concentran en robos oportunistas a viviendas y autopartes.",
      recomendacionCpted:
        "Seguridad en cocheras, cámaras vecinales en accesos y coordinación preventiva en planteles escolares cercanos."
    },
    {
      id: "urbi-villa-del-rey",
      nombre: "Fracc. Urbi Villa del Rey",
      sector: "Poniente",
      cp: "81234",
      lat: 25.7869,
      lng: -109.0358,
      categoria: "robo_casa",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 69,
      problematicaPrincipal: "Robo a casa habitación y asalto en vía pública",
      delitosAsociados: ["Robo a casa habitación", "Asalto peatonal", "Daños a vivienda"],
      horarioCritico: "13:00 - 18:00 y 21:00 - 02:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 63,
        deficitCpted: 73,
        incidenciaPatrimonial: 80,
        narcomenudeoAdicciones: 60,
        violenciaIntrafamiliar: 59
      },
      analisis:
        "Sector habitacional en el poniente donde vecinos han solicitado mayor vigilancia para contener robos domiciliarios y faltas en parques.",
      recomendacionCpted:
        "Mantenimiento de luminarias en bulevares internos, poda de áreas verdes y rondines preventivos constantes."
    },
    {
      id: "scally",
      nombre: "Col. Scally",
      sector: "Centro-Norte",
      cp: "81240",
      lat: 25.8009,
      lng: -108.9973,
      categoria: "robo_vehiculo",
      riesgoNivel: "Medio",
      indiceRiesgo: 62,
      problematicaPrincipal: "Robo de vehículo / autopartes y operativos en vialidades",
      delitosAsociados: ["Robo de vehículo", "Cristalazo", "Eventos viales / operativos"],
      horarioCritico: "14:00 - 22:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 39,
        deficitCpted: 52,
        incidenciaPatrimonial: 76,
        narcomenudeoAdicciones: 48,
        violenciaIntrafamiliar: 36
      },
      analisis:
        "Zona mixta comercial y residencial sobre corredores de alto flujo (cercana al Blvd. Antonio Rosales), susceptible a delitos de oportunidad vehicular.",
      recomendacionCpted:
        "Estacionamiento vigilado en corredores comerciales, videovigilancia en cruceros e iluminación peatonal."
    },
    {
      id: "infonavit-macapule",
      nombre: "Fracc. Infonavit Macapule",
      sector: "Norponiente",
      cp: "81228",
      lat: 25.8050,
      lng: -109.0150,
      categoria: "faltas_rinas",
      riesgoNivel: "Medio",
      indiceRiesgo: 66,
      problematicaPrincipal: "Faltas administrativas, riñas y robo menor",
      delitosAsociados: ["Riñas vecinales", "Faltas administrativas", "Robo menor"],
      horarioCritico: "19:00 - 01:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 64,
        deficitCpted: 68,
        incidenciaPatrimonial: 67,
        narcomenudeoAdicciones: 63,
        violenciaIntrafamiliar: 61
      },
      analisis:
        "Conjunto habitacional del norponiente próximo al Blvd. Manuel J. Clouthier con dinámica similar a otros fraccionamientos de alta densidad.",
      recomendacionCpted:
        "Recuperación de canchas y andadores, mejora de iluminación nocturna y proximidad policial."
    },
    {
      id: "topolobampo",
      nombre: "Puerto de Topolobampo (Sindicatura)",
      sector: "Sindicatura Sur",
      cp: "81370",
      lat: 25.6008,
      lng: -109.0523,
      categoria: "alto_impacto",
      riesgoNivel: "Medio-Alto",
      indiceRiesgo: 68,
      problematicaPrincipal: "Vigilancia carretera, control portuario y faltas estacionales",
      delitosAsociados: ["Operativos carreteros", "Faltas en zona turística", "Narcomenudeo"],
      horarioCritico: "21:00 - 03:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 62,
        deficitCpted: 70,
        incidenciaPatrimonial: 54,
        narcomenudeoAdicciones: 69,
        violenciaIntrafamiliar: 58
      },
      analisis:
        "Sindicatura portuaria estratégica conectada por la carretera Los Mochis–Topolobampo; requiere vigilancia coordinada en accesos y zonas de flujo turístico.",
      recomendacionCpted:
        "Puntos de control vial en carretera, alumbrado en malecón y callejones en ladera, y coordinación interinstitucional."
    },
    {
      id: "higuera-de-zaragoza",
      nombre: "Higuera de Zaragoza (Sindicatura)",
      sector: "Sindicatura Poniente / Valle",
      cp: "81330",
      lat: 25.9672,
      lng: -109.3002,
      categoria: "violencia_narco",
      riesgoNivel: "Medio",
      indiceRiesgo: 63,
      problematicaPrincipal: "Faltas rurales, violencia familiar y vigilancia de accesos",
      delitosAsociados: ["Violencia familiar", "Riñas", "Vigilancia en entronques rurales"],
      horarioCritico: "19:00 - 01:00 hrs",
      factoresCriminologicos: {
        vulnerabilidadSocial: 68,
        deficitCpted: 72,
        incidenciaPatrimonial: 50,
        narcomenudeoAdicciones: 62,
        violenciaIntrafamiliar: 69
      },
      analisis:
        "Comunidad y sindicatura del valle de Ahome donde los retos de seguridad se vinculan con la dispersión geográfica, iluminación rural y atención familiar.",
      recomendacionCpted:
        "Iluminación en accesos ejidales, presencia itinerante de proximidad social y líneas de atención a violencia doméstica."
    }
  ],
  tendenciaHoraria: {
    etiquetas: ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"],
    patrimonial: [38, 25, 18, 42, 74, 78, 66, 48],
    violenciaRinas: [82, 64, 24, 20, 32, 44, 68, 88]
  }
};
