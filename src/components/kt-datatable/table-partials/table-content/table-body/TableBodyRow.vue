<template>
  <tbody v-if="!draggableSort" class="fw-semibold text-gray-600">
    <template v-for="(row, i) in data" :key="i">
      <tr>
        <td v-if="checkboxEnabled">
          <div
            class="form-check form-check-sm form-check-custom form-check-solid"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :value="row[checkboxLabel]"
              v-model="selectedItems"
              @change="onChange"
            />
          </div>
        </td>
        <template v-for="(properties, j) in header" :key="j">
          <td :class="{ 'text-end': j === header.length - 1 }">
            <slot :name="`${properties.columnLabel}`" :row="row">
              {{ row }}
            </slot>
          </td>
        </template>
      </tr>
    </template>
  </tbody>
  <draggable
    v-else
    :list="data"
    tag="tbody"
    item-key="full_name"
    @change="onChangeSort"
    @start="dragging = true"
    @end="dragging = false"
  >
    <template #item="{ element }">
      <tr>
        <td v-if="checkboxEnabled">
          <div
            class="form-check form-check-sm form-check-custom form-check-solid"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :value="element[checkboxLabel]"
              v-model="selectedItems"
              @change="onChange"
            />
          </div>
        </td>
        <template v-for="(properties, j) in header" :key="j">
          <td :class="{ 'text-end': j === header.length - 1 }">
            <slot :name="`${properties.columnLabel}`" :row="element">
              {{ element }}
            </slot>
          </td>
        </template>
      </tr>
    </template>
  </draggable>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import draggable from "vue3-draggable-next";

export default defineComponent({
  name: "table-body-row",
  components: {
    draggable,
  },
  props: {
    header: { type: Array as () => Array<any>, required: true },
    data: { type: Array as () => Array<any>, required: true },
    currentlySelectedItems: { type: Array, required: false, default: () => [] },
    checkboxEnabled: { type: Boolean, required: false, default: false },
    draggableSort: { type: Boolean, required: false, default: false },
    checkboxLabel: {
      type: String as () => string,
      required: false,
      default: "id",
    },
  },
  emits: ["on-select", "on-change-sort"],
  setup(props, { emit }) {
    const selectedItems = ref<Array<any>>([]);
    const items = props.data;
    const dragging = ref(false);

    watch(
      () => [...props.currentlySelectedItems],
      (currentValue) => {
        if (props.currentlySelectedItems.length !== 0) {
          selectedItems.value = [
            ...new Set([...selectedItems.value, ...currentValue]),
          ];
        } else {
          selectedItems.value = [];
        }
      }
    );

    const onChange = () => {
      emit("on-select", selectedItems.value);
    };
    const onChangeSort = () => {
      emit("on-change-sort", props.data);
    };

    return {
      items,
      dragging,
      onChange,
      onChangeSort,
      selectedItems,
    };
  },
});
</script>
