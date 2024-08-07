<template>
  <v-card>
    <v-card-text class="m-3">
      <v-row>
        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.title"
            :error="v$.title.$error"
            label="Title"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger" v-if="v$.title.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12" md="2">
          <v-file-input
            @change="previewBgImage"
            v-model="template.file"
            label="Background image"
            prepend-inner-icon="mdi-file"
            prepend-icon=""
            @click:clear="previewImage = null"
            accept="image/*"
            variant="outlined"
            :error="v$.file.$error"
          ></v-file-input>
          <span class="text-danger" v-if="v$.file.$error"
            >This information is required</span
          >
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.width"
            @blur="changeSizeValue"
            type="number"
            label="ID card width"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger"
            >** Please width millimeter size should be multiply by 2</span
          >
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.height"
            @blur="changeSizeValue"
            type="number"
            label="ID card height"
            color="primary"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger"
            >** Please height millimeter size should be multiply by 2</span
          >
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.top"
            type="number"
            label="Top"
            color="primary"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger">**This should be is millimeter size</span>
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.bottom"
            type="number"
            label="Bottom"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger">**This should be is millimeter size</span>
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.left"
            type="number"
            label="Left"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger"
            >**This field should be millimeter size</span
          >
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.right"
            type="number"
            label="Right"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger"
            >**This field should be millimeter size</span
          >
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.gap_bottom"
            type="number"
            label="Gap bottom"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger">**This field should be pixel size</span>
        </v-col>

        <v-col cols="12" md="2">
          <v-text-field
            v-model="template.gap_right"
            type="number"
            label="Gap right"
            variant="outlined"
          >
          </v-text-field>
          <span class="text-danger">**This field should be pixel size</span>
        </v-col>

        <v-col cols="12" md="2">
          <v-select
            v-model="settings.orientation"
            label="Select an orientation"
            :items="orientationTypes"
            item-title="name"
            item-value="value"
            variant="outlined"
          >
          </v-select>
          <span class="text-danger">**Orientation for print</span>
        </v-col>

        <v-col cols="12" md="2">
          <v-select
            v-model="template.paper_size"
            label="Select an paper size"
            :items="paperSize"
            item-title="name"
            item-value="value"
            variant="outlined"
          >
          </v-select>
          <span class="text-danger">**Orientation for print</span>
        </v-col>

        <v-col cols="12" md="2">
          <v-file-input
            @change="previewSignatureOneImage"
            v-model="template.signature_one_file"
            label="Signature one"
            prepend-inner-icon="mdi-file"
            prepend-icon=""
            @click:clear="signature_one = null"
            accept="image/*"
            variant="outlined"
          ></v-file-input>
        </v-col>

        <v-col cols="12" md="2">
          <v-file-input
            @change="previewSignatureTwoImage"
            v-model="template.signature_two_file"
            label="Signature two"
            prepend-inner-icon="mdi-file"
            prepend-icon=""
            @click:clear="signature_two = null"
            accept="image/*"
            variant="outlined"
          ></v-file-input>
        </v-col>

        <v-col cols="12" md="2">
          <v-file-input
            @change="previewSignatureThreeImage"
            v-model="template.signature_three_file"
            label="Signature three"
            prepend-inner-icon="mdi-file"
            prepend-icon=""
            @click:clear="signature_three = null"
            accept="image/*"
            variant="outlined"
          ></v-file-input>
        </v-col>

        <v-col cols="12" md="2">
          <v-switch
            v-model="template.is_default"
            label="Is default"
            color="blue"
            variant="outlined"
          >
          </v-switch>
        </v-col>

        <v-col cols="12" md="2">
          <v-switch
            v-model="template.is_front_view"
            label="Is front view"
            color="blue"
            variant="outlined"
          >
          </v-switch>
        </v-col>

        <v-col cols="12" md="2">
          <v-switch
            v-model="template.is_active"
            label="Status"
            color="blue"
            variant="outlined"
          >
          </v-switch>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12">
          <label class="font-size-lg">Options</label>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Date of Birth"
            value="date_of_birth"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Mobile No"
            value="mobile_no"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Address"
            value="address"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Blood group"
            value="blood_group"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Job position"
            value="job_position"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Validity date"
            value="validity_date"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Join date"
            value="join_date"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Signature one"
            value="signature_one"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Signature two"
            value="signature_two"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Signature three"
            value="signature_three"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Company name"
            value="company_name"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Company phone"
            value="company_phone"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Company address"
            value="company_address"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Company website"
            value="company_website"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Company email"
            value="company_email"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Qr code"
            value="qr_code"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Free text one"
            value="free_text_one"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Free text two"
            value="free_text_two"
            color="blue"
          ></v-checkbox>
        </v-col>
        <v-col cols="12" md="2">
          <v-checkbox
            v-model="selectedOptions"
            label="Free text three"
            value="free_text_three"
            color="blue"
          ></v-checkbox>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" md="8" v-if="idCardFields && idCardFields.length > 0">
          <v-row>
            <!-- Photo Position (Top) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('photo')">
              <label>
                <strong>Photo position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.photo_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Photo Position (Left) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('photo')">
              <label>
                <strong>Photo position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.photo_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Photo Width -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('photo')">
              <label>
                <strong>Photo position (Width)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="settings.photo_width"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Photo Height -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('photo')">
              <label>
                <strong>Photo position (Height)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="settings.photo_height"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- ID Position (Top) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('id')">
              <label>
                <strong>ID position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.id_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- ID Position (Left) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('id')">
              <label>
                <strong>ID position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.id_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Name Position (Top) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('name')">
              <label>
                <strong>Name position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.name_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Name Position (Left) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('name')">
              <label>
                <strong>Name position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.name_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Club Position (Top) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('club_name')">
              <label>
                <strong>Club name position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.club_name_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Club Position (Left) -->
            <v-col cols="12" md="3" v-if="idCardFields.includes('club_name')">
              <label>
                <strong>Club name position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.club_name_position_left"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Date of Birth Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('date_of_birth')"
            >
              <label>
                <strong>Date of birth position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.date_of_birth_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Date of Birth Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('date_of_birth')"
            >
              <label>
                <strong>Date of birth position (Left)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.date_of_birth_position_left"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Address Position (Top) -->
            <v-col cols="12" md="3" v-if="selectedOptions.includes('address')">
              <label>
                <strong>Address position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.address_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Address Position (Left) -->
            <v-col cols="12" md="3" v-if="selectedOptions.includes('address')">
              <label>
                <strong>Address position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.address_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Mobile Number Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('mobile_no')"
            >
              <label>
                <strong>Mobile no position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.mobile_no_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Mobile Number Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('mobile_no')"
            >
              <label>
                <strong>Mobile no position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.mobile_no_position_left"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Blood Group Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('blood_group')"
            >
              <label>
                <strong>Blood group position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.blood_group_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Blood Group Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('blood_group')"
            >
              <label>
                <strong>Blood group position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.blood_group_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Job Position Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('job_position')"
            >
              <label>
                <strong>Job position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.job_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Job Position Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('job_position')"
            >
              <label>
                <strong>Job position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.job_position_left"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Signature One  Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_one')"
            >
              <label>
                <strong>Signature one position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.signature_one_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature One  Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_one')"
            >
              <label>
                <strong>Signature one position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.signature_one_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature One  Width -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_one')"
            >
              <label>
                <strong>Signature one width</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="settings.signature_one_width"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature One  Height -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_one')"
            >
              <label>
                <strong>Signature one height</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="settings.signature_one_height"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Signature Two  Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_two')"
            >
              <label>
                <strong>Signature two position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.signature_two_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature Two  Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_two')"
            >
              <label>
                <strong>Signature two position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.signature_two_position_left"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Signature two  Width -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_two')"
            >
              <label>
                <strong>Signature two width</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="settings.signature_two_width"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature two  Height -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_two')"
            >
              <label>
                <strong>Signature two height</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="settings.signature_two_height"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Signature Three  Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_three')"
            >
              <label>
                <strong>Signature three position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.signature_three_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature Three  Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_three')"
            >
              <label>
                <strong>Signature three position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.signature_three_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature three  Width -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_three')"
            >
              <label>
                <strong>Signature three width</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="settings.signature_three_width"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Signature three  Height -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('signature_three')"
            >
              <label>
                <strong>Signature three height</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="settings.signature_three_height"
                color="blue"
              ></v-slider>
            </v-col>

            <!-- Join Date Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('join_date')"
            >
              <label>
                <strong>Join date position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.join_date_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Join Date Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('join_date')"
            >
              <label>
                <strong>Join date position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.join_date_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Validity Date Position (Top) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('validity_date')"
            >
              <label>
                <strong>Validity date position (Top)</strong>
              </label>
              <v-slider
                :max="size.top_max"
                v-model="template.validity_date_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Validity Date Position (Left) -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('validity_date')"
            >
              <label>
                <strong>Validity date position (Left)</strong>
              </label>
              <v-slider
                :max="size.left_max"
                v-model="template.validity_date_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Company Name Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_name')"
            >
              <label><strong>Company name position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.company_name_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_name')"
            >
              <label><strong>Company name position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.company_name_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Company Phone Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_phone')"
            >
              <label><strong>Company phone position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.company_phone_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_phone')"
            >
              <label><strong>Company phone position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.company_phone_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Company Address Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_address')"
            >
              <label><strong>Company address position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.company_address_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_address')"
            >
              <label><strong>Company address position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.company_address_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Company Website Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_website')"
            >
              <label><strong>Company website position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.company_website_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_website')"
            >
              <label><strong>Company website position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.company_website_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Company Email Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_email')"
            >
              <label><strong>Company email position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.company_email_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('company_email')"
            >
              <label><strong>Company email position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.company_email_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- QR Code Position -->
            <v-col cols="12" md="3" v-if="selectedOptions.includes('qr_code')">
              <label><strong>QR code position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.qr_code_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col cols="12" md="3" v-if="selectedOptions.includes('qr_code')">
              <label><strong>QR code position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.qr_code_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- QR Code size -->
            <v-col cols="12" md="3" v-if="selectedOptions.includes('qr_code')">
              <label><strong>QR code (Width)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="settings.qr_code_width"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col cols="12" md="3" v-if="selectedOptions.includes('qr_code')">
              <label><strong>QR code (Height)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="settings.qr_code_height"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Free Text One Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('free_text_one')"
            >
              <label><strong>Free text one position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.free_text_one_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('free_text_one')"
            >
              <label><strong>Free text one position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.free_text_one_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Free Text Two Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('free_text_two')"
            >
              <label><strong>Free text two position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.free_text_two_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('free_text_two')"
            >
              <label><strong>Free text two position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.free_text_two_position_left"
                color="blue"
              ></v-slider>
            </v-col>
            <!-- Free Text Three Position -->
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('free_text_three')"
            >
              <label><strong>Free text three position (Top)</strong></label>
              <v-slider
                :max="size.top_max"
                v-model="template.free_text_three_position_top"
                color="blue"
              ></v-slider>
            </v-col>
            <v-col
              cols="12"
              md="3"
              v-if="selectedOptions.includes('free_text_three')"
            >
              <label><strong>Free text three position (Left)</strong></label>
              <v-slider
                :max="size.left_max"
                v-model="template.free_text_three_position_left"
                color="blue"
              ></v-slider>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" md="4" class="align-center">
          <v-card
            class="outer-border bgimg"
            v-bind:style="{
              width: width + 'mm',
              height: height + 'mm',
              minWidth: width + 'mm',
              minHeight: height + 'mm',
              maxWidth: width + 'mm',
              maxHeight: height + 'mm',
              'background-image': 'url(' + previewImage + ')',
              border: '1px solid black',
            }"
          >
            <div style="position: absolute; width: 100%">
              <!-- Photo -->
              <div
                v-if="idCardFields.includes('photo')"
                style="position: absolute"
                v-bind:style="{
                  top: template.photo_position_top + 'mm',
                  left: template.photo_position_left + 'mm',
                }"
              >
                <img
                  src="/media/images/user.png"
                  alt="image"
                  :width="`${settings.photo_width}mm`"
                  :height="`${settings.photo_height}mm`"
                />
              </div>
              <!-- ID -->
              <div
                v-if="idCardFields.includes('id')"
                style="position: absolute"
                v-bind:style="{
                  top: template.id_position_top + 'mm',
                  left: template.id_position_left + 'mm',
                }"
              >
                ID
              </div>

              <!-- Name -->
              <div
                v-if="idCardFields.includes('name')"
                style="position: absolute"
                v-bind:style="{
                  top: template.name_position_top + 'mm',
                  left: template.name_position_left + 'mm',
                }"
              >
                Name
              </div>
              <!-- Club Name -->
              <div
                v-if="idCardFields.includes('club_name')"
                style="position: absolute"
                v-bind:style="{
                  top: template.club_name_position_top + 'mm',
                  left: template.club_name_position_left + 'mm',
                }"
              >
                Club name
              </div>
              <!-- Date of Birth -->
              <div
                v-if="idCardFields.includes('date_of_birth')"
                style="position: absolute"
                v-bind:style="{
                  top: template.date_of_birth_position_top + 'mm',
                  left: template.date_of_birth_position_left + 'mm',
                }"
              >
                Date of birth
              </div>

              <!-- Address -->
              <div
                v-if="selectedOptions.includes('address')"
                style="position: absolute"
                v-bind:style="{
                  top: template.address_position_top + 'mm',
                  left: template.address_position_left + 'mm',
                }"
              >
                Address
              </div>

              <!-- Job Position -->
              <div
                v-if="selectedOptions.includes('job_position')"
                style="position: absolute"
                v-bind:style="{
                  top: template.job_position_top + 'mm',
                  left: template.job_position_left + 'mm',
                }"
              >
                Job position
              </div>

              <!-- Blood Group -->
              <div
                v-if="selectedOptions.includes('blood_group')"
                style="position: absolute"
                v-bind:style="{
                  top: template.blood_group_position_top + 'mm',
                  left: template.blood_group_position_left + 'mm',
                }"
              >
                Blood group
              </div>

              <!-- Mobile Number -->
              <div
                v-if="selectedOptions.includes('mobile_no')"
                style="position: absolute"
                v-bind:style="{
                  top: template.mobile_no_position_top + 'mm',
                  left: template.mobile_no_position_left + 'mm',
                }"
              >
                Mobile no.
              </div>

              <!-- Signature One  -->
              <div
                v-if="selectedOptions.includes('signature_one')"
                style="position: absolute"
                v-bind:style="{
                  top: template.signature_one_position_top + 'mm',
                  left: template.signature_one_position_left + 'mm',
                }"
              >
                <img
                  :src="signature_one"
                  alt="signature_one"
                  :width="settings.signature_one_width"
                  :height="settings.signature_one_height"
                />
              </div>

              <!-- Signature Two  -->
              <div
                v-if="selectedOptions.includes('signature_two')"
                style="position: absolute"
                v-bind:style="{
                  top: template.signature_two_position_top + 'mm',
                  left: template.signature_two_position_left + 'mm',
                }"
              >
                <img
                  :src="signature_two"
                  alt="signature_two"
                  :width="settings.signature_two_width"
                  :height="settings.signature_two_height"
                />
              </div>

              <!-- Validity Date -->
              <div
                v-if="selectedOptions.includes('validity_date')"
                style="position: absolute"
                v-bind:style="{
                  top: template.validity_date_position_top + 'mm',
                  left: template.validity_date_position_left + 'mm',
                }"
              >
                Validity date
              </div>

              <!-- Join Date -->
              <div
                v-if="selectedOptions.includes('join_date')"
                style="position: absolute"
                v-bind:style="{
                  top: template.join_date_position_top + 'mm',
                  left: template.join_date_position_left + 'mm',
                }"
              >
                Join date
              </div>

              <!-- Company Name -->
              <div
                v-if="selectedOptions.includes('company_name')"
                style="position: absolute"
                v-bind:style="{
                  top: template.company_name_position_top + 'mm',
                  left: template.company_name_position_left + 'mm',
                }"
              >
                Company name
              </div>
              <!-- Company Phone -->
              <div
                v-if="selectedOptions.includes('company_phone')"
                style="position: absolute"
                v-bind:style="{
                  top: template.company_phone_position_top + 'mm',
                  left: template.company_phone_position_left + 'mm',
                }"
              >
                Company phone
              </div>
              <!-- Company Address -->
              <div
                v-if="selectedOptions.includes('company_address')"
                style="position: absolute"
                v-bind:style="{
                  top: template.company_address_position_top + 'mm',
                  left: template.company_address_position_left + 'mm',
                }"
              >
                Company address
              </div>
              <!-- Company Website -->
              <div
                v-if="selectedOptions.includes('company_website')"
                style="position: absolute"
                v-bind:style="{
                  top: template.company_website_position_top + 'mm',
                  left: template.company_website_position_left + 'mm',
                }"
              >
                Company website
              </div>
              <!-- Company Email -->
              <div
                v-if="selectedOptions.includes('company_email')"
                style="position: absolute"
                v-bind:style="{
                  top: template.company_email_position_top + 'mm',
                  left: template.company_email_position_left + 'mm',
                }"
              >
                Company email
              </div>
              <!-- QR Code -->
              <div
                v-if="selectedOptions.includes('qr_code')"
                style="position: absolute"
                v-bind:style="{
                  top: template.qr_code_position_top + 'mm',
                  left: template.qr_code_position_left + 'mm',
                }"
              >
                <img
                  alt="QR code"
                  src="/media/images/qrcode.png"
                  :width="`${settings.qr_code_width}mm`"
                  :height="`${settings.qr_code_height}mm`"
                />
              </div>
              <!-- Free Text One -->
              <div
                v-if="selectedOptions.includes('free_text_one')"
                style="position: absolute"
                v-bind:style="{
                  top: template.free_text_one_position_top + 'mm',
                  left: template.free_text_one_position_left + 'mm',
                }"
              >
                Free text one
              </div>
              <!-- Free Text Two -->
              <div
                v-if="selectedOptions.includes('free_text_two')"
                style="position: absolute"
                v-bind:style="{
                  top: template.free_text_two_position_top + 'mm',
                  left: template.free_text_two_position_left + 'mm',
                }"
              >
                Free text two
              </div>
              <!-- Free Text Three -->
              <div
                v-if="selectedOptions.includes('free_text_three')"
                style="position: absolute"
                v-bind:style="{
                  top: template.free_text_three_position_top + 'mm',
                  left: template.free_text_three_position_left + 'mm',
                }"
              >
                Free text three
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-card-text>
    <v-card-actions>
      <v-spacer></v-spacer>

      <v-btn class="btn btn-standard" @click="getToBack" large>Cancel </v-btn>

      <v-btn
        class="text-white mr-2 btn btn-primary"
        :disabled="sizeExceed"
        @click="createOrUpdate"
        :loading="loading"
        large
        >{{ id ? "Update" : "Save" }}
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
import {
  computed,
  defineComponent,
  getCurrentInstance,
  onMounted,
  ref,
} from "vue";
import { useVuelidate } from "@vuelidate/core";
import { required, requiredIf } from "@vuelidate/validators";
import { useRoute, useRouter } from "vue-router";
import TemplateService from "@/services/template/TemplateService";

const templateService = new TemplateService();
export default defineComponent({
  name: "template-create-and-update",
  setup() {
    const route = useRoute();

    const router = useRouter();

    const instance = ref(null);

    const previewImage = ref(null);

    const signature_one = ref(null);

    const signature_two = ref(null);

    const signature_three = ref(null);

    const loading = ref(false);

    const sizeExceed = ref(false);

    const idCardFields = ref(["photo", "id", "name", "club_name"]);

    const selectedOptions = ref(["mobile_no", "join_date", "validity_date"]);

    const settings = ref({
      options: [],
      orientation: "landscape",
      idCardFields: [],
      photo_width: 50,
      photo_height: 50,
      signature_one_width: 50,
      signature_one_height: 50,
      signature_two_width: 50,
      signature_two_height: 50,
      signature_three_width: 50,
      signature_three_height: 50,
      qr_code_width: 50,
      qr_code_height: 50,
    });

    const orientationTypes = ref([
      {
        name: "Portrait",
        value: "portrait",
      },
      {
        name: "Landscape",
        value: "landscape",
      },
    ]);

    const paperSize = ref([
      {
        name: "A1",
        value: "A1",
      },
      {
        name: "A2",
        value: "A2",
      },
      {
        name: "A3",
        value: "A3",
      },
      {
        name: "A4",
        value: "A4",
      },
      {
        name: "A5",
        value: "A5",
      },
      {
        name: "A6",
        value: "A6",
      },
      {
        name: "A7",
        value: "A7",
      },
      {
        name: "A8",
        value: "A8",
      },
    ]);

    const size = ref({
      top_max: 176,
      left_max: 110,
    });

    const template = ref({
      title: "",
      type: "id_card",
      file: [],
      settings: "",
      width: 110,
      height: 176,
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      gap_bottom: 0,
      gap_right: 0,
      paper_size: "A4",
      signature_one_file: [],
      signature_two_file: [],
      signature_three_file: [],
      photo_position: "",
      photo_position_top: 0,
      photo_position_left: 0,
      id_position: "",
      id_position_top: 0,
      id_position_left: 0,
      name_position: "",
      name_position_top: 0,
      name_position_left: 0,
      club_name_position: "",
      club_name_position_top: 0,
      club_name_position_left: 0,
      date_of_birth_position: "",
      date_of_birth_position_top: 0,
      date_of_birth_position_left: 0,
      blood_group_position: "",
      blood_group_position_top: 0,
      blood_group_position_left: 0,
      job_position: "",
      job_position_top: 0,
      job_position_left: 0,
      address_position: "",
      address_position_top: 0,
      address_position_left: 0,
      mobile_no_position: "",
      mobile_no_position_top: 0,
      mobile_no_position_left: 0,
      signature_one_position: "",
      signature_one_position_top: 0,
      signature_one_position_left: 0,
      signature_two_position: "",
      signature_two_position_top: 0,
      signature_two_position_left: 0,
      signature_three_position: "",
      signature_three_position_top: 0,
      signature_three_position_left: 0,
      validity_date_position: "",
      validity_date_position_top: 0,
      validity_date_position_left: 0,
      join_date_position: "",
      join_date_position_top: 0,
      join_date_position_left: 0,
      company_name_position_top: 0,
      company_name_position_left: 0,
      company_phone_position_top: 0,
      company_phone_position_left: 0,
      company_address_position_top: 0,
      company_address_position_left: 0,
      company_website_position_top: 0,
      company_website_position_left: 0,
      company_email_position_top: 0,
      company_email_position_left: 0,
      qr_code_position_top: 0,
      qr_code_position_left: 0,
      free_text_one_position_top: 0,
      free_text_one_position_left: 0,
      free_text_two_position_top: 0,
      free_text_two_position_left: 0,
      free_text_three_position_top: 0,
      free_text_three_position_left: 0,
      is_default: false,
      is_front_view: true,
      is_active: true,
    });

    const rules = {
      title: { required },
      file: {
        required: requiredIf(function () {
          return !id.value;
        }),
      },
    };

    const v$ = useVuelidate(rules, template);

    const id = computed(() => {
      return route.params.id;
    });

    const width = computed(() => {
      return parseInt(template.value.width);
    });

    const height = computed(() => {
      return parseInt(template.value.height);
    });

    const changeSizeValue = () => {
      if (template.value.width) {
        size.value.left_max = template.value.width;
      }
      if (template.value.height) {
        size.value.top_max = template.value.height;
      }
    };

    const previewBgImage = () => {
      previewImage.value = URL.createObjectURL(template.value.file[0]);
    };

    const previewSignatureOneImage = () => {
      signature_one.value = URL.createObjectURL(
        template.value.signature_one_file[0]
      );
    };

    const previewSignatureTwoImage = () => {
      signature_two.value = URL.createObjectURL(
        template.value.signature_two_file[0]
      );
    };

    const previewSignatureThreeImage = () => {
      signature_three.value = URL.createObjectURL(
        template.value.signature_three_file[0]
      );
    };

    onMounted(() => {
      instance.value = getCurrentInstance();
      instance.value.parent.parent.parent.refs["toolBar"].resetAll();
      if (id.value) {
        getTemplateDetail();
      }
    });

    const getToBack = () => {
      router.push({ name: "template" });
    };

    const getTemplateDetail = () => {
      templateService
        .show(id.value)
        .then((response) => {
          let data = response.data.template;
          if (data) {
            Object.assign(template.value, data);
            if (template.value.width == null) {
              template.value.width = 100;
            }
            if (template.value.height == null) {
              template.value.height = 100;
            }
            previewImage.value = template.value.image_path["original"] || null;
            selectedOptions.value = template.value.settings.options || [];
            settings.value = template.value.settings;
            changeSizeValue();
          }
        })
        .catch(() => {});
    };
    const checkSize = (file) => {
      let size = file.target.files[0].size / 1024 / 1024;
      let mbSize = size.toFixed(2);
      sizeExceed.value = mbSize > 2;
    };
    const generateFd = () => {
      let fd = new FormData();
      for (let key in template.value) {
        if (
          key === "signature_one_file" &&
          template.value["signature_one_file"] &&
          template.value["signature_one_file"].length > 0
        ) {
          fd.append(key, template.value[key][0]);
        } else if (
          key === "signature_two_file" &&
          template.value["signature_two_file"] &&
          template.value["signature_two_file"].length > 0
        ) {
          fd.append(key, template.value[key][0]);
        } else if (
          key === "signature_three_file" &&
          template.value["signature_three_file"] &&
          template.value["signature_three_file"].length > 0
        ) {
          fd.append(key, template.value[key][0]);
        } else if (
          key === "file" &&
          template.value["file"] &&
          template.value["file"].length > 0
        ) {
          fd.append("file", template.value[key][0]);
        } else if (key === "is_active" && template.value[key] === true) {
          fd.append(key, template.value[key] ? 1 : 0);
        } else {
          if (key !== "is_active" && key !== "file" && template.value[key]) {
            fd.append(key, template.value[key]);
          }
        }
      }
      return fd;
    };

    const createOrUpdate = () => {
      v$.value.$touch();
      if (v$.value.$error) {
        setTimeout(() => {
          v$.value.$reset();
        }, 3000);
      } else {
        customizeTemplateData();
        let fd = generateFd();
        if (id.value) {
          updateTemplate(fd);
        } else {
          createTemplate(fd);
        }
      }
    };

    const createTemplate = (fd) => {
      loading.value = true;
      templateService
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
    };

    const updateTemplate = (fd) => {
      loading.value = true;
      templateService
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
    };

    const redirectTo = () => {
      router.push({
        name: "template-id-card",
      });
    };

    const customizeTemplateData = () => {
      if (idCardFields.value.includes("photo")) {
        template.value.photo_position =
          template.value.photo_position_top +
          "," +
          template.value.photo_position_left;
      }
      if (idCardFields.value.includes("id")) {
        template.value.id_position =
          template.value.id_position_top +
          "," +
          template.value.id_position_left;
      }
      if (idCardFields.value.includes("name")) {
        template.value.name_position =
          template.value.name_position_top +
          "," +
          template.value.name_position_left;
      }
      if (idCardFields.value.includes("club_name")) {
        template.value.club_name_position =
          template.value.club_name_position_top +
          "," +
          template.value.club_name_position_left;
      }
      if (selectedOptions.value.includes("date_of_birth")) {
        template.value.date_of_birth_position =
          template.value.date_of_birth_position_top +
          "," +
          template.value.date_of_birth_position_left;
      }
      if (selectedOptions.value.includes("address")) {
        template.value.address_position =
          template.value.address_position_top +
          "," +
          template.value.address_position_left;
      }
      if (selectedOptions.value.includes("mobile_no")) {
        template.value.mobile_no_position =
          template.value.mobile_no_position_top +
          "," +
          template.value.mobile_no_position_left;
      }
      if (selectedOptions.value.includes("blood_group")) {
        template.value.blood_group_position =
          template.value.blood_group_position_top +
          "," +
          template.value.blood_group_position_left;
      }
      if (selectedOptions.value.includes("job_position")) {
        template.value.job_position =
          template.value.job_position_top +
          "," +
          template.value.job_position_left;
      }
      if (selectedOptions.value.includes("validity_date")) {
        template.value.validity_date_position =
          template.value.validity_date_position_top +
          "," +
          template.value.validity_date_position_left;
      }
      if (selectedOptions.value.includes("join_date")) {
        template.value.join_date_position =
          template.value.join_date_position_top +
          "," +
          template.value.join_date_position_left;
      }
      if (selectedOptions.value.includes("signature_one")) {
        template.value.signature_one_position =
          template.value.signature_one_position_top +
          "," +
          template.value.signature_one_position_left;
      }
      if (selectedOptions.value.includes("signature_two")) {
        template.value.signature_two_position =
          template.value.signature_two_position_top +
          "," +
          template.value.signature_two_position_left;
      }
      if (selectedOptions.value.includes("signature_three")) {
        template.value.signature_three_position =
          template.value.signature_three_position_top +
          "," +
          template.value.signature_three_position_left;
      }
      if (selectedOptions.value.includes("company_name")) {
        template.value.company_name_position =
          template.value.company_name_position_top +
          "," +
          template.value.company_name_position_left;
      }
      if (selectedOptions.value.includes("company_phone")) {
        template.value.company_phone_position =
          template.value.company_phone_position_top +
          "," +
          template.value.company_phone_position_left;
      }
      if (selectedOptions.value.includes("company_address")) {
        template.value.company_address_position =
          template.value.company_address_position_top +
          "," +
          template.value.company_address_position_left;
      }
      if (selectedOptions.value.includes("company_website")) {
        template.value.company_website_position =
          template.value.company_website_position_top +
          "," +
          template.value.company_website_position_left;
      }
      if (selectedOptions.value.includes("company_email")) {
        template.value.company_email_position =
          template.value.company_email_position_top +
          "," +
          template.value.company_email_position_left;
      }
      if (selectedOptions.value.includes("qr_code")) {
        template.value.qr_code_position =
          template.value.qr_code_position_top +
          "," +
          template.value.qr_code_position_left;
      }
      if (selectedOptions.value.includes("free_text_one")) {
        template.value.free_text_one_position =
          template.value.free_text_one_position_top +
          "," +
          template.value.free_text_one_position_left;
      }
      if (selectedOptions.value.includes("free_text_two")) {
        template.value.free_text_two_position =
          template.value.free_text_two_position_top +
          "," +
          template.value.free_text_two_position_left;
      }
      if (selectedOptions.value.includes("free_text_three")) {
        template.value.free_text_three_position =
          template.value.free_text_three_position_top +
          "," +
          template.value.free_text_three_position_left;
      }
      settings.value.options = selectedOptions.value;
      settings.value.idCardFields = idCardFields.value;
      settings.value.idCardFields = idCardFields.value;
      template.value.settings = JSON.stringify(settings.value);
    };

    return {
      v$,
      id,
      size,
      template,
      paperSize,
      settings,
      loading,
      width,
      height,
      checkSize,
      getToBack,
      sizeExceed,
      idCardFields,
      previewImage,
      previewBgImage,
      signature_one,
      signature_two,
      signature_three,
      previewSignatureOneImage,
      previewSignatureTwoImage,
      previewSignatureThreeImage,
      changeSizeValue,
      selectedOptions,
      createOrUpdate,
      orientationTypes,
    };
  },
});
</script>
<style scoped>
.v-col-md-2 {
  padding: 5px !important;
}
.v-col-12 {
  padding: 5px !important;
}
.bgimg {
  background-repeat: no-repeat;
  background-size: 100% 100%;
}
</style>
