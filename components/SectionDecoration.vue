<script setup>
const circles = [
  { size: 'clamp(7rem, 14vw, 12rem)', top: '8%', left: '88%', duration: '13s', delay: '-3s', x: '-24px', y: '32px', style: 'filled' },
  { size: '4rem', top: '55%', left: '78%', duration: '11s', delay: '-7s', x: '28px', y: '-32px', style: 'outline' },
  { size: '5rem', top: '72%', left: '-2%', duration: '15s', delay: '-5s', x: '30px', y: '-24px', style: 'filled' },
  { size: '1.25rem', top: '26%', left: '65%', duration: '9s', delay: '-1s', x: '-20px', y: '24px', style: 'dot' },
  { size: '2.5rem', top: '84%', left: '49%', duration: '12s', delay: '-8s', x: '20px', y: '-26px', style: 'outline' },
]
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <span v-for="(circle, index) in circles" :key="index" class="circle" :class="`circle--${circle.style}`" :style="{ width: circle.size, height: circle.size, top: circle.top, left: circle.left, '--duration': circle.duration, '--delay': circle.delay, '--move-x': circle.x, '--move-y': circle.y }"></span>
  </div>
</template>

<style scoped>
.circle { position: absolute; border-radius: 50%; }
.circle--filled { background: rgba(220, 252, 231, .55); }
.circle--outline { border: 1px solid rgba(134, 239, 172, .55); }
.circle--dot { background: rgba(134, 239, 172, .45); }
@media (prefers-reduced-motion: no-preference) {
  .circle { animation: drift var(--duration) ease-in-out var(--delay) infinite alternate; }
  @keyframes drift {
    from { transform: translate3d(0, 0, 0) scale(.9); }
    to { transform: translate3d(var(--move-x), var(--move-y), 0) scale(1.1); }
  }
}
</style>
