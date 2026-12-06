import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as yup from 'yup'
import type { Benefit, Level, Service } from '@/types/level'
import DataService from '@/services/DataService'

// Yup schema ของฟอร์ม level / benefit / service
export const levelSchema = yup.object({
  name: yup.string().trim().required('Level name is required'),
  passScore: yup
    .number()
    .typeError('Pass score must be a number')
    .integer('Pass score must be a whole number')
    .min(1, 'Pass score must be at least 1')
    .max(100, 'Pass score must not exceed 100')
    .required('Pass score is required'),
  description: yup.string().trim().required('Description is required'),
})

export const benefitSchema = yup.object({
  title: yup.string().trim().required('Title is required'),
  description: yup.string().trim().required('Description is required'),
})

export const serviceItemSchema = yup.object({
  name: yup.string().trim().required('Service name is required'),
  description: yup.string().trim().required('Description is required'),
})

export const useLevelStore = defineStore('level', () => {
  const levels = ref<Level[]>([])
  const benefits = ref<Benefit[]>([])
  const services = ref<Service[]>([])
  const isLoaded = ref(false)

  async function loadData() {
    const response = await DataService.getData()
    levels.value = response.data.levels
    benefits.value = response.data.benefits
    services.value = response.data.services
    isLoaded.value = true
  }

  function getLevelById(levelId: number): Level | undefined {
    return levels.value.find((level) => level.id === levelId)
  }

  function getBenefitsByLevel(levelId: number): Benefit[] {
    return benefits.value.filter((benefit) => benefit.level_id === levelId)
  }

  function getServicesByLevel(levelId: number): Service[] {
    return services.value.filter((service) => service.level_id === levelId)
  }

  function updateLevel(updatedLevel: Level) {
    const index = levels.value.findIndex((level) => level.id === updatedLevel.id)
    if (index !== -1) {
      levels.value[index] = { ...updatedLevel }
    }
  }

  return {
    levels,
    benefits,
    services,
    isLoaded,
    loadData,
    getLevelById,
    getBenefitsByLevel,
    getServicesByLevel,
    updateLevel,
  }
})