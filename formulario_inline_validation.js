// ❌ Mal: Validación solo al enviar
const handleSubmit = (e) => {
  e.preventDefault();
  const errors = validateAllFields(formData);
  setErrors(errors); // Usuario ve todos los errores a la vez
};

// ✅ Bien: Validación instantánea por campo
const validateEmail = (email) => {
  if (!email) return 'El email es requerido';
  if (!email.includes('@')) return 'Formato de email inválido';
  return null;
};

const handleEmailChange = (e) => {
  const error = validateEmail(e.target.value);
  setFieldErrors(prev => ({ ...prev, email: error }));
};