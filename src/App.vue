<template>
  <div id="app">
    <header class="app-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <h1>GTA RP</h1>
        <p class="subtitle">ROLEPLAY SERVER • STRAWBERRY</p>
        <div class="server-info">
          <span class="server-status">🟢 ONLINE</span>
          <span class="player-count">247 PLAYERS</span>
        </div>
      </div>
    </header>

    <main class="main">
      <AddItemForm @add-item="handleAddItem" />

      <InventorySummary
        :total-items="totalItems"
        :total-weight="totalWeight"
        :item-count="itemCount"
        :is-empty="isEmpty"
        :inventory="inventory"
        @clear-inventory="handleClearInventory"
      />

      <div class="inventory-container">
        <InventoryHeader
          :is-mobile-view="isMobileView"
          :is-empty="isEmpty"
          @toggle-view="toggleView"
        />

        <div class="inventory-content" v-if="!isEmpty">
          <InventoryItem
            v-for="item in inventory"
            :key="item.id"
            :item="item"
            @increase="handleIncreaseQuantity"
            @decrease="handleDecreaseQuantity"
            @remove="handleRemoveItem"
          />
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, provide, onMounted } from 'vue'
import { useInventory } from './composables/useInventory.js'
import AddItemForm from './components/AddItemForm.vue'
import InventorySummary from './components/InventorySummary.vue'
import InventoryHeader from './components/InventoryHeader.vue'
import InventoryItem from './components/InventoryItem.vue'

const {
  inventory,
  addItem,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearInventory,
  totalItems,
  totalWeight,
  isEmpty,
  itemCount
} = useInventory()

const isMobileView = ref(false)

provide('isMobileView', isMobileView)

const handleAddItem = (item) => {
  const success = addItem(item)
  if (success) {
    console.log('Предмет добавлен:', item.name)
  }
}

const handleIncreaseQuantity = (itemId) => {
  increaseQuantity(itemId, 1)
}

const handleDecreaseQuantity = (itemId) => {
  decreaseQuantity(itemId, 1)
}

const handleRemoveItem = (itemId) => {
  removeItem(itemId)
}

const handleClearInventory = () => {
  if (confirm('Вы уверены, что хотите очистить весь инвентарь?')) {
    clearInventory()
  }
}

const toggleView = () => {
  if (window.innerWidth <= 768) {
    return
  }
  
  isMobileView.value = !isMobileView.value
  localStorage.setItem('inventory-mobile-view', isMobileView.value.toString())
}

onMounted(() => {
  const checkScreenSize = () => {
    if (window.innerWidth <= 768) {
      isMobileView.value = true
    } else {
      const savedView = localStorage.getItem('inventory-mobile-view')
      if (savedView !== null) {
        isMobileView.value = savedView === 'true'
      }
    }
  }

  checkScreenSize()

  window.addEventListener('resize', checkScreenSize)
})
</script>

<style scoped>
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  max-width: 100%;
  margin: 0 auto;
  padding: 20px;
  background: #1a1a2e;
  min-height: 100vh;
  color: #e2e8f0;
}

.app-header {
  text-align: center;
  background: #16213e;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  margin-bottom: 30px;
  border: 1px solid #00ffff;
}

.app-header h1 {
  margin: 0 0 15px 0;
  color: #ffffff;
  font-size: 2.5em;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.subtitle {
  margin: 0 0 20px 0;
  color: #00ffff;
  font-size: 1.1em;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.server-info {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 15px;
}

.server-status, .player-count {
  padding: 8px 16px;
  background: #0f0f23;
  border: 1px solid #00ffff;
  border-radius: 6px;
  font-size: 0.9em;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #00ffff;
}

.main {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.inventory-container {
  background: #16213e;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  overflow: hidden;
  border: 1px solid #ff00ff;
}

.inventory-content {
  padding: 0 24px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (max-width: 768px) {
  #app {
    padding: 16px;
  }
  
  .app-header {
    padding: 20px;
  }
  
  .app-header h1 {
    font-size: 2em;
  }
  
  .inventory-content {
    padding: 0 16px 16px 16px;
    gap: 8px;
  }
}

@media (max-width: 480px) {
  #app {
    padding: 12px;
  }
  
  .app-header {
    padding: 16px;
  }
  
  .app-header h1 {
    font-size: 1.8em;
  }
  
  .app-header p {
    font-size: 1em;
  }
  
  .inventory-content {
    padding: 0 12px 12px 12px;
  }
}
</style>
