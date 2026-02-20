const useCombinedRefs = (...refs) => {
  return (node) => {
    refs.forEach((ref) => {
      if (!ref) {
        return; // Продолжаем, если ref не определён
      }

      if (typeof ref === 'function') {
        ref(node); // Вызываем функцию ref с новым узлом
      } else {
        ref.current = node; // Устанавливаем current для объекта ref
      }
    });
  };
};

export default useCombinedRefs;
