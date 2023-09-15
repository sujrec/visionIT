<template>
  <v-app>
    <div class="row mb-5">
      <div class="col-12" v-if="eventGalleries.length < 5">
        <v-card-title v-if="images.length > 0">
          <v-btn color="red" @click="clearAll" dark>
            <v-icon>mdi-close</v-icon> Clear All
          </v-btn>
          <v-btn color="blue" @click="openUpload" dark right absolute>
            <v-icon>mdi-plus</v-icon> Add
          </v-btn>
        </v-card-title>
        <v-card-text>
          <div
            v-if="images.length === 0"
            class="dropzone dropzone-default dropzone-primary"
            id="kt_dropzone_2"
            @dragover.prevent="dropFiles = 1"
            @dragleave.prevent="dropFiles = 0"
            @drop.prevent="dragOrDrop($event)"
          >
            <div @click="openUpload">
              <input
                hidden
                type="file"
                accept=".jpg, .png, .jpeg"
                ref="file"
                @change="previewImages"
                multiple
              />
              <v-icon color="blue" size="150">mdi-upload</v-icon>
              <p>Click to Upload or Drop Your Image here</p>
            </div>
          </div>
          <v-row v-if="images.length > 0">
            <v-col
              v-for="(img, index) of images"
              :key="index"
              class="d-flex child-flex"
              cols="12"
              md="2"
            >
              <v-img
                :src="img"
                :lazy-src="img"
                aspect-ratio="1"
                class="mt-5 gray lighten-2"
                width="150px"
                height="150px"
              >
                <template v-slot:placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      color="gray lighten-5"
                    ></v-progress-circular>
                  </v-row>
                </template>
                <v-btn
                  class="mt-4 mx-4 float-right"
                  color="red"
                  @click="deleteImg(index)"
                  size="x-small"
                  icon="$vuetify"
                  variant="elevated"
                  right
                  absolute
                  fab
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </v-img>
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="primary"
            :loading="loading"
            @click="uploadImages"
            variant="elevated"
            >Upload
          </v-btn>
        </v-card-actions>
      </div>

      <div class="col-12" v-if="eventGalleries.length > 0">
        <v-card-text>
          <v-row>
            <v-col
              class="d-flex child-flex"
              cols="4"
              v-for="(gallery, index) in eventGalleries"
              :key="index"
            >
              <v-img
                v-if="gallery && gallery.file_path != null"
                :src="gallery.file_path.original"
                :lazy-src="gallery.file_path.original"
                aspect-ratio="1"
                class="grey lighten-2"
                width="150px"
                height="150px"
              >
                <template v-slot:placeholder>
                  <v-row
                    class="fill-height ma-0"
                    align="center"
                    justify="center"
                  >
                    <v-progress-circular
                      indeterminate
                      color="grey lighten-5"
                    ></v-progress-circular>
                  </v-row>
                </template>
                <v-btn
                  class="mt-4 mx-4 float-right"
                  color="red"
                  @click="deleteEventGallery(gallery.id)"
                  size="x-small"
                  icon="$vuetify"
                  variant="elevated"
                  right
                  absolute
                  fab
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </v-img>
            </v-col>
          </v-row>
        </v-card-text>
      </div>
    </div>
  </v-app>
</template>

<script lang="ts">
import {
  defineComponent,
  getCurrentInstance,
  inject,
  onMounted,
  ref,
} from "vue";
import EventGalleryService from "@/services/cms/event/gallery/EventGalleryService";
import { useRoute } from "vue-router";

const eventGalleryService = new EventGalleryService();
export default defineComponent({
  name: "event-gallery",
  setup() {
    const instance = ref();

    const confirm: any = inject("vue3-confirm-dialog-box");
    const snotify: any = inject("vue3-notify");

    const route = useRoute();

    const eventGalleries = ref<Array<any>>([]);

    const images = ref<Array<string>>([]);

    const files = ref<Array<Blob>>([]);

    const galleries = ref([]);

    const maxImage = 5;

    const dropFiles = ref(0);

    const fileType = ref<Array<Boolean>>([]);

    const eventId = ref();

    let loading = false;

    let refFile;

    onMounted(() => {
      eventId.value = route.params.eventId;
      getAllEvent();
      instance.value = getCurrentInstance();
      refFile = instance.value.refs.file;
    });

    function getAllEvent() {
      eventGalleryService.paginate(eventId.value).then((response) => {
        eventGalleries.value = response.data.data;
      });
    }

    function formData() {
      let form = new FormData();

      for (let i = 0; i < files.value.length; i++) {
        form.append("file[]", files.value[i]);
      }
      return form;
    }

    function uploadImages() {
      loading = true;
      let eventGallery = formData();
      eventGalleryService
        .store(eventId.value, eventGallery)
        .then((response) => {
          if (response.data.status == "OK") {
            snotify.success("Upload successfully !!");
            getAllEvent();
            images.value = [];
            files.value = [];
            loading = false;
          }
        })
        .catch(() => {
          loading = false;
        });
    }

    const deleteImg = (index) => {
      images.value.splice(index, 1);
      files.value.splice(index, 1);
    };

    const openUpload = () => {
      refFile.click();
    };

    function previewImages(event) {
      let totalUploadImage = 0;

      if (galleries.value.length == 5)
        return snotify.error("You Have Uploaded Maximum Image");
      if (event && event.currentTarget && event.currentTarget.files) {
        totalUploadImage =
          event.currentTarget.files.length + files.value.length;
      }
      if (event && event.dataTransfer && event.dataTransfer.files) {
        totalUploadImage =
          event.dataTransfer.files.length +
          files.value.length +
          eventGalleries.value.length;
      }
      if (checkMaxFile(totalUploadImage)) {
        return;
      }
      if (dropFiles.value == 0 && event && event.currentTarget)
        files.value.push(...event.currentTarget.files);
      if (!files.value.length) return;

      images.value = [];
      for (let i = 0; i < files.value.length; i++) {
        images.value.push(URL.createObjectURL(files.value[i]));
      }
    }

    function clearAll() {
      images.value = [];
      files.value = [];
    }

    function dragOrDrop(event) {
      let totalDropImage: number;
      totalDropImage =
        event.dataTransfer.files.length +
        files.value.length +
        galleries.value.length;

      if (event.dataTransfer.files) {
        if (
          !checkFileType(event.dataTransfer.files) &&
          !checkMaxFile(totalDropImage)
        ) {
          files.value.push(...event.dataTransfer.files);
          previewImages(event);
        }
      }
      dropFiles.value = 0;
    }
    function checkFileType(files) {
      if (files.length > 0) {
        fileType.value = [];
        for (let i = 0; i < files.length; i++) {
          if (files[i].type.startsWith("image") === true) {
            fileType.value.push(true);
          }
        }
      }

      if (fileType.value.length !== files.length) {
        snotify.error("Unsupported File Type !!");
        return true;
      }
      return false;
    }

    function checkMaxFile(totalImage) {
      if (totalImage === maxImage) {
        clearAll();
        snotify.error("Maximum Image Upload is " + maxImage);
        return true;
      }
      return false;
    }

    const deleteEventGallery = (id: number) => {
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
            eventGalleryService.delete(eventId.value, id).then((response) => {
              if (response.data.status == "OK") {
                snotify.success("Delete successfully !!");
                getAllEvent();
              }
            });
          }
        },
      });
    };

    return {
      files,
      images,
      loading,
      clearAll,
      maxImage,
      fileType,
      dropFiles,
      galleries,
      deleteImg,
      openUpload,
      dragOrDrop,
      uploadImages,
      previewImages,
      eventGalleries,
      deleteEventGallery,
    };
  },
});
</script>
<style scoped>
.dropzone {
  height: auto !important;
}
</style>
