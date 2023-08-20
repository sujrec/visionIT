<template>
  <div class="card">
    <div class="card-body">
      <div class="row">
        <div class="col-12 col-md-8">
          <div class="col-12">
            <v-text-field
              v-model="slider.title"
              :error="v$.title.$error"
              label="Title"
              variant="outlined"
              dense
            ></v-text-field>
            <span class="text-danger" v-if="v$.title.$error"
              >This information is required</span
            >
          </div>

          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="slider.heading_text"
              label="Heading text"
            ></v-text-field>
          </div>

          <div class="col-12">
            <v-text-field
              variant="outlined"
              dense
              v-model="slider.sub_heading_text"
              label="Sub heading text"
            ></v-text-field>
          </div>

          <div class="col-12 mb-3">
            <label for class>Description</label>
            <ckeditor v-model="slider.description" :editor="editor"></ckeditor>

            <span class="text-danger" v-if="v$.description.$error"
              >This information is required</span
            >
          </div>
        </div>
        <div class="col-12 col-md-4">
          <div class="row">
            <div class="col-12">
              <v-file-input
                variant="outlined"
                dense
                v-model="slider.image_file"
                @change="checkSize($event)"
                accept="image/*"
                label="Image"
                prepend-icon=""
                prepend-inner-icon="mdi-file"
              ></v-file-input>
              <span class="text-danger" v-if="sizeExceed"
                >Please upload a file upto 2MB</span
              >
            </div>

            <div
              class="col-12"
              v-if="slider.image_path && slider.image_path['thumb']"
            >
              <img :src="slider.image_path['thumb']" alt />
            </div>

            <div class="col-12">
              Button
              <v-switch
                v-model="slider.show_button"
                :label="slider.show_button ? 'Yes' : 'No'"
                color="blue"
              >
              </v-switch>
            </div>

            <div class="col-12" v-if="slider.show_button">
              Open in window
              <v-switch
                v-model="slider.new_tab"
                :label="slider.new_tab ? 'Yes' : 'No'"
                color="blue"
              >
              </v-switch>
            </div>

            <div class="col-12" v-if="slider.show_button">
              <v-text-field
                v-model="slider.button_text"
                label="Button text"
                class
                variant="outlined"
                dense
              >
              </v-text-field>
            </div>

            <div class="col-12" v-if="slider.show_button">
              <v-text-field
                :error="v$.link.$error"
                v-model="slider.link"
                label="Button link"
                variant="outlined"
                dense
              >
              </v-text-field>
              <span class="text-danger" v-if="v$.link.$error"
                >Invalid link</span
              >
            </div>

            <div class="col-12">
              Status
              <v-switch
                v-model="slider.is_active"
                :label="slider.is_active ? 'Active' : 'Inactive'"
                color="blue"
                switch
              >
              </v-switch>
            </div>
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
              <v-btn class="btn btn-standard" large>Cancel </v-btn>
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
import { required, url } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import SliderService from "../../../services/cms/slider/SliderService";

const sliderService = new SliderService();
export default defineComponent({
  name: "cms-slider-create-and-update",
  setup() {
    const route = useRoute();

    const router = useRouter();

    const editor = ClassicEditor;

    const instance = ref(null);

    const loading = ref(false);

    const sizeExceed = ref(false);

    const categories = ref([]);

    const blog_content_types = ref([
      { value: "video", title: "Video Slider" },
      { value: "text", title: "Text Slider" },
    ]);

    const slider = ref({
      title: "",
      description: "",
      link: "",
      new_tab: "",
      heading_text: "",
      sub_heading_text: "",
      button_text: "",
      show_button: "",
      image_file: [],
      is_active: true,
    });

    const rules = {
      title: { required },
      description: { required },
      link: { url },
    };

    const v$ = useVuelidate(rules, slider);

    const id = computed(() => {
      return route.params.id;
    });

    onMounted(() => {
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      if (id.value) {
        getSlider();
      }
    });

    function getSlider() {
      sliderService
        .show(id.value)
        .then((response) => {
          slider.value = response.data.slider;
        })
        .catch(() => {});
    }

    function checkSize(file) {
      let size = file.target.files[0].size / 1024 / 1024;
      let mbSize = size.toFixed(2);
      sizeExceed.value = mbSize > 2;
    }

    function generateFd() {
      let fd = new FormData();
      for (let key in slider.value) {
        if (
          key === "image_file" &&
          slider.value["image_file"] &&
          slider.value["image_file"] != null
        ) {
          fd.append(key, slider.value[key][0]);
        } else if (key === "is_active" && slider.value[key] === true) {
          fd.append(key, slider.value[key] ? 1 : 0);
        } else {
          if (key !== "is_active" && key !== "image_file") {
            fd.append(key, slider.value[key]);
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
          updateSlider(fd);
        } else {
          createSlider(fd);
        }
      }
    }

    function createSlider(fd) {
      loading.value = true;
      sliderService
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

    function updateSlider(fd) {
      loading.value = true;
      sliderService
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
        name: "slider",
      });
    }

    return {
      v$,
      id,
      slider,
      editor,
      loading,
      getSlider,
      categories,
      sizeExceed,
      checkSize,
      createOrUpdate,
      blog_content_types,
    };
  },
});
</script>
