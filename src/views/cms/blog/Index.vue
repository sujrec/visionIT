<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mb-5 px-3 py-5 d-sm-flex justify-content-start"
      >
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              v-model="search.title"
              variant="outlined"
              dense
              label="Title"
            ></v-text-field>
          </v-col>

          <v-col cols="12" md="4">
            <v-select
              v-model="search.category_id"
              :items="blogCategories"
              item-title="title"
              item-value="value"
              variant="outlined"
              dense
              label="Category"
            ></v-select>
          </v-col>

          <v-col cols="12" md="4" class="text-right">
            <v-btn
              class="mt-1"
              variant="flat"
              color="blue"
              size="large"
              rounded
              @click="searchBlog"
              >Search</v-btn
            >
          </v-col>
        </v-row>
      </div>
      <!--end::Search-->
      <Datatable
        @on-sort="sort"
        @on-items-select="onItemSelect"
        :data="blogs"
        :header="tableHeader"
        :enable-items-per-page-dropdown="true"
        :checkbox-enabled="true"
        checkbox-label="id"
      >
        <template v-slot:title="{ row: item }">
          <a
            @click="editBlog(item.id)"
            class="text-gray-600 text-hover-primary mb-1"
          >
            {{ item.title }}
          </a>
        </template>

        <template v-slot:blog_category="{ row: item }">
          <ul v-if="item.categories.length > 0">
            <li v-for="(category, index) in item.categories" :key="index">
              {{ category.title }}
            </li>
          </ul>
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>

        <template v-slot:actions="{ row: item }">
          <a
            @click="editBlog(item.id)"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-edit"></i>
          </a>
          <a
            @click="deleteBlog(item.id)"
            class="m-2 btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-trash"></i>
          </a>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, getCurrentInstance, onMounted, ref } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import BlogService from "@/core/services/cms/blog/BlogService";
import BlogCategoryService from "@/core/services/cms/blog/category/BlogCategoryService";
import { useRouter } from "vue-router";

const blog = new BlogService();
const blogCategory = new BlogCategoryService();
export default defineComponent({
  name: "cms-blog",
  components: {
    Datatable,
  },
  setup() {
    const router = useRouter();

    const tableHeader = ref([
      {
        columnName: "Title",
        columnLabel: "title",
        sortEnabled: true,
      },
      {
        columnName: "Category",
        columnLabel: "blog_category",
        sortEnabled: true,
      },
      {
        columnName: "Status",
        columnLabel: "status",
        sortEnabled: false,
      },
      {
        columnName: "Actions",
        columnLabel: "actions",
        sortEnabled: false,
      },
    ]);

    const instance = ref();

    const selectedIds = ref<Array<number>>([]);

    const blogs = ref([]);

    interface SearchField {
      title: string | null;
      category_id: string | null;
    }

    const search: SearchField = {
      title: "",
      category_id: "",
    };

    const blogCategories = ref([]);

    onMounted(() => {
      getAllBlog();
      getAllBlogCategories();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "blog",
        null,
        true,
        "blog-create"
      );
      instance.value.parent.parent.parent.refs[
        "toolBar"
      ].getSecondTitleAndRoute("Blog Category", "blog-category");
    });

    function searchBlog() {
      getAllBlogCategories();
    }

    function getAllBlogCategories() {
      blogCategory.getAllActive().then((response) => {
        blogCategories.value = response.data.data;
      });
    }

    function getAllBlog() {
      blog.paginate(search.value).then((response) => {
        blogs.value = response.data.data;
      });
    }

    function editBlog(id) {
      router.push({ name: "blog-edit", params: { id: id } });
    }

    const deleteFewBlogs = () => {
      selectedIds.value.forEach((item) => {
        deleteBlog(item);
      });
      selectedIds.value.length = 0;
    };

    const deleteBlog = (id: number) => {
      for (let i = 0; i < blogs.value.length; i++) {
        if (blogs.value[i] === id) {
          blogs.value.splice(i, 1);
        }
      }
    };

    const sort = (sort: Sort) => {
      const reverse: boolean = sort.order === "asc";
      if (sort.label) {
        arraySort(blogs.value, sort.label, { reverse });
      }
    };

    const onItemSelect = (selectedItems: Array<number>) => {
      selectedIds.value = selectedItems;
    };

    return {
      blogs,
      blogCategories,
      tableHeader,
      deleteBlog,
      search,
      searchBlog,
      selectedIds,
      deleteFewBlogs,
      sort,
      onItemSelect,
      editBlog,
    };
  },
});
</script>
