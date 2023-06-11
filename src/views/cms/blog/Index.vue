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
            @click="editBlog(item.id, item)"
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
            @click="editBlog(item.id, item)"
            class="btn btn-sm btn-light btn-active-light-primary"
            data-kt-menu-trigger="click"
            data-kt-menu-placement="bottom-end"
            data-kt-menu-flip="top-end"
          >
            <i class="fa-solid fa-ellipsis"></i>
          </a>
        </template>
      </Datatable>
    </div>
  </div>
</template>

<script lang="ts">
import {
  defineComponent,
  getCurrentInstance,
  onMounted,
  reactive,
  ref,
} from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Sort } from "@/components/kt-datatable/table-partials/models";
import arraySort from "array-sort";
import event from "@/core/helpers/event";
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

    const fields = reactive({
      title: [
        {
          title: "",
          md: 6,
          label: "Title",
        },
      ],
      category_id: [
        {
          category_id: "",
          md: 6,
          label: "Blog category",
          field_type: "select",
          items: [],
        },
      ],
      author_name: [
        {
          author_name: [],
          md: 6,
          label: "Author name",
        },
      ],
      author_file: [
        {
          author_file: [],
          md: 6,
          label: "Author Image",
          field_type: "file",
        },
      ],
      video_url: [
        {
          video_url: "",
          md: 6,
          label: "Vide Url",
        },
      ],
      seo_title: [
        {
          seo_title: "",
          md: 6,
          label: "Author name",
        },
      ],
      seo_keyword: [
        {
          seo_title: [],
          md: 6,
          label: "Author name",
          field_type: "select",
        },
      ],
      seo_description: [
        {
          description: "",
          md: 12,
          label: "Description",
          field_type: "ckeditor",
        },
      ],
      description: [
        {
          description: "",
          md: 12,
          label: "Description",
          field_type: "ckeditor",
        },
      ],
      is_featured: [
        {
          is_featured: true,
          md: 6,
          label: "Is Feature",
          field_type: "switch",
        },
      ],
      is_active: [
        {
          is_active: true,
          md: 6,
          label: "Status",
          field_type: "switch",
        },
      ],
    });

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

    const search = ref<Object>({});

    const blogCategories = ref([]);

    onMounted(() => {
      getAllBlog();
      getAllBlogCategories();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      instance.value.parent.parent.parent.refs["toolBar"].getTitleAndFields(
        "blog",
        fields,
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
        if (fields && fields.category_id) {
          fields.category_id["items"] = blogCategories.value;
        }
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

    function create(item) {
      blog.store(item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllBlog();
        }
      });
    }

    function edit(id, item) {
      blog.update(id, item).then((response) => {
        if (response.data.status == "OK") {
          closeDialog();
          getAllBlog();
        }
      });
    }

    function closeDialog() {
      instance.value.parent.parent.parent.refs["toolBar"].closeDialog();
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
