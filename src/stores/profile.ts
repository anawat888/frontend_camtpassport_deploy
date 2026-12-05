import { defineStore } from 'pinia'
import { ref } from 'vue'
import LevelService from '@/services/LevelService'
import type { LevelDTO } from '@/types/level'

export const useProfileStore = defineStore('profile', () => {
  const level = ref<LevelDTO | null>(null)

  async function loadLevel() {
    const response = await LevelService.getMyLevel()
    level.value = response.data
  }

  return { level, loadLevel }
})
