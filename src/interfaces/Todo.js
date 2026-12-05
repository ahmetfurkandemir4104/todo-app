// Todo veri modeli (Interface)
// Bir görevin hangi alanlardan oluştuğunu tanımlar.

/**
 * @typedef {Object} Todo
 * @property {number} id         - Benzersiz kimlik
 * @property {string} title      - Görev metni
 * @property {boolean} completed - Tamamlandı mı?
 * @property {string} createdAt  - Oluşturulma zamanı (ISO tarih)
 */

/**
 * Yeni bir Todo nesnesi oluşturur.
 * @param {string} title
 * @returns {Todo}
 */
export const createTodo = (title) => ({
  id: Date.now(),
  title: title.trim(),
  completed: false,
  createdAt: new Date().toISOString(),
});