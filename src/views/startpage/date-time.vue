<script lang="ts">
const twoDigits = (value: number) => String(value).padStart(2, "0")

const getIsoTime = (date: Date) =>
  `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`

const getLocalTime = (date: Date) =>
  date.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  })

const getIsoDate = (date: Date) =>
  `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`

const getLocalDate = (date: Date) =>
  date.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
  })
</script>

<script setup lang="ts">
import { computed } from "vue"

import { GlitchEffect } from "@/components"
import { useNow } from "@/composables/use-now"

const now = useNow()

const greeting = computed(() => {
  const hour = now.value.getHours()
  if (hour >= 5 && hour < 12) return "Good morning"
  if (hour >= 12 && hour < 18) return "Good afternoon"
  if (hour >= 18 && hour < 22) return "Good evening"
  return "Good night"
})

const formatted = computed(() => ({
  time: {
    iso: getIsoTime(now.value),
    local: getLocalTime(now.value),
  },
  date: {
    iso: getIsoDate(now.value),
    local: getLocalDate(now.value),
  },
}))
</script>

<template>
  <div class="date-time">
    <p class="greeting">
      <GlitchEffect type="auto">{{ greeting }}</GlitchEffect>
    </p>
    <time class="time" :datetime="formatted.time.iso">
      <GlitchEffect type="auto">{{ formatted.time.local }}</GlitchEffect>
    </time>
    <time class="date" :datetime="formatted.date.iso">
      <GlitchEffect type="auto">{{ formatted.date.local }}</GlitchEffect>
    </time>
  </div>
</template>

<style scoped>
.date-time {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.greeting {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text-muted);
}

.time {
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 4px;
    background: var(--color-accent1);
    border-radius: 2px;
  }
}

.date {
  margin-top: 0.75rem;
  font-size: 1.125rem;
  font-weight: 600;
}
</style>
