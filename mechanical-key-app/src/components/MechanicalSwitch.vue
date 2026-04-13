<template>
  <div class="switch-container">
    <div class="switch-wrapper">
      <!-- 金属底座 -->
      <div class="base-plate">
        <div class="base-texture"></div>
        <div class="base-screw screw-1"></div>
        <div class="base-screw screw-2"></div>
        <div class="base-screw screw-3"></div>
        <div class="base-screw screw-4"></div>
      </div>
      
      <!-- 轴体外壳 -->
      <div class="switch-housing">
        <div class="housing-top">
          <div class="brand-mark">MX</div>
          <div class="switch-type">{{ switchType }}</div>
        </div>
        
        <!-- 轴心（可按压部分） -->
        <div 
          class="switch-stem"
          :class="{ 'pressed': isPressed, 'blue': switchType === '青轴' }"
          @mousedown="handlePressStart"
          @mouseup="handlePressEnd"
          @mouseleave="handlePressEnd"
          @touchstart="handlePressStart"
          @touchend="handlePressEnd"
        >
          <div class="stem-top">
            <div class="cross">+</div>
          </div>
          <div class="stem-body">
            <div class="stem-rail rail-left"></div>
            <div class="stem-rail rail-right"></div>
          </div>
        </div>
        
        <!-- 弹簧（视觉） -->
        <div class="spring" :class="{ 'compressed': isPressed }">
          <div class="spring-coil"></div>
          <div class="spring-coil"></div>
          <div class="spring-coil"></div>
          <div class="spring-coil"></div>
        </div>
        
        <!-- 触点 -->
        <div class="contact-points">
          <div class="contact left"></div>
          <div class="contact right"></div>
        </div>
      </div>
      
      <!-- 提示文字 -->
      <div class="hint-text">点击轴体释放压力</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  isSoundEnabled: boolean
}>()

const emit = defineEmits<{
  press: [event: MouseEvent | TouchEvent]
}>()

const switchType = ref('青轴')
const isPressed = ref(false)

// 创建音频上下文用于播放音效
const audioContext = ref<AudioContext | null>(null)

const initAudio = () => {
  if (!audioContext.value) {
    audioContext.value = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  }
}

const playClickSound = () => {
  if (!props.isSoundEnabled || !audioContext.value) return
  
  const oscillator = audioContext.value.createOscillator()
  const gainNode = audioContext.value.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(audioContext.value.destination)
  
  // 模拟青轴的清脆声音
  oscillator.frequency.setValueAtTime(800, audioContext.value.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.value.currentTime + 0.1)
  
  gainNode.gain.setValueAtTime(0.3, audioContext.value.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.value.currentTime + 0.1)
  
  oscillator.start(audioContext.value.currentTime)
  oscillator.stop(audioContext.value.currentTime + 0.1)
  
  // 添加一个高频的"咔哒"声
  const clickOsc = audioContext.value.createOscillator()
  const clickGain = audioContext.value.createGain()
  
  clickOsc.connect(clickGain)
  clickGain.connect(audioContext.value.destination)
  
  clickOsc.frequency.setValueAtTime(2000, audioContext.value.currentTime)
  clickOsc.type = 'square'
  
  clickGain.gain.setValueAtTime(0.1, audioContext.value.currentTime)
  clickGain.gain.exponentialRampToValueAtTime(0.01, audioContext.value.currentTime + 0.05)
  
  clickOsc.start(audioContext.value.currentTime)
  clickOsc.stop(audioContext.value.currentTime + 0.05)
}

const playReleaseSound = () => {
  if (!props.isSoundEnabled || !audioContext.value) return
  
  const oscillator = audioContext.value.createOscillator()
  const gainNode = audioContext.value.createGain()
  
  oscillator.connect(gainNode)
  gainNode.connect(audioContext.value.destination)
  
  oscillator.frequency.setValueAtTime(600, audioContext.value.currentTime)
  oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.value.currentTime + 0.08)
  
  gainNode.gain.setValueAtTime(0.2, audioContext.value.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.value.currentTime + 0.08)
  
  oscillator.start(audioContext.value.currentTime)
  oscillator.stop(audioContext.value.currentTime + 0.08)
}

const handlePressStart = (event: MouseEvent | TouchEvent) => {
  if (!isPressed.value) {
    initAudio()
    isPressed.value = true
    playClickSound()
    emit('press', event)
  }
}

const handlePressEnd = () => {
  if (isPressed.value) {
    isPressed.value = false
    playReleaseSound()
  }
}
</script>

<style scoped>
.switch-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px;
  position: relative;
}

.switch-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
}

/* 金属底座 */
.base-plate {
  position: absolute;
  width: 280px;
  height: 280px;
  background: linear-gradient(145deg, #3a3a4f 0%, #2a2a3f 50%, #1a1a2f 100%);
  border-radius: 20px;
  box-shadow: 
    inset 0 2px 4px rgba(255,255,255,0.1),
    inset 0 -2px 4px rgba(0,0,0,0.5),
    0 10px 30px rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.base-texture {
  position: absolute;
  inset: 10px;
  background: 
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.1) 2px,
      rgba(0,0,0,0.1) 4px
    );
  border-radius: 15px;
  opacity: 0.5;
}

.base-screw {
  position: absolute;
  width: 16px;
  height: 16px;
  background: radial-gradient(circle, #666 0%, #333 100%);
  border-radius: 50%;
  box-shadow: 
    inset 0 1px 2px rgba(255,255,255,0.3),
    0 2px 4px rgba(0,0,0,0.5);
}

.base-screw::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 20%;
  right: 20%;
  height: 2px;
  background: #222;
  transform: translateY(-50%) rotate(45deg);
}

.base-screw::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 20%;
  right: 20%;
  height: 2px;
  background: #222;
  transform: translateY(-50%) rotate(-45deg);
}

.screw-1 { top: 15px; left: 15px; }
.screw-2 { top: 15px; right: 15px; }
.screw-3 { bottom: 15px; left: 15px; }
.screw-4 { bottom: 15px; right: 15px; }

/* 轴体外壳 */
.switch-housing {
  position: relative;
  width: 120px;
  height: 140px;
  z-index: 10;
}

.housing-top {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 30px;
  background: linear-gradient(180deg, #4a4a5f 0%, #3a3a4f 100%);
  border-radius: 8px 8px 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 
    inset 0 1px 2px rgba(255,255,255,0.2),
    0 2px 4px rgba(0,0,0,0.3);
}

.brand-mark {
  color: #888;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1px;
}

.switch-type {
  color: #e94560;
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 1px;
}

/* 轴心 */
.switch-stem {
  position: absolute;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 90px;
  cursor: pointer;
  transition: transform 0.05s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 20;
}

.switch-stem.pressed {
  transform: translateX(-50%) translateY(25px);
}

.stem-top {
  width: 50px;
  height: 25px;
  background: linear-gradient(180deg, #5a5a6f 0%, #4a4a5f 100%);
  border-radius: 6px 6px 3px 3px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    inset 0 1px 2px rgba(255,255,255,0.2),
    0 2px 4px rgba(0,0,0,0.3);
}

.switch-stem.blue .stem-top {
  background: linear-gradient(180deg, #4a90d9 0%, #3a7bc8 100%);
}

.cross {
  color: rgba(255,255,255,0.5);
  font-size: 16px;
  font-weight: bold;
}

.stem-body {
  width: 40px;
  height: 60px;
  background: linear-gradient(90deg, #4a4a5f 0%, #5a5a6f 50%, #4a4a5f 100%);
  margin: 0 auto;
  border-radius: 0 0 5px 5px;
  position: relative;
  box-shadow: 
    inset 0 1px 2px rgba(255,255,255,0.1),
    0 2px 4px rgba(0,0,0,0.3);
}

.switch-stem.blue .stem-body {
  background: linear-gradient(90deg, #3a7bc8 0%, #4a90d9 50%, #3a7bc8 100%);
}

.stem-rail {
  position: absolute;
  top: 10px;
  width: 4px;
  height: 40px;
  background: rgba(0,0,0,0.3);
  border-radius: 2px;
}

.rail-left { left: 8px; }
.rail-right { right: 8px; }

/* 弹簧 */
.spring {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  opacity: 0.6;
  transition: transform 0.05s cubic-bezier(0.4, 0, 0.2, 1);
}

.spring.compressed {
  transform: translateX(-50%) scaleY(0.5);
}

.spring-coil {
  width: 100%;
  height: 8px;
  background: linear-gradient(90deg, #888 0%, #aaa 50%, #888 100%);
  border-radius: 4px;
  box-shadow: inset 0 1px 2px rgba(0,0,0,0.3);
}

/* 触点 */
.contact-points {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 20px;
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
}

.contact {
  width: 12px;
  height: 12px;
  background: linear-gradient(145deg, #gold 0%, #b8860b 100%);
  border-radius: 50%;
  box-shadow: 
    inset 0 1px 2px rgba(255,255,255,0.5),
    0 1px 2px rgba(0,0,0,0.5);
}

.contact.left {
  background: linear-gradient(145deg, #ffd700 0%, #b8860b 100%);
}

.contact.right {
  background: linear-gradient(145deg, #c0c0c0 0%, #808080 100%);
}

/* 提示文字 */
.hint-text {
  color: #666;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
  animation: fadeInOut 2s infinite;
}

@keyframes fadeInOut {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
