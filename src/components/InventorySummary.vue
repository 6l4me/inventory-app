<template>
  <div class="inventory-summary">
    <div class="summary-card">
      <div class="summary-info">
        <div class="summary-label">Всего предметов</div>
        <div class="summary-value">{{ totalItems }}</div>
      </div>
    </div>

    <div class="summary-card">
      <div class="summary-info">
        <div class="summary-label">Общий вес</div>
        <div class="summary-value">{{ formatWeight(totalWeight) }} KG</div>
      </div>
    </div>

    <div class="summary-card">
      <div class="summary-info">
        <div class="summary-label">Тип предмета</div>
        <div class="summary-value">{{ itemCount }}</div>
      </div>
    </div>

    <div class="summary-actions" v-if="!isEmpty">
      <button 
        @click="$emit('clear-inventory')"
        class="btn btn-danger btn-clear"
        title="Очистить весь инвентарь"
      >
       Очистить покупки
      </button>
      
      <button 
        @click="exportInventory"
        class="btn btn-secondary btn-export"
        title="Экспортировать инвентарь в JSON"
      >
        Сохранить закуп
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  totalItems: {
    type: Number,
    required: true
  },
  totalWeight: {
    type: Number,
    required: true
  },
  itemCount: {
    type: Number,
    required: true
  },
  isEmpty: {
    type: Boolean,
    required: true
  },
  inventory: {
    type: Array,
    required: true
  }
})

defineEmits(['clear-inventory'])

const averageWeight = computed(() => {
  if (props.totalItems === 0) return 0
  return props.totalWeight / props.totalItems
})

const formatWeight = (weight) => {
  return weight % 1 === 0 ? weight.toString() : weight.toFixed(1)
}

const exportInventory = () => {
  const dataStr = JSON.stringify(props.inventory, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  
  const link = document.createElement('a')
  link.href = URL.createObjectURL(dataBlob)
  link.download = `inventory-${new Date().toISOString().split('T')[0]}.json`
  link.click()
  
  URL.revokeObjectURL(link.href)
}
</script>

<style scoped>
.inventory-summary {
  background: #16213e;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  margin-bottom: 24px;
  border: 1px solid #00ffff;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  margin-bottom: 12px;
  background: #0f0f23;
  border-radius: 8px;
  border-left: 4px solid #00ffff;
  transition: background-color 0.2s ease;
  border: 1px solid #00ffff;
}

.summary-card:hover {
  background: #1a1a2e;
}

.summary-card:last-of-type {
  margin-bottom: 20px;
}

.summary-icon {
  font-size: 28px;
  min-width: 40px;
  text-align: center;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
}

.summary-info {
  flex: 1;
}

.summary-label {
  font-size: 14px;
  color: #00ffff;
  margin-bottom: 4px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.summary-value {
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1;
}

.summary-actions {
  display: flex;
  gap: 12px;
  padding-top: 16px;
  border-top: 2px solid #e2e8f0;
}

.btn {
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-danger {
  background: #ff0040;
  color: white;
  border: 1px solid #ff0040;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-secondary {
  background: #00ffff;
  color: #000000;
  border: 1px solid #00ffff;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-clear {
  flex: 1;
}

.btn-export {
  flex: 1;
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #718096;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.7;
}

.empty-message h3 {
  margin: 0 0 8px 0;
  color: #4a5568;
  font-size: 20px;
}

.empty-message p {
  margin: 0;
  font-size: 16px;
}

/* Адаптивность */
@media (max-width: 768px) {
  .inventory-summary {
    padding: 16px;
  }
  
  .summary-card {
    padding: 12px;
    gap: 12px;
  }
  
  .summary-icon {
    font-size: 24px;
    min-width: 32px;
  }
  
  .summary-value {
    font-size: 20px;
  }
  
  .summary-actions {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .summary-card {
    padding: 10px;
    gap: 10px;
  }
  
  .summary-icon {
    font-size: 20px;
    min-width: 28px;
  }
  
  .summary-label {
    font-size: 12px;
  }
  
  .summary-value {
    font-size: 18px;
  }
  
  .empty-icon {
    font-size: 48px;
  }
  
  .empty-message h3 {
    font-size: 18px;
  }
  
  .empty-message p {
    font-size: 14px;
  }
}
</style>
