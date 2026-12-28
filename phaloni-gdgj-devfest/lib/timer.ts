import { ref } from 'vue'

export const startedAt = ref<number | null>(null)
export const now = ref(Date.now())

let interval: ReturnType<typeof setInterval> | null = null

export function ensureTimer() {
  if (startedAt.value == null)
    startedAt.value = Date.now()
  if (interval == null) {
    interval = setInterval(() => {
      now.value = Date.now()
    }, 1000)
  }
}

export function resetTimer() {
  startedAt.value = Date.now()
  now.value = Date.now()
}
