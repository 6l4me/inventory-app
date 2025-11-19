/**
 * Создает новый предмет инвентаря
 * @param {string} id - Уникальный идентификатор
 * @param {string} name - Название предмета
 * @param {string} icon - URL изображения или эмодзи
 * @param {number} weight - Вес одного предмета
 * @param {number} quantity - Количество предметов
 * @returns {Object} Объект предмета
 */
export function createItem(id, name, icon, weight, quantity = 1) {
  return {
    id,
    name,
    icon,
    weight,
    quantity
  }
}

/**
 * Проверяет валидность предмета
 * @param {Object} item - Предмет для проверки
 * @returns {boolean} Валиден ли предмет
 */
export function isValidItem(item) {
  return item &&
    typeof item.id === 'string' &&
    typeof item.name === 'string' &&
    typeof item.icon === 'string' &&
    typeof item.weight === 'number' &&
    typeof item.quantity === 'number' &&
    item.id.length > 0 &&
    item.name.length > 0 &&
    item.weight >= 0 &&
    item.quantity >= 0
}

/**
 * Предустановленные предметы в стиле GTA RP
 */
export const SAMPLE_ITEMS = [
  // Оружие
  createItem('pistol', 'Glock', '/src/assets/images/glock.png', 1.2),
  createItem('knife', 'Нож', '/src/assets/images/knife.png', 0.3),
  createItem('rifle', 'M4A1', '/src/assets/images/m4.png', 4.5),
  
  // Инструменты и предметы
  createItem('phone', 'Телефон', '/src/assets/images/phone.png', 0.2),
  createItem('laptop', 'Ноутбук', '/src/assets/images/laptop.png', 2.5),
  createItem('car_keys', 'Ключи от машины', '/src/assets/images/key.png', 0.1),
]
