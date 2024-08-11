<template>
  <!--begin::Menu-->
  <div
    class="menu menu-sub menu-sub-dropdown menu-column w-350px w-lg-375px"
    data-kt-menu="true"
  >
    <!--begin::Heading-->
    <div
      class="d-flex flex-column bgi-no-repeat rounded-top"
      :style="`background-image: url('${getAssetPath(
        'media/header/menu-header-bg.jpg'
      )}')`"
    >
      <!--begin::Title-->
      <h3 class="text-white fw-semobold px-9 mt-10 mb-6">
        Notifications <span class="fs-8 opacity-75 ps-3">24 reports</span>
      </h3>
      <!--end::Title-->

      <!--begin::Tabs-->
      <ul
        class="nav nav-line-tabs nav-line-tabs-2x nav-stretch fw-semobold px-9"
      >
        <li class="nav-item">
          <a
            class="nav-link text-white opacity-75 opacity-state-100 pb-4 active"
            data-bs-toggle="tab"
            href="#kt_notifications"
            >Updates</a
          >
        </li>
      </ul>
      <!--end::Tabs-->
    </div>
    <!--end::Heading-->

    <!--begin::Tab content-->
    <div class="tab-content">
      <!--begin::Tab panel-->
      <div
        class="tab-pane fade show active"
        id="kt_notifications"
        role="tabpanel"
      >
        <!--begin::Items-->
        <div class="scroll-y mh-325px my-2 pl-3">
          <template v-for="(item, index) in sortedNotifications" :key="index">
            <!--begin::Item-->
            <div class="d-flex flex-stack my-2 p-4 bg-grey">
              <!--begin::Section-->
              <div class="d-flex align-items-center">
                <!--begin::Symbol-->
                <div class="symbol symbol-35px me-4">
                  <span class="symbol-label bg-light-primary">
                    <KTIcon :icon-name="item.icon" icon-class="text-primary" />
                  </span>
                </div>
                <!--end::Symbol-->

                <!--begin::Title-->
                <div class="mb-0 me-2">
                  <a
                    href="#"
                    class="fs-6 text-white-800 text-hover-primary fw-bold"
                    >{{ item.title }}
                    <span
                      class="fs-8 badge"
                      v-bind:class="getBadgeStatus(item.priority)"
                      >{{ item.priority_text }}</span
                    >
                  </a>
                  <div class="text-white-400 fs-7">
                    {{ item.description }}
                  </div>
                </div>
                <!--end::Title-->
              </div>
              <!--end::Section-->

              <!--begin::Label-->
              <span class="badge badge-light fs-8">{{ item.time }}</span>
              <!--end::Label-->
            </div>
            <!--end::Item-->
          </template>
          <template v-if="notifications.length == 0">
            <span class="text-center">No notifications found.</span>
          </template>
        </div>
        <!--end::Items-->

        <!--begin::View more-->
        <div class="py-3 text-center border-top">
          <a href="#" class="btn btn-color-gray-600 btn-active-color-primary">
            View All
            <KTIcon icon-name="arrow-right" icon-class="fs-5" />
          </a>
        </div>
        <!--end::View more-->
      </div>
      <!--end::Tab panel-->
    </div>
    <!--end::Tab content-->
  </div>
  <!--end::Menu-->
</template>

<script lang="ts">
import { getAssetPath, getIllustrationsPath } from "@/core/helpers/assets";
import { computed, defineComponent, onMounted, ref } from "vue";
import { no } from "vuetify/locale";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import event from "@/core/helpers/event";

export default defineComponent({
  name: "notifications-menu",
  computed: {
    no() {
      return no;
    },
  },
  components: { KTIcon },
  setup() {
    const priorityMap = {
      high: 1,
      medium: 2,
      low: 3,
    };

    const parseTime = (timeStr) => {
      const [hours, minutes] = timeStr.split(":").map(Number);
      return hours * 60 + minutes; // Convert time to minutes for easy comparison
    };

    const notifications = ref([
      {
        title: "Notification 1",
        description: "This is a high priority notification",
        icon: "menu",
        priority: "high",
        time: "5:00 am",
      },
      {
        title: "Notification 2",
        description: "This is a low priority notification",
        icon: "menu",
        priority: "low",
        time: "6:00 am",
      },
      {
        title: "Notification 3",
        description: "This is a medium priority notification",
        icon: "menu",
        priority: "medium",
        time: "7:00 am",
      },
      {
        title: "Notification 4",
        description: "Another high priority notification",
        icon: "menu",
        priority: "high",
        time: "6:00 am",
      },
    ]);

    const getBadgeStatus = (priority: string) => {
      if (priority === "high") {
        return "badge bg-danger";
      } else if (priority === "medium") {
        return "badge bg-warning";
      } else if (priority === "low") {
        return "badge bg-secondary";
      } else {
        return "badge bg-light";
      }
    };

    const sortedNotifications = computed(() => {
      return notifications.value.slice().sort((a, b) => {
        // Compare by priority first
        const priorityComparison =
          priorityMap[a.priority] - priorityMap[b.priority];

        // If priorities are equal, compare by time
        if (priorityComparison === 0) {
          return parseTime(a.time) - parseTime(b.time);
        }

        // Otherwise, return the priority comparison result
        return priorityComparison;
      });
    });

    onMounted(() => {
      event.on("kt-new-notification", (notification: any) => {
        if (notification && notification.id) {
          notifications.value.push(notification);
        }
        console.log("test", notification);
      });
    });

    return {
      notifications,
      sortedNotifications,
      getBadgeStatus,
      getIllustrationsPath,
      getAssetPath,
    };
  },
});
</script>
