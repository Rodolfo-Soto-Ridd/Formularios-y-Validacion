const compressImage = async (file, maxWidth = 1920) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Calcular nuevas dimensiones manteniendo aspect ratio
      const ratio = Math.min(maxWidth / img.width, 1);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;

      // Dibujar imagen comprimida
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // Convertir a blob con compresión
      canvas.toBlob(resolve, 'image/jpeg', 0.8); // 80% calidad
    };

    img.src = URL.createObjectURL(file);
  });
};