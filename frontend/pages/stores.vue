<template>
  <div class="stores-layout">
    <div class="map-wrapper">
      <div id="map" class="map-canvas"></div>
      <div class="map-toolbox">
        <div v-show="!isDrawing && !isEditing" class="toolbox-group">
          <button @click="findNearest" class="tool-btn secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Find Me
          </button>
          <button @click="startDrawing" class="tool-btn primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Register New Shop
          </button>
        </div>
        <div v-show="isDrawing || isEditing" class="toolbox-group drawing-active card">
          <div class="toolbar-header">
            <span class="status-badge pulse">{{ isDrawing ? 'NEW REGISTRATION' : 'EDITING ZONE' }}</span>
            <p>Click map to add points. Drag points to move.</p>
          </div>
          <div class="toolbar-actions">
            <button @click="undoPoint" class="tool-btn sm" :disabled="tempPoints.length === 0">Undo</button>
            <button @click="finishShape" class="tool-btn sm primary" :disabled="tempPoints.length < 3">Finish Shape</button>
            <button @click="cancelWorkflow" class="tool-btn sm danger">Cancel</button>
          </div>
        </div>
      </div>
      <Transition name="fade">
        <div v-if="showForm" class="modal-overlay">
          <div class="modal-content card">
            <h2>{{ isEditing ? 'Update Shop Zone' : 'Register Your Shop' }}</h2>
            <p class="subtitle">Boundary mapping complete ({{ tempPoints.length }} nodes)</p>
            <div class="form-body">
              <div class="form-group">
                <label>SHOP NAME</label>
                <input v-model="formData.name" placeholder="Faisal Kimz - Gulu West" class="tool-input" />
              </div>
              <div class="form-group">
                <label>OFFICIAL ADDRESS</label>
                <input v-model="formData.address" placeholder="Main Street, Gulu Town" class="tool-input" />
              </div>
            </div>
            <div class="modal-footer">
              <button @click="saveStore" class="tool-btn primary full">{{ isEditing ? 'Update Shop' : 'Confirm Registration' }}</button>
              <button @click="showForm = false" class="tool-btn block">Back to Map</button>
            </div>
          </div>
        </div>
      </Transition>
    </div>
    <div class="stores-sidebar">
      <div class="sidebar-head">
        <h1>Faisal Kimz <span class="highlight">Map Tool</span></h1>
        <p>Manage and map local store coverage</p>
      </div>
      <div class="stores-list">
        <div v-if="loading" class="loader">Loading Mapping Data...</div>
        <div 
          v-for="store in stores" 
          :key="store.id" 
          class="map-store-card"
          :class="{ selected: selectedStoreId === store.id }"
          @click="handleStoreClick(store)"
        >
          <div class="card-meta">
            <span class="nodes-badge">{{ store.zonePoints ? store.zonePoints.length : 0 }} nodes</span>
            <div class="actions-mini" v-if="selectedStoreId === store.id">
              <button @click.stop="startEditing(store)" class="edit-btn">EDIT ZONE</button>
              <button @click.stop="deleteStore(store.id)" class="edit-btn danger-text">DELETE</button>
            </div>
          </div>
          <h3>{{ store.name }}</h3>
          <p>{{ store.address }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, reactive } from 'vue'

const stores = ref([])
const loading = ref(true)
const selectedStoreId = ref(null)
const isDrawing = ref(false)
const isEditing = ref(false)
const showForm = ref(false)
const tempPoints = ref([])
const formData = reactive({ name: '', address: '' })

let map = null
let markerLayers = []
let polygonLayers = []
let drawingMarkers = []
let drawingPolyline = null
let drawingPolygon = null
let userMarker = null

const initialData = [
  { id: 1, name: 'Faisal Kimz HQ', address: 'Pece Stadium Rd, Gulu', lat: 2.7634, lng: 32.3050, zonePoints: [[2.765, 32.303], [2.765, 32.307], [2.762, 32.307], [2.762, 32.303]] },
  { id: 2, name: 'Layibi Hub', address: 'Layibi Division, Gulu', lat: 2.7523, lng: 32.2741, zonePoints: [[2.755, 32.271], [2.755, 32.277], [2.750, 32.277], [2.750, 32.271]] }
]

onMounted(() => {
  loadStores()
  const checkLeaflet = setInterval(() => {
    if (window.L) {
      clearInterval(checkLeaflet)
      initMap()
    }
  }, 100)
})

const loadStores = () => {
  if (process.client) {
    const saved = localStorage.getItem('fk_stores')
    if (saved) {
      stores.value = JSON.parse(saved)
    } else {
      stores.value = [...initialData]
    }
  }
}

const persistStores = () => {
  if (process.client) {
    localStorage.setItem('fk_stores', JSON.stringify(stores.value))
  }
}

const deleteStore = (id) => {
  if (confirm('Delete this shop and zone?')) {
    stores.value = stores.value.filter(s => s.id !== id)
    persistStores()
    refreshLayers()
  }
}

const initMap = () => {
  loading.value = false
  map = window.L.map('map', { zoomControl: false }).setView([2.7634, 32.2900], 14)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: 'Faisal Kimz Map Engine'
  }).addTo(map)
  window.L.control.zoom({ position: 'bottomright' }).addTo(map)
  refreshLayers()
  map.on('click', (e) => {
    if (isDrawing.value || isEditing.value) {
      addPoint(e.latlng)
    }
  })
}

const refreshLayers = () => {
  markerLayers.forEach(m => m.remove())
  polygonLayers.forEach(p => p.remove())
  markerLayers = []
  polygonLayers = []
  stores.value.forEach(store => {
    const isSelected = selectedStoreId.value === store.id
    const icon = window.L.divIcon({
      className: 'fk-marker',
      html: `<div class="marker-dot ${isSelected ? 'active' : ''}">FK</div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    })
    const marker = window.L.marker([store.lat, store.lng], { icon }).addTo(map)
    marker.on('click', () => handleStoreClick(store))
    markerLayers.push(marker)
    if (store.zonePoints) {
      const poly = window.L.polygon(store.zonePoints, {
        color: isSelected ? '#4F46E5' : '#0F172A',
        weight: isSelected ? 3 : 1,
        fillOpacity: isSelected ? 0.2 : 0.05,
        fillColor: '#4F46E5'
      }).addTo(map)
      polygonLayers.push(poly)
    }
  })
}

const startDrawing = () => {
  isDrawing.value = true
  isEditing.value = false
  clearDrawingLayers()
  tempPoints.value = []
  formData.name = ''
  formData.address = ''
}

const startEditing = (store) => {
  isEditing.value = true
  isDrawing.value = false
  selectedStoreId.value = store.id
  formData.name = store.name
  formData.address = store.address
  tempPoints.value = [...store.zonePoints]
  clearDrawingLayers()
  tempPoints.value.forEach((p, idx) => {
    createEditableMarker({ lat: p[0], lng: p[1] }, idx)
  })
  updateDrawingVisuals()
}

const createEditableMarker = (latlng, idx) => {
  const m = window.L.circleMarker(latlng, { radius: 6, color: '#4F46E5', fillOpacity: 1, interactive: true, pane: 'markerPane' }).addTo(map)
  m.on('mousedown', (e) => {
    window.L.DomEvent.stopPropagation(e)
    const onMouseMove = (moveEvent) => {
      const newLatlng = map.mouseEventToLatLng(moveEvent)
      m.setLatLng(newLatlng)
      tempPoints.value[idx] = [newLatlng.lat, newLatlng.lng]
      updateDrawingVisuals()
    }
    const onMouseUp = () => {
      map.off('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
    map.on('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  })
  drawingMarkers.push(m)
}

const addPoint = (latlng) => {
  const idx = tempPoints.value.length
  tempPoints.value.push([latlng.lat, latlng.lng])
  createEditableMarker(latlng, idx)
  updateDrawingVisuals()
}

const undoPoint = () => {
  tempPoints.value.pop()
  const m = drawingMarkers.pop()
  if (m) m.remove()
  updateDrawingVisuals()
}

const updateDrawingVisuals = () => {
  if (drawingPolyline) map.removeLayer(drawingPolyline)
  drawingPolyline = window.L.polyline(tempPoints.value, { color: '#4F46E5', dashArray: '5, 8' }).addTo(map)
}

const finishShape = () => {
  if (drawingPolyline) map.removeLayer(drawingPolyline)
  drawingPolygon = window.L.polygon(tempPoints.value, { color: '#4F46E5', fillOpacity: 0.3 }).addTo(map)
  showForm.value = true
}

const saveStore = () => {
  const lats = tempPoints.value.map(p => p[0])
  const lngs = tempPoints.value.map(p => p[1])
  const center = [lats.reduce((a, b) => a + b) / lats.length, lngs.reduce((a, b) => a + b) / lngs.length]
  if (isEditing.value) {
    const idx = stores.value.findIndex(s => s.id === selectedStoreId.value)
    stores.value[idx] = { ...stores.value[idx], name: formData.name, address: formData.address, zonePoints: [...tempPoints.value], lat: center[0], lng: center[1] }
  } else {
    stores.value.push({
      id: Date.now(),
      name: formData.name,
      address: formData.address,
      lat: center[0],
      lng: center[1],
      zonePoints: [...tempPoints.value]
    })
  }
  persistStores()
  cancelWorkflow()
  refreshLayers()
}

const cancelWorkflow = () => {
  isDrawing.value = false
  isEditing.value = false
  showForm.value = false
  clearDrawingLayers()
}

const clearDrawingLayers = () => {
  drawingMarkers.forEach(m => m.remove())
  drawingMarkers = []
  if (drawingPolyline) map.removeLayer(drawingPolyline)
  if (drawingPolygon) map.removeLayer(drawingPolygon)
}

const handleStoreClick = (store) => {
  selectedStoreId.value = store.id
  map.flyTo([store.lat, store.lng], 15)
  refreshLayers()
}

const findNearest = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const latlng = [pos.coords.latitude, pos.coords.longitude]
      if (userMarker) userMarker.remove()
      userMarker = window.L.marker(latlng).addTo(map).bindPopup("You're here").openPopup()
      map.flyTo(latlng, 14)
    })
  }
}

onUnmounted(() => { if (map) map.remove() })
</script>

<style>
.fk-marker { display: flex; align-items: center; justify-content: center; }
.marker-dot {
  width: 32px; height: 32px; background: #0F172A; color: white; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 11px;
  border: 4px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.2); transition: all 0.3s;
}
.marker-dot.active { background: #4F46E5; transform: scale(1.2); }
</style>

<style scoped>
.stores-layout { display: flex; height: calc(100vh - 80px); background: #F8FAFC; overflow: hidden; }
.map-wrapper { flex: 1; position: relative; }
.map-canvas { width: 100%; height: 100%; }
.map-toolbox {
  position: absolute; top: 24px; left: 50%; transform: translateX(-50%);
  z-index: 1000; display: flex; gap: 12px;
}
.toolbox-group { display: flex; gap: 12px; }
.drawing-active {
  background: white; padding: 16px 24px; border-radius: 100px;
  display: flex; align-items: center; gap: 24px; border: 1px solid #E2E8F0;
}
.toolbar-header p { font-size: 11px; color: #64748B; font-weight: 600; text-transform: uppercase; }
.status-badge { font-size: 9px; font-weight: 900; color: #4F46E5; margin-bottom: 2px; display: block; }
.tool-btn {
  display: flex; align-items: center; gap: 8px; padding: 10px 20px;
  border-radius: 100px; font-weight: 700; font-size: 14px; cursor: pointer;
  transition: all 0.3s; border: none; box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}
.tool-btn.primary { background: #4F46E5; color: white; }
.tool-btn.secondary { background: white; color: #0F172A; }
.tool-btn.danger { background: #EF4444; color: white; }
.tool-btn.sm { padding: 6px 12px; font-size: 12px; }
.tool-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.stores-sidebar { width: 400px; background: white; border-left: 1px solid #E2E8F0; display: flex; flex-direction: column; }
.sidebar-head { padding: 32px; border-bottom: 1px solid #F1F5F9; }
.sidebar-head h1 { font-size: 1.4rem; font-weight: 900; }
.highlight { color: #4F46E5; }
.sidebar-head p { color: #64748B; font-size: 0.9rem; }
.stores-list { flex: 1; overflow-y: auto; padding: 12px; }
.map-store-card {
  padding: 24px; border-radius: 16px; margin-bottom: 12px;
  cursor: pointer; border: 1px solid #F1F5F9; transition: all 0.3s;
}
.map-store-card:hover { background: #F8FAFC; }
.map-store-card.selected { background: #EEF2FF; border-color: #C7D2FE; }
.card-meta { display: flex; justify-content: space-between; margin-bottom: 8px; }
.nodes-badge { font-size: 9px; font-weight: 800; background: #E2E8F0; padding: 2px 6px; border-radius: 4px; }
.edit-btn { font-size: 9px; font-weight: 900; color: #4F46E5; background: none; border: none; cursor: pointer; margin-left: 8px; }
.danger-text { color: #EF4444 !important; }
.map-store-card h3 { font-size: 1.1rem; font-weight: 800; color: #0F172A; }
.map-store-card p { font-size: 0.85rem; color: #64748B; }
.modal-overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(4px);
  z-index: 2000; display: flex; align-items: center; justify-content: center;
}
.modal-content { background: white; width: 420px; padding: 32px; border-radius: 24px; }
.modal-content h2 { font-size: 1.5rem; font-weight: 900; margin-bottom: 8px; }
.subtitle { font-size: 0.9rem; color: #64748B; margin-bottom: 24px; }
.tool-input { width: 100%; padding: 14px; border-radius: 12px; border: 1px solid #E2E8F0; margin-top: 6px; }
@keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
.pulse { animation: pulse 1.5s infinite; }
@media (max-width: 768px) {
  .stores-layout { flex-direction: column; }
  .map-wrapper { height: 400px; }
  .stores-sidebar { width: 100%; }
}
</style>
