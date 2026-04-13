<template>
  <div 
    class="floating-text"
    :style="style"
  >
    {{ text }}
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

const props = defineProps<{
  text: string
  x: number
  y: number
}>()

const emit = defineEmits<{
  complete: []
}>()

const opacity = ref(1)
const translateY = ref(0)

const style = computed(() => ({
  left: `${props.x}px`,
  top: `${props.y}px`,
  opacity: opacity.value,
  transform: `translate(-50%, ${translateY.value}px) scale(${1 + translateY.value / 100})`
}))

onMounted(() => {
  const startTime = Date.now()
  const duration = 1000
  
  const animate = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    opacity.value = 1 - progress
    translateY.value = -progress * 50
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    } else {
      emit('complete')
    }
  }
  
  requestAnimationFrame(animate)
})
</script>

<style scoped>
.floating-text {
  position: absolute;
  color: #e94560;
  font-size: 18px;
  font-weight: bold;
  font-family: 'Courier New', monospace;
  pointer-events: none;
  z-index: 100;
  text-shadow: 
    0 0 10px rgba(233, 69, 96, 0.8),
    0 0 20px rgba(233, 69, 96, 0.5);
  animation: floatUp 1s ease-out forwards;
}

@keyframes floatUp {
  0% {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50px) scale(1.2);
  }
}
</style>
