import { C as defineComponent, H as onMounted, T as ref, K as createElementBlock, P as createBaseVNode, R as toDisplayString, M as unref, Y as withModifiers, a4 as openBlock, a7 as _export_sfc } from './index-seCjVZ2a.js';

const _hoisted_1 = { class: "trayBox userSelect oh" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "trayMenu",
  setup(__props) {
    const { ipcRenderer } = window;
    let isChina = ref(false);
    function handleTarySet() {
      ipcRenderer.invoke("tray-setting");
    }
    function handleTaryClose() {
      ipcRenderer.invoke("app-close");
    }
    onMounted(async () => {
      const lang = await ipcRenderer.invoke("app-language");
      if (lang.startsWith("zh")) {
        isChina.value = true;
      } else {
        isChina.value = false;
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: "items",
          onClick: withModifiers(handleTarySet, ["stop"])
        }, toDisplayString(unref(isChina) ? "设置" : "Settings"), 1),
        createBaseVNode("div", {
          class: "items",
          onClick: withModifiers(handleTaryClose, ["stop"])
        }, toDisplayString(unref(isChina) ? "退出" : "Exit"), 1)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const trayMenu = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fb2f1906"]]);

export { trayMenu as default };
