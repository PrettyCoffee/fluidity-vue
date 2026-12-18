<template>
  <div class="grain-filter" aria-hidden="true" />
</template>

<style scoped>
.grain-filter {
  position: fixed;
  inset: 0;
  z-index: 1000;
  overflow: hidden;
  pointer-events: none;
  /* Grayscale noise centered on mid-gray keeps the average color unchanged */
  mix-blend-mode: overlay;
  opacity: 0.05;

  /* Oversized, so jumping around never reveals an edge */
  &::before {
    content: "";
    position: absolute;
    inset: -50%;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='1.5' intercept='-0.25'/%3E%3CfeFuncG type='linear' slope='1.5' intercept='-0.25'/%3E%3CfeFuncB type='linear' slope='1.5' intercept='-0.25'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url%28%23n%29'/%3E%3C/svg%3E");
    background-size: 520px;

    @media (prefers-reduced-motion: no-preference) {
      animation: grain 1s steps(1) infinite;
    }
  }
}

@keyframes grain {
  0%,
  100% {
    translate: 0 0;
  }
  12.5% {
    translate: -5% -10%;
  }
  25% {
    translate: -15% 5%;
  }
  37.5% {
    translate: 7% -25%;
  }
  50% {
    translate: -5% 25%;
  }
  62.5% {
    translate: -15% 10%;
  }
  75% {
    translate: 15% 0;
  }
  87.5% {
    translate: 0 15%;
  }
}
</style>
