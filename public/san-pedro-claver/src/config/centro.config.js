/* ==========================================================================
   CONFIGURACIÓN ÚNICA — Centro de Bienestar del Anciano San Pedro Claver
   Edite exclusivamente este archivo para conectar canales oficiales,
   horarios confirmados, política de privacidad y endpoint PQR de KroniX.
   ========================================================================== */

window.CENTRO_CONFIG = Object.freeze({
  modoDemo: true,
  versionPropuesta: '1.0.0-demo',

  // Integración sugerida en el proyecto Next.js de KroniX
  integracionKroniX: {
    rutaSugerida: '/san-pedro-claver',
    // Reemplazar en producción por la URL oficial del endpoint de KroniX
    pqrEndpointUrl: 'https://api.kronix.ejemplo/v1/san-pedro-claver/pqr',
    pqrConsultaEndpointUrl: 'https://api.kronix.ejemplo/v1/san-pedro-claver/pqr/consultar',
    avisosEditorialEndpointUrl: 'https://api.kronix.ejemplo/v1/san-pedro-claver/avisos',
    endpointActivo: false // Cambiar a true solo cuando el backend de KroniX esté conectado
  },

  // Datos institucionales confirmados por el establecimiento
  institucion: {
    nombreOficial: 'Centro de Bienestar del Anciano San Pedro Claver de San Gil',
    nombreCorto: 'San Pedro Claver',
    ciudad: 'San Gil, Santander, Colombia',
    fechaFundacion: '8 de septiembre de 1890',
    anioFundacion: 1890,
    entidadFundadora: 'Sociedad de San Vicente de Paúl de San Gil',
    naturalezaJuridica: 'Entidad privada sin ánimo de lucro, perteneciente al Régimen Tributario Especial',
    personeriaJuridica: 'Personería Jurídica No. 11492 del 22 de agosto de 1984',
    codigoReps: '68-04002',
    direccionReportada: 'Calle 11 # 4-29, barrio San Juan de Dios, San Gil, Santander',
    googleMapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+11+4-29+Barrio+San+Juan+de+Dios+San+Gil+Santander+Colombia',
    aliadoPlantaFisica: 'Fundación Nelly Ramírez Moreno'
  },

  // CAMPOS EDITABLES PENDIENTES DE CONFIRMACIÓN POR LA ADMINISTRACIÓN
  // No publicar con valores de ejemplo. Active canalAutorizado solo con datos oficiales.
  contactoOficial: {
    canalAutorizado: false,
    etiquetaBotonSinCanal: 'Consultar con Secretaría',
    telefono: '', // Por confirmar por la institución (ej. '+57 ...')
    whatsapp: '', // Por confirmar por la institución (solo dígitos con indicativo)
    correoInstitucional: '', // Por confirmar por la institución
    enlaceExternoSecretaria: '', // Opcional: URL o enlace oficial autorizado
    notaConfirmacion:
      'Canal pendiente de confirmación por la administración del Centro antes de publicación oficial.'
  },

  // HORARIOS PENDIENTES DE CONFIRMACIÓN
  horarios: {
    confirmados: false,
    visitasTexto: 'Por confirmar con Secretaría',
    atencionSecretariaTexto: 'Por confirmar con Secretaría',
    donacionesTexto: 'Por confirmar con Secretaría'
  },

  // POLÍTICA DE TRATAMIENTO DE DATOS PERSONALES
  politicaDatos: {
    confirmada: false,
    urlOficial: '', // Conectar enlace oficial a la política de datos del Centro / KroniX
    resumenDemo:
      'En esta demostración no se transmiten ni almacenan datos reales. Antes de publicar, deberá vincularse la Política de Tratamiento de Datos Personales autorizada por el Centro (Ley 1581 de 2012).'
  },

  // PWA — NOTIFICACIONES (DEMOSTRATIVO)
  pwa: {
    pushHabilitado: false,
    notaPush:
      'Vista demostrativa. Las notificaciones push no están activas en esta propuesta y requerirán autorización institucional y configuración de servidor.'
  }
});
