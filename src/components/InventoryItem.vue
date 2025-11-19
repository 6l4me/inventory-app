<template>
  <div class="inventory-item" :class="{ 'mobile-card': isMobileView }">
      <div class="item-icon">
        <img v-if="item.icon.startsWith('/')" :src="item.icon" :alt="item.name" class="icon-image" />
        <span v-else class="icon">{{ item.icon }}</span>
      </div>

    <div class="item-info">
      <h3 class="item-name">{{ item.name }}</h3>
      <div class="item-details" v-if="isMobileView">
        <span class="detail">Количество: {{ item.quantity }}</span>
        <span class="detail">Вес: {{ formatWeight(item.weight) }} кг</span>
        <span class="detail">Общий вес: {{ formatWeight(totalItemWeight) }} кг</span>
      </div>
    </div>

    <div class="item-quantity" v-if="!isMobileView">
      {{ item.quantity }}
    </div>

    <div class="item-weight" v-if="!isMobileView">
      {{ formatWeight(item.weight) }} кг
    </div>

    <div class="item-total-weight" v-if="!isMobileView">
      {{ formatWeight(totalItemWeight) }} кг
    </div>

    <div class="item-actions">
      <button 
        @click="$emit('decrease', item.id)"
        :disabled="item.quantity <= 1"
        class="btn btn-small btn-secondary"
        :title="item.quantity <= 1 ? 'Нельзя уменьшить ниже 1' : 'Уменьшить количество'"
      >
        -
      </button>
      
      <button 
        @click="$emit('increase', item.id)"
        class="btn btn-small btn-primary"
        title="Увеличить количество"
      >
        +
      </button>
      
      <button 
        @click="$emit('remove', item.id)"
        class="btn btn-small btn-danger"
        title="Удалить предмет"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, inject } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
    validator: (item) => {
      return item && 
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.icon === 'string' &&
        typeof item.weight === 'number' &&
        typeof item.quantity === 'number'
    }
  }
})

defineEmits(['increase', 'decrease', 'remove'])

const isMobileView = inject('isMobileView', false)

const totalItemWeight = computed(() => {
  return props.item.weight * props.item.quantity
})

const formatWeight = (weight) => {
  return weight % 1 === 0 ? weight.toString() : weight.toFixed(1)
}
</script>

<style scoped>
.inventory-item {
  display: grid;
  grid-template-columns: 60px 1fr 80px 100px 120px 140px;
  gap: 16px;
  align-items: center;
  padding: 16px;
  background: #0f0f23;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  transition: background-color 0.2s ease;
  border: 1px solid #ff00ff;
}

.inventory-item:hover {
  background: #1a1a2e;
}

.item-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background: #ffd700;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  border: 1px solid #ffaa00;
}

.icon {
  font-size: 24px;
}

.icon-image {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.item-info {
  min-width: 0;
}

.item-name {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.item-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail {
  font-size: 14px;
  color: #00ffff;
  font-weight: 500;
}

.item-quantity,
.item-weight,
.item-total-weight {
  font-size: 14px;
  font-weight: 500;
  color: #ffd700;
  text-align: center;
}

.item-quantity {
  font-size: 16px;
  font-weight: 600;
  color: #00ff00;
}

.item-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.btn {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s ease;
  min-width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.btn-small {
  padding: 6px 10px;
  font-size: 12px;
  min-width: 32px;
  height: 32px;
}

.btn-primary {
  background: #00ff00;
  color: #000000;
  border: 1px solid #00ff00;
  font-weight: 600;
}

.btn-secondary {
  background: #ffff00;
  color: #000000;
  border: 1px solid #ffff00;
  font-weight: 600;
}

.btn-danger {
  background: #ff0040;
  color: white;
  border: 1px solid #ff0040;
  font-weight: 600;
}

.mobile-card {
  grid-template-columns: 60px 1fr auto;
  grid-template-areas: 
    "icon info actions"
    "icon details actions";
  gap: 12px;
  padding: 20px;
}

.mobile-card .item-icon {
  grid-area: icon;
  align-self: start;
}

.mobile-card .item-info {
  grid-area: info;
}

.mobile-card .item-details {
  grid-area: details;
  margin-top: 8px;
}

.mobile-card .item-actions {
  grid-area: actions;
  flex-direction: column;
  align-self: start;
}

@media (max-width: 768px) {
  .inventory-item:not(.mobile-card) {
    grid-template-columns: 50px 1fr 60px 80px 100px;
    gap: 8px;
    padding: 12px;
    font-size: 14px;
  }

  .item-icon {
    width: 40px;
    height: 40px;
  }

  .icon {
    font-size: 20px;
  }

  .item-name {
    font-size: 14px;
  }

  .item-actions {
    gap: 4px;
  }
}

@media (max-width: 480px) {
  .inventory-item:not(.mobile-card) {
    grid-template-columns: 40px 1fr 50px 60px;
    gap: 6px;
    padding: 10px;
  }

  .item-total-weight {
    display: none;
  }
}
</style>
