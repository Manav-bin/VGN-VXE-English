import { C as defineComponent, u as useHIDStore, a as useIndexInfoStore, F as storeToRefs, K as createElementBlock, a4 as openBlock, P as createBaseVNode, N as createVNode, R as toDisplayString, Z as computed, M as unref, U as normalizeClass, af as ElSlider, as as ElSwitch, S as normalizeStyle, _ as RGBA, L as createCommentVNode, Y as withModifiers, T as ref, al as _imports_4, ai as withCtx, aa as withDirectives, W as Fragment, X as renderList, aQ as vShow, ak as Transition, a7 as _export_sfc } from './index-seCjVZ2a.js';
import { b as _imports_2, c as _imports_3, _ as _imports_0, a as _imports_1 } from './icon78-PHHJCnCc.js';
import { _ as _imports_5, a as _imports_6 } from './icon90-tUq2Z4hB.js';

const _imports_7 = ""+new URL('icon91-1gYurk_7.png', import.meta.url).href+"";

const _imports_8 = ""+new URL('icon92-Dlb1ebYJ.png', import.meta.url).href+"";

const _hoisted_1 = { class: "setContainer flex" };
const _hoisted_2 = { class: "module flex-1" };
const _hoisted_3 = { class: "scrollBox wh" };
const _hoisted_4 = { class: "sliderBox mb30" };
const _hoisted_5 = { class: "titleBox flex align-center" };
const _hoisted_6 = { class: "name flex-1" };
const _hoisted_7 = { class: "switchSliderBox mb30" };
const _hoisted_8 = { class: "titleBox flex align-center" };
const _hoisted_9 = { class: "name flex-1" };
const _hoisted_10 = {
  class: "flex align-center",
  style: { "margin-top": "14px" }
};
const _hoisted_11 = { class: "label flex-1" };
const _hoisted_12 = { class: "switchSelectBoxs" };
const _hoisted_13 = { class: "titleBox flex align-center" };
const _hoisted_14 = { class: "name flex-1" };
const _hoisted_15 = { class: "label flex-1" };
const _hoisted_16 = { class: "wh flex align-center" };
const _hoisted_17 = { class: "flex-1 ellipsisOne" };
const _hoisted_18 = { class: "dropdown" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "module flex-1" };
const _hoisted_21 = { class: "scrollBox wh" };
const _hoisted_22 = { class: "sliderBox mb35" };
const _hoisted_23 = { class: "titleBox flex align-center" };
const _hoisted_24 = { class: "name flex-1" };
const _hoisted_25 = { class: "switchSelectBoxs" };
const _hoisted_26 = { class: "titleBox flex align-center" };
const _hoisted_27 = { class: "name flex-1" };
const _hoisted_28 = { class: "label flex-1" };
const _hoisted_29 = { class: "wh flex align-center" };
const _hoisted_30 = { class: "flex-1 ellipsisOne" };
const _hoisted_31 = { class: "dropdown downs" };
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "label" };
const _hoisted_34 = { class: "roomlist flex" };
const _hoisted_35 = ["onClick"];
const _hoisted_36 = { class: "txt" };
const _hoisted_37 = { class: "module flex-1" };
const _hoisted_38 = { class: "scrollBox wh" };
const _hoisted_39 = { class: "switchSliderBox sb mb30" };
const _hoisted_40 = { class: "titleBox flex align-center" };
const _hoisted_41 = { class: "name flex-1" };
const _hoisted_42 = {
  class: "flex align-center",
  style: { "margin-top": "11px" }
};
const _hoisted_43 = { class: "label flex-1" };
const _hoisted_44 = {
  class: "label flex-1",
  style: { "text-align": "right" }
};
const _hoisted_45 = { class: "switchSliderBox sb mb30" };
const _hoisted_46 = { class: "titleBox flex align-center" };
const _hoisted_47 = { class: "name flex-1" };
const _hoisted_48 = {
  class: "flex align-center",
  style: { "margin-top": "11px" }
};
const _hoisted_49 = { class: "label flex-1" };
const _hoisted_50 = {
  class: "label flex-1",
  style: { "text-align": "right" }
};
const _hoisted_51 = { class: "switchBoxs" };
const _hoisted_52 = { class: "titleBox flex align-center" };
const _hoisted_53 = { class: "name flex-1 oh" };
const _hoisted_54 = {
  key: 0,
  class: "imgs",
  src: _imports_7
};
const _hoisted_55 = {
  key: 1,
  class: "imgs",
  src: _imports_8
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "vgn-zhouWired",
  setup(__props) {
    const hidStore = useHIDStore(), { ipcRenderer } = window, indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, showLoading, loadingType } = storeToRefs(indexInfoStore);
    const roomlist = [
      {
        name: "earphones.small",
        value: 0
      },
      {
        name: "earphones.medium",
        value: 1
      },
      {
        name: "earphones.large",
        value: 2
      }
    ];
    let dropdownName = ref("");
    const magicSoundEffectsIndex = computed(() => {
      let index = null;
      if (deviceInfo.value?.magicVoice?.length > 0) {
        const num = deviceInfo.value.magicVoice.findIndex((item) => item.value === magicSoundEffectsVal.value);
        index = num >= 0 ? num : null;
      }
      return index;
    });
    const envModeIndex = computed(() => {
      let index = null;
      if (deviceInfo.value?.envModeList?.length > 0) {
        const num = deviceInfo.value.envModeList.findIndex((item) => item.value === echoVal.value);
        index = num >= 0 ? num : null;
      }
      return index;
    });
    const enableMute = computed({
      get() {
        return deviceInfo.value?.speakerMute ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.speakerMute = val;
        }
      }
    });
    const volumeVal = computed({
      get() {
        return deviceInfo.value?.speakerVolume ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.speakerVolume = val;
        }
      }
    });
    const enableMicrophone = computed({
      get() {
        return deviceInfo.value?.micMute ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micMute = val;
        }
      }
    });
    const microphoneVal = computed({
      get() {
        return deviceInfo.value?.micVolume ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micVolume = val;
        }
      }
    });
    const enableMagicSoundEffects = computed({
      get() {
        return deviceInfo.value?.micMagicEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micMagicEnabled = val;
        }
      }
    });
    const magicSoundEffectsVal = computed({
      get() {
        return deviceInfo.value?.micMagicMode ?? null;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micMagicMode = val;
        }
      }
    });
    const enableMicEcho = computed({
      get() {
        return deviceInfo.value?.micEchoEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micEchoEnabled = val;
        }
      }
    });
    const micEchoVal = computed({
      get() {
        return deviceInfo.value?.micEchoLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micEchoLevel = val;
        }
      }
    });
    const enableEnv = computed({
      get() {
        return deviceInfo.value?.envEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.envEnabled = val;
        }
      }
    });
    const echoVal = computed({
      get() {
        return deviceInfo.value?.envMode ?? null;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.envMode = val;
        }
      }
    });
    const echoRoomVal = computed({
      get() {
        return deviceInfo.value?.envRoomsize ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.envRoomsize = val;
        }
      }
    });
    const enableSingfxKeyshift = computed({
      get() {
        return deviceInfo.value?.xearSingfxKeyshiftEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSingfxKeyshiftEnabled = val;
        }
      }
    });
    const singfxKeyshiftVal = computed({
      get() {
        return deviceInfo.value?.xearSingfxKeyshiftLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSingfxKeyshiftLevel = val;
        }
      }
    });
    const enableVocalcancel = computed({
      get() {
        return deviceInfo.value?.xearSingfxVocalcancelEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSingfxVocalcancelEnabled = val;
        }
      }
    });
    const vocalcancelVal = computed({
      get() {
        return deviceInfo.value?.xearSingfxVocalcancelLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSingfxVocalcancelLevel = val;
        }
      }
    });
    const enableSurroundExpansion = computed({
      get() {
        return deviceInfo.value?.xearSurroundExpansion ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSurroundExpansion = val;
        }
      }
    });
    const formatTooltip = (val, min = -60, max = 0) => {
      return `${val}%`;
    };
    const propSetters = {
      enableMute: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        await ipcRenderer.invoke("setMuteStatus", { type: 0, mute: val });
        deviceInfo.value.speakerMute = val;
        showLoading.value = false;
      },
      volumeVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        await ipcRenderer.invoke("setSystemVolume", { type: 0, volume: val });
        deviceInfo.value.speakerVolume = val;
        showLoading.value = false;
      },
      enableMicrophone: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        await ipcRenderer.invoke("setMuteStatus", { type: 1, mute: val });
        deviceInfo.value.micMute = val;
        showLoading.value = false;
      },
      microphoneVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        await ipcRenderer.invoke("setSystemVolume", { type: 1, volume: val });
        deviceInfo.value.micVolume = val;
        showLoading.value = false;
      },
      enableMagicSoundEffects: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 2,
          method: "Enable_MAGICVOICE",
          name: "micMagicEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      magicSoundEffectsVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 2,
          method: "MagicVoice_Selection",
          name: "micMagicMode",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableMicEcho: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 2,
          method: "Enable_MICECHO",
          name: "micEchoEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      micEchoVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 2,
          method: "MICECHO_Level",
          name: "micEchoLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableEnv: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_RFX_GFX",
          name: "envEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      echoVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "RFX_ENVIRONMENT",
          name: "envMode",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      echoRoomVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "RFX_ROOMSIZE",
          name: "envRoomsize",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableSingfxKeyshift: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_KEYSHIFT_GFX",
          name: "xearSingfxKeyshiftEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      singfxKeyshiftVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "KEYSHIFT_LEVEL",
          name: "xearSingfxKeyshiftLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableVocalcancel: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_VOCALCANCEL_GFX",
          name: "xearSingfxVocalcancelEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      vocalcancelVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "VOCALCANCEL_LEVEL",
          name: "xearSingfxVocalcancelLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableSurroundExpansion: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_Channel_COPY_LFX",
          name: "xearSurroundExpansion",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      }
    };
    function handleChange(val, type) {
      if (propSetters[type]) {
        propSetters[type](val);
      }
    }
    function handleBlur(type = "") {
      setTimeout(() => {
        if (dropdownName.value === type) {
          dropdownName.value = "";
        }
      }, 200);
    }
    function handleToggle(type = "") {
      if (dropdownName.value === type) {
        dropdownName.value = "";
        return;
      }
      dropdownName.value = type;
    }
    function handleChoose(type, data) {
      if (propSetters[type]) {
        propSetters[type](data.value);
      }
      handleToggle(type);
    }
    return (_ctx, _cache) => {
      const _component_el_slider = ElSlider;
      const _component_el_switch = ElSwitch;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", _hoisted_5, [
                createBaseVNode("p", _hoisted_6, toDisplayString(_ctx.$t("earphones.microphone")), 1),
                enableMicrophone.value ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "icons",
                  src: _imports_2,
                  onClick: _cache[0] || (_cache[0] = ($event) => handleChange(false, "enableMicrophone"))
                })) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "icons",
                  src: _imports_3,
                  onClick: _cache[1] || (_cache[1] = ($event) => handleChange(true, "enableMicrophone"))
                }))
              ]),
              createVNode(_component_el_slider, {
                class: normalizeClass(["slider", { "disabled": enableMicrophone.value }]),
                disabled: enableMicrophone.value,
                modelValue: microphoneVal.value,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => microphoneVal.value = $event),
                "tooltip-class": "sliderTooltipTip",
                "format-tooltip": (val) => formatTooltip(val, unref(deviceInfo)?.micVolumeArea?.min ?? 0, unref(deviceInfo)?.micVolumeArea?.max ?? 100),
                min: unref(deviceInfo)?.micVolumeArea?.min ?? 0,
                max: unref(deviceInfo)?.micVolumeArea?.max ?? 100,
                step: unref(deviceInfo)?.micVolumeArea?.step ?? 1,
                onChange: _cache[3] || (_cache[3] = ($event) => handleChange($event, "microphoneVal"))
              }, null, 8, ["class", "disabled", "modelValue", "format-tooltip", "min", "max", "step"])
            ]),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("div", _hoisted_8, [
                createBaseVNode("p", _hoisted_9, toDisplayString(_ctx.$t("earphones.micEcho")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableMicEcho.value,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => enableMicEcho.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[5] || (_cache[5] = ($event) => handleChange($event, "enableMicEcho"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.micEchoTip")), 5),
              createBaseVNode("div", _hoisted_10, [
                createBaseVNode("span", _hoisted_11, toDisplayString(_ctx.$t("earphones.echoIntensity")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableMicEcho.value }]),
                  disabled: !enableMicEcho.value,
                  modelValue: micEchoVal.value,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => micEchoVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo).micEchoArea.min ?? 0,
                  max: unref(deviceInfo).micEchoArea.max ?? 10,
                  step: unref(deviceInfo).micEchoArea.step ?? 1,
                  onChange: _cache[7] || (_cache[7] = ($event) => handleChange($event, "micEchoVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "step"])
              ])
            ]),
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("div", _hoisted_13, [
                createBaseVNode("p", _hoisted_14, toDisplayString(_ctx.$t("earphones.magicSoundEffects")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableMagicSoundEffects.value,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => enableMagicSoundEffects.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[9] || (_cache[9] = ($event) => handleChange($event, "enableMagicSoundEffects"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.magicSoundEffectsTip")), 5),
              createBaseVNode("div", {
                class: normalizeClass(["modeBox flex align-center", { "disabled": !enableMagicSoundEffects.value }]),
                style: { "margin-top": "15px" }
              }, [
                createBaseVNode("span", _hoisted_15, toDisplayString(_ctx.$t("earphones.mode")), 1),
                unref(deviceInfo)?.magicVoice?.length > 0 ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["selectBox", { "act": unref(dropdownName) === "magicVoice" }]),
                  tabindex: "-1",
                  onBlur: _cache[10] || (_cache[10] = ($event) => handleBlur("magicVoice")),
                  onClick: _cache[11] || (_cache[11] = withModifiers(($event) => handleToggle("magicVoice"), ["stop"]))
                }, [
                  createBaseVNode("div", _hoisted_16, [
                    createBaseVNode("div", _hoisted_17, toDisplayString(magicSoundEffectsIndex.value === null ? _ctx.$t("earphones.pleaseSelect") : _ctx.$t(unref(deviceInfo).magicVoice[magicSoundEffectsIndex.value].name)), 1),
                    _cache[30] || (_cache[30] = createBaseVNode("img", {
                      class: "arrow",
                      src: _imports_4
                    }, null, -1))
                  ]),
                  createVNode(Transition, { name: "dropdown" }, {
                    default: withCtx(() => [
                      withDirectives(createBaseVNode("div", _hoisted_18, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(deviceInfo).magicVoice, (item, index) => {
                          return openBlock(), createElementBlock("div", {
                            key: index,
                            class: normalizeClass(["ditem flex align-center", { "act": item.value === magicSoundEffectsVal.value }]),
                            onClick: withModifiers(($event) => handleChoose("magicSoundEffectsVal", item), ["stop"])
                          }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_19);
                        }), 128))
                      ], 512), [
                        [vShow, unref(dropdownName) === "magicVoice"]
                      ])
                    ]),
                    _: 1
                  })
                ], 34)) : createCommentVNode("", true)
              ], 2)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_20, [
          createBaseVNode("div", _hoisted_21, [
            createBaseVNode("div", _hoisted_22, [
              createBaseVNode("div", _hoisted_23, [
                createBaseVNode("p", _hoisted_24, toDisplayString(_ctx.$t("earphones.volume")), 1),
                enableMute.value ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "icons",
                  src: _imports_0,
                  onClick: _cache[12] || (_cache[12] = ($event) => handleChange(false, "enableMute"))
                })) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "icons",
                  src: _imports_1,
                  onClick: _cache[13] || (_cache[13] = ($event) => handleChange(true, "enableMute"))
                }))
              ]),
              createVNode(_component_el_slider, {
                class: normalizeClass(["slider", { "disabled": enableMute.value }]),
                disabled: enableMute.value,
                modelValue: volumeVal.value,
                "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => volumeVal.value = $event),
                "tooltip-class": "sliderTooltipTip",
                "format-tooltip": (val) => formatTooltip(val, unref(deviceInfo)?.speakerVolumeArea?.min ?? 0, unref(deviceInfo)?.speakerVolumeArea?.max ?? 100),
                min: unref(deviceInfo)?.speakerVolumeArea?.min ?? 0,
                max: unref(deviceInfo)?.speakerVolumeArea?.max ?? 100,
                step: unref(deviceInfo)?.speakerVolumeArea?.step ?? 1,
                onChange: _cache[15] || (_cache[15] = ($event) => handleChange($event, "volumeVal"))
              }, null, 8, ["class", "disabled", "modelValue", "format-tooltip", "min", "max", "step"])
            ]),
            createBaseVNode("div", _hoisted_25, [
              createBaseVNode("div", _hoisted_26, [
                createBaseVNode("p", _hoisted_27, toDisplayString(_ctx.$t("earphones.envSimulationSoundEffects")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableEnv.value,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => enableEnv.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[17] || (_cache[17] = ($event) => handleChange($event, "enableEnv"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.envSimulationSoundEffectstIP")), 5),
              createBaseVNode("div", {
                class: normalizeClass(["modeBox flex align-center mb30", { "disabled": !enableEnv.value }]),
                style: { "margin-top": "12px" }
              }, [
                createBaseVNode("span", _hoisted_28, toDisplayString(_ctx.$t("earphones.environment")), 1),
                unref(deviceInfo)?.envModeList?.length > 0 ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["selectBox", { "act": unref(dropdownName) === "env", "disabled": !enableEnv.value }]),
                  tabindex: "-1",
                  onBlur: _cache[18] || (_cache[18] = ($event) => handleBlur("env")),
                  onClick: _cache[19] || (_cache[19] = withModifiers(($event) => handleToggle("env"), ["stop"]))
                }, [
                  createBaseVNode("div", _hoisted_29, [
                    createBaseVNode("div", _hoisted_30, toDisplayString(envModeIndex.value === null ? _ctx.$t("earphones.pleaseSelect") : _ctx.$t(unref(deviceInfo).envModeList[envModeIndex.value].name)), 1),
                    _cache[31] || (_cache[31] = createBaseVNode("img", {
                      class: "arrow",
                      src: _imports_4
                    }, null, -1))
                  ]),
                  createVNode(Transition, { name: "dropdown" }, {
                    default: withCtx(() => [
                      withDirectives(createBaseVNode("div", _hoisted_31, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(deviceInfo).envModeList, (item, index) => {
                          return openBlock(), createElementBlock("div", {
                            key: index,
                            class: normalizeClass(["ditem flex align-center", { "act": item.value === echoVal.value }]),
                            onClick: withModifiers(($event) => handleChoose("echoVal", item), ["stop"])
                          }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_32);
                        }), 128))
                      ], 512), [
                        [vShow, unref(dropdownName) === "env"]
                      ])
                    ]),
                    _: 1
                  })
                ], 34)) : createCommentVNode("", true)
              ], 2),
              createBaseVNode("div", {
                class: normalizeClass(["roomBox", { "disabled": !enableEnv.value }])
              }, [
                createBaseVNode("p", _hoisted_33, toDisplayString(_ctx.$t("earphones.roomSize")), 1),
                createBaseVNode("div", _hoisted_34, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(roomlist, (item, index) => {
                    return createBaseVNode("div", {
                      key: index,
                      class: normalizeClass(["ritem flex center align-center", { "act": echoRoomVal.value === item.value }]),
                      onClick: ($event) => handleChange(item.value, "echoRoomVal")
                    }, [
                      createBaseVNode("span", _hoisted_36, toDisplayString(_ctx.$t(item.name)), 1),
                      _cache[32] || (_cache[32] = createBaseVNode("img", {
                        class: "imgs",
                        src: _imports_5
                      }, null, -1)),
                      _cache[33] || (_cache[33] = createBaseVNode("img", {
                        class: "icons",
                        src: _imports_6
                      }, null, -1))
                    ], 10, _hoisted_35);
                  }), 64))
                ])
              ], 2)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_37, [
          createBaseVNode("div", _hoisted_38, [
            createBaseVNode("div", _hoisted_39, [
              createBaseVNode("div", _hoisted_40, [
                createBaseVNode("p", _hoisted_41, toDisplayString(_ctx.$t("earphones.singFXPitchShift")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableSingfxKeyshift.value,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => enableSingfxKeyshift.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[21] || (_cache[21] = ($event) => handleChange($event, "enableSingfxKeyshift"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("div", _hoisted_42, [
                createBaseVNode("span", _hoisted_43, toDisplayString(_ctx.$t("earphones.noiseReductions")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableSingfxKeyshift.value }]),
                  disabled: !enableSingfxKeyshift.value,
                  modelValue: singfxKeyshiftVal.value,
                  "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => singfxKeyshiftVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo).singFxKeyshiftArea.min ?? 0,
                  max: unref(deviceInfo).singFxKeyshiftArea.max ?? 10,
                  step: unref(deviceInfo).singFxKeyshiftArea.step ?? 1,
                  onChange: _cache[23] || (_cache[23] = ($event) => handleChange($event, "singfxKeyshiftVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "step"]),
                createBaseVNode("span", _hoisted_44, toDisplayString(_ctx.$t("earphones.pitchBoost")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_45, [
              createBaseVNode("div", _hoisted_46, [
                createBaseVNode("p", _hoisted_47, toDisplayString(_ctx.$t("earphones.singFXVocalRemoval")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableVocalcancel.value,
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => enableVocalcancel.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[25] || (_cache[25] = ($event) => handleChange($event, "enableVocalcancel"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("div", _hoisted_48, [
                createBaseVNode("span", _hoisted_49, toDisplayString(_ctx.$t("earphones.vocal")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableVocalcancel.value }]),
                  disabled: !enableVocalcancel.value,
                  modelValue: vocalcancelVal.value,
                  "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => vocalcancelVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo).singFxVocalcancelArea.min ?? 0,
                  max: unref(deviceInfo).singFxVocalcancelArea.max ?? 10,
                  step: unref(deviceInfo).singFxVocalcancelArea.step ?? 1,
                  onChange: _cache[27] || (_cache[27] = ($event) => handleChange($event, "vocalcancelVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "step"]),
                createBaseVNode("span", _hoisted_50, toDisplayString(_ctx.$t("earphones.noVocal")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_51, [
              createBaseVNode("div", _hoisted_52, [
                createBaseVNode("p", _hoisted_53, toDisplayString(_ctx.$t("earphones.surroundExpansion")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableSurroundExpansion.value,
                  "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => enableSurroundExpansion.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[29] || (_cache[29] = ($event) => handleChange($event, "enableSurroundExpansion"))
                }, null, 8, ["modelValue"])
              ]),
              enableSurroundExpansion.value ? (openBlock(), createElementBlock("img", _hoisted_54)) : (openBlock(), createElementBlock("img", _hoisted_55))
            ])
          ])
        ])
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const vgnZhouWired = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7637833f"]]);

export { vgnZhouWired as default };
