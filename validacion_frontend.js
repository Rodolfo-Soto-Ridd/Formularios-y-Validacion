const validateFile = (file) => {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!file) return 'Archivo requerido';

  if (file.size > maxSize) {
    return 'El archivo no puede superar 5MB';
  }

  if (!allowedTypes.includes(file.type)) {
    return 'Solo se permiten imágenes JPG, PNG o WebP';
  }

  return null; // Válido
};