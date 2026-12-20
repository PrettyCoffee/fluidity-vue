<script lang="ts">
const isValidFileType = (file?: File, accept?: string) => {
  if (!accept || !file) return true

  const mimeType = (file.type || "").toLowerCase()
  if (!mimeType) return false

  const fileName = file.name.toLowerCase()
  const types = accept
    .split(",")
    .map(type => type.trim().toLowerCase())
    .filter(Boolean)

  return types.some(type => {
    const isExtension = type.startsWith(".")
    if (isExtension) {
      return fileName.endsWith(type)
    }

    const wildcard = /[/][*]$/
    if (wildcard.test(type)) {
      const base = type.replace(wildcard, "/")
      return mimeType.startsWith(base)
    }

    return mimeType === type
  })
}

const getFiles = (event: Event) => {
  let files: File[] = []
  if ("dataTransfer" in event) {
    const data = event.dataTransfer as {
      files: File[]
      items: DataTransferItemList
    }

    files = [...data.files]
    if (files.length > 0) return files

    files = [...data.items].flatMap(item => item.getAsFile() ?? [])
    if (files.length > 0) return files

    files = [...data.items].flatMap(item =>
      !item.type ? [] : new File([], "", { type: item.type }),
    )
    if (files.length > 0) return files
  }

  if (
    event.currentTarget instanceof HTMLInputElement &&
    "files" in event.currentTarget
  ) {
    files = [...(event.currentTarget.files ?? [])]
    if (files.length > 0) return files
  }

  return []
}

const getAcceptedFiles = (event: Event, accept: string) => {
  const files = getFiles(event)
  return files.filter(file => isValidFileType(file, accept))
}
</script>

<script lang="ts" setup>
import { ref } from "vue"

import SvgIcon from "./icons/svg-icon.vue"
import VisuallyHidden from "./visually-hidden.vue"

interface InputFileProps {
  label: string
  accept: string
  disabled?: boolean
}
const props = defineProps<InputFileProps>()

const status = ref<undefined | "dragging" | "drop">(undefined)

const emit = defineEmits<{
  change: [content: string, file: File]
}>()

const commitChange = async (file: File) => {
  if (props.disabled) return
  const content = await file.text()
  emit("change", content, file)
}

const handleChange = (event: Event) => {
  const file = getAcceptedFiles(event, props.accept)[0]
  if (file) commitChange(file)
}

const handleDragEnter = (event: Event) => {
  if (props.disabled) return
  const [file] = getAcceptedFiles(event, props.accept)
  if (file) status.value = "dragging"
}

const handleDragLeave = () => {
  status.value = undefined
}

const handleDrop = (event: Event) => {
  if (props.disabled) return
  const file = getAcceptedFiles(event, props.accept)[0]
  if (file) {
    status.value = "drop"
    commitChange(file)
  } else {
    status.value = undefined
  }
}
</script>

<template>
  <label
    @dragenter="handleDragEnter"
    @dragleave="handleDragLeave"
    @drop.prevent="handleDrop"
    @dragover.prevent
  >
    <VisuallyHidden>
      <input
        type="file"
        value=""
        :disabled="disabled"
        :accept="accept"
        :data-status="status"
        @change="handleChange"
      />
    </VisuallyHidden>
    <SvgIcon name="upload" size="1.5rem" />
    {{ label }}
  </label>
</template>

<style scoped>
label {
  padding: 1.5rem;
  border: 2px dashed var(--color-stroke-muted);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  cursor: pointer;
  border-radius: 0.5rem;
  font-weight: 600;

  animation: 500ms icon-idle ease-in-out forwards;

  &:has(input:disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:not(:has(input:disabled)) {
    &:has(input[data-status="drop"]):deep(svg) *:not(:last-child) {
      animation: 1000ms icon-drop ease-in-out;
    }

    &:has(input[data-status="dragging"]) {
      border-color: var(--color-accent1);
      &:deep(svg) *:not(:last-child) {
        animation: 500ms icon-hover ease-in-out infinite alternate;
      }
    }

    &:has(input[data-status="nope"]) {
      &:deep(svg) *:not(:last-child) {
        animation: 500ms icon-nope ease-in-out forwards;
      }
    }

    &:hover {
      background: var(--color-background-hover);
    }
    &:has(input:focus-visible) {
      outline: 2px solid var(--color-accent1);
      outline-offset: 2px;
    }
  }
}

@keyframes icon-hover {
  to {
    translate: 0 -0.25rem;
  }
}

@keyframes icon-drop {
  0%,
  100% {
    translate: 0 0rem;
    opacity: 1;
  }
  25% {
    translate: 0 -1rem;
    opacity: 0;
  }
  50% {
    translate: 0 0.5rem;
    opacity: 0;
  }
}
</style>
