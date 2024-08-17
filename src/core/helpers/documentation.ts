import { computed, inject } from "vue";
import ClipboardJS from "clipboard";
import { util } from "prismjs";
import type = util.type;
/* eslint-disable  @typescript-eslint/no-explicit-any */

/**
 * Return name of the theme
 * @returns {string}
 */
export const themeName = computed(() => {
  return import.meta.env.VITE_APP_NAME;
});

/**
 * Return version of the theme
 * @returns {string}
 */
export const version = computed(() => {
  return import.meta.env.VITE_APP_VERSION;
});

/**
 * Return demo name
 * @returns {string}
 */
export const demo = computed(() => {
  return import.meta.env.VITE_APP_NAME;
});

//code copy button initialization
export const useCopyClipboard = () => {
  const _init = (element: any, elementName: string = null) => {
    let elements = element;
    if (typeof elements === "undefined") {
      elements = document.querySelectorAll(".clipboard");
    }

    if (typeof elements === "object" && elements && elements.length > 0) {
      for (let i = 0; i < elements.length; ++i) {
        const highlight = elements[i];

        let copy = highlight.querySelector(`.clipboard-copy`);
        if (copy == null) {
          copy = highlight.querySelector(`.${elementName}-copy`);
        }

        if (copy) {
          const clipboard = new ClipboardJS(copy, {
            target: (trigger): any => {
              const highlight = trigger.closest(`.${elementName}`);

              if (highlight) {
                let el: Element | null = highlight.querySelector(
                  `.${elementName}-text`
                );

                if (el == null) {
                  el = highlight.querySelector(".clipboard-text");
                }

                return el as Element;
              }

              return highlight;
            },
          });

          clipboard.on("success", (e) => {
            const caption = e.trigger.innerHTML;
            e.trigger.innerHTML = "Copied";
            e.clearSelection();

            setTimeout(function () {
              e.trigger.innerHTML = caption;
            }, 2000);
          });
        }
      }
    }
  };

  return {
    init: (element?: any, elementName?: string) => {
      _init(element, elementName);
    },
  };
};
