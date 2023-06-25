<template>
  <div class="text-center">
    <v-dialog v-model="dialog" width="800" :persistent="true">
      <v-card>
        <v-card-title class="text-h5">
          {{ edit ? "Update" : "Add" }} popup
        </v-card-title>
        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="popup.title"
                  :error="v$.title.$error"
                  label="Title"
                  variant="outlined"
                  dense
                ></v-text-field>
                <span class="text-danger" v-if="v$.title.$error"
                  >This information is required</span
                >
              </v-col>

              <v-col cols="12" md="6">
                <v-select
                  label="Type"
                  :items="types"
                  item-title="name"
                  item-value="value"
                  v-model="popup.type"
                  variant="outlined"
                  dense
                >
                </v-select>
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="popup.start_date"
                  :error="v$.start_date.$error"
                  label="Start date"
                  type="date"
                  dense
                  variant="outlined"
                ></v-text-field>
                <span class="text-danger" v-if="v$.start_date.$error"
                  >This information is required</span
                >
              </v-col>

              <v-col cols="12" md="6">
                <v-text-field
                  v-model="popup.end_date"
                  :error="v$.end_date.$error"
                  label="End date"
                  type="date"
                  dense
                  variant="outlined"
                ></v-text-field>
                <span class="text-danger" v-if="v$.end_date.$error"
                  >This information is required</span
                >
              </v-col>

              <v-col cols="12">
                <v-text-field
                  variant="outlined"
                  dense
                  type="url"
                  v-model="popup.link_url"
                  label="LInk Url"
                ></v-text-field>
              </v-col>

              <v-col cols="12" v-if="popup.type == 'file'">
                <v-file-input
                  variant="outlined"
                  dense
                  v-model="popup.file"
                  @change="checkSize($event)"
                  label="Image"
                  prepend-icon=""
                  prepend-inner-icon="mdi-file"
                ></v-file-input>
                <span class="text-danger" v-if="sizeExceed"
                  >Please upload a file upto 2MB</span
                >
                <span class="text-danger" v-if="v$.file.$error"
                  >This information is required</span
                >
                <div v-if="popup.file_path && popup.file_path['original']">
                  <img
                    class="w-25"
                    :src="popup.file_path['original']"
                    :alt="popup.title"
                  />
                </div>
              </v-col>

              <v-col cols="12" v-if="popup.type == 'text'">
                <label class>Description</label>
                <ckeditor
                  v-model="popup.description"
                  :editor="editor"
                ></ckeditor>

                <span class="text-danger" v-if="v$.description.$error"
                  >This information is required</span
                >
              </v-col>

              <v-col cols="12" md="6">
                Status
                <v-switch
                  v-model="popup.is_active"
                  :label="popup.is_active ? 'Active' : 'Inactive'"
                  color="blue"
                  class
                  switch
                >
                </v-switch>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="primary" dark @click="closeDialog">Cancel </v-btn>
          <v-btn
            class="text-white mr-2 btn btn-primary"
            :disabled="sizeExceed"
            @click="createOrUpdate"
            :loading="loading"
            large
            >{{ edit ? "Update" : "Save" }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from "vue";
import { useVuelidate } from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import PopupService from "@/core/services/cms/popup/PopupService";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import event from "@/core/helpers/event";

const popupService = new PopupService();
export default defineComponent({
  name: "popup-create-and-update",
  setup() {
    const editor = ClassicEditor;

    const loading = ref(false);

    const sizeExceed = ref(false);

    const edit = ref(false);

    const dialog = ref(false);

    const popup = ref({
      id: "",
      title: "",
      link_url: "",
      file: [],
      type: "",
      start_date: "",
      end_date: "",
      description: "",
      file_path: [],
      is_active: true,
    });

    const types = ref([
      { name: "Image", value: "file" },
      { name: "Text", value: "text" },
    ]);

    const rules = {
      title: { required },
      type: { required },
      start_date: { required },
      end_date: { required },
      file: {
        required: requiredIf(function () {
          return popup.value.type == "file" && !edit.value;
        }),
      },
      description: {
        required: requiredIf(function () {
          return popup.value.type == "text";
        }),
      },
    };

    const v$ = useVuelidate(rules, popup);

    function createDialog() {
      dialog.value = true;
      edit.value = false;
      resetForm();
    }

    function editDialog(item) {
      dialog.value = true;
      edit.value = true;
      resetForm();
      popup.value = item;
    }

    function closeDialog() {
      dialog.value = false;
      resetForm();
    }

    function checkSize(file) {
      let size = file.target.files[0].size / 1024 / 1024;
      let mbSize = size.toFixed(2);
      sizeExceed.value = parseInt(mbSize) > 2;
    }

    function generateFd() {
      let fd = new FormData();
      for (let key in popup.value) {
        if (
          key === "file" &&
          popup.value["file"] &&
          popup.value["file"] != null
        ) {
          fd.append(key, popup.value[key][0]);
        } else if (key === "is_active" && popup.value[key] === true) {
          let status = popup.value[key] ? "1" : "0";
          fd.append(key, status);
        } else {
          if (key !== "is_active" && key !== "file" && popup.value[key]) {
            fd.append(key, popup.value[key]);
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
        if (edit.value) {
          updatePopup(fd);
        } else {
          createPopup(fd);
        }
      }
    }

    function createPopup(fd) {
      loading.value = true;
      popupService
        .store(fd)
        .then((response) => {
          if (response.data.status === "OK") {
            loading.value = false;
            closeDialog();
            event.emit("refresh-popup");
          }
        })
        .catch(() => {
          loading.value = false;
        });
    }

    function updatePopup(fd) {
      loading.value = true;
      popupService
        .update(popup.value.id, fd)
        .then((response) => {
          loading.value = false;
          if (response.data.status === "OK") {
            loading.value = false;
            closeDialog();
            event.emit("refresh-popup");
          }
        })
        .catch(() => {
          loading.value = false;
        });
    }

    function resetForm() {
      v$.value.$reset();
      popup.value = {
        id: "",
        title: "",
        link_url: "",
        file: [],
        type: "",
        start_date: "",
        end_date: "",
        description: "",
        file_path: [],
        is_active: true,
      };
    }

    return {
      v$,
      edit,
      popup,
      types,
      editor,
      dialog,
      loading,
      checkSize,
      sizeExceed,
      createDialog,
      editDialog,
      createOrUpdate,
      closeDialog,
    };
  },
});
</script>
