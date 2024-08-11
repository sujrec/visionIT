<template>
  <div class="card">
    <div class="card-body">
      <div
        class="search-wrapper border-outline mt-4 mb-4 pt-5 px-5 d-sm-flex justify-content-start bg-gray-200"
      >
        <v-row>
          <v-col cols="12" sm="6" lg="6" md="4">
            <v-select
              label="What do you want to print?"
              v-model="printType"
              :items="printTypes"
              item-title="name"
              item-value="value"
              variant="outlined"
              dense
              clearable
            ></v-select>
          </v-col>
        </v-row>
      </div>

      <id-card-printing v-if="printType == 'id_card'"></id-card-printing>
    </div>
  </div>
</template>

<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from "vue";
import IdCardPrinting from "@/views/printing/id-card/IdCardPrinting.vue";

const printType = ref("");

const instance = ref();

const printTypes = [
  { name: "ID card", value: "id_card" },
  { name: "Character certificate", value: "character_certificate" },
];

onMounted(() => {
  instance.value = getCurrentInstance();
  instance.value.parent.parent.parent.refs["toolBar"].resetAll();
});
</script>
