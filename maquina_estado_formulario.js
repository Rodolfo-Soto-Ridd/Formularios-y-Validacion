const FORM_STATES = {
  IDLE: 'idle',       // Formulario listo para usar
  VALIDATING: 'validating', // Validando campos en tiempo real
  SUBMITTING: 'submitting', // Enviando datos al servidor
  SUCCESS: 'success', // Envío exitoso
  ERROR: 'error'      // Error en envío
};