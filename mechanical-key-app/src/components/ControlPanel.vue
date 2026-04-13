<template>
  <div class="control-panel">
    <div class="panel-header">
      <div class="panel-line"></div>
      <span class="panel-title">控制面板</span>
      <div class="panel-line"></div>
    </div>
    
    <div class="controls">
      <!-- 音效开关 -->
      <div class="control-item">
        <div class="toggle-switch" @click="toggleSound">
          <div class="toggle-track" :class="{ 'active': soundEnabled }">
            <div class="toggle-thumb" :class="{ 'active': soundEnabled }">
              <span class="thumb-icon">{{ soundEnabled ? '🔊' : '🔇' }}</span>
            </div>
          </div>
          <span class="toggle-label">音效</span>
        </div>
      </div>
      
      <!-- 置顶开关 -->
      <div class="control-item">
        <div class="toggle-switch" @click="toggleAlwaysOnTop">
          <div class="toggle-track" :class="{ 'active': alwaysOnTop }">
            <div class="toggle-thumb" :class="{ 'active': alwaysOnTop }">
              <span class="thumb-icon">{{ alwaysOnTop ? '📌' : '📍' }}</span>
            </div>
          </div>
          <span class="toggle-label">置顶</span>
        </div>
      </div>
      
      <!-- 最小化按钮 -->
      <div class="control-item">
        <button class="industrial-btn" @click="minimizeToTray">
          <span class="btn-icon">🗕</span>
          <span class="btn-text">最小化</span>
        </button>
      </div>
      
      <!-- 关闭按钮 -->
      <div class="control-item">
        <button class="industrial-btn danger" @click="closeApp">
          <span class="btn-icon">✕</span>
          <span class="btn-text">退出</span>
        </button>
      </div>
    </div>
    
    <!-- 装饰元素 -->
    <div class="panel-decoration">
      <div class="vent">
        <div class="vent-slit"></div>
        <div class="vent-slit"></div>
        <div class="vent-slit"></div>
        <div class="vent-slit"></div>
      </div>
      <div class="status-led" :class="{ 'active': true }"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  soundEnabled: boolean
  alwaysOnTop: boolean
}>()

const emit = defineEmits<{
  'update:soundEnabled': [value: boolean]
  'update:alwaysOnTop': [value: boolean]
  'minimize-to-tray': []
  'close-app': []
}>()

const toggleSound = () => {
  emit('update:soundEnabled', !props.soundEnabled)
}

const toggleAlwaysOnTop = () => {
  emit('update:alwaysOnTop', !props.alwaysOnTop)
}

const minimizeToTray = () => {
  emit('minimize-to-tray')
}

const closeApp = () => {
  emit('close-app')
}
</script>

<style scoped>
.control-panel {
  background: linear-gradient(180deg, #1e1e2f 0%, #252538 100%);
  padding: 20px;
  border-top: 2px solid #3a3a4f;
  position: relative;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 20px;
}

.panel-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #4a4a5f, transparent);
}

.panel-title {
  color: #666;
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.controls {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.control-item {
  display: flex;
  justify-content: center;
}

/* 工业风开关 */
.toggle-switch {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.toggle-track {
  width: 50px;
  height: 28px;
  background: linear-gradient(180deg, #1a1a2e 0%, #252538 100%);
  border-radius: 14px;
  position: relative;
  box-shadow: 
    inset 0 2px 4px rgba(0,0,0,0.5),
    0 1px 2px rgba(255,255,255,0.1);
  transition: all 0.3s ease;
  border: 1px solid #3a3a4f;
}

.toggle-track.active {
  background: linear-gradient(180deg, #2a4a3a 0%, #3a5a4a 100%);
  box-shadow: 
    inset 0 2px 4px rgba(0,0,0,0.3),
    0 0 10px rgba(78, 205, 196, 0.3);
  border-color: #4ecdc4;
}

.toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 22px;
  height: 22px;
  background: linear-gradient(145deg, #4a4a5f 0%, #3a3a4f 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 
    0 2px 4px rgba(0,0,0,0.3),
    inset 0 1px 2px rgba(255,255,255,0.2);
}

.toggle-thumb.active {
  transform: translateX(22px);
  background: linear-gradient(145deg, #4ecdc4 0%, #3dbdb4 100%);
}

.thumb-icon {
  font-size: 10px;
}

.toggle-label {
  color: #888;
  font-size: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

/* 工业风按钮 */
.industrial-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 15px;
  background: linear-gradient(145deg, #3a3a4f 0%, #2a2a3f 100%);
  border: 1px solid #4a4a5f;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 
    0 4px 6px rgba(0,0,0,0.3),
    inset 0 1px 2px rgba(255,255,255,0.1);
}

.industrial-btn:hover {
  background: linear-gradient(145deg, #4a4a5f 0%, #3a3a4f 100%);
  transform: translateY(-2px);
  box-shadow: 
    0 6px 12px rgba(0,0,0,0.4),
    inset 0 1px 2px rgba(255,255,255,0.1);
}

.industrial-btn:active {
  transform: translateY(0);
  box-shadow: 
    0 2px 4px rgba(0,0,0,0.3),
    inset 0 2px 4px rgba(0,0,0,0.3);
}

.industrial-btn.danger {
  background: linear-gradient(145deg, #5a3a4f 0%, #4a2a3f 100%);
  border-color: #e94560;
}

.industrial-btn.danger:hover {
  background: linear-gradient(145deg, #6a4a5f 0%, #5a3a4f 100%);
  box-shadow: 
    0 6px 12px rgba(233, 69, 96, 0.3),
    inset 0 1px 2px rgba(255,255,255,0.1);
}

.btn-icon {
  font-size: 16px;
}

.btn-text {
  color: #aaa;
  font-size: 10px;
  letter-spacing: 1px;
}

/* 面板装饰 */
.panel-decoration {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #3a3a4f;
}

.vent {
  display: flex;
  gap: 4px;
}

.vent-slit {
  width: 20px;
  height: 4px;
  background: linear-gradient(180deg, #1a1a2e 0%, #2a2a3f 100%);
  border-radius: 2px;
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.5);
}

.status-led {
  width: 8px;
  height: 8px;
  background: #333;
  border-radius: 50%;
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.5);
  transition: all 0.3s ease;
}

.status-led.active {
  background: #4ecdc4;
  box-shadow: 
    0 0 10px #4ecdc4,
    inset 0 1px 2px rgba(255,255,255,0.5);
  animation: ledPulse 2s infinite;
}

@keyframes ledPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
</style>
