/* ==========================================================================
   CONTENIDO ESTRUCTURADO — Web Escritorio y PWA Móvil (Fuente única)
   Todos los datos institucionales se ciñen estrictamente a la información
   entregada por el Centro. Los elementos de ejemplo están marcados como demo.
   ========================================================================== */

window.CENTRO_DATA = Object.freeze({
  hitosHistoria: [
    {
      etiqueta: '1890',
      fecha: '8 de septiembre de 1890',
      titulo: 'Fundación de vocación vicentina',
      descripcion:
        'Nace el Centro de Bienestar del Anciano San Pedro Claver en San Gil, fundado por la Sociedad de San Vicente de Paúl de San Gil para acompañar con amor y dignidad a las personas mayores menos favorecidas.'
    },
    {
      etiqueta: '1984',
      fecha: '22 de agosto de 1984',
      titulo: 'Reconocimiento jurídico institucional',
      descripcion:
        'Según la información entregada por el establecimiento, cuenta con Personería Jurídica No. 11492 del 22 de agosto de 1984, consolidando su labor como entidad privada sin ánimo de lucro.'
    },
    {
      etiqueta: 'Planta física',
      fecha: 'Acompañamiento solidario',
      titulo: 'Apoyo para el cuidado de la casa',
      descripcion:
        'Durante varios años, la Fundación Nelly Ramírez Moreno ha apoyado de manera respetuosa y solidaria reparaciones de la planta física del hogar, ayudando a conservar espacios dignos.'
    },
    {
      etiqueta: 'Presente',
      fecha: 'San Gil, Santander',
      titulo: 'Un hogar vivo en el barrio San Juan de Dios',
      descripcion:
        'Ubicado en la Calle 11 # 4-29, perteneciente al Régimen Tributario Especial y con código REPS reportado 68-04002, el Centro continúa su misión gracias a recursos públicos, aportes de algunas familias y donaciones particulares.'
    }
  ],

  espacios: [
    {
      id: 'jardin-patio',
      categoria: 'jardines',
      categoriaLabel: 'Jardines y patio',
      titulo: 'Patio central y jardines',
      descripcion:
        'Zonas abiertas rodeadas de vegetación y luz natural que invitan al descanso sereno y al encuentro cotidiano en el corazón del hogar.',
      imagen: './assets/images/espacio-jardin-patio.jpg',
      alt: 'Patio central y zonas verdes del Centro de Bienestar del Anciano San Pedro Claver en San Gil'
    },
    {
      id: 'arquitectura-historia',
      categoria: 'arquitectura',
      categoriaLabel: 'Arquitectura',
      titulo: 'Tradición y arquitectura sangileña',
      descripcion:
        'Muros cálidos, ladrillo tradicional y corredores amplios que reflejan más de un siglo de historia vicentina en San Gil.',
      imagen: './assets/images/historia-arquitectura.jpg',
      alt: 'Arquitectura tradicional en ladrillo y corredores del Centro San Pedro Claver'
    },
    {
      id: 'zonas-verdes',
      categoria: 'jardines',
      categoriaLabel: 'Jardines y patio',
      titulo: 'Senderos y naturaleza viva',
      descripcion:
        'Espacios verdes cuidados que brindan frescura, tranquilidad y contacto diario con el aire libre.',
      imagen: './assets/images/espacio-zonas-verdes.jpg',
      alt: 'Jardines y vegetación en las zonas exteriores del hogar'
    },
    {
      id: 'corredor-ladrillo',
      categoria: 'arquitectura',
      categoriaLabel: 'Arquitectura',
      titulo: 'Corredores cubiertos',
      descripcion:
        'Galerías protegidas del sol y la lluvia que conectan los distintos ambientes del Centro facilitando recorridos tranquilos.',
      imagen: './assets/images/espacio-corredor-ladrillo.jpg',
      alt: 'Corredor interior amplio y ventilado del Centro San Pedro Claver'
    },
    {
      id: 'areas-comunes',
      categoria: 'interiores',
      categoriaLabel: 'Áreas comunes',
      titulo: 'Áreas comunes de encuentro',
      descripcion:
        'Espacios compartidos pensados para la convivencia, el diálogo pausado y la vida en comunidad.',
      imagen: './assets/images/espacio-areas-comunes.jpg',
      alt: 'Área común interior del Centro de Bienestar del Anciano San Pedro Claver'
    },
    {
      id: 'bienestar-interior',
      categoria: 'interiores',
      categoriaLabel: 'Bienestar y cuidado',
      titulo: 'Ambientes para el acompañamiento',
      descripcion:
        'Espacios interiores ordenados e iluminados destinados a la vida cotidiana, la recreación y el acompañamiento general del hogar.',
      imagen: './assets/images/espacio-bienestar-interior.jpg',
      alt: 'Ambiente interior de acompañamiento y bienestar del Centro'
    },
    {
      id: 'patio-descanso',
      categoria: 'jardines',
      categoriaLabel: 'Jardines y patio',
      titulo: 'Rincones de paz y contemplación',
      descripcion:
        'Sectores tranquilos al aire libre donde la calma y el entorno natural acompañan cada jornada.',
      imagen: './assets/images/espacio-patio-descanso.jpg',
      alt: 'Espacio exterior de descanso con jardín en el Centro San Pedro Claver'
    },
    {
      id: 'salon-encuentro',
      categoria: 'interiores',
      categoriaLabel: 'Áreas comunes',
      titulo: 'Salón de reunión y vida diaria',
      descripcion:
        'Espacio interior acogedor dispuesto para actividades grupales, alimentación compartida y momentos especiales en familia.',
      imagen: './assets/images/espacio-salon-encuentro.jpg',
      alt: 'Salón interior amplio del Centro de Bienestar del Anciano San Pedro Claver'
    }
  ],

  pilaresBienestar: [
    {
      numero: '01',
      titulo: 'Vivienda digna',
      descripcion:
        'Un techo seguro, limpio y sereno que ofrece estabilidad y sentido de hogar a personas mayores menos favorecidas y desprotegidas.'
    },
    {
      numero: '02',
      titulo: 'Alimentación cotidiana',
      descripcion:
        'Atención orientada a la alimentación diaria dentro de la rutina del Centro, cuidando la dignidad y el bienestar en la mesa.'
    },
    {
      numero: '03',
      titulo: 'Vestido y cuidado personal',
      descripcion:
        'Acompañamiento cercano en el vestido y las necesidades básicas diarias con respeto, calidez y trato humano.'
    },
    {
      numero: '04',
      titulo: 'Acompañamiento en salud',
      descripcion:
        'Atención institucional alineada con su propósito de cuidado integral. El establecimiento reporta código REPS 68-04002; los alcances específicos se confirman directamente con Secretaría.'
    },
    {
      numero: '05',
      titulo: 'Recreación y convivencia',
      descripcion:
        'Espacios de encuentro, descanso y vida comunitaria que fortalecen la alegría, la compañía y el espíritu fraterno.'
    },
    {
      numero: '06',
      titulo: 'Rehabilitación y movilidad',
      descripcion:
        'Propósito de acompañamiento en rehabilitación dentro de un ambiente de tranquilidad, paciencia y carisma vicentino.'
    }
  ],

  // Cartelera de ejemplo preparada para gestión futura desde un panel editorial (CMS)
  avisosDemostracion: [
    {
      id: 'aviso-demo-01',
      esDemostracion: true,
      categoria: 'Visitas',
      fechaPublicacion: 'Ejemplo editorial',
      titulo: 'Confirmación previa de horarios de visita familiar',
      resumen:
        'Antes de acercarse al Centro, consulte con Secretaría los horarios vigentes y recomendaciones de ingreso. Este aviso es contenido de demostración para ilustrar la cartelera.',
      estado: 'Demo'
    },
    {
      id: 'aviso-demo-02',
      esDemostracion: true,
      categoria: 'Comunidad',
      fechaPublicacion: 'Ejemplo editorial',
      titulo: 'Jornadas de acompañamiento y fechas especiales',
      resumen:
        'Aquí la administración podrá publicar invitaciones a eucaristías, conmemoraciones o encuentros con familias de forma rápida desde un panel editorial.',
      estado: 'Demo'
    },
    {
      id: 'aviso-demo-03',
      esDemostracion: true,
      categoria: 'Solidaridad',
      fechaPublicacion: 'Ejemplo editorial',
      titulo: 'Orientación para entidades y personas solidarias',
      resumen:
        'Espacio pensado para comunicar campañas autorizadas o comunicados oficiales del hogar una vez la plataforma entre en operación.',
      estado: 'Demo'
    }
  ],

  guiaVisita: [
    {
      id: 'paso-1',
      titulo: 'Confirme el horario con Secretaría',
      detalle: 'Horarios de visita: Por confirmar con Secretaría antes de publicar.'
    },
    {
      id: 'paso-2',
      titulo: 'Verifique la ubicación en San Gil',
      detalle: 'Dirección reportada: Calle 11 # 4-29, barrio San Juan de Dios, San Gil, Santander.'
    },
    {
      id: 'paso-3',
      titulo: 'Consulte recomendaciones de ingreso',
      detalle: 'Requisitos de registro o recomendaciones vigentes: Por confirmar con Secretaría.'
    },
    {
      id: 'paso-4',
      titulo: 'Comparta un momento sereno',
      detalle: 'Respete los espacios de descanso y convivencia del hogar para cuidar la tranquilidad de todos.'
    }
  ],

  // Radicado precargado de ejemplo para probar la consulta PQR en modo demo
  radicadosDemostracion: {
    'DEMO-SPC-2026-001': {
      radicado: 'DEMO-SPC-2026-001',
      tipo: 'Petición',
      asunto: 'Consulta de ejemplo sobre orientación general',
      estado: 'Recibida (Ejemplo demostrativo)',
      fecha: 'Ejemplo de demostración',
      nota:
        'Este resultado es una simulación local sin conexión a base de datos. Al integrar con KroniX se consultará el estado real mediante el endpoint autorizado.'
    }
  }
});
