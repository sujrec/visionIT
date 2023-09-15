<template>
  <div class="card">
    <div class="card-body">
      <div class="row">
        <div class="col-12 col-md-8">
          <div class="col-12">
            <v-text-field
              v-model="blog.title"
              :error="v$.title.$error"
              label="Title"
              variant="outlined"
              dense
            ></v-text-field>
            <span class="text-danger" v-if="v$.title.$error"
              >This information is required</span
            >
          </div>
          <div class="col-12 mb-3" v-if="blog.blog_type === 'text'">
            <label for class>Description</label>
            <ckeditor v-model="blog.description" :editor="editor"></ckeditor>

            <span class="text-danger" v-if="v$.description.$error"
              >This information is required</span
            >
          </div>
          <div class="col-12" v-if="blog.blog_type === 'video'">
            <v-text-field
              variant="outlined"
              dense
              type="text"
              v-model="blog.video_url"
              label="Video Url"
            ></v-text-field>
          </div>
          <div
            class="col-12"
            v-if="blog.blog_type === 'video' && blog.video_url !== ''"
          >
            <div v-html="blog.video_html"></div>
          </div>

          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="blog.seo_title"
              label="SEO title"
            ></v-text-field>
          </div>

          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="blog.seo_keyword"
              label="Seo keywords"
            ></v-text-field>
          </div>
          <div class="col-12">
            <v-textarea
              label="SEO content"
              variant="outlined"
              dense
              v-model="blog.seo_description"
            ></v-textarea>
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="col-12">
            <v-select
              label="Type"
              :items="blog_content_types"
              item-title="title"
              item-value="value"
              v-model="blog.blog_type"
              variant="outlined"
              dense
            >
            </v-select>
          </div>

          <div class="col-12">
            <v-select
              v-model="blog.category_id"
              :error="v$.category_id.$error"
              :items="categories"
              item-text="title"
              item-value="id"
              label="Categories"
              variant="outlined"
              :chips="true"
              multiple
              dense
            ></v-select>
            <span class="text-danger" v-if="v$.category_id.$error"
              >This information is required</span
            >
          </div>

          <div class="col-12">
            <v-text-field
              v-model="blog.publish_date"
              :error="v$.publish_date.$error"
              label="Publish date"
              type="date"
              dense
              variant="outlined"
            ></v-text-field>
            <span class="text-danger" v-if="v$.publish_date.$error"
              >This information is required</span
            >
          </div>

          <div class="col-12">
            <v-file-input
              variant="outlined"
              dense
              v-model="blog.author_file"
              @change="checkSize($event)"
              label="Author image"
              prepend-icon=""
              prepend-inner-icon="mdi-file"
            ></v-file-input>
            <span class="text-danger" v-if="sizeExceed"
              >Please upload a file upto 2MB</span
            >
          </div>
          <div
            class="col-12"
            v-if="blog.author_image_path && blog.author_image_path['thumb']"
          >
            <img :src="blog.author_image_path['thumb']" alt />
          </div>
          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="blog.author_name"
              label="Author name"
            ></v-text-field>
          </div>

          <div class="col-12 mt-4">
            Status
            <v-switch
              v-model="blog.is_active"
              :label="blog.is_active ? 'Active' : 'Inactive'"
              color="blue"
              class
              switch
            >
            </v-switch>
          </div>
        </div>
        <div class="col-12">
          <div class="row">
            <div class="col-12 mt-5 text-right">
              <v-btn
                class="text-white mr-2 btn btn-primary"
                :disabled="sizeExceed"
                @click="createOrUpdate"
                :loading="loading"
                large
                >{{ id ? "Update" : "Save" }}
              </v-btn>
              <v-btn class="btn btn-standard" @click="getToBack" large
                >Cancel
              </v-btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  computed,
  defineComponent,
  getCurrentInstance,
  onMounted,
  ref,
} from "vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { useVuelidate } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import BlogService from "../../../services/cms/blog/BlogService";
import BlogCategoryService from "../../../services/cms/blog/category/BlogCategoryService";

const blogService = new BlogService();
const blogCategory = new BlogCategoryService();
export default defineComponent({
  name: "cms-blog-create-and-update",
  setup() {
    const route = useRoute();

    const router = useRouter();

    const editor = ClassicEditor;

    const instance = ref(null);

    const loading = ref(false);

    const sizeExceed = ref(false);

    const categories = ref([]);

    const blog_content_types = ref([
      { value: "video", title: "Video Blog" },
      { value: "text", title: "Text Blog" },
    ]);

    const blog = ref({
      title: "",
      publish_date: new Date(
        Date.now() - new Date().getTimezoneOffset() * 60000
      )
        .toISOString()
        .substr(0, 10),
      description: "",
      seo_title: "",
      seo_keyword: "",
      seo_description: "",
      category_id: [],
      type: "blog",
      blog_type: "text",
      author_name: "",
      author_file: [],
      is_active: true,
    });

    const rules = {
      title: { required },
      publish_date: { required },
      description: { required },
      category_id: { required },
    };

    const v$ = useVuelidate(rules, blog);

    const id = computed(() => {
      return route.params.id;
    });

    onMounted(() => {
      getAllBlogCategories();
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      if (id.value) {
        getBlog();
      }
    });

    function getToBack() {
      router.push({ name: "blog" });
    }

    function getBlog() {
      blogService
        .show(id.value)
        .then((response) => {
          blog.value = response.data.blog;
        })
        .catch(() => {});
    }

    function getAllBlogCategories() {
      blogCategory.getAllActive().then((response) => {
        categories.value = response.data.data;
      });
    }

    function checkSize(file) {
      let size = file.target.files[0].size / 1024 / 1024;
      let mbSize = size.toFixed(2);
      sizeExceed.value = mbSize > 2;
    }

    function generateFd() {
      let fd = new FormData();
      for (let key in blog.value) {
        if (
          key === "author_file" &&
          blog.value["author_file"] &&
          blog.value["author_file"] != null
        ) {
          fd.append(key, blog.value[key][0]);
        } else if (key === "is_active" && blog.value[key] === true) {
          fd.append(key, blog.value[key] ? 1 : 0);
        } else {
          if (key !== "is_active" && key !== "author_file") {
            fd.append(key, blog.value[key]);
          }
        }
      }
      return fd;
    }

    function createOrUpdate() {
      v$.value.$touch();
      if (v$.value.$error) {
        setTimeout(() => {
          v$.value.$reset();
        }, 3000);
      } else {
        let fd = generateFd();
        if (id.value) {
          updateBlog(fd);
        } else {
          createBlog(fd);
        }
      }
    }

    function createBlog(fd) {
      loading.value = true;
      blogService
        .store(fd)
        .then((response) => {
          if (response.data.status === "OK") {
            loading.value = false;
            redirectTo();
          }
        })
        .catch(() => {
          loading.value = false;
        });
    }

    function updateBlog(fd) {
      loading.value = true;
      blogService
        .update(id.value, fd)
        .then((response) => {
          loading.value = false;
          if (response.data.status === "OK") {
            loading.value = false;
            redirectTo();
          }
        })
        .catch(() => {
          loading.value = false;
        });
    }

    function redirectTo() {
      router.push({
        name: "blog",
      });
    }

    return {
      v$,
      id,
      blog,
      editor,
      loading,
      checkSize,
      getToBack,
      categories,
      sizeExceed,
      createOrUpdate,
      blog_content_types,
    };
  },
});
</script>
