<template>
  <div class="dashboard-header">
    <div class="header-title">
      <span class="indicator"></span>
      <h2>压力监测系统</h2>
      <span class="indicator"></span>
    </div>
    
    <div class="gauges-container">
      <!-- 今日敲击数 -->
      <div class="gauge">
        <div class="gauge-label">今日敲击</div>
        <div class="gauge-value">
          <span class="number">{{ formattedTodayCount }}</span>
          <span class="unit">次</span>
        </div>
        <div class="gauge-bar">
          <div class="gauge-fill" :style="{ width: todayProgress + '%' }"></div>
        </div>
      </div>
      
      <!-- 总键程 -->
      <div class="gauge">
        <div class="gauge-label">总键程</div>
        <div class="gauge-value">
          <span class="number">{{ formattedTotalDistance }}</span>
          <span class="unit">mm</span>
        </div>
        <div class="gauge-bar">
          <div class="gauge-fill secondary" :style="{ width: '60%' }"></div>
        </div>
      </div>
      
      <!-- 压力值 -->
      <div class="gauge pressure-gauge">
        <div class="gauge-label">当前压力值</div>
        <div class="pressure-display">
          <div class="pressure-ring">
            <svg viewBox="0 0 100 100">
              <circle class="ring-bg" cx="50" cy="50" r="45"/>
              <circle 
                class="ring-fill" 
                cx="50" 
                cy="50" 
                r="45"
                :style="ringStyle"
              />
            </svg>
            <div class="pressure-number">{{ pressureValue }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 装饰螺丝 -->
    <div class="screw screw-tl"></div>
    <div class="screw screw-tr"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  todayCount: number
  totalDistance: number
  pressureValue: number
}>()

const formattedTodayCount = computed(() => {
  return props.todayCount.toLocaleString()
})

const formattedTotalDistance = computed(() => {
  return props.totalDistance.toLocaleString()
})

const todayProgress = computed(() => {
  return Math.min((props.todayCount / 1000) * 100, 100)
})

const ringStyle = computed(() => {
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (props.pressureValue / 100) * circumference
  return {
    strokeDasharray: `${circumference}`,
    strokeDashoffset: offset
  }
})
</script>

<style scoped>
.dashboard-header {
  background: linear-gradient(180deg, #252538 0%, #1e1e2f 100%);
  padding: 20px;
  border-bottom: 2px solid #3a3a4f;
  position: relative;
}

.header-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 20px;
}

.header-title h2 {
  color: #e94560;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-shadow: 0 0 10px rgba(233, 69, 96, 0.5);
}

.indicator {
  width: 8px;
  height: 8px;
  background: #e94560;
  border-radius: 50%;
  box-shadow: 0 0 10px #e94560;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.gauges-container {
  display: grid;
  grid-template-columns: 1fr 1fr 100px;
  gap: 20px;
  align-items: start;
}

.gauge {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  padding: 12px;
  border: 1px solid #3a3a4f;
}

.gauge-label {
  color: #888;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.gauge-value {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.number {
  color: #fff;
  font-size: 24px;
  font-weight: 700;
  font-family: 'Courier New', monospace;
  text-shadow: 0 0 10px rgba(255,255,255,0.3);
}

.unit {
  color: #666;
  font-size: 12px;
}

.gauge-bar {
  height: 4px;
  background: rgba(0,0,0,0.5);
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
}

.gauge-fill {
  height: 100%;
  background: linear-gradient(90deg, #e94560, #ff6b6b);
  border-radius: 2px;
  transition: width 0.3s ease;
  box-shadow: 0 0 10px rgba(233, 69, 96, 0.5);
}

.gauge-fill.secondary {
  background: linear-gradient(90deg, #4ecdc4, #44a3aa);
  box-shadow: 0 0 10px rgba(78, 205, 196, 0.5);
}

.pressure-gauge {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px;
}

.pressure-display {
  position: relative;
}

.pressure-ring {
  width: 70px;
  height: 70px;
  position: relative;
}

.pressure-ring svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-bg {
  fill: none;
  stroke: rgba(255,255,255,0.1);
  stroke-width: 8;
}

.ring-fill {
  fill: none;
  stroke: #e94560;
  stroke-width: 8;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.5s ease;
  filter: drop-shadow(0 0 5px #e94560);
}

.pressure-number {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  font-family: 'Courier New', monospace;
}

.screw {
  position: absolute;
  width: 12px;
  height: 12px;
  background: radial-gradient(circle, #666 0%, #333 100%);
  border-radius: 50%;
  box-shadow: inset 0 1px 2px rgba(255,255,255,0.3), 0 1px 2px rgba(0,0,0,0.5);
}

.screw::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 15%;
  right: 15%;
  height: 2px;
  background: #222;
  transform: translateY(-50%) rotate(45deg);
}

.screw::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 15%;
  right: 15%;
  height: 2px;
  background: #222;
  transform: translateY(-50%) rotate(-45deg);
}

.screw-tl { top: 10px; left: 10px; }
.screw-tr { top: 10px; right: 10px; }
</style>
