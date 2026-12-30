// Para comparar respuestas escritas: sin mayúsculas, espacios de más, símbolo £ ni punto final
export const clean = (t) => String(t || '').toLowerCase().replace(/[’`´]/g, "'").replace(/£/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
