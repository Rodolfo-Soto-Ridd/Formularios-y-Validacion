const handleLike = async (postId) => {
  // 1. Actualizar UI inmediatamente (optimistic)
  setPosts(prev => prev.map(post =>
    post.id === postId
      ? { ...post, likes: post.likes + 1, likedByMe: true }
      : post
  ));

  try {
    // 2. Enviar al servidor
    await api.likePost(postId);
  } catch (error) {
    // 3. Revertir si hay error
    setPosts(prev => prev.map(post =>
      post.id === postId
      ? { ...post, likes: post.likes - 1, likedByMe: false }
      : post
    ));
    showError('No se pudo dar like. Intenta de nuevo.');
  }
};