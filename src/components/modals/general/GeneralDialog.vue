<template>
  <v-dialog v-model="dialog" :persistent="true" max-width="800px">
    <v-card>
      <v-card-title>
        <span class="headline">{{ edit ? "Edit" : "Add" }} {{ title }}</span>
      </v-card-title>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col
              cols="12"
              :md="fields[0].md || 6"
              v-for="(fields, key) in formDataFields"
              :key="key"
            >
              <div v-for="(field, k) in fields" :key="k">
                <span v-if="field.field_type === 'ckeditor'">{{
                  field.label
                }}</span>
                <v-select
                  v-if="field.field_type === 'select'"
                  v-model="formData[key]"
                  :items="fields.items"
                  item-title="title"
                  item-value="id"
                  variant="outlined"
                  dense
                >
                  <template v-slot:label>
                    {{ field.label }} <span class="text-danger">*</span>
                  </template>
                </v-select>

                <v-file-input
                  v-else-if="field.field_type === 'file'"
                  :label="field.label"
                  v-model="formData[key]"
                  prepend-icon=""
                  prepend-inner-icon="mdi-file"
                  variant="outlined"
                  dense
                >
                </v-file-input>

                <v-switch
                  v-else-if="field.field_type === 'switch'"
                  :label="field.label"
                  v-model="formData[key]"
                  color="blue"
                  variant="outlined"
                  dense
                >
                </v-switch>

                <v-text-field
                  v-else-if="field.field_type === 'number'"
                  v-model="formData[key]"
                  type="number"
                  variant="outlined"
                  dense
                >
                  <template v-slot:label>
                    {{ field.label }} <span class="text-danger">*</span>
                  </template>
                </v-text-field>

                <v-text-field
                  v-else-if="field.field_type === 'date'"
                  v-model="formData[key]"
                  type="date"
                  variant="outlined"
                  dense
                >
                  <template v-slot:label>
                    {{ field.label }} <span class="text-danger">*</span>
                  </template>
                </v-text-field>

                <v-text-field
                  v-else-if="field.field_type === 'time'"
                  v-model="formData[key]"
                  type="time"
                  variant="outlined"
                  dense
                >
                  <template v-slot:label>
                    {{ field.label }} <span class="text-danger">*</span>
                  </template>
                </v-text-field>

                <v-text-field
                  v-else-if="field.field_type === 'password'"
                  v-model="formData[key]"
                  type="password"
                  variant="outlined"
                  dense
                >
                  <template v-slot:label>
                    {{ field.label }} <span class="text-danger">*</span>
                  </template>
                </v-text-field>

                <ckeditor
                  v-else-if="field.field_type === 'ckeditor'"
                  v-model="formData[key]"
                  :editor="editor"
                >
                </ckeditor>

                <!--                <v-text-field-->
                <!--                  v-else-if="field.hidden"-->
                <!--                  :disabled="field.hidden"-->
                <!--                  v-model="formData[key]"-->
                <!--                  variant="outlined"-->
                <!--                  dense-->
                <!--                >-->
                <!--                  <template v-slot:label>-->
                <!--                    {{ field.label }} <span class="text-danger">*</span>-->
                <!--                  </template>-->
                <!--                </v-text-field>-->

                <v-text-field
                  v-else
                  v-model="formData[key]"
                  variant="outlined"
                  dense
                >
                  <template v-slot:label>
                    {{ field.label }} <span class="text-danger">*</span>
                  </template>
                </v-text-field>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="red darken-1" @click="closeDialog" variant="flat"
          >Cancel</v-btn
        >
        <v-btn color="blue darken-1" @click="createOrUpdate" variant="flat">
          {{ edit ? "Update" : "Save" }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { reactive, ref } from "vue";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import event from "@/core/helpers/event";

export default {
  name: "GeneralDialog",
  setup() {
    const dialog = ref(false);

    const formData = ref(null);

    const is_form_data = ref(false);

    const id = ref(null);

    const edit = ref(false);

    const title = ref("");

    const eventName = ref(null);

    const errors = ref([]);

    const formDataFields = ref();

    const editor = ClassicEditor;

    const editorConfig = reactive({
      toolbar: {
        items: ["bold", "italic", "link", "undo", "redo"],
      },
    });

    function openDialog(
      formFields,
      titleName,
      editForm,
      isFormData = false,
      dataId = null
    ) {
      if (editForm) {
        edit.value = true;
      }
      title.value = titleName;
      id.value = dataId;
      dialog.value = true;
      formDataFields.value = formFields;
      is_form_data.value = isFormData;
      let tempObj = {};
      for (let key in formFields) {
        let fields = formFields[key];
        tempObj[key] = fields[0][key];
      }
      formData.value = tempObj;

      eventName.value = "create-or-update-" + title.value.replace(" ", "-");
    }

    function resetForm() {
      formData.value = null;

      is_form_data.value = false;

      id.value = null;

      edit.value = false;

      title.value = "";

      errors.value = [];

      formDataFields.value = null;

      eventName.value = null;
    }

    function closeDialog() {
      dialog.value = false;
      edit.value = false;
      resetForm();
    }

    function createOrUpdate() {
      if (is_form_data.value) {
        createOrUpdateFormData();
      } else {
        createOrUpdateJson();
      }
    }

    function createOrUpdateFormData() {
      let fData = convertFormData();
      if (edit.value) {
        event.emit(eventName.value, { fData: fData, id: id.value });
      } else {
        event.emit(eventName.value, { fData: fData });
      }
    }

    function createOrUpdateJson() {
      console.log("sasda");

      if (edit.value) {
        event.emit(eventName.value, { fData: formData.value, id: id.value });
      } else {
        event.emit(eventName.value, { fData: formData.value });
      }
    }

    function convertFormData() {
      const data = new FormData();
      for (let key in formData.value) {
        if (
          key === "file" &&
          formData.value[key] !== null &&
          formData.value[key] !== undefined &&
          formData.value[key].length > 0
        ) {
          data.append(key, formData.value[key][0]);
        } else if (
          key === "image_file" &&
          formData.value[key] !== null &&
          formData.value[key] !== undefined &&
          formData.value[key].length > 0
        ) {
          data.append(key, formData.value[key][0]);
        } else if (key === "is_active" && formData.value[key] === true) {
          data.append(key, formData.value[key] ? 1 : 0);
        } else if (
          key !== "image_file" &&
          key !== "file" &&
          key !== "is_active"
        ) {
          data.append(key, formData.value[key]);
        }
      }
      return data;
    }

    return {
      dialog,
      edit,
      title,
      errors,
      formData,
      formDataFields,
      editor,
      editorConfig,
      openDialog,
      closeDialog,
      createOrUpdate,
    };
  },
};
</script>
