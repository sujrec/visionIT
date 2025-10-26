<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useBlogCategoryStore } from '@/store/blogcat'
import BlogcatForm from '@/components/blogcat/blogcatForm.vue'
import type { BlogCategory } from '@/types/blogcat/BlogCat'

const blogcat = useBlogCategoryStore()
const { paged, total, page, limit, q } = storeToRefs(blogcat)

const dialog = ref(false)
const editing = ref<BlogCategory | null>(null)

onMounted(() => blogcat.init())

const headers = [
  { title: 'Name', key: 'name' },
  { title: 'Description', key: 'description' },
  { title: 'Is Parent', key: 'isParent' },
  { title: 'Parent ID', key: 'parentId' },
  { title: 'Position', key: 'position' },
  { title: 'Active', key: 'isActive' },
  { title: 'Actions', key: 'actions', sortable: false },
]

function openCreate() {
  editing.value = {
    id: crypto.randomUUID(), // ✅ assign unique id when creating
    name: '',
    description: '',
    isParent: true,
    parentId: null,
    position: 0,
    isActive: true,
  }
  dialog.value = true
}

function openEdit(row: BlogCategory) {
  editing.value = { ...row } // copy but keep id
  dialog.value = true
}

function onSubmit(c: BlogCategory) {
  if (blogcat.categories.some(cat => cat.id === c.id)) {
    blogcat.update(c) // update if id exists
  } else {
    blogcat.create(c) // create if id is new
  }
  dialog.value = false
  editing.value = null
}

function removeRow(row: BlogCategory) {
  blogcat.remove(row.id)
}
</script>
