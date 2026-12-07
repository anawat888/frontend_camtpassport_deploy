<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useForm, useField } from 'vee-validate'
import axios from 'axios'
import * as yup from 'yup'

import LevelService from '@/services/LevelService'
import { levelSchema, benefitSchema, serviceItemSchema } from '@/stores/level'
import type { LevelDTO, LevelBenefitDTO, LevelServiceItemDTO } from '@/types/level'

const route = useRoute()
const router = useRouter()

const level = ref<LevelDTO | null>(null)
const errorMessage = ref('')

// ฟอร์ม level หลัก: useForm + useField + levelSchema
const { errors, handleSubmit, setValues } = useForm({ validationSchema: levelSchema })
const { value: name } = useField<string>('name')
const { value: passScore } = useField<number>('passScore')
const { value: description } = useField<string>('description')

async function reloadLevel() {
  const response = await LevelService.getLevel(Number(route.params.id))
  level.value = response.data
}

// ครอบทุกการเรียก backend: ถ้าพังให้ขึ้นข้อความแทนที่จะเงียบ (ข้อมูลผิดช่วงจะได้ 400 จาก backend)
async function run(action: () => Promise<void>, fallback: string) {
  errorMessage.value = ''
  try {
    await action()
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 400) {
      errorMessage.value = 'The server rejected the data. Please check the values and try again.'
    } else {
      errorMessage.value = fallback
    }
  }
}

onMounted(async () => {
  await run(async () => {
    await reloadLevel()

    if (level.value) {
      setValues({
        name: level.value.name,
        passScore: level.value.passScore,
        description: level.value.description,
      })
    }
  }, 'Cannot load the level. Please try again later.')
})

const saveLevel = handleSubmit(async (values) => {
  if (level.value === null) {
    return
  }
  const current = level.value
  await run(async () => {
    await LevelService.updateLevel({
      ...current,
      name: values.name,
      passScore: values.passScore,
      description: values.description,
    })
    backToDetail()
  }, 'Cannot save the level. Please try again.')
})

function backToDetail() {
  router.push({ name: 'admin-level', params: { id: route.params.id } })
}

// benefit / service มีหลายแถวในหน้าเดียว ตรวจด้วย schema.validate() ของ Yup แทน useForm
async function checkSchema(schema: yup.AnyObjectSchema, data: object): Promise<string> {
  try {
    await schema.validate(data)
    return ''
  } catch (error) {
    return error instanceof yup.ValidationError ? error.message : 'Invalid data'
  }
}

const benefitError = ref('')
const newBenefit = ref({ title: '', description: '' })

async function addNewBenefit() {
  benefitError.value = await checkSchema(benefitSchema, newBenefit.value)
  if (benefitError.value) {
    return
  }
  await run(async () => {
    await LevelService.addBenefit(
      Number(route.params.id),
      newBenefit.value.title,
      newBenefit.value.description,
    )
    newBenefit.value.title = ''
    newBenefit.value.description = ''
    await reloadLevel()
  }, 'Cannot add the benefit. Please try again.')
}

async function saveBenefit(benefit: LevelBenefitDTO) {
  benefitError.value = await checkSchema(benefitSchema, benefit)
  if (benefitError.value) {
    return
  }
  await run(async () => {
    await LevelService.updateBenefit(benefit)
    await reloadLevel()
  }, 'Cannot save the benefit. Please try again.')
}

async function removeBenefit(id: number) {
  if (!window.confirm('Delete this benefit?')) {
    return
  }
  await run(async () => {
    await LevelService.deleteBenefit(id)
    await reloadLevel()
  }, 'Cannot delete the benefit. Please try again.')
}

const serviceError = ref('')
const newServiceItem = ref({ name: '', description: '' })

async function addNewServiceItem() {
  serviceError.value = await checkSchema(serviceItemSchema, newServiceItem.value)
  if (serviceError.value) {
    return
  }
  await run(async () => {
    await LevelService.addServiceItem(
      Number(route.params.id),
      newServiceItem.value.name,
      newServiceItem.value.description,
    )
    newServiceItem.value.name = ''
    newServiceItem.value.description = ''
    await reloadLevel()
  }, 'Cannot add the service item. Please try again.')
}

async function saveServiceItem(serviceItem: LevelServiceItemDTO) {
  serviceError.value = await checkSchema(serviceItemSchema, serviceItem)
  if (serviceError.value) {
    return
  }
  await run(async () => {
    await LevelService.updateServiceItem(serviceItem)
    await reloadLevel()
  }, 'Cannot save the service item. Please try again.')
}

async function removeServiceItem(id: number) {
  if (!window.confirm('Delete this service item?')) {
    return
  }
  await run(async () => {
    await LevelService.deleteServiceItem(id)
    await reloadLevel()
  }, 'Cannot delete the service item. Please try again.')
}
</script>

<template>
  <div class="px-4 sm:px-10 pt-3">
    <div v-if="level">
      <h1 class="text-white text-2xl">Edit {{ level.name }}</h1>
      <p v-if="errorMessage" class="text-red-400 text-sm mt-3">{{ errorMessage }}</p>

      <div class="bg-zinc-900 p-6 space-y-4 mt-6 border border-zinc-800 rounded-xl">
        <div class="flex flex-col sm:flex-row sm:items-start gap-1">
          <span class="text-zinc-400 w-32 sm:pt-1.5">Name</span>
          <div>
            <input
              type="text"
              v-model="name"
              class="w-full bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
            />
            <p v-if="errors.name" class="text-red-400 text-sm mt-1">{{ errors.name }}</p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-start gap-1">
          <span class="text-zinc-400 w-32 sm:pt-2">Pass Score</span>
          <div>
            <input
              class="w-full bg-zinc-950 border border-zinc-700 px-3 py-2 text-white hover:border-zinc-500 rounded-xl outline-none"
              type="number"
              v-model.number="passScore"
            />
            <p v-if="errors.passScore" class="text-red-400 text-sm mt-1">{{ errors.passScore }}</p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-start gap-1">
          <span class="text-zinc-400 w-32 sm:pt-2">Description</span>
          <div>
            <textarea
              class="w-full bg-zinc-950 border border-zinc-700 px-3 py-2 text-white hover:border-zinc-500 rounded-xl outline-none"
              v-model="description"
            ></textarea>
            <p v-if="errors.description" class="text-red-400 text-sm mt-1">
              {{ errors.description }}
            </p>
          </div>
        </div>

        <div class="flex gap-3 pt-4">
          <button
            class="px-5 py-2 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl"
            @click="saveLevel"
          >
            Save
          </button>
          <button
            class="px-5 py-2 bg-zinc-800 text-white hover:bg-zinc-700 font-medium rounded-xl"
            @click="backToDetail"
          >
            Cancel
          </button>
        </div>
      </div>

      <div class="bg-zinc-900 p-6 space-y-4 mt-6 border border-zinc-800 rounded-xl">
        <h2 class="text-white text-lg">Benefits</h2>
        <div v-for="b in level.benefits" :key="b.id" class="flex flex-wrap items-center gap-3">
          <input
            type="text"
            v-model="b.title"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <input
            type="text"
            v-model="b.description"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <button
            class="px-3 py-1 bg-red-600 text-white hover:bg-red-500 font-medium rounded-xl"
            @click="removeBenefit(b.id)"
          >
            Delete
          </button>
          <button
            class="px-3 py-1 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl"
            @click="saveBenefit(b)"
          >
            Save
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-3 pt-4">
          <input
            type="text"
            v-model="newBenefit.title"
            placeholder="New benefit title"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <input
            type="text"
            v-model="newBenefit.description"
            placeholder="New benefit description"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <button
            class="px-3 py-1 bg-green-600 text-white hover:bg-green-500 font-medium rounded-xl"
            @click="addNewBenefit"
          >
            Add Benefit
          </button>
        </div>
        <p v-if="benefitError" class="text-red-400 text-sm">{{ benefitError }}</p>

        <h2 class="text-white text-lg">Service Items</h2>
        <div
          v-for="si in level.serviceItems"
          :key="si.id"
          class="flex flex-wrap items-center gap-3"
        >
          <input
            type="text"
            v-model="si.name"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <input
            type="text"
            v-model="si.description"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <button
            class="px-3 py-1 bg-red-600 text-white hover:bg-red-500 font-medium rounded-xl"
            @click="removeServiceItem(si.id)"
          >
            Delete
          </button>
          <button
            class="px-3 py-1 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl"
            @click="saveServiceItem(si)"
          >
            Save
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-3 pt-4">
          <input
            type="text"
            v-model="newServiceItem.name"
            placeholder="New service item name"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <input
            type="text"
            v-model="newServiceItem.description"
            placeholder="New service item description"
            class="w-full sm:w-auto bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"
          />
          <button
            class="px-3 py-1 bg-green-600 text-white hover:bg-green-500 font-medium rounded-xl"
            @click="addNewServiceItem"
          >
            Add Service Item
          </button>
        </div>
        <p v-if="serviceError" class="text-red-400 text-sm">{{ serviceError }}</p>
      </div>
    </div>
    <div v-else>
      <h1 class="text-white text-2xl">{{ errorMessage || 'Level not found' }}</h1>
    </div>
  </div>
</template>