<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useBlogStore } from '@/store/blog'
import { useBlogCategoryStore } from '@/store/blogcat'
import BlogForm from '@/components/blog/BlogForm.vue'
import BlogcatForm from '@/components/blogcat/blogcatForm.vue'
import type { Blog } from '@/types/blog/Blog'
import type { BlogCategory } from '@/types/blogcat/BlogCat'

// Blog store
const blog = useBlogStore()
const { paged, total, page, limit, q } = storeToRefs(blog)

// Blog Category store
const blogcat = useBlogCategoryStore()
const { paged: categories, total: catTotal, page: catPage, limit: catLimit } = storeToRefs(blogcat)

// Slide-over panel refs
const slideOver = ref(false)
const editing = ref<Partial<Blog> | null>(null)
const categorySlideOver = ref(false)
const categoryEditing = ref<BlogCategory | null>(null)

onMounted(() => {
  blog.init()
  blogcat.init()
})

// Blog Table headers
const headers = [
  { title: 'Title', key: 'name' },
  { title: 'Slug', key: 'slug' },
  { title: 'Category', key: 'categoryId' },
  { title: 'Published', key: 'publishDate' },
  { title: 'Active', key: 'isActive' },
  { title: 'Updated', key: 'updatedAt' },
  { title: 'Actions', key: 'actions', sortable: false },
]

// Blog Category Table headers
const categoryHeaders = [
  { title: 'Name', key: 'name' },
  { title: 'Description', key: 'description' },
  { title: 'Is Parent', key: 'isParent' },
  //{ title: 'Parent ID', key: 'parentId' },
  { title: 'Position', key: 'position' },
  { title: 'Active', key: 'isActive' },
  { title: 'Actions', key: 'actions', sortable: false },
]

// Blog handlers
function openCreate() {
  editing.value = {
    name: '',
    slug: '',
    description: '',
    keywords: '',
    publishDate: '',
    seoTitle: '',
    seoKeyword: '',
    seoDescription: '',
    socialShareImage: '',
    socialShareDescription: '',
    categoryId: '',
    isActive: true,
  }
  slideOver.value = true
}

function openEdit(row: Blog) {
  editing.value = { ...row }
  slideOver.value = true
}

function onSubmit(p: Partial<Blog>) {
  if (editing.value?.id) {
    blog.update(editing.value.id, p)
  } else {
    blog.create(p as Omit<Blog, 'id' | 'createdAt' | 'updatedAt'>)
  }
  slideOver.value = false
  editing.value = null
}

function removeRow(row: Blog) {
  blog.remove(row.id)
}

// Blog Category handlers
function openCreateCategory() {
  categoryEditing.value = {
    id: crypto.randomUUID(),
    name: '',
    description: '',
    isParent: true,
    parentId: null,
    position: 0,
    isActive: true,
  }
  categorySlideOver.value = true
}

function openEditCategory(row: BlogCategory) {
  categoryEditing.value = { ...row }
  categorySlideOver.value = true
}

function onSubmitCategory(c: Partial<BlogCategory>) {
  if (!c.name) return
  if (!c.id) c.id = crypto.randomUUID()
  if (blogcat.categories.some(cat => cat.id === c.id)) {
    blogcat.update(c as BlogCategory)
  } else {
    blogcat.create(c as BlogCategory)
  }
  categorySlideOver.value = false
  categoryEditing.value = null
}

function removeCategory(row: BlogCategory) {
  blogcat.remove(row.id)
}
</script>

<template>
  <div class="pa-6">
    <!-- Header -->
    <div class="d-flex align-center justify-space-between mb-6">
      <h2>Blog</h2>

      <!-- Buttons on right -->
      <div class="d-flex gap-2">
        <VBtn prepend-icon="ri-add-line" color="primary" @click="openCreate">Blog</VBtn>
        <VBtn prepend-icon="ri-add-line" color="primary" @click="openCreateCategory">Blog Category</VBtn>
      </div>
    </div>

    <!-- Search -->
    <VTextField
      v-model="q"
      label="Search"
      prepend-inner-icon="ri-search-line"
      class="mb-4"
      @keyup.enter="() => (blog.page = 1)"
    />

    <!-- Blog Table -->
    <VDataTable
      :headers="headers"
      :items="paged"
      :items-length="total"
      :items-per-page="limit"
      :page="page"
      class="elevation-1 mb-10"
      @update:page="v => (blog.page = v)"
      @update:items-per-page="v => (blog.limit = v)"
    >
      <template #item.publishDate="{ item }">
        <span>{{ item.publishDate ? new Date(item.publishDate).toLocaleDateString() : '-' }}</span>
      </template>
      <template #item.isActive="{ item }">
        <VChip :color="item.isActive ? 'success' : 'grey'">{{ item.isActive ? 'Yes' : 'No' }}</VChip>
      </template>
      <template #item.updatedAt="{ item }">
        <span>{{ new Date(item.updatedAt).toLocaleString() }}</span>
      </template>
      <template #item.actions="{ item }">
        <VBtn size="small"  icon="ri-pencil-line" @click="openEdit(item)" />
        <VBtn size="small"  color="red" icon="ri-delete-bin-line" @click="removeRow(item)" />
      </template>
    </VDataTable>

    <!-- Blog Category Table -->
    <h2 class="mb-4">Blog Categories</h2>
    <VDataTable
      :headers="categoryHeaders"
      :items="categories"
      :items-length="catTotal"
      :items-per-page="catLimit"
      :page="catPage"
      class="elevation-1"
      @update:page="v => (blogcat.page = v)"
      @update:items-per-page="v => (blogcat.limit = v)"
    >
      <template #item.isParent="{ item }">
        <VChip :color="item.isParent ? 'primary' : 'grey'">{{ item.isParent ? 'Yes' : 'No' }}</VChip>
      </template>
      <template #item.isActive="{ item }">
        <VChip :color="item.isActive ? 'success' : 'grey'">{{ item.isActive ? 'Yes' : 'No' }}</VChip>
      </template>
      <template #item.actions="{ item }">
        <v-btn icon="ri-pencil-line" size="small" @click="openEditCategory(item)" />
        <VBtn size="small"  color="red" icon="ri-delete-bin-line" @click="removeCategory(item)" />
      </template>
    </VDataTable>

    <!-- Slide-over Blog Form -->
    <VSheet
      v-model="slideOver"
      class="position-fixed top-0 right-0 h-full elevation-5"
      width="480"
      style="background: #fff; transition: transform 0.3s;"
      :style="{ transform: slideOver ? 'translateX(0)' : 'translateX(100%)' }"
    >
      <div class="pa-6 d-flex flex-column h-full">
        <!-- Header -->
        <div class="d-flex justify-space-between align-center mb-4">
          <h3 class="text-h6">{{ editing?.id ? 'Edit Blog' : 'Blog' }}</h3>
          <VBtn icon="ri-close-line" variant="text" @click="slideOver = false" />
        </div>

        <!-- Form -->
        <div class="flex-grow-1 overflow-auto">
          <BlogForm v-model="editing" :categories="categories" @submit="onSubmit" />
        </div>
      </div>
    </VSheet>

    <!-- Slide-over Blog Category Form -->
    <VSheet
      v-model="categorySlideOver"
      class="position-fixed top-0 right-0 h-full elevation-5"
      width="400"
      style="background: #fff; transition: transform 0.3s;"
      :style="{ transform: categorySlideOver ? 'translateX(0)' : 'translateX(100%)' }"
    >
      <div class="pa-6 d-flex flex-column h-full">
        <!-- Header -->
        <div class="d-flex justify-space-between align-center mb-4">
          <h3 class="text-h6">{{ categoryEditing?.id ? ' Blog Category' : 'Blog Category' }}</h3>
          <VBtn icon="ri-close-line" variant="text" @click="categorySlideOver = false" />
        </div>

        <!-- Form -->
        <div class="flex-grow-1 overflow-auto">
          <BlogcatForm v-model="categoryEditing" @submit="onSubmitCategory" />
        </div>
      </div>
    </VSheet>
  </div>
</template>

<style scoped>
.position-fixed {
  position: fixed !important;
  top: 0;
  bottom: 0;
  z-index: 2000;
}
</style>
