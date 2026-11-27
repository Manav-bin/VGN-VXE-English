import { C as defineComponent, H as onMounted, T as ref, bE as onBeforeUnmount, K as createElementBlock, U as normalizeClass, P as createBaseVNode, Z as computed, R as toDisplayString, bF as _imports_0, Y as withModifiers, S as normalizeStyle, a4 as openBlock, bG as iconElectric, bH as iconSystem, a7 as _export_sfc, G as watch, W as Fragment, X as renderList, ag as createBlock, ao as nextTick } from './index-seCjVZ2a.js';

const _hoisted_1$1 = { class: "notification-icon" };
const _hoisted_2 = ["src"];
const _hoisted_3 = { class: "notification-content" };
const _hoisted_4 = { class: "notification-title ellipsisOne" };
const _hoisted_5 = { class: "notification-message ellipsisTwo" };
const _hoisted_6 = { class: "progress-bar" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BaseNotification",
  props: {
    data: {}
  },
  emits: ["close"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const showBounce = ref(false);
    const progressPercent = ref(100);
    let autoCloseTimer = null;
    let progressTimer = null;
    const iconSrc = computed(() => {
      if (props.data.icon) {
        return props.data.icon;
      }
      return props.data.type === "Electric" ? iconElectric : iconSystem;
    });
    function handleClose() {
      clearTimers();
      emit("close", props.data.id);
    }
    function clearTimers() {
      if (autoCloseTimer) {
        clearTimeout(autoCloseTimer);
        autoCloseTimer = null;
      }
      if (progressTimer) {
        clearInterval(progressTimer);
        progressTimer = null;
      }
    }
    function startAutoClose() {
      const totalTime = props.data.autoCloseTime || 8e3;
      const step = 50;
      const decrementPerStep = 100 / totalTime * step;
      progressTimer = setInterval(() => {
        progressPercent.value = Math.max(0, progressPercent.value - decrementPerStep);
      }, step);
      autoCloseTimer = setTimeout(() => {
        handleClose();
      }, totalTime);
    }
    onMounted(() => {
      showBounce.value = true;
      startAutoClose();
    });
    onBeforeUnmount(() => {
      clearTimers();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["base-notification", [`type-${__props.data.type}`, { "bounce-in": showBounce.value }]])
      }, [
        createBaseVNode("div", _hoisted_1$1, [
          createBaseVNode("img", {
            src: iconSrc.value,
            alt: "icon"
          }, null, 8, _hoisted_2)
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, toDisplayString(__props.data.title), 1),
          createBaseVNode("div", _hoisted_5, toDisplayString(__props.data.message), 1)
        ]),
        createBaseVNode("div", {
          class: "notification-close",
          onClick: withModifiers(handleClose, ["stop"])
        }, [..._cache[0] || (_cache[0] = [
          createBaseVNode("img", {
            src: _imports_0,
            alt: "close"
          }, null, -1)
        ])]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", {
            class: "progress-fill",
            style: normalizeStyle({ width: `${progressPercent.value}%` })
          }, null, 4)
        ])
      ], 2);
    };
  }
});

/* unplugin-vue-components disabled */

const BaseNotification = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-7452eee1"]]);

const _hoisted_1 = { class: "notification-page userSelect oh" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "notification",
  setup(__props) {
    const { ipcRenderer } = window;
    const notificationList = ref([]);
    function updateWindowSize() {
      nextTick(() => {
        if (notificationList.value.length === 0) {
          ipcRenderer.send("notification:hide");
          return;
        }
        const container = document.querySelector(".notification-page");
        if (container) {
          const height = container.scrollHeight;
          const width = 360;
          ipcRenderer.send("changeNotificationSize", { width, height: Math.max(height, 100) });
        }
      });
    }
    function handleNotificationReceived(data) {
      if (Array.isArray(data)) {
        notificationList.value = data;
      }
    }
    function handleClose(id) {
      ipcRenderer.send("removeAppEventAt", id);
    }
    watch(
      () => notificationList.value.length,
      () => {
        updateWindowSize();
      }
    );
    onMounted(() => {
      ipcRenderer.on("notification-received", (_event, data) => {
        handleNotificationReceived(data);
      });
      ipcRenderer.send("notification:frontend-ready");
    });
    onBeforeUnmount(() => {
      ipcRenderer.removeAllListeners("notification-received");
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(notificationList.value, (item) => {
          return openBlock(), createBlock(BaseNotification, {
            key: item.id,
            data: item,
            onClose: handleClose
          }, null, 8, ["data"]);
        }), 128))
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

/* unplugin-vue-components disabled */

const notification = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1e91f67d"]]);

export { notification as default };
