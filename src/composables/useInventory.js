import { ref, computed, watch } from 'vue'
import { isValidItem } from '../utils/types.js'

const STORAGE_KEY = 'game-inventory'

const inventory = ref([])

/**
 * Composable для управления инвентарем
 */
export function useInventory() {
  
  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          inventory.value = parsed.filter(isValidItem)
        }
      }
    } catch (error) {
      console.warn('Ошибка загрузки инвентаря из localStorage:', error)
      inventory.value = []
    }
  }

  const saveToStorage = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory.value))
    } catch (error) {
      console.warn('Ошибка сохранения инвентаря в localStorage:', error)
    }
  }

  if (inventory.value.length === 0) {
    loadFromStorage()
  }

  watch(inventory, saveToStorage, { deep: true })

  /**
   * Добавить предмет в инвентарь
   * @param {Object} item - Предмет для добавления
   */
  const addItem = (item) => {
    if (!isValidItem(item)) {
      console.warn('Попытка добавить невалидный предмет:', item)
      return false
    }

    const existingIndex = inventory.value.findIndex(invItem => invItem.id === item.id)
    
    if (existingIndex !== -1) {
      inventory.value[existingIndex].quantity += item.quantity
    } else {
      inventory.value.push({ ...item })
    }
    
    return true
  }

  /**
   * Увеличить количество предмета
   * @param {string} itemId - ID предмета
   * @param {number} amount - Количество для добавления (по умолчанию 1)
   */
  const increaseQuantity = (itemId, amount = 1) => {
    const item = inventory.value.find(item => item.id === itemId)
    if (item && amount > 0) {
      item.quantity += amount
    }
  }

  /**
   * Уменьшить количество предмета
   * @param {string} itemId - ID предмета
   * @param {number} amount - Количество для убавления (по умолчанию 1)
   */
  const decreaseQuantity = (itemId, amount = 1) => {
    const item = inventory.value.find(item => item.id === itemId)
    if (item && amount > 0) {
      item.quantity = Math.max(0, item.quantity - amount)
      
      if (item.quantity === 0) {
        removeItem(itemId)
      }
    }
  }

  /**
   * Удалить предмет из инвентаря
   * @param {string} itemId - ID предмета для удаления
   */
  const removeItem = (itemId) => {
    const index = inventory.value.findIndex(item => item.id === itemId)
    if (index !== -1) {
      inventory.value.splice(index, 1)
    }
  }

  /**
   * Очистить весь инвентарь
   */
  const clearInventory = () => {
    inventory.value = []
  }

  /**
   * Проверить есть ли предмет в инвентаре
   * @param {string} itemId - ID предмета
   * @returns {boolean}
   */
  const hasItem = (itemId) => {
    return inventory.value.some(item => item.id === itemId)
  }

  /**
   * Получить количество конкретного предмета
   * @param {string} itemId - ID предмета
   * @returns {number}
   */
  const getItemQuantity = (itemId) => {
    const item = inventory.value.find(item => item.id === itemId)
    return item ? item.quantity : 0
  }

  const totalItems = computed(() => {
    return inventory.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const totalWeight = computed(() => {
    return inventory.value.reduce((sum, item) => sum + (item.weight * item.quantity), 0)
  })

  const isEmpty = computed(() => inventory.value.length === 0)

  const itemCount = computed(() => inventory.value.length)

  return {
    inventory: computed(() => inventory.value),
    
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearInventory,
    hasItem,
    getItemQuantity,
    loadFromStorage,
    
    totalItems,
    totalWeight,
    isEmpty,
    itemCount
  }
}
