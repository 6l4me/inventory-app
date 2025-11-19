/**
 * Утилиты для работы с изображениями и иконками
 */

/**
 * Получить URL изображения из папки assets/images
 * @param {string} imageName - Имя файла изображения
 * @returns {string} URL изображения
 */
export function getImageUrl(imageName) {
  return new URL(`../assets/images/${imageName}`, import.meta.url).href
}

/**
 * Получить URL иконки из папки assets/icons
 * @param {string} iconName - Имя файла иконки
 * @returns {string} URL иконки
 */
export function getIconUrl(iconName) {
  return new URL(`../assets/icons/${iconName}`, import.meta.url).href
}

/**
 * Проверить существование изображения
 * @param {string} imageUrl - URL изображения
 * @returns {Promise<boolean>} Существует ли изображение
 */
export function imageExists(imageUrl) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(true)
    img.onerror = () => resolve(false)
    img.src = imageUrl
  })
}

/**
 * Загрузить изображение с fallback
 * @param {string} primaryUrl - Основной URL изображения
 * @param {string} fallbackUrl - Резервный URL или эмодзи
 * @returns {Promise<string>} URL изображения или fallback
 */
export async function loadImageWithFallback(primaryUrl, fallbackUrl) {
  const exists = await imageExists(primaryUrl)
  return exists ? primaryUrl : fallbackUrl
}

/**
 * Предустановленные пути к изображениям предметов GTA RP
 */
export const ITEM_IMAGES = {
  // Оружие
  pistol: 'pistol.png',
  knife: 'knife.png',
  bat: 'bat.png',
  rifle: 'rifle.png',
  
  // Наркотики
  weed: 'weed.png',
  cocaine: 'cocaine.png',
  pills: 'pills.png',
  medkit: 'medkit.png',
  
  // Деньги и ценности
  cash: 'cash.png',
  gold: 'gold.png',
  diamond: 'diamond.png',
  watch: 'watch.png',
  
  // Инструменты
  lockpick: 'lockpick.png',
  phone: 'phone.png',
  laptop: 'laptop.png',
  car_keys: 'car-keys.png',
  
  // Еда и напитки
  burger: 'burger.png',
  beer: 'beer.png',
  energy_drink: 'energy-drink.png',
  cigarettes: 'cigarettes.png',
  
  // Одежда
  mask: 'mask.png',
  vest: 'vest.png',
  sunglasses: 'sunglasses.png',
  cap: 'cap.png'
}

/**
 * Получить изображение предмета по ID
 * @param {string} itemId - ID предмета
 * @param {string} fallbackEmoji - Эмодзи как fallback
 * @returns {Promise<string>} URL изображения или эмодзи
 */
export async function getItemImage(itemId, fallbackEmoji = '📦') {
  const imageName = ITEM_IMAGES[itemId]
  if (!imageName) {
    return fallbackEmoji
  }
  
  const imageUrl = getImageUrl(imageName)
  return await loadImageWithFallback(imageUrl, fallbackEmoji)
}
