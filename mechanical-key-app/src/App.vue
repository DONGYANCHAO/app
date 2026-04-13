<template>
  <div class="app-container">
    <div class="industrial-frame">
      <!-- 顶部仪表盘 -->
      <DashboardHeader 
        :today-count="stats.todayCount"
        :total-distance="stats.totalDistance"
        :pressure-value="pressureValue"
      />
      
      <!-- 中部巨型轴体 -->
      <MechanicalSwitch 
        @press="handlePress"
        :is-sound-enabled="settings.soundEnabled"
      />
      
      <!-- 底部控制面板 -->
      <ControlPanel 
        v-model:sound-enabled="settings.soundEnabled"
        v-model:always-on-top="settings.alwaysOnTop"
        @minimize-to-tray="minimizeToTray"
        @close-app="closeApp"
      />
    </div>
    
    <!-- 压力释放提示 -->
    <FloatingText 
      v-for="text in floatingTexts" 
      :key="text.id"
      :text="text.text"
      :x="text.x"
      :y="text.y"
      @complete="removeFloatingText(text.id)"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import DashboardHeader from './components/DashboardHeader.vue'
import MechanicalSwitch from './components/MechanicalSwitch.vue'
import ControlPanel from './components/ControlPanel.vue'
import FloatingText from './components/FloatingText.vue'

interface Stats {
  todayCount: number
  totalDistance: number
  lastDate: string
}

interface Settings {
  soundEnabled: boolean
  alwaysOnTop: boolean
}

interface FloatingTextItem {
  id: number
  text: string
  x: number
  y: number
}

// 统计数据
const stats = reactive<Stats>({
  todayCount: 0,
  totalDistance: 0,
  lastDate: new Date().toDateString()
})

// 设置
const settings = reactive<Settings>({
  soundEnabled: true,
  alwaysOnTop: false
})

// 压力值（模拟）
const pressureValue = ref(100)

// 浮动文字
const floatingTexts = ref<FloatingTextItem[]>([])
let floatingTextId = 0

// 从本地存储加载数据
onMounted(() => {
  const savedStats = localStorage.getItem('mechanicalKeyStats')
  if (savedStats) {
    const parsed = JSON.parse(savedStats)
    const today = new Date().toDateString()
    
    if (parsed.lastDate === today) {
      stats.todayCount = parsed.todayCount || 0
      stats.totalDistance = parsed.totalDistance || 0
    } else {
      stats.todayCount = 0
      stats.totalDistance = parsed.totalDistance || 0
    }
    stats.lastDate = today
  }

  const savedSettings = localStorage.getItem('mechanicalKeySettings')
  if (savedSettings) {
    const parsed = JSON.parse(savedSettings)
    settings.soundEnabled = parsed.soundEnabled ?? true
    settings.alwaysOnTop = parsed.alwaysOnTop ?? false
  }
})

// 保存数据到本地存储
watch(stats, (newStats) => {
  localStorage.setItem('mechanicalKeyStats', JSON.stringify(newStats))
}, { deep: true })

watch(settings, (newSettings) => {
  localStorage.setItem('mechanicalKeySettings', JSON.stringify(newSettings))
}, { deep: true })

// 处理按压
const handlePress = (event: MouseEvent | TouchEvent) => {
  stats.todayCount++
  stats.totalDistance += 4 // 假设每次按压4mm键程
  pressureValue.value = Math.max(0, pressureValue.value - 1)
  
  // 添加浮动文字
  const mouseEvent = event as MouseEvent
  const rect = (mouseEvent.target as HTMLElement).getBoundingClientRect()
  floatingTexts.value.push({
    id: ++floatingTextId,
    text: '压力-1',
    x: mouseEvent.clientX - rect.left,
    y: mouseEvent.clientY - rect.top
  })
}

// 移除浮动文字
const removeFloatingText = (id: number) => {
  const index = floatingTexts.value.findIndex(t => t.id === id)
  if (index > -1) {
    floatingTexts.value.splice(index, 1)
  }
}

// 最小化到托盘
const minimizeToTray = () => {
  if (window.electronAPI) {
    window.electronAPI.minimizeToTray()
  }
}

// 关闭应用
const closeApp = () => {
  if (window.electronAPI) {
    window.electronAPI.closeApp()
  }
}

// 监听置顶设置
watch(() => settings.alwaysOnTop, (value) => {
  if (window.electronAPI) {
    window.electronAPI.setAlwaysOnTop(value)
  }
})
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 50%, #16213e 100%);
  padding: 10px;
}

.industrial-frame {
  width: 100%;
  height: 100%;
  background: linear-gradient(145deg, #1e1e2f 0%, #252538 100%);
  border-radius: 20px;
  border: 3px solid #3a3a4f;
  box-shadow: 
    inset 0 2px 4px rgba(255,255,255,0.1),
    inset 0 -2px 4px rgba(0,0,0,0.3),
    0 10px 40px rgba(0,0,0,0.5),
    0 0 0 1px #4a4a5f;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}

.industrial-frame::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #e94560, transparent);
}
</style>
