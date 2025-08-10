<script setup lang="ts">
interface Props {
  className?: string
  title?: string
}

withDefaults(defineProps<Props>(), {
  className: '',
  title: '',
})

const avatarText = (value: string) => {
  if (!value)
    return ''
  const nameArray = value.split(' ')

  return nameArray.map(word => word.charAt(0).toUpperCase()).join('')
}
</script>

<template>
  <span :class="className">
    {{ avatarText(title) }}
  </span>
</template>
