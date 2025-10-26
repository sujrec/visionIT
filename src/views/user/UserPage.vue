<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { User } from '@/types/user/user'
import { useUserStore } from '@/store/user'
import UserForm from '@/components/UserForm.vue'

const store = useUserStore()

const search = ref('')
const dialog = ref(false)
const editing = ref<User | undefined>(undefined)

onMounted(() => {
  store.load?.()
})

// Open dialog for new user
function addNew() {
  editing.value = undefined
  dialog.value = true
}

// Open dialog for editing
function editItem(item: User) {
  editing.value = { ...item }
  dialog.value = true
}

// Delete user
function deleteItem(id: string) {
  store.remove(id)
}

const rows = computed(() => store.items)

// Table headers
const headers = [
  { title: 'Name', key: 'fullName' },
  { title: 'Email', key: 'email' },
  { title: 'Phone', key: 'phone' },
  { title: 'Active', key: 'isActive' },
  { title: 'Actions', key: 'actions', sortable: false },
]
</script>

<template>
  <div class="pa-6">
    <div class="d-flex align-center justify-space-between mb-4">
      <h2>Users</h2>
      <VBtn prepend-icon="ri-add-line" class="ml-2" @click="addNew">Add User</VBtn>
    </div>

    <VTextField
      v-model="search"
      label="Search"
      prepend-inner-icon="ri-search-line"
      class="mb-4"
    />

    <v-data-table :items="rows" :headers="headers" :search="search">
      <template #item.isActive="{ item }">
          <span
          :style="{
            color: 'white',
            backgroundColor: item.isActive ? 'green' : 'red',
            padding: '3px 10px',
            borderRadius: '12px',
            fontSize: '0.8rem',
            fontWeight: '500',
          }"
        >
          {{ item.isActive ? 'Active' : 'Inactive' }}
        </span>
      </template>

      <template #item.actions="{ item }">
        <v-btn icon="ri-pencil-line" size="small" @click="editItem(item)" />
        <v-btn icon="ri-delete-bin-line" size="small" color="red" @click="deleteItem(item.id)" />
      </template>
    </v-data-table>

    <v-dialog v-model="dialog" max-width="600">
      <UserForm
        :model-value="editing"
        @submit="(data: User) => {
          if (editing?.id) {
            store.update(data)
          } else {
            store.create(data)
          }
          dialog = false
        }"
      />
    </v-dialog>
  </div>
</template>
