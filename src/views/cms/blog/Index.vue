<template>
  <div class="card">
    <div class="card-body pt-0">
      <!--begin::Search-->
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field variant="outlined" dense label="Title"></v-text-field>
          </v-col>

          <v-col cols="12" md="4">
            <v-select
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
              {{ category }}
            </li>
          </ul>
        </template>

        <template v-slot:status="{ row: item }">
          <span v-html="item.status"></span>
        </template>

        <template v-slot:actions="{ row: item }">
          <div class="dropdown">
            <a
              class="btn btn-sm btn-light btn-active-light-primary"
              role="button"
              id="dropdownMenuLink"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="fa-solid fa-ellipsis"></i>
            </a>

            <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink">
              <li>
                <a
                  @click="editBlog(item.id, item)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-pencil mx-4"></i>Edit</a
                >
              </li>
              <li>
                <a
                  @click="deleteBlog(item.id)"
                  class="dropdown-item cursor-pointer"
                  ><i class="fa-solid fa-trash mx-4"></i>Delete</a
                >
              </li>
            </ul>
          </div>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import {
  defineComponent,
  getCurrentInstance,
  inject,
  onMounted,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import BlogService from "@/services/cms/blog/BlogService";
import BlogCategoryService from "@/services/cms/blog/category/BlogCategoryService";
import { useRouter } from "vue-router";

const blog = new BlogService();
const blogCategory = new BlogCategoryService();
export default defineComponent({
  name: "cms-blog",
  components: {
    Datatable,
  },
  setup() {
    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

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
      getAllBlog();
    }

    function getAllBlogCategories() {
      blogCategory.getAllActive().then((response) => {
        blogCategories.value = response.data.data;
      });
    }

    function getAllBlog() {
      blog.paginate({}).then((response) => {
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
      confirm({
        message: "Are you sure?",
        button: {
          no: "No",
          yes: "Yes",
        },
        /**
         * Callback Function
         * @param {Boolean} confirm
         */
        callback: (confirm: boolean) => {
          if (confirm) {
            blogCategory.delete(id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Successfully");
                getAllBlog();
              }
            });
          }
        },
      });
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
