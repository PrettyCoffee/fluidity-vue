<script setup lang="ts">
import { Accordion, TextLink } from "@/components"
import { useUserConfigStore } from "@/stores/user-config"

const store = useUserConfigStore()
const first = store.bookmarks[0]?.title
</script>

<template>
  <Accordion.Group class="group" :initialValue="first">
    <Accordion.Item
      v-for="group in store.bookmarks"
      :key="group.title"
      :value="group.title"
      class="item"
    >
      <Accordion.Header class="header">{{ group.title }}</Accordion.Header>
      <Accordion.Panel class="panel">
        <ul class="list">
          <li v-for="bookmark in group.items" :key="bookmark.value">
            <TextLink :href="bookmark.value" :label="bookmark.label" />
          </li>
        </ul>
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion.Group>
</template>

<style scoped>
.group {
  gap: 1rem;
  height: 100%;
  max-height: 25rem;
}

.item {
  position: relative;
  &::before,
  &:last-of-type::after {
    content: "";
    position: absolute;
    top: 1.5rem;
    bottom: 1.5rem;
    border-left: 2px solid var(--color-stroke);
    border-radius: 1px;
  }
  &::before {
    left: calc(-0.5rem - 1px);
  }
  &:last-of-type::after {
    right: calc(-0.5rem - 1px);
  }
}

.header {
  --bubble: color-mix(in srgb, var(--color-text) 40%, transparent);
  --tube-air: calc(100% + 0.5rem);

  :first-of-type > &,
  [data-open="true"] + * > & {
    border-top-left-radius: 1rem;
    border-bottom-left-radius: 1rem;
  }
  :last-of-type > &,
  [data-open="true"] > & {
    border-top-right-radius: 1rem;
    border-bottom-right-radius: 1rem;
  }

  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 5rem;
  border: 3px solid var(--color-accent1);
  rotate: 180deg;

  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.3em;

  cursor: pointer;
  color: var(--color-text);
  background: linear-gradient(
    var(--color-background) calc(var(--tube-air) - 1.5rem),
    var(--color-accent1) 0
  );

  &::before,
  &::after {
    content: "";
    position: absolute;
    z-index: -1;
    left: 50%;
    aspect-ratio: 1;
    translate: -50% 0;
  }

  &::before {
    bottom: calc(100% - var(--tube-air));
    width: 300%;
    background: var(--color-background);
    border-radius: 40%;
  }

  &::after {
    bottom: calc(100% - var(--tube-air) - 0.6rem);
    width: 260%;
    background: color-mix(in srgb, var(--color-background) 35%, transparent);
    border-radius: 43%;
  }

  &:hover,
  &:focus-visible {
    --tube-air: 50%;
  }

  &:focus-visible {
    outline: 3px solid var(--color-stroke);
    outline-offset: calc(0.5rem - 1px);
  }

  &[aria-expanded="true"] {
    --tube-air: 3rem;
    color: var(--color-background);
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: bubbles 6s linear infinite;
    transition:
      --tube-air 600ms ease-in-out,
      color 600ms ease-in-out,
      border-radius 300ms ease-in-out;

    &::before {
      animation:
        wave 7s linear infinite,
        bob 2.9s ease-in-out infinite alternate;
    }

    &::after {
      animation:
        wave 11s linear infinite reverse,
        bob 3.7s ease-in-out infinite alternate-reverse;
    }
  }
}

/* Must be registered to be transitionable */
@property --tube-air {
  syntax: "<length-percentage>";
  inherits: true;
  initial-value: 0%;
}

@keyframes wave {
  to {
    rotate: 360deg;
  }
}

@keyframes bob {
  from {
    translate: -50% -0.3rem;
  }
  to {
    translate: -50% 0.3rem;
  }
}

.panel {
  display: flex;
  align-items: center;
}

.list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin: 0;
  padding: 0 1rem 0 0;
  list-style: none;

  li {
    display: flex;
    align-items: center;
    white-space: nowrap;
    width: max-content;

    position: relative;
    &::before {
      content: "";
      position: absolute;
      bottom: 1px;
      left: 0;
      right: 0;
      flex-shrink: 0;
      height: 3px;
      background: var(--color-accent1);
      border-top-right-radius: 50vh;
      border-bottom-right-radius: 50vh;
    }

    a {
      padding-inline: 0.75rem;
      padding-block: 0.25rem;
      border-radius: 0.75rem;
    }
  }
}
</style>
