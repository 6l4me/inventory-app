<template>
  <div class="add-item-form">
    <div class="form-header">
      <h2>Магазин со всякими бафами</h2>
    </div>
    
    <div class="quick-add-section">
      <h3>Быстрая покупка:</h3>
      <div class="sample-items">
        <button
          v-for="sampleItem in sampleItems"
          :key="sampleItem.id"
          @click="addSampleItem(sampleItem)"
          class="sample-item-btn"
          :title="`Добавить ${sampleItem.name} (${sampleItem.weight} кг)`"
        >
          <img v-if="sampleItem.icon.startsWith('/')" :src="sampleItem.icon" :alt="sampleItem.name" class="sample-icon-image" />
          <span v-else class="sample-icon">{{ sampleItem.icon }}</span>
          <span class="sample-name">{{ sampleItem.name }}</span>
        </button>
      </div>
    </div>

    <div class="custom-add-section">
      <h3>Создать предмет</h3>
      
      <form @submit.prevent="addCustomItem" class="custom-form">
        <div class="form-row">
          <div class="form-group">
            <label for="itemName">Название:</label>
            <input
              id="itemName"
              v-model="customItem.name"
              type="text"
              placeholder="Например: Дробовик"
              class="form-input"
              required
            >
          </div>
          
          <div class="form-group">
            <label for="itemIcon">Иконка:</label>
            <div class="icon-selector">
              <div class="custom-select" @click="toggleDropdown">
                <div class="selected-option">
                  <img v-if="customItem.icon" :src="customItem.icon" :alt="selectedIconLabel" class="selected-icon" />
                  <span>{{ selectedIconLabel || 'Выберите иконку' }}</span>
                  <span class="dropdown-arrow">▼</span>
                </div>
                <div v-if="isDropdownOpen" class="dropdown-options">
                  <div 
                    v-for="iconOption in availableIcons" 
                    :key="iconOption.value"
                    @click="selectIcon(iconOption)"
                    class="dropdown-option"
                  >
                    <img :src="iconOption.image" :alt="iconOption.label" class="option-icon" />
                    <span>{{ iconOption.label }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="itemWeight">Вес (кг):</label>
            <input
              id="itemWeight"
              v-model.number="customItem.weight"
              type="number"
              step="0.1"
              min="0"
              placeholder="1.5"
              class="form-input"
              required
            >
          </div>
          
          <div class="form-group">
            <label for="itemQuantity">Количество:</label>
            <input
              id="itemQuantity"
              v-model.number="customItem.quantity"
              type="number"
              min="1"
              placeholder="1"
              class="form-input"
              required
            >
          </div>
        </div>

        <button 
          type="submit" 
          :disabled="!isFormValid"
          class="btn btn-primary btn-large"
        >
          Добавить предмет
        </button>
      </form>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { createItem, SAMPLE_ITEMS } from '../utils/types.js'

const emit = defineEmits(['add-item'])

const sampleItems = ref(SAMPLE_ITEMS)

const availableIcons = computed(() => {
  const pngImages = [
    { value: '/src/assets/images/glock.png', label: 'Glock', image: '/src/assets/images/glock.png' },
    { value: '/src/assets/images/knife.png', label: 'Нож', image: '/src/assets/images/knife.png' },
    { value: '/src/assets/images/m4.png', label: 'M4A1', image: '/src/assets/images/m4.png' },
    { value: '/src/assets/images/phone.png', label: 'Телефон', image: '/src/assets/images/phone.png' },
    { value: '/src/assets/images/laptop.png', label: 'Ноутбук', image: '/src/assets/images/laptop.png' },
    { value: '/src/assets/images/key.png', label: 'Ключи', image: '/src/assets/images/key.png' }
  ]
  
  return pngImages
})

const customItem = ref({
  name: '',
  icon: '',
  weight: 1,
  quantity: 1
})

const isDropdownOpen = ref(false)

const selectedIconLabel = computed(() => {
  const selected = availableIcons.value.find(icon => icon.value === customItem.value.icon)
  return selected ? selected.label : ''
})

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const selectIcon = (iconOption) => {
  customItem.value.icon = iconOption.value
  isDropdownOpen.value = false
}

const isFormValid = computed(() => {
  return customItem.value.name.trim().length > 0 &&
         customItem.value.icon.trim().length > 0 &&
         customItem.value.weight > 0 &&
         customItem.value.quantity > 0
})

const addSampleItem = (sampleItem) => {
  const newItem = createItem(
    sampleItem.id,
    sampleItem.name,
    sampleItem.icon,
    sampleItem.weight,
    1
  )
  emit('add-item', newItem)
}

const addCustomItem = () => {
  if (!isFormValid.value) return

  const id = customItem.value.name.toLowerCase()
    .replace(/[^a-zа-я0-9]/gi, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') + '-' + Date.now()

  const newItem = createItem(
    id,
    customItem.value.name.trim(),
    customItem.value.icon.trim(),
    customItem.value.weight,
    customItem.value.quantity
  )

  emit('add-item', newItem)
  
  resetForm()
}

const resetForm = () => {
  customItem.value = {
    name: '',
    icon: '',
    weight: 1,
    quantity: 1
  }
}

const formatWeight = (weight) => {
  return weight % 1 === 0 ? weight.toString() : weight.toFixed(1)
}
</script>

<style scoped>
.add-item-form {
  background: #16213e;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  margin-bottom: 24px;
  border: 1px solid #ffd700;
}

.form-header {
  text-align: center;
  margin-bottom: 24px;
}

.add-item-form h2 {
  margin: 0 0 10px 0;
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.form-subtitle {
  color: #ffd700;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.add-item-form h3 {
  margin: 0 0 16px 0;
  color: #00ffff;
  font-size: 18px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.quick-add-section {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #00ffff;
}

.sample-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}

.sample-item-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: purple;
  border: 1px solid #ffd700;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  text-align: left;
  color: #e2e8f0;
  font-weight: 500;
}

.sample-item-btn:hover {
  background: #1a1a2e;
  color: #ffffff;
}

.sample-icon {
  font-size: 20px;
  min-width: 24px;
}

.sample-icon-image {
  width: 24px;
  height: 24px;
  object-fit: contain;
  min-width: 24px;
}

.sample-name {
  font-weight: 500;
  font-size: 14px;
}

.custom-add-section {
  margin-bottom: 24px;
}

.custom-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  color: #00ffff;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.form-input {
  padding: 12px 16px;
  border: 1px solid #00ffff;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.2s ease;
  background: #0f0f23;
  color: #e2e8f0;
  font-weight: 500;
}

.form-input::placeholder {
  color: rgba(226, 232, 240, 0.6);
}

.form-input:focus {
  outline: none;
  border-color: #ffffff;
  background: #1a1a2e;
}

.form-select {
  padding: 12px 16px;
  border: 1px solid #00ffff;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.2s ease;
  background: #0f0f23;
  color: #e2e8f0;
  font-weight: 500;
  cursor: pointer;
}

.form-select:focus {
  outline: none;
  border-color: #ffffff;
  background: #1a1a2e;
}

.icon-selector {
  position: relative;
}

.custom-select {
  position: relative;
  cursor: pointer;
}

.selected-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border: 1px solid #00ffff;
  border-radius: 6px;
  background: #0f0f23;
  color: #e2e8f0;
  font-weight: 500;
  transition: border-color 0.2s ease;
}

.selected-option:hover {
  border-color: #ffffff;
  background: #1a1a2e;
}

.selected-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.dropdown-arrow {
  margin-left: auto;
  font-size: 12px;
  transition: transform 0.2s ease;
}

.dropdown-options {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: purple;
  border: 1px solid #00ffff;
  border-top: none;
  border-radius: 0 0 6px 6px;
  max-height: 200px;
  overflow-y: auto;
  z-index: 10;
}

.dropdown-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  cursor: pointer;
  color: #e2e8f0;
  transition: background-color 0.2s ease;
}

.dropdown-option:hover {
  background: #1a1a2e;
}

.option-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.btn-primary {
  background: #ff6b35;
  color: white;
  border: 1px solid #ff6b35;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 1px;
}

.btn-large {
  padding: 16px 32px;
  font-size: 18px;
  width: 100%;
}


@media (max-width: 768px) {
  .sample-items {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .add-item-form {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .sample-item-btn {
    padding: 10px 12px;
    gap: 8px;
  }
  
  .sample-name {
    font-size: 12px;
  }
  
  .sample-icon {
    font-size: 18px;
  }
}
</style>
