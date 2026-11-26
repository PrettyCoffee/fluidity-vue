<script setup lang="ts">
export interface TextLinkProps {
  href: string
  label: string
}

defineProps<TextLinkProps>()
</script>

<template>
  <a class="text-link" :href="href" :data-text="label">{{ label }}</a>
</template>

<style scoped>
.text-link {
  position: relative;
  display: inline-block;
  color: var(--color-text);
  font-weight: 500;
  text-decoration: none;

  &::before,
  &::after {
    content: attr(data-text) / "";
    position: absolute;
    inset: 0;
    visibility: hidden;
    pointer-events: none;
  }

  &::before {
    color: var(--color-accent1);
  }

  &::after {
    color: var(--color-accent2);
  }

  &:hover,
  &:focus-visible {
    color: var(--color-accent1);

    @media (prefers-reduced-motion: no-preference) {
      color: var(--color-text);
      animation: link-glitch-shake 300ms steps(1) infinite;

      &::before,
      &::after {
        visibility: visible;
      }

      &::before {
        animation: link-glitch-a 400ms steps(1) infinite;
      }

      &::after {
        animation: link-glitch-b 500ms steps(1) infinite reverse;
      }
    }
  }
}

@keyframes link-glitch-shake {
  0% {
    transform: translate(0);
  }
  20% {
    transform: translate(-2px, 1px) skewX(-8deg);
  }
  40% {
    transform: translate(2px, -1px);
  }
  60% {
    transform: translate(-1px, -1px) skewX(6deg);
  }
  80% {
    transform: translate(1px, 2px);
  }
}

@keyframes link-glitch-a {
  0% {
    clip-path: inset(5% 0 70% 0);
    transform: translate(-6px, -2px);
  }
  12% {
    clip-path: inset(60% 0 15% 0);
    transform: translate(7px, 1px) skewX(10deg);
  }
  25% {
    clip-path: inset(25% 0 50% 0);
    transform: translate(-8px, 0);
  }
  37% {
    clip-path: inset(85% 0 0 0);
    transform: translate(5px, -2px);
  }
  50% {
    clip-path: inset(40% 0 35% 0);
    transform: translate(-4px, 2px) skewX(-12deg);
  }
  62% {
    clip-path: inset(0 0 85% 0);
    transform: translate(8px, 0);
  }
  75% {
    clip-path: inset(70% 0 5% 0);
    transform: translate(-7px, 1px);
  }
  87% {
    clip-path: inset(15% 0 60% 0);
    transform: translate(6px, -1px) skewX(8deg);
  }
}

@keyframes link-glitch-b {
  0% {
    clip-path: inset(75% 0 2% 0);
    transform: translate(6px, 2px);
  }
  14% {
    clip-path: inset(10% 0 65% 0);
    transform: translate(-7px, -1px) skewX(-10deg);
  }
  28% {
    clip-path: inset(50% 0 25% 0);
    transform: translate(8px, 0);
  }
  42% {
    clip-path: inset(0 0 90% 0);
    transform: translate(-5px, 2px);
  }
  57% {
    clip-path: inset(30% 0 40% 0);
    transform: translate(4px, -2px) skewX(12deg);
  }
  71% {
    clip-path: inset(88% 0 0 0);
    transform: translate(-8px, 0);
  }
  85% {
    clip-path: inset(20% 0 55% 0);
    transform: translate(7px, 1px) skewX(-6deg);
  }
}
</style>
