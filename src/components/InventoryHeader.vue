<template>
  <div class="inventory-header">
    <div class="header-content">
      <h2>Инвентарь</h2>
      <div class="header-controls">
        <button 
          @click="$emit('toggle-view')"
          class="btn btn-secondary view-toggle desktop-only"
          :title="isMobileView ? 'Переключить на табличный вид' : 'Переключить на карточки'"
        >
          {{ isMobileView ? 'Сделать таблицей' : 'Сделать карточками' }}
        </button>
      </div>
    </div>

    <div v-if="!isMobileView && !isEmpty" class="table-headers">
      <div class="header-icon">Предмет</div>
      <div class="header-name">Название</div>
      <div class="header-quantity">Кол-во</div>
      <div class="header-weight">Вес</div>
      <div class="header-total">Общий вес</div>
      <div class="header-actions">Действия</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isMobileView: {
    type: Boolean,
    required: true
  },
  isEmpty: {
    type: Boolean,
    required: true
  }
})


defineEmits(['toggle-view'])
</script>

<style scoped>
.inventory-header {
  background: #16213e;
  border-radius: 12px 12px 0 0;
  padding: 20px 24px 0 24px;
  margin-bottom: 2px;
  border-bottom: none;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-content h2 {
  margin: 0;
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.header-controls {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 10px 16px;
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
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background: #00ffff;
  color: #000000;
  border: 1px solid #00ffff;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.table-headers {
  display: grid;
  grid-template-columns: 60px 1fr 80px 100px 120px 140px;
  gap: 16px;
  align-items: center;
  padding: 12px 16px;
  background: #0f0f23;
  border-radius: 8px;
  font-weight: 600;
  color: #00ffff;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 16px;
  border: 1px solid #00ffff;
}

.header-icon,
.header-quantity,
.header-weight,
.header-total {
  text-align: center;
}

.header-actions {
  text-align: right;
}

/* Адаптивность */
@media (max-width: 768px) {
  .inventory-header {
    padding: 16px 20px 0 20px;
  }
  
  .header-content {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
  
  .header-content h2 {
    text-align: center;
    font-size: 20px;
  }
  
  .desktop-only {
    display: none !important;
  }
  
  .table-headers {
    grid-template-columns: 50px 1fr 60px 80px 100px;
    gap: 8px;
    padding: 10px 12px;
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .inventory-header {
    padding: 12px 16px 0 16px;
  }
  
  .header-content h2 {
    font-size: 18px;
  }
  
  .btn {
    padding: 8px 12px;
    font-size: 12px;
  }
  
  .table-headers {
    grid-template-columns: 40px 1fr 50px 60px;
    gap: 6px;
    padding: 8px 10px;
    font-size: 11px;
  }
  
  .header-total {
    display: none;
  }
}
</style>
