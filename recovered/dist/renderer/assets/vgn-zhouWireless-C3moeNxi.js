import { C as defineComponent, u as useHIDStore, a as useIndexInfoStore, F as storeToRefs, K as createElementBlock, a4 as openBlock, P as createBaseVNode, N as createVNode, R as toDisplayString, Z as computed, M as unref, U as normalizeClass, af as ElSlider, as as ElSwitch, S as normalizeStyle, _ as RGBA, L as createCommentVNode, Y as withModifiers, T as ref, al as _imports_4, ai as withCtx, aa as withDirectives, W as Fragment, X as renderList, aQ as vShow, ak as Transition, a7 as _export_sfc } from './index-seCjVZ2a.js';
import { _ as _imports_0, a as _imports_1, b as _imports_2, c as _imports_3 } from './icon78-PHHJCnCc.js';

const _hoisted_1 = { class: "setContainer flex" };
const _hoisted_2 = { class: "module flex-1" };
const _hoisted_3 = { class: "scrollBox wh" };
const _hoisted_4 = { class: "sliderBox mb35" };
const _hoisted_5 = { class: "titleBox flex align-center" };
const _hoisted_6 = { class: "name flex-1" };
const _hoisted_7 = { class: "sliderBox mb35" };
const _hoisted_8 = { class: "titleBox flex align-center" };
const _hoisted_9 = { class: "name flex-1" };
const _hoisted_10 = { class: "switchBox" };
const _hoisted_11 = { class: "titleBox flex align-center" };
const _hoisted_12 = { class: "name flex-1" };
const _hoisted_13 = { class: "switchSelectBox flex align-center" };
const _hoisted_14 = { class: "flex-1 flex align-center" };
const _hoisted_15 = { class: "name" };
const _hoisted_16 = { class: "wh flex align-center" };
const _hoisted_17 = { class: "flex-1 ellipsisOne" };
const _hoisted_18 = { class: "dropdown" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "module flex-1" };
const _hoisted_21 = { class: "scrollBox wh" };
const _hoisted_22 = { class: "switchSliderBox mb35" };
const _hoisted_23 = { class: "titleBox flex align-center" };
const _hoisted_24 = { class: "name flex-1" };
const _hoisted_25 = {
  class: "flex align-center",
  style: { "margin-top": "14px" }
};
const _hoisted_26 = { class: "label flex-1" };
const _hoisted_27 = { class: "switchSliderBox" };
const _hoisted_28 = { class: "titleBox flex align-center" };
const _hoisted_29 = { class: "name flex-1" };
const _hoisted_30 = {
  class: "flex align-center",
  style: { "margin-top": "25px" }
};
const _hoisted_31 = { class: "label flex-1" };
const _hoisted_32 = {
  class: "flex align-center",
  style: { "margin-top": "25px" }
};
const _hoisted_33 = { class: "label flex-1" };
const _hoisted_34 = { class: "module flex-1" };
const _hoisted_35 = { class: "scrollBox wh" };
const _hoisted_36 = { class: "switchSliderRadioBox" };
const _hoisted_37 = { class: "titleBox flex align-center" };
const _hoisted_38 = { class: "name flex-1" };
const _hoisted_39 = {
  class: "flex align-center",
  style: { "margin-top": "14px" }
};
const _hoisted_40 = { class: "label flex-1" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = { class: "txt" };
const _hoisted_43 = { class: "switchSliderBox" };
const _hoisted_44 = { class: "titleBox flex align-center" };
const _hoisted_45 = { class: "name flex-1" };
const _hoisted_46 = {
  class: "flex align-center",
  style: { "margin-top": "25px" }
};
const _hoisted_47 = { class: "label flex-1" };
const _hoisted_48 = {
  class: "flex align-center",
  style: { "margin-top": "25px" }
};
const _hoisted_49 = { class: "label flex-1" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "vgn-zhouWireless",
  setup(__props) {
    const hidStore = useHIDStore(), { ipcRenderer } = window, indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, showLoading, loadingType } = storeToRefs(indexInfoStore);
    let dropdownName = ref("");
    const magicSoundEffectsIndex = computed(() => {
      let index = null;
      if (deviceInfo.value?.magicVoice?.length > 0) {
        const num = deviceInfo.value.magicVoice.findIndex((item) => item.value === magicSoundEffectsVal.value);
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
    const enableNoiseReduction = computed({
      get() {
        return deviceInfo.value?.micNoiceEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.micNoiceEnabled = val;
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
    const enableAudioBrightening = computed({
      get() {
        return deviceInfo.value?.xearBrilliantEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearBrilliantEnabled = val;
        }
      }
    });
    const audioBrighteningVal = computed({
      get() {
        return deviceInfo.value?.xearBrilliantLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearBrilliantLevel = val;
        }
      }
    });
    const enableDynamicLowFrequency = computed({
      get() {
        return deviceInfo.value?.xearVirtualbaseEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearVirtualbaseEnabled = val;
        }
      }
    });
    const bassIntensityVal = computed({
      get() {
        return deviceInfo.value?.xearVirtualbaseLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearVirtualbaseLevel = val;
        }
      }
    });
    const bandCuttingVal = computed({
      get() {
        return deviceInfo.value?.xearVirtualbaseCut ?? 100;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearVirtualbaseCut = val;
        }
      }
    });
    const enableSmartVolume = computed({
      get() {
        return deviceInfo.value?.xearAivolumeEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearAivolumeEnabled = val;
        }
      }
    });
    const smartVolumeVal = computed({
      get() {
        return deviceInfo.value?.xearAivolumeLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearAivolumeLevel = val;
        }
      }
    });
    const smartVolumeMode = computed({
      get() {
        return deviceInfo.value?.xearAivolumeMode ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearAivolumeMode = val;
        }
      }
    });
    const enableClarifyingLife = computed({
      get() {
        return deviceInfo.value?.xearVoliceclarityEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearVoliceclarityEnabled = val;
        }
      }
    });
    const clarityBoostVal = computed({
      get() {
        return deviceInfo.value?.xearVoliceclarityLevel ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearVoliceclarityLevel = val;
        }
      }
    });
    const noiseReductionVal = computed({
      get() {
        return deviceInfo.value?.xearVoliceclarityNoiseupp ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearVoliceclarityNoiseupp = val;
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
      enableNoiseReduction: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 2,
          method: "NR_Enable",
          name: "micNoiceEnabled",
          value: val
        };
        await serve.value.setProperties(param);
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
      enableAudioBrightening: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_AUDIOBRILLIANT_LFX",
          name: "xearBrilliantEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      audioBrighteningVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "AUDIOBRILLIANT_LEVEL",
          name: "xearBrilliantLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableDynamicLowFrequency: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_VIRTUALBASS_LFX",
          name: "xearVirtualbaseEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      bassIntensityVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "VIRTUALBASS_Level",
          name: "xearVirtualbaseLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      bandCuttingVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "VIRTUALBASS_CutOffFrequency",
          name: "xearVirtualbaseCut",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableSmartVolume: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_ADAPTIVEVOLUME_GFX",
          name: "xearAivolumeEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      smartVolumeVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "ADAPTIVEVOLUME_LEVEL",
          name: "xearAivolumeLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      smartVolumeMode: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "ADAPTIVEVOLUME_MODE",
          name: "xearAivolumeMode",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      enableClarifyingLife: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "Enable_VOICECLARITY_LFX",
          name: "xearVoliceclarityEnabled",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      clarityBoostVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "VOICECLARITY_LEVEL",
          name: "xearVoliceclarityLevel",
          value: val
        };
        await serve.value.setProperties(param);
        showLoading.value = false;
      },
      noiseReductionVal: async (val) => {
        loadingType.value = 3;
        showLoading.value = true;
        const param = {
          type: 1,
          method: "VOICECLARITY_NOISESUPP_LEVEL",
          name: "xearVoliceclarityNoiseupp",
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
                createBaseVNode("p", _hoisted_6, toDisplayString(_ctx.$t("earphones.volume")), 1),
                enableMute.value ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "icons",
                  src: _imports_0,
                  onClick: _cache[0] || (_cache[0] = ($event) => handleChange(false, "enableMute"))
                })) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "icons",
                  src: _imports_1,
                  onClick: _cache[1] || (_cache[1] = ($event) => handleChange(true, "enableMute"))
                }))
              ]),
              createVNode(_component_el_slider, {
                class: normalizeClass(["slider", { "disabled": enableMute.value }]),
                disabled: enableMute.value,
                modelValue: volumeVal.value,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => volumeVal.value = $event),
                "tooltip-class": "sliderTooltipTip",
                "format-tooltip": (val) => formatTooltip(val, unref(deviceInfo)?.speakerVolumeArea?.min ?? 0, unref(deviceInfo)?.speakerVolumeArea?.max ?? 100),
                min: unref(deviceInfo)?.speakerVolumeArea?.min ?? 0,
                max: unref(deviceInfo)?.speakerVolumeArea?.max ?? 100,
                step: unref(deviceInfo)?.speakerVolumeArea?.step ?? 1,
                onChange: _cache[3] || (_cache[3] = ($event) => handleChange($event, "volumeVal"))
              }, null, 8, ["class", "disabled", "modelValue", "format-tooltip", "min", "max", "step"])
            ]),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("div", _hoisted_8, [
                createBaseVNode("p", _hoisted_9, toDisplayString(_ctx.$t("earphones.microphone")), 1),
                enableMicrophone.value ? (openBlock(), createElementBlock("img", {
                  key: 0,
                  class: "icons",
                  src: _imports_2,
                  onClick: _cache[4] || (_cache[4] = ($event) => handleChange(false, "enableMicrophone"))
                })) : (openBlock(), createElementBlock("img", {
                  key: 1,
                  class: "icons",
                  src: _imports_3,
                  onClick: _cache[5] || (_cache[5] = ($event) => handleChange(true, "enableMicrophone"))
                }))
              ]),
              createVNode(_component_el_slider, {
                class: normalizeClass(["slider", { "disabled": enableMicrophone.value }]),
                disabled: enableMicrophone.value,
                modelValue: microphoneVal.value,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => microphoneVal.value = $event),
                "tooltip-class": "sliderTooltipTip",
                "format-tooltip": (val) => formatTooltip(val, unref(deviceInfo)?.micVolumeArea?.min ?? 0, unref(deviceInfo)?.micVolumeArea?.max ?? 100),
                min: unref(deviceInfo)?.micVolumeArea?.min ?? 0,
                max: unref(deviceInfo)?.micVolumeArea?.max ?? 100,
                step: unref(deviceInfo)?.micVolumeArea?.step ?? 1,
                onChange: _cache[7] || (_cache[7] = ($event) => handleChange($event, "microphoneVal"))
              }, null, 8, ["class", "disabled", "modelValue", "format-tooltip", "min", "max", "step"])
            ]),
            createBaseVNode("div", _hoisted_10, [
              createBaseVNode("div", _hoisted_11, [
                createBaseVNode("p", _hoisted_12, toDisplayString(_ctx.$t("earphones.enableNoiseReduction")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableNoiseReduction.value,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => enableNoiseReduction.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[9] || (_cache[9] = ($event) => handleChange($event, "enableNoiseReduction"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.8) })
              }, toDisplayString(_ctx.$t("earphones.enableNoiseReductionTip")), 5)
            ]),
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("div", _hoisted_14, [
                createBaseVNode("p", _hoisted_15, toDisplayString(_ctx.$t("earphones.magicSoundEffects")), 1),
                unref(deviceInfo)?.magicVoice?.length > 0 ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["selectBox", { "act": unref(dropdownName) === "magicVoice", "disabled": !enableMagicSoundEffects.value }]),
                  tabindex: "-1",
                  onBlur: _cache[10] || (_cache[10] = ($event) => handleBlur("magicVoice")),
                  onClick: _cache[11] || (_cache[11] = withModifiers(($event) => handleToggle("magicVoice"), ["stop"]))
                }, [
                  createBaseVNode("div", _hoisted_16, [
                    createBaseVNode("div", _hoisted_17, toDisplayString(magicSoundEffectsIndex.value === null ? _ctx.$t("earphones.pleaseSelect") : _ctx.$t(unref(deviceInfo).magicVoice[magicSoundEffectsIndex.value].name)), 1),
                    _cache[34] || (_cache[34] = createBaseVNode("img", {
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
              ]),
              createVNode(_component_el_switch, {
                class: "switchs",
                modelValue: enableMagicSoundEffects.value,
                "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => enableMagicSoundEffects.value = $event),
                style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                onChange: _cache[13] || (_cache[13] = ($event) => handleChange($event, "enableMagicSoundEffects"))
              }, null, 8, ["modelValue"])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_20, [
          createBaseVNode("div", _hoisted_21, [
            createBaseVNode("div", _hoisted_22, [
              createBaseVNode("div", _hoisted_23, [
                createBaseVNode("p", _hoisted_24, toDisplayString(_ctx.$t("earphones.audioBrightening")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableAudioBrightening.value,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => enableAudioBrightening.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[15] || (_cache[15] = ($event) => handleChange($event, "enableAudioBrightening"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.audioBrighteningTip")), 5),
              createBaseVNode("div", _hoisted_25, [
                createBaseVNode("span", _hoisted_26, toDisplayString(_ctx.$t("earphones.hardness")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableAudioBrightening.value }]),
                  disabled: !enableAudioBrightening.value,
                  modelValue: audioBrighteningVal.value,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => audioBrighteningVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo)?.brilliantLevel?.min ?? 0,
                  max: unref(deviceInfo)?.brilliantLevel?.max ?? 10,
                  step: unref(deviceInfo)?.brilliantLevel?.step ?? 1,
                  onChange: _cache[17] || (_cache[17] = ($event) => handleChange($event, "audioBrighteningVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "step"])
              ])
            ]),
            createBaseVNode("div", _hoisted_27, [
              createBaseVNode("div", _hoisted_28, [
                createBaseVNode("p", _hoisted_29, toDisplayString(_ctx.$t("earphones.dynamicLowFrequency")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableDynamicLowFrequency.value,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => enableDynamicLowFrequency.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[19] || (_cache[19] = ($event) => handleChange($event, "enableDynamicLowFrequency"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.dynamicLowFrequencyTip")), 5),
              createBaseVNode("div", _hoisted_30, [
                createBaseVNode("span", _hoisted_31, toDisplayString(_ctx.$t("earphones.bassIntensity")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableDynamicLowFrequency.value }]),
                  disabled: !enableDynamicLowFrequency.value,
                  modelValue: bassIntensityVal.value,
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => bassIntensityVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo)?.virtualBassLevel?.min ?? 0,
                  max: unref(deviceInfo)?.virtualBassLevel?.max ?? 10,
                  step: unref(deviceInfo)?.virtualBassLevel?.step ?? 1,
                  onChange: _cache[21] || (_cache[21] = ($event) => handleChange($event, "bassIntensityVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "step"])
              ]),
              createBaseVNode("div", _hoisted_32, [
                createBaseVNode("span", _hoisted_33, toDisplayString(_ctx.$t("earphones.bandCutting")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableDynamicLowFrequency.value }]),
                  disabled: !enableDynamicLowFrequency.value,
                  modelValue: bandCuttingVal.value,
                  "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => bandCuttingVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo)?.virtualBassCutLevel?.min ?? 100,
                  max: unref(deviceInfo)?.virtualBassCutLevel?.max ?? 400,
                  step: unref(deviceInfo)?.virtualBassCutLevel?.step ?? 50,
                  onChange: _cache[23] || (_cache[23] = ($event) => handleChange($event, "bandCuttingVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "step"])
              ])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_34, [
          createBaseVNode("div", _hoisted_35, [
            createBaseVNode("div", _hoisted_36, [
              createBaseVNode("div", _hoisted_37, [
                createBaseVNode("p", _hoisted_38, toDisplayString(_ctx.$t("earphones.smartVolume")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableSmartVolume.value,
                  "onUpdate:modelValue": _cache[24] || (_cache[24] = ($event) => enableSmartVolume.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[25] || (_cache[25] = ($event) => handleChange($event, "enableSmartVolume"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.smartVolumeTip")), 5),
              createBaseVNode("div", _hoisted_39, [
                createBaseVNode("span", _hoisted_40, toDisplayString(_ctx.$t("earphones.hardness")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableSmartVolume.value }]),
                  disabled: !enableSmartVolume.value,
                  modelValue: smartVolumeVal.value,
                  "onUpdate:modelValue": _cache[26] || (_cache[26] = ($event) => smartVolumeVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo)?.aiVolumeLevel?.min ?? 0,
                  max: unref(deviceInfo)?.aiVolumeLevel?.max ?? 100,
                  stpe: unref(deviceInfo)?.aiVolumeLevel?.step ?? 1,
                  onChange: _cache[27] || (_cache[27] = ($event) => handleChange($event, "smartVolumeVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "stpe"])
              ]),
              createBaseVNode("div", {
                class: normalizeClass(["radioBox flex align-center space-between", { "disabled": !enableSmartVolume.value }])
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(deviceInfo)?.aiVolumeMode, (item, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: "items flex align-start",
                    onClick: ($event) => handleChange(item.value, "smartVolumeMode")
                  }, [
                    createBaseVNode("span", {
                      class: normalizeClass(["radio", { "act": smartVolumeMode.value === item.value }])
                    }, null, 2),
                    createBaseVNode("span", _hoisted_42, toDisplayString(_ctx.$t(item.name)), 1)
                  ], 8, _hoisted_41);
                }), 128))
              ], 2)
            ]),
            createBaseVNode("div", _hoisted_43, [
              createBaseVNode("div", _hoisted_44, [
                createBaseVNode("p", _hoisted_45, toDisplayString(_ctx.$t("earphones.clarifyingLife")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: enableClarifyingLife.value,
                  "onUpdate:modelValue": _cache[28] || (_cache[28] = ($event) => enableClarifyingLife.value = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[29] || (_cache[29] = ($event) => handleChange($event, "enableClarifyingLife"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.clarifyingLifeTip")), 5),
              createBaseVNode("div", _hoisted_46, [
                createBaseVNode("span", _hoisted_47, toDisplayString(_ctx.$t("earphones.clarityBoost")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableClarifyingLife.value }]),
                  disabled: !enableClarifyingLife.value,
                  modelValue: clarityBoostVal.value,
                  "onUpdate:modelValue": _cache[30] || (_cache[30] = ($event) => clarityBoostVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo)?.clarityLevel?.min ?? 0,
                  max: unref(deviceInfo)?.clarityLevel?.max ?? 10,
                  stpe: unref(deviceInfo)?.clarityLevel?.step ?? 1,
                  onChange: _cache[31] || (_cache[31] = ($event) => handleChange($event, "clarityBoostVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "stpe"])
              ]),
              createBaseVNode("div", _hoisted_48, [
                createBaseVNode("span", _hoisted_49, toDisplayString(_ctx.$t("earphones.noiseReduction")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !enableClarifyingLife.value }]),
                  disabled: !enableClarifyingLife.value,
                  modelValue: noiseReductionVal.value,
                  "onUpdate:modelValue": _cache[32] || (_cache[32] = ($event) => noiseReductionVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  min: unref(deviceInfo)?.clarityNoiceLevel?.min ?? 0,
                  max: unref(deviceInfo)?.clarityNoiceLevel?.max ?? 20,
                  stpe: unref(deviceInfo)?.clarityNoiceLevel?.step ?? 1,
                  onChange: _cache[33] || (_cache[33] = ($event) => handleChange($event, "noiseReductionVal"))
                }, null, 8, ["class", "disabled", "modelValue", "min", "max", "stpe"])
              ])
            ])
          ])
        ])
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const vgnZhouWireless = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-db64eca5"]]);

export { vgnZhouWireless as default };
