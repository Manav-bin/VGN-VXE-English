import { C as defineComponent, u as useHIDStore, a as useIndexInfoStore, F as storeToRefs, T as ref, b as getCache, K as createElementBlock, a4 as openBlock, P as createBaseVNode, N as createVNode, R as toDisplayString, Z as computed, M as unref, U as normalizeClass, af as ElSlider, L as createCommentVNode, Y as withModifiers, al as _imports_4, ai as withCtx, aa as withDirectives, W as Fragment, X as renderList, aQ as vShow, ak as Transition, as as ElSwitch, an as isRef, S as normalizeStyle, _ as RGBA, am as createTextVNode, ap as withLoading, k as setCache, a7 as _export_sfc } from './index-seCjVZ2a.js';
import { _ as _imports_0, a as _imports_1, b as _imports_2, c as _imports_3 } from './icon78-PHHJCnCc.js';
import { _ as _imports_5, a as _imports_6 } from './icon90-tUq2Z4hB.js';

const _hoisted_1 = { class: "setContainer flex" };
const _hoisted_2 = { class: "module flex-1" };
const _hoisted_3 = { class: "scrollBox wh" };
const _hoisted_4 = { class: "sliderBox mb35" };
const _hoisted_5 = { class: "titleBox flex align-center" };
const _hoisted_6 = { class: "name flex-1" };
const _hoisted_7 = { class: "sliderBox mb35" };
const _hoisted_8 = { class: "titleBox flex align-center" };
const _hoisted_9 = { class: "name flex-1" };
const _hoisted_10 = { class: "switchSelectBox flex align-center" };
const _hoisted_11 = { class: "flex-1 flex align-center" };
const _hoisted_12 = { class: "name" };
const _hoisted_13 = { class: "wh flex align-center" };
const _hoisted_14 = { class: "flex-1 ellipsisOne" };
const _hoisted_15 = { class: "dropdown" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "module flex-1" };
const _hoisted_18 = { class: "scrollBox wh" };
const _hoisted_19 = { class: "switchSliderBox mb35" };
const _hoisted_20 = { class: "titleBox flex align-center" };
const _hoisted_21 = { class: "name flex-1" };
const _hoisted_22 = {
  class: "flex align-center",
  style: { "margin-top": "25px" }
};
const _hoisted_23 = { class: "label flex-1" };
const _hoisted_24 = {
  class: "flex align-center",
  style: { "margin-top": "25px" }
};
const _hoisted_25 = { class: "label flex-1" };
const _hoisted_26 = { class: "module flex-1" };
const _hoisted_27 = { class: "scrollBox wh" };
const _hoisted_28 = { class: "switchRoomBox" };
const _hoisted_29 = { class: "titleBox flex align-center" };
const _hoisted_30 = { class: "name flex-1" };
const _hoisted_31 = { class: "modeBox" };
const _hoisted_32 = { class: "flex align-center" };
const _hoisted_33 = {
  class: "flex align-center",
  style: { "margin-top": "12px" }
};
const _hoisted_34 = { class: "label" };
const _hoisted_35 = { class: "roomlist flex" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = { class: "txt" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "sirenV2Wireless",
  setup(__props) {
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, showLoading } = storeToRefs(indexInfoStore);
    let dropdownName = ref(""), enableIndependentVolume = ref(
      getCache("enableIndependentVolumeState") === "true"
    );
    const roomlist = [
      {
        name: "earphones.small",
        value: 1
      },
      {
        name: "earphones.medium",
        value: 2
      },
      {
        name: "earphones.large",
        value: 3
      }
    ];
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
    const leftVolVal = computed({
      get() {
        return deviceInfo.value?.speakerLeftVolume ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.speakerLeftVolume = val;
        }
      }
    });
    const rightVolVal = computed({
      get() {
        return deviceInfo.value?.speakerRightVolume ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.speakerRightVolume = val;
        }
      }
    });
    const enableVirtualSurround = computed({
      get() {
        return deviceInfo.value?.xearSurroundEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSurroundEnabled = val;
        }
      }
    });
    const enableSpatialAudio = computed({
      get() {
        return deviceInfo.value?.spaceEffectEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.spaceEffectEnabled = val;
        }
      }
    });
    const spatialAudiRoomVal = computed({
      get() {
        return deviceInfo.value?.xearSurroundSize ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSurroundSize = val;
        }
      }
    });
    const formatTooltip = (val, min = -60, max = 0) => {
      return `${val}%`;
    };
    const propSetters = {
      enableMute: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "mute",
            name: "speakerMute",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      enableIndependentVolume: async (val) => {
        setCache("enableIndependentVolumeState", val);
        if (!val && leftVolVal.value !== rightVolVal.value) {
          let value = leftVolVal.value;
          let method = "rightVol";
          let name = "speakerRightVolume";
          if (leftVolVal.value < rightVolVal.value) {
            value = rightVolVal.value;
            method = "leftVol";
            name = "speakerLeftVolume";
          }
          await withLoading(async () => {
            const param = {
              type: 1,
              method,
              name,
              value
            };
            await serve.value.setProperties(param);
          });
        }
      },
      volumeVal: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "mainVol",
            name: "speakerVolume",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      enableMicrophone: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 2,
            method: "muteOn_Off",
            name: "micMute",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      microphoneVal: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 2,
            method: "inVol",
            name: "micVolume",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      leftVol: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "leftVol",
            name: "speakerLeftVolume",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      rightVol: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "rightVol",
            name: "speakerRightVolume",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      enableMagicSoundEffects: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 2,
            method: "magicOn_Off",
            name: "micMagicEnabled",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      magicSoundEffectsVal: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 2,
            method: "magicType",
            name: "micMagicMode",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      enableNoiseReduction: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 2,
            method: "encOn_Off",
            name: "micNoiceEnabled",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      noiseReductionVal: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 2,
            method: "enc_coef",
            name: "micNoiceLevel",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      enableVirtualSurround: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "virtual_7_1",
            name: "xearSurroundEnabled",
            value: val
          };
          await serve.value.setProperties(param);
        });
        if (val) {
          if (deviceInfo.value.spaceEffectEnabled) {
            const params = {
              type: 1,
              method: "effect3DOn_Off",
              name: "spaceEffectEnabled",
              value: false
            };
            await serve.value.setProperties(params);
          }
          if (deviceInfo.value.vsshiftEnabled) {
            const paramsN = {
              type: 1,
              method: "fieldOn_Off",
              name: "vsshiftEnabled",
              value: false
            };
            await serve.value.setProperties(paramsN);
          }
        }
      },
      enableSpatialAudio: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "effect3DOn_Off",
            name: "spaceEffectEnabled",
            value: val
          };
          await serve.value.setProperties(param);
        });
        if (val) {
          if (deviceInfo.value.xearSurroundEnabled) {
            const params = {
              type: 1,
              method: "virtual_7_1",
              name: "xearSurroundEnabled",
              value: false
            };
            await serve.value.setProperties(params);
          }
          if (deviceInfo.value.vsshiftEnabled) {
            const paramsN = {
              type: 1,
              method: "fieldOn_Off",
              name: "vsshiftEnabled",
              value: false
            };
            await serve.value.setProperties(paramsN);
          }
        }
      },
      spatialAudiRoomVal: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "roomTyp",
            name: "xearSurroundSize",
            value: val
          };
          await serve.value.setProperties(param);
        });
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
                createBaseVNode("p", _hoisted_12, toDisplayString(_ctx.$t("earphones.magicSoundEffects")), 1),
                unref(deviceInfo)?.magicVoice?.length > 0 ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["selectBox", { "act": unref(dropdownName) === "magicVoice", "disabled": !enableMagicSoundEffects.value }]),
                  tabindex: "-1",
                  onBlur: _cache[8] || (_cache[8] = ($event) => handleBlur("magicVoice")),
                  onClick: _cache[9] || (_cache[9] = withModifiers(($event) => handleToggle("magicVoice"), ["stop"]))
                }, [
                  createBaseVNode("div", _hoisted_13, [
                    createBaseVNode("div", _hoisted_14, toDisplayString(magicSoundEffectsIndex.value === null ? _ctx.$t("earphones.pleaseSelect") : _ctx.$t(unref(deviceInfo).magicVoice[magicSoundEffectsIndex.value].name)), 1),
                    _cache[22] || (_cache[22] = createBaseVNode("img", {
                      class: "arrow",
                      src: _imports_4
                    }, null, -1))
                  ]),
                  createVNode(Transition, { name: "dropdown" }, {
                    default: withCtx(() => [
                      withDirectives(createBaseVNode("div", _hoisted_15, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(deviceInfo).magicVoice, (item, index) => {
                          return openBlock(), createElementBlock("div", {
                            key: index,
                            class: normalizeClass(["ditem flex align-center", { "act": item.value === magicSoundEffectsVal.value }]),
                            onClick: withModifiers(($event) => handleChoose("magicSoundEffectsVal", item), ["stop"])
                          }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_16);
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
                "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => enableMagicSoundEffects.value = $event),
                style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                onChange: _cache[11] || (_cache[11] = ($event) => handleChange($event, "enableMagicSoundEffects"))
              }, null, 8, ["modelValue"])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_17, [
          createBaseVNode("div", _hoisted_18, [
            createBaseVNode("div", _hoisted_19, [
              createBaseVNode("div", _hoisted_20, [
                createBaseVNode("p", _hoisted_21, toDisplayString(_ctx.$t("earphones.independentVolume")), 1),
                createVNode(_component_el_switch, {
                  class: "switchs",
                  modelValue: unref(enableIndependentVolume),
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => isRef(enableIndependentVolume) ? enableIndependentVolume.value = $event : enableIndependentVolume = $event),
                  style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                  onChange: _cache[13] || (_cache[13] = ($event) => handleChange($event, "enableIndependentVolume"))
                }, null, 8, ["modelValue"])
              ]),
              createBaseVNode("p", {
                class: "sub",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
              }, toDisplayString(_ctx.$t("earphones.independentVolumeTip")), 5),
              createBaseVNode("div", _hoisted_22, [
                createBaseVNode("span", _hoisted_23, toDisplayString(_ctx.$t("earphones.leftVolume")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !unref(enableIndependentVolume) }]),
                  disabled: !unref(enableIndependentVolume),
                  modelValue: leftVolVal.value,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => leftVolVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  "format-tooltip": (val) => formatTooltip(val, 0, 100),
                  min: 0,
                  max: 100,
                  step: 1,
                  onChange: _cache[15] || (_cache[15] = ($event) => handleChange($event, "leftVol"))
                }, null, 8, ["class", "disabled", "modelValue", "format-tooltip"])
              ]),
              createBaseVNode("div", _hoisted_24, [
                createBaseVNode("span", _hoisted_25, toDisplayString(_ctx.$t("earphones.rightVolume")), 1),
                createVNode(_component_el_slider, {
                  class: normalizeClass(["slider", { "disabled": !unref(enableIndependentVolume) }]),
                  disabled: !unref(enableIndependentVolume),
                  modelValue: rightVolVal.value,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => rightVolVal.value = $event),
                  "tooltip-class": "sliderTooltipTip",
                  "format-tooltip": (val) => formatTooltip(val, 0, 100),
                  min: 0,
                  max: 100,
                  step: 1,
                  onChange: _cache[17] || (_cache[17] = ($event) => handleChange($event, "rightVol"))
                }, null, 8, ["class", "disabled", "modelValue", "format-tooltip"])
              ])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_26, [
          createBaseVNode("div", _hoisted_27, [
            createBaseVNode("div", _hoisted_28, [
              createBaseVNode("div", _hoisted_29, [
                createBaseVNode("p", _hoisted_30, toDisplayString(_ctx.$t("earphones.effectMode")), 1)
              ]),
              createBaseVNode("div", _hoisted_31, [
                createBaseVNode("div", _hoisted_32, [
                  createTextVNode(toDisplayString(_ctx.$t("earphones.virtualChannel")) + " ", 1),
                  createVNode(_component_el_switch, {
                    class: "switchs",
                    modelValue: enableVirtualSurround.value,
                    "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => enableVirtualSurround.value = $event),
                    style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                    onChange: _cache[19] || (_cache[19] = ($event) => handleChange($event, "enableVirtualSurround"))
                  }, null, 8, ["modelValue"])
                ]),
                createBaseVNode("div", _hoisted_33, [
                  createTextVNode(toDisplayString(_ctx.$t("earphones.spaceEffect")) + " ", 1),
                  createVNode(_component_el_switch, {
                    class: "switchs",
                    modelValue: enableSpatialAudio.value,
                    "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => enableSpatialAudio.value = $event),
                    style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                    onChange: _cache[21] || (_cache[21] = ($event) => handleChange($event, "enableSpatialAudio"))
                  }, null, 8, ["modelValue"])
                ])
              ]),
              createBaseVNode("div", {
                class: normalizeClass(["roomBox", { "disabled": !enableSpatialAudio.value }]),
                style: { "margin-top": "20px" }
              }, [
                createBaseVNode("p", _hoisted_34, toDisplayString(_ctx.$t("earphones.roomSize")), 1),
                createBaseVNode("div", _hoisted_35, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(roomlist, (item, index) => {
                    return createBaseVNode("div", {
                      key: index,
                      class: normalizeClass(["ritem flex center align-center", { "act": spatialAudiRoomVal.value === item.value }]),
                      onClick: ($event) => handleChange(item.value, "spatialAudiRoomVal")
                    }, [
                      createBaseVNode("span", _hoisted_37, toDisplayString(_ctx.$t(item.name)), 1),
                      _cache[23] || (_cache[23] = createBaseVNode("img", {
                        class: "imgs",
                        src: _imports_5
                      }, null, -1)),
                      _cache[24] || (_cache[24] = createBaseVNode("img", {
                        class: "icons",
                        src: _imports_6
                      }, null, -1))
                    ], 10, _hoisted_36);
                  }), 64))
                ])
              ], 2)
            ])
          ])
        ])
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const sirenV2Wireless = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fcc029a7"]]);

export { sirenV2Wireless as default };
