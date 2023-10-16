import { ref } from "vue";

export default function GeneralComposable() {
  function convertToFormData(objectData: any = {}) {
    const boolean = ref("");
    const isBoolean = (value: boolean) => value === true || value === false;

    const fd = new FormData();
    for (const key in objectData) {
      if (key.includes("file") && objectData[key] && objectData[key] != null) {
        fd.append(key, objectData[key][0]);
      } else if (isBoolean(objectData[key]) && objectData[key] === true) {
        boolean.value = objectData[key] ? "1" : "0";
        fd.append(key, boolean.value);
      } else {
        if (
          !isBoolean(objectData[key]) &&
          !key.includes("file") &&
          objectData[key]
        ) {
          fd.append(key, objectData[key]);
        }
      }
    }
    return fd;
  }

  return {
    convertToFormData,
  };
}
