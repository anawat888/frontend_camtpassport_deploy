<script setup lang="ts">
const modelValue = defineModel()

interface SelectOption {
  id: string | number
  name: string
}
interface BaseSelectProps {
  options: SelectOption[]
  placeholder?: string
}
const props = withDefaults(defineProps<BaseSelectProps>(), {
  placeholder: '',
})
</script>

<template>
  <select v-bind="$attrs" v-model="modelValue">
    <option v-if="props.placeholder" value="">{{ props.placeholder }}</option>
    <option v-for="option in props.options" :key="option.id" :value="option.id">{{ option.name }}</option>
  </select>
</template>
