const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./vgn-zhouWireless-C3moeNxi.js","./index-seCjVZ2a.js","./icon78-PHHJCnCc.js","./vgn-zhouWired-CykOrKNb.js","./icon90-tUq2Z4hB.js","./sirenV2Wireless-g78pNoOQ.js"])))=>i.map(i=>d[i]);
import { _ as _imports_0$4, a as _imports_1$3 } from './bg3-Duc2d4cy.js';
import { C as defineComponent, u as useHIDStore, a as useIndexInfoStore, F as storeToRefs, H as onMounted, I as onUnmounted, K as createElementBlock, P as createBaseVNode, L as createCommentVNode, M as unref, V as KeyboardAssets, S as normalizeStyle, _ as RGBA, N as createVNode, R as toDisplayString, Z as computed, as as ElSwitch, a4 as openBlock, ap as withLoading, h as hex2rgb, a7 as _export_sfc, ag as createBlock, bi as resolveDynamicComponent, bf as defineAsyncComponent, bg as __vitePreload, bj as use, bk as install, bl as install$1, bm as install$2, D as useI18n, G as watch, b as getCache, bn as getOfficialPreset, bo as getUserCloudList, T as ref, l as lodashExports, B as delay, U as normalizeClass, am as createTextVNode, aa as withDirectives, W as Fragment, X as renderList, an as isRef, ax as ElInput, bp as _imports_3$2, bq as _imports_4$1, br as _imports_5$2, Y as withModifiers, ay as _imports_6$2, az as _imports_7$1, aA as _imports_8$1, aB as _imports_9$1, aC as _imports_10$1, aD as _imports_11, ah as _imports_16, aQ as vShow, ai as withCtx, at as ElTooltip, aN as _imports_17, bs as _imports_18, av as init, bt as LinearGradient, m as msg, bu as modifyEQ, bv as saveEQ, bw as delEQ, bx as getCollectList, by as getSharetList, bz as getCloudList, bA as likeCloud, bB as collectCloud, k as setCache, bC as getAudition, bD as saveMulEQ, aM as ElInfiniteScroll, aO as _imports_0$3, aP as _imports_1$2, af as ElSlider, au as ColorPicker, O as resolveComponent } from './index-seCjVZ2a.js';
import { _ as _imports_2$3, a as _imports_3$3 } from './icon122-CRUnT4sQ.js';
import { _ as _imports_0$2 } from './icon46-BC_Yx6xU.js';

const _hoisted_1$7 = { class: "earphoneBox" };
const _hoisted_2$7 = { class: "earphoneContainer" };
const _hoisted_3$6 = ["src"];
const _hoisted_4$6 = { class: "flex-1" };
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "earphone",
  props: {
    // 左侧菜单当前类型
    leftType: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, deviceBasicData } = storeToRefs(indexInfoStore), props = __props;
    const switchValue = computed({
      get() {
        return deviceInfo.value?.lightEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.lightEnabled = val;
        }
      }
    });
    const rgbColorArr = (val) => {
      let arr = [0, 0, 0];
      const obj = hex2rgb(val);
      arr[0] = obj?.r ?? 0;
      arr[1] = obj?.g ?? 0;
      arr[2] = obj?.b ?? 0;
      return arr;
    };
    async function handleSwitch(val) {
      await withLoading(async () => {
        await serve.value.setLight(val ? 1 : 0, deviceInfo.value.lightMode, rgbColorArr(deviceInfo.value.lightColor), deviceInfo.value.lightColor, deviceInfo.value.lightSpeed);
      });
    }
    onMounted(() => {
    });
    onUnmounted(() => {
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createBaseVNode("div", _hoisted_2$7, [
          createBaseVNode("img", {
            class: "wh",
            src: unref(KeyboardAssets)[unref(deviceBasicData).cover]
          }, null, 8, _hoisted_3$6)
        ]),
        props.leftType === 4 && ["vgn-sirenV2Wireless"].includes(unref(deviceBasicData)?.title) ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "bottomBox flex align-center",
          style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) })
        }, [
          createBaseVNode("p", _hoisted_4$6, toDisplayString(_ctx.$t("earphones.lightSwitch")), 1),
          createVNode(_component_el_switch, {
            class: "switchs",
            modelValue: switchValue.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => switchValue.value = $event),
            style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
            onChange: handleSwitch
          }, null, 8, ["modelValue"])
        ], 4)) : createCommentVNode("", true)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const Earphone = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["__scopeId", "data-v-e390b978"]]);

const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "standardParameters",
  setup(__props) {
    const VgnZhouWireless = defineAsyncComponent(() => __vitePreload(() => import('./vgn-zhouWireless-C3moeNxi.js'),true              ?__vite__mapDeps([0,1,2]):void 0,import.meta.url));
    const VgnZhouWired = defineAsyncComponent(() => __vitePreload(() => import('./vgn-zhouWired-CykOrKNb.js'),true              ?__vite__mapDeps([3,1,2,4]):void 0,import.meta.url));
    const SirenV2Wireless = defineAsyncComponent(() => __vitePreload(() => import('./sirenV2Wireless-g78pNoOQ.js'),true              ?__vite__mapDeps([5,1,2,4]):void 0,import.meta.url));
    const indexInfoStore = useIndexInfoStore(), { deviceBasicData } = storeToRefs(indexInfoStore);
    const currentComponent = computed(() => {
      if (deviceBasicData.value?.title === "vgn-zhouWireless") {
        return VgnZhouWireless;
      } else if (deviceBasicData.value?.title === "vgn-zhouWired") {
        return VgnZhouWired;
      } else if (deviceBasicData.value?.title === "vgn-sirenV2Wireless") {
        return SirenV2Wireless;
      }
      return null;
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(resolveDynamicComponent(currentComponent.value));
    };
  }
});

const _imports_0$1 = ""+new URL('icon153-D9cxs-i3.png', import.meta.url).href+"";

const _imports_1$1 = ""+new URL('icon154-C0d6ZJC3.png', import.meta.url).href+"";

const _imports_2$2 = ""+new URL('icon105-Cp3JUCM-.png', import.meta.url).href+"";

const _imports_12 = ""+new URL('icon81-C-Bsm6ut.png', import.meta.url).href+"";

const _imports_13 = ""+new URL('icon82-B-ZQBHqV.png', import.meta.url).href+"";

const _imports_15 = ""+new URL('icon83-DQhvIK0S.png', import.meta.url).href+"";

const _hoisted_1$6 = { class: "title flex align-center sameZindex" };
const _hoisted_2$6 = { class: "btn flex align-center" };
const _hoisted_3$5 = { class: "contentBox flex-1 flex align-start sameZindex oh" };
const _hoisted_4$5 = { class: "leftBox flex column same" };
const _hoisted_5$5 = { class: "navs flex align-center sameZindex" };
const _hoisted_6$5 = { class: "tabs flex align-start sameZindex" };
const _hoisted_7$4 = ["onClick"];
const _hoisted_8$4 = { class: "list officialList flex-1 sameZindex oh" };
const _hoisted_9$4 = {
  key: 0,
  class: "scrollBox wh"
};
const _hoisted_10$4 = ["onClick"];
const _hoisted_11$4 = { class: "tabs flex align-start sameZindex" };
const _hoisted_12$4 = {
  key: 0,
  class: "searchBox sameZindex"
};
const _hoisted_13$4 = {
  key: 1,
  class: "tabType flex align-start sameZindex"
};
const _hoisted_14$4 = { class: "list cloudList flex-1 sameZindex oh" };
const _hoisted_15$4 = ["infinite-scroll-disabled"];
const _hoisted_16$4 = ["onClick"];
const _hoisted_17$4 = {
  key: 0,
  class: "icons",
  src: _imports_3$2
};
const _hoisted_18$2 = {
  key: 1,
  class: "icons",
  src: _imports_4$1
};
const _hoisted_19 = {
  key: 2,
  class: "icons",
  src: _imports_5$2
};
const _hoisted_20 = { class: "topBox flex flex-start" };
const _hoisted_21 = { class: "infos flex-1 oh" };
const _hoisted_22 = { class: "name" };
const _hoisted_23 = { class: "flex align-start" };
const _hoisted_24 = { class: "infoItem flex-1 flex oh" };
const _hoisted_25 = { class: "infoItem flex-1 flex oh" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "opsBox flex align-center" };
const _hoisted_28 = {
  key: 0,
  class: "icon",
  src: _imports_6$2
};
const _hoisted_29 = ["onClick"];
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "opsItem flex-1 flex center align-center oh" };
const _hoisted_32 = ["onClick"];
const _hoisted_33 = ["onClick"];
const _hoisted_34 = ["onClick"];
const _hoisted_35 = { class: "opsItem flex-1 flex flex-end align-center oh" };
const _hoisted_36 = ["onClick"];
const _hoisted_37 = ["onClick"];
const _hoisted_38 = ["onClick"];
const _hoisted_39 = {
  key: 1,
  class: "scrollBox wh"
};
const _hoisted_40 = ["onClick"];
const _hoisted_41 = {
  key: 0,
  class: "icons",
  src: _imports_3$2
};
const _hoisted_42 = {
  key: 1,
  class: "icons",
  src: _imports_4$1
};
const _hoisted_43 = {
  key: 2,
  class: "icons",
  src: _imports_5$2
};
const _hoisted_44 = { class: "topBox flex flex-start" };
const _hoisted_45 = { class: "infos flex-1 oh" };
const _hoisted_46 = { class: "name" };
const _hoisted_47 = { class: "flex align-start" };
const _hoisted_48 = { class: "infoItem flex-1 flex oh" };
const _hoisted_49 = { class: "infoItem flex-1 flex oh" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = { class: "opsBox flex align-center" };
const _hoisted_52 = {
  key: 0,
  class: "icon",
  src: _imports_6$2
};
const _hoisted_53 = ["onClick"];
const _hoisted_54 = ["onClick"];
const _hoisted_55 = { class: "opsItem flex-1 flex center align-center oh" };
const _hoisted_56 = ["onClick"];
const _hoisted_57 = ["onClick"];
const _hoisted_58 = ["onClick"];
const _hoisted_59 = { class: "opsItem flex-1 flex flex-end align-center oh" };
const _hoisted_60 = ["onClick"];
const _hoisted_61 = ["onClick"];
const _hoisted_62 = ["onClick"];
const _hoisted_63 = { class: "customBtns flex align-center sameZindex" };
const _hoisted_64 = { class: "list customList flex-1 sameZindex oh" };
const _hoisted_65 = {
  key: 0,
  class: "scrollBox wh"
};
const _hoisted_66 = ["onClick"];
const _hoisted_67 = { class: "flex-1 ellipsisOne" };
const _hoisted_68 = ["onClick"];
const _hoisted_69 = ["onClick"];
const _hoisted_70 = ["onClick"];
const _hoisted_71 = { class: "list customList flex-1 sameZindex oh" };
const _hoisted_72 = {
  key: 0,
  class: "scrollBox wh"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = { class: "flex-1 ellipsisOne" };
const _hoisted_75 = ["onClick"];
const _hoisted_76 = { class: "rightBox same" };
const _hoisted_77 = {
  key: 0,
  class: "tabslist flex-1 flex align-start oh"
};
const _hoisted_78 = ["onClick"];
const _hoisted_79 = {
  key: 1,
  class: "name flex-1 ellipsisOne"
};
const _hoisted_80 = { class: "name flex align-center flex-1 ellipsisOne" };
const _hoisted_81 = {
  key: 0,
  class: "tips"
};
const _hoisted_82 = {
  key: 0,
  class: "rightBoxs same flex column"
};
const _hoisted_83 = { class: "navs flex wrap sameZindex" };
const _hoisted_84 = ["onClick"];
const _hoisted_85 = ["onClick"];
const _hoisted_86 = ["src"];
const _hoisted_87 = { class: "name" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "equalizer",
  setup(__props) {
    use([install, install$1, install$2]);
    const { ipcRenderer } = window, { t, locale } = useI18n(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), {
      themeInfo,
      deviceBasicData,
      showLoading,
      isLogin,
      userInfo,
      isPopup,
      popupType,
      customPopup,
      isEditPopup,
      editParam,
      editPopupSave,
      isCloudShare,
      cloudShareType,
      cloudShareData,
      cloudShareSave,
      isSyncCustomEqIdx,
      isUserGuide,
      userGuideParam
    } = storeToRefs(indexInfoStore);
    const lineChart = ref(null), scrollRef = ref(null), frequencies = ref([
      "30",
      "60",
      "120",
      "250",
      "500",
      "1k",
      "2k",
      "4k",
      "8k",
      "16k"
    ]);
    let navIndex = ref(0), curNavIndex = ref(0), navChildIndex = ref(0), navChildsIndex = ref(null), officialList = ref([]), customList = ref({
      local: [],
      cloud: []
    }), cloudList = ref([]), isListLoading = ref(false), pages = 1, isEnd = ref(false), cloudNavIndex = ref(0), keyword = ref(""), cloudTabTypeIndex = ref(0), curData = ref(void 0), isDisabled = ref(true), myChart = null, isDragging = false, graphicElements = [], currentDragIndex = -1, isLock = false, isShowPreview = ref(false), previewList = ref([]), curPreviewIndex = ref(0), isRequestingAudition = ref(false);
    const curLocalName = computed(() => {
      let name = "en_title";
      if (locale.value === "zhCN") {
        name = "title";
      } else if (locale.value === "jaJP") {
        name = "jajp_title";
      } else if (locale.value === "koKR") {
        name = "kokr_title";
      }
      return name;
    });
    const frequenciesVal = computed({
      get() {
        return deviceInfo.value?.eq ?? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.eq = val;
        }
      }
    });
    const isOpen = computed({
      get() {
        return deviceInfo.value?.eqEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.eqEnabled = val;
        }
      }
    });
    const curDataName = computed(() => {
      let name = "";
      if (curData.value?.child?.length > 0) {
        name = curData.value.child.filter((item) => item.isCheck)[0][curLocalName.value];
      } else if (curData.value) {
        name = curData.value[curLocalName.value] ?? curData.value.title;
      }
      return name;
    });
    watch(
      () => isLogin.value,
      (newVal) => {
        if (newVal) {
          getDataDeal();
        }
      }
    );
    watch(
      () => isSyncCustomEqIdx.value,
      (newVal) => {
        if (newVal >= 0) {
          handleCustomSelect(newVal, 0);
          handleInitGraphic();
          calibrateSliderPosition(null, null, true);
        }
      }
    );
    const dealOfficialData = (lastIndex = 0) => {
      let arr = lodashExports.cloneDeep(officialList.value);
      arr.forEach((item, index) => {
        if (index === navChildIndex.value) {
          item.isCheck = true;
        } else {
          item.isCheck = false;
        }
        item.child.forEach((citem, cindex) => {
          if (item.isCheck && cindex === navChildsIndex.value) {
            citem.isCheck = true;
          } else {
            citem.isCheck = false;
          }
          if (citem.child?.length > 0) {
            citem.child.forEach((ccitem, ccindex) => {
              ccitem.isCheck = false;
              if (citem.isCheck && ccindex === lastIndex) {
                ccitem.isCheck = true;
              }
            });
          }
        });
      });
      officialList.value = lodashExports.cloneDeep(arr);
    };
    const dealCustomData = (idx = null, type = null) => {
      let arr = lodashExports.cloneDeep(customList.value);
      arr.local.forEach((item, index) => {
        item.isCheck = false;
        if (idx !== null && type === 0 && idx === index) {
          item.isCheck = true;
        }
      });
      arr.cloud.forEach((item, index) => {
        item.isCheck = false;
        if (idx !== null && type === 1 && idx === index) {
          item.isCheck = true;
        }
      });
      customList.value = lodashExports.cloneDeep(arr);
    };
    async function handleSwitch(val) {
      if (isLock) {
        return;
      }
      isLock = true;
      let param = {
        type: 1,
        method: "Enable_EQ_GFX",
        name: "eqEnabled",
        value: val
      };
      if (deviceInfo.value?.provider == "lx") {
        param = {
          type: 1,
          method: "eqOn_Off",
          name: "eqEnabled",
          value: val
        };
      }
      await withLoading(async () => {
        await serve.value.setProperties(param);
        isLock = false;
      });
    }
    function handleInitChart() {
      if (!lineChart.value) {
        return false;
      }
      if (myChart) {
        myChart.dispose();
      }
      myChart = init(lineChart.value, null, { renderer: "svg" });
      const option = {
        tooltip: {
          show: true,
          trigger: "item",
          triggerOn: "none",
          position: function(point, params, dom, rect, size) {
            let obj = [
              params.dataIndex === frequencies.value.length - 1 ? rect.x - 53 : rect.x + (rect.width + 15),
              rect.y + rect.height / 2 - 13
            ];
            if (params.dataIndex === frequencies.value.length - 1) {
              dom.classList.remove("tooltipEchartRight");
              dom.classList.add("tooltipEchartLeft");
            } else {
              dom.classList.remove("tooltipEchartLeft");
              dom.classList.add("tooltipEchartRight");
            }
            return obj;
          },
          showDelay: 0,
          hideDelay: 0,
          displayTransition: false,
          formatter: "{c0}",
          padding: [5, 10],
          borderWidth: 0,
          textStyle: {
            color: () => {
              return themeInfo.value?.colorHex ?? "#FFF";
            },
            fontSize: 13,
            lineHeight: 16,
            fontFamily: "HarmonyOS_Sans_SC_Medium"
          },
          transitionDuration: 0,
          extraCssText: "box-shadow: none;"
        },
        grid: {
          left: 10,
          right: 58,
          top: 37,
          bottom: 59
        },
        xAxis: [
          {
            type: "category",
            position: "bottom",
            data: frequencies.value,
            boundaryGap: false,
            axisLabel: {
              margin: 18,
              color: () => {
                return themeInfo.value?.colorHex ?? "#FFF";
              },
              interval: 0,
              fontSize: 14,
              lineHeight: 14,
              align: "center",
              fontFamily: "HarmonyOS_Sans_SC_Regular",
              formatter: function(value, index) {
                if (index === 0) {
                  return "    " + value;
                }
                if (index === frequencies.value.length - 1) {
                  return value + "    ";
                }
                return value;
              }
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            }
          },
          {
            type: "category",
            position: "top",
            offset: 4,
            data: !curData.value ? [] : frequenciesVal.value.map((v) => v.toString()),
            boundaryGap: false,
            axisLabel: {
              margin: 18,
              color: () => {
                return themeInfo.value?.colorHex ?? "#FFF";
              },
              interval: 0,
              fontSize: 14,
              lineHeight: 14,
              align: "center",
              fontFamily: "HarmonyOS_Sans_SC_Regular",
              formatter: function(value, index) {
                if (index === 0) {
                  return "    " + value;
                }
                if (index === frequenciesVal.value.length - 1) {
                  return value + "    ";
                }
                return value;
              }
            },
            axisTick: {
              show: false
            },
            axisLine: {
              show: false
            },
            gridIndex: 0
          }
        ],
        yAxis: {
          type: "value",
          min: -20,
          max: 20,
          interval: 5,
          position: "right",
          axisLabel: {
            inside: true,
            margin: -58,
            color: () => {
              return themeInfo.value?.colorHex ?? "#FFF";
            },
            interval: 1,
            fontSize: 14,
            lineHeight: 14,
            align: "right",
            fontFamily: "HarmonyOS_Sans_SC_Regular",
            formatter: "{value}dB"
          },
          axisLine: {
            show: false
          },
          splitLine: {
            lineStyle: {
              type: "dashed",
              color: "rgba(255, 255, 255, 0.2)"
            }
          }
        },
        series: [
          {
            type: "line",
            data: !curData.value ? [] : frequenciesVal.value,
            smooth: true,
            symbol: "circle",
            symbolSize: 14,
            lineStyle: {
              width: 2,
              color: "#CAE339"
            },
            itemStyle: {
              color: new LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "#B6EE54" },
                { offset: 1, color: "#BEE224" }
              ]),
              borderColor: "#FFF",
              borderWidth: 2
            },
            // areaStyle: {
            //   color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            //     {
            //       offset: 0,
            //       color: 'rgba(202, 227, 57, 0.2)'
            //     },
            //     {
            //       offset: 1,
            //       color: 'rgba(202, 227, 57, 0)'
            //     }
            //   ])
            // },
            silent: true,
            // cursor: isDisabled.value ? 'default' : 'pointer',
            emphasis: {
              scale: false,
              itemStyle: {
                color: new LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: "#B6EE54" },
                  { offset: 1, color: "#BEE224" }
                ]),
                borderColor: "#FFF",
                borderWidth: 2
              }
            }
          }
        ]
      };
      myChart.setOption(option);
      handleInitGraphic();
      myChart.setOption({
        graphic: graphicElements
      });
    }
    function handleInitGraphic() {
      graphicElements = [];
      if (!myChart || !lineChart.value) {
        resetDragState();
        return false;
      }
      let chartRect = lineChart.value.getBoundingClientRect();
      if (!curData.value) {
        return false;
      }
      frequenciesVal.value.forEach((item, index) => {
        const sliderConfig = {
          type: "circle",
          id: `circle-${index}`,
          shape: {
            // cx: pos[0], // 圆心X坐标（对应X轴分类位置）
            // cy: pos[1], // 圆心Y坐标（对应Y轴数值位置）
            r: 7
          },
          style: {
            fill: new LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#B6EE54" },
              { offset: 1, color: "#BEE224" }
            ]),
            stroke: "#FFF",
            lineWidth: 2
          },
          // 用 transform 的方式对圆点进行定位。position: [x, y] 表示将圆点平移到 [x, y] 位置
          // 这里使用了 convertToPixel 这个 API 来得到每个圆点的位置
          position: myChart.convertToPixel({ gridIndex: 0, seriesIndex: 0 }, [
            index,
            item
          ]),
          silent: false,
          preventDefault: true,
          stopPropagation: false,
          invisible: true,
          // 这个属性让圆点不可见（但是不影响他响应鼠标事件）
          // draggable: isDisabled.value ? false : 'vertical', // 这个属性让圆点可以被拖拽(仅允许垂直拖拽)
          // cursor: isDisabled.value ? 'default' : 'pointer',
          draggable: "vertical",
          // 这个属性让圆点可以被拖拽(仅允许垂直拖拽)
          cursor: "pointer",
          z: 100,
          ondragstart: function() {
            if (isDisabled.value) {
              popupType.value = "eqChangeTip";
              isPopup.value = true;
              return false;
            }
            if (isDragging) {
              return false;
            }
            isDragging = true;
            chartRect = lineChart.value.getBoundingClientRect();
            currentDragIndex = index;
            calibrateSliderPosition(index, frequenciesVal.value[index]);
            myChart.dispatchAction({ type: "hideTip" });
          },
          ondrag: function(e) {
            const nativeEvent = e.event || e.domEvent || e;
            if (isDisabled.value || !isDragging || !nativeEvent || currentDragIndex === -1 || currentDragIndex >= graphicElements.length) {
              return false;
            }
            const dragX = graphicElements[currentDragIndex].shape.cx, dragY = nativeEvent.clientY - chartRect.top;
            const yValue = myChart.convertFromPixel({ gridIndex: 0, seriesIndex: 0 }, [
              dragX,
              dragY
            ])[1] || 0;
            const clampedGain = Math.max(-20, Math.min(20, Math.round(yValue)));
            const arr = JSON.parse(JSON.stringify(frequenciesVal.value));
            arr[currentDragIndex] = clampedGain;
            frequenciesVal.value = JSON.parse(JSON.stringify(arr));
            calibrateSliderPosition(currentDragIndex, clampedGain);
          },
          onDragEnd: function() {
            if (isDisabled.value) {
              return false;
            }
            if (currentDragIndex === -1 || currentDragIndex >= graphicElements.length) {
              resetDragState();
              return false;
            }
            calibrateSliderPosition(
              currentDragIndex,
              frequenciesVal.value[currentDragIndex]
            );
            resetDragState();
          },
          onmousemove: function() {
            if (isDragging) {
              return false;
            }
            setTimeout(() => {
              myChart.dispatchAction({
                type: "showTip",
                seriesIndex: 0,
                dataIndex: index,
                position: function(point, params, dom, rect, size) {
                  let obj = [
                    params.dataIndex === frequencies.value.length - 1 ? rect.x - 53 : rect.x + (rect.width + 15),
                    rect.y + rect.height / 2 - 13
                  ];
                  if (params.dataIndex === frequencies.value.length - 1) {
                    dom.classList.remove("tooltipEchartRight");
                    dom.classList.add("tooltipEchartLeft");
                  } else {
                    dom.classList.remove("tooltipEchartLeft");
                    dom.classList.add("tooltipEchartRight");
                  }
                  return obj;
                },
                formatter: () => `${frequenciesVal.value[currentDragIndex]}`
              });
            }, 0);
          },
          onmouseout: function() {
            if (!isDragging) {
              myChart.dispatchAction({ type: "hideTip" });
            }
          },
          onclick: function() {
            if (isDisabled.value) {
              return false;
            }
            calibrateSliderPosition(index, frequenciesVal.value[index]);
          }
        };
        graphicElements.push(sliderConfig);
      });
    }
    function calibrateSliderPosition(index, val, isAll = false) {
      if (!isAll) {
        const targetPos = myChart.convertToPixel({ gridIndex: 0, seriesIndex: 0 }, [
          index,
          val
        ]);
        graphicElements[index].position = targetPos;
      }
      myChart?.setOption({
        xAxis: [
          {
            data: frequencies.value
          },
          {
            data: curData.value ? frequenciesVal.value.map((v) => v.toString()) : []
          }
        ],
        series: [{ data: curData.value ? [...frequenciesVal.value] : [] }],
        graphic: curData.value ? graphicElements : []
      });
    }
    async function resetDragState() {
      if (isDragging) {
        isDragging = false;
        showLoading.value = true;
        const requestApiFail = async () => {
          const eq = curData.value?.child?.length > 0 ? curData.value.child.filter((i) => i.isCheck)[0].data : curData.value.data;
          frequenciesVal.value = lodashExports.cloneDeep(eq);
          handleInitGraphic();
          calibrateSliderPosition(null, null, true);
          await delay(200);
          msg(t("earphones.setupFailed"));
        };
        const requestApi = async () => {
          let result = null;
          if (deviceInfo.value?.provider == "lx") {
            result = await serve.value.setParamEQ(frequenciesVal.value);
          } else {
            const param = {
              type: 1,
              method: "EQ_Slider" + (currentDragIndex + 1),
              name: "eq",
              index: currentDragIndex,
              value: frequenciesVal.value[currentDragIndex]
            };
            result = await serve.value.setProperties(param);
          }
          if (result) {
            let list1 = lodashExports.cloneDeep(officialList.value), list2 = lodashExports.cloneDeep(customList.value), obj = void 0;
            list1.forEach((item) => {
              if (item.isCheck) {
                item.child.forEach((citem) => {
                  if (citem.isCheck) {
                    obj = citem;
                    if (citem.child?.length > 0) {
                      citem.child.forEach((ccitem) => {
                        if (ccitem.isCheck) {
                          ccitem.data = lodashExports.cloneDeep(frequenciesVal.value);
                        }
                      });
                    } else {
                      citem.data = lodashExports.cloneDeep(frequenciesVal.value);
                    }
                  }
                });
              }
            });
            list2.local.forEach((item) => {
              if (item.isCheck) {
                item.data = lodashExports.cloneDeep(frequenciesVal.value);
                obj = item;
              }
            });
            list2.cloud.forEach((item) => {
              if (item.isCheck) {
                item.data = lodashExports.cloneDeep(frequenciesVal.value);
                obj = item;
              }
            });
            officialList.value = lodashExports.cloneDeep(list1);
            customList.value = lodashExports.cloneDeep(list2);
            curData.value = lodashExports.cloneDeep(obj);
            updataData();
          } else {
            await requestApiFail();
          }
        };
        if (isLogin.value) {
          await modifyEQ({
            id: curData.value.id ?? 0,
            eq_config: JSON.stringify(frequenciesVal.value)
          }).then(async () => {
            await requestApi();
          }).catch(async (err) => {
            await requestApiFail();
          });
        } else {
          await requestApi();
        }
        showLoading.value = false;
        currentDragIndex = -1;
      }
    }
    async function handleNav(index) {
      if (navIndex.value === index) {
        return false;
      }
      cloudNavIndex.value = 0;
      keyword.value = "";
      cloudTabTypeIndex.value = 0;
      navIndex.value = index;
      if (index === 1) {
        await refreshData();
      }
    }
    async function handleNavChild(idx, type) {
      if (type === 1) {
        navChildIndex.value = idx;
      } else {
        showLoading.value = true;
        const eq = officialList.value[navChildIndex.value].child[idx]?.child?.length > 0 ? officialList.value[navChildIndex.value].child[idx].child[0].data : officialList.value[navChildIndex.value].child[idx].data;
        const result = await serve.value.setParamEQ(eq);
        if (result) {
          curNavIndex.value = 0;
          navChildsIndex.value = idx;
          isDisabled.value = navIndex.value === 0 ? true : false;
          dealOfficialData();
          dealCustomData();
          curData.value = lodashExports.cloneDeep(
            officialList.value[navChildIndex.value].child[idx]
          );
          handleInitGraphic();
          calibrateSliderPosition(null, null, true);
          updataData();
          await delay(200);
          showLoading.value = false;
        } else {
          showLoading.value = false;
        }
      }
    }
    async function handleTabs(index) {
      showLoading.value = true;
      const result = await serve.value.setParamEQ(curData.value.child[index].data);
      if (result) {
        curNavIndex.value = 0;
        dealOfficialData(index);
        curData.value = lodashExports.cloneDeep(
          officialList.value[navChildIndex.value].child[navChildsIndex.value]
        );
        handleInitGraphic();
        calibrateSliderPosition(null, null, true);
        updataData();
        await delay(200);
        showLoading.value = false;
      } else {
        showLoading.value = false;
      }
    }
    async function handleCustomSelect(idx, type) {
      showLoading.value = true;
      const eq = customList.value[type === 0 ? "local" : "cloud"][idx].data;
      const result = await serve.value.setParamEQ(eq);
      if (result) {
        navChildIndex.value = 0;
        curNavIndex.value = type === 0 ? 2 : 3;
        navChildsIndex.value = null;
        isDisabled.value = navIndex.value === 0 ? true : false;
        let list1 = lodashExports.cloneDeep(officialList.value);
        list1.forEach((item) => {
          item.isCheck = false;
          if (item.child?.length > 0) {
            item.child.forEach((citem) => {
              citem.isCheck = false;
              if (citem.child?.length > 0) {
                citem.child.forEach((ccitem) => {
                  ccitem.isCheck = false;
                });
              }
            });
          }
        });
        officialList.value = lodashExports.cloneDeep(list1);
        dealCustomData(idx, type);
        curData.value = lodashExports.cloneDeep(
          customList.value[type === 0 ? "local" : "cloud"][idx]
        );
        handleInitGraphic();
        calibrateSliderPosition(null, null, true);
        updataData();
        await delay(200);
        showLoading.value = false;
      } else {
        showLoading.value = false;
      }
    }
    function handleModifyName(index) {
      editParam.value = {
        title: t("earphones.customName"),
        value: customList.value?.local?.[index].title ?? "",
        placeholder: t("earphones.pleaseEnterACustomName"),
        isLimit: true
      };
      editPopupSave.value = (val) => {
        let names = customList.value?.local?.map((item) => item.title) ?? [];
        names.splice(index, 1);
        const findVal = names.findIndex((item) => item === val);
        if (findVal !== -1) {
          return msg(t("earphones.sameNameTip"));
        }
        const requestApi = () => {
          customList.value.local[index].title = val;
          curData.value.title = val;
          updataData();
          isEditPopup.value = false;
          editPopupSave.value = void 0;
          showLoading.value = false;
          msg(t("earphones.editSuccess"), "success");
        };
        showLoading.value = true;
        if (isLogin.value) {
          modifyEQ({ id: customList.value?.local?.[index].id ?? 0, title: val }).then(() => {
            requestApi();
          }).catch((err) => {
            showLoading.value = false;
            msg(t(err?.msg ?? "earphones.editFail"), "error");
          });
        } else {
          requestApi();
        }
      };
      isEditPopup.value = true;
    }
    function handleSaveCustom(type, index = null) {
      editParam.value = {
        title: type === 2 ? t("earphones.copy") : t("earphones.customName"),
        value: "",
        placeholder: t("earphones.pleaseEnterACustomName"),
        isLimit: true
      };
      editPopupSave.value = (val) => {
        let names = customList.value?.local?.map((item) => item.title) ?? [];
        const findVal = names.findIndex((item) => item === val);
        if (findVal !== -1) {
          return msg(t("earphones.sameNameTip"));
        }
        showLoading.value = true;
        let list = lodashExports.cloneDeep(customList.value);
        const requestApi = (id = null) => {
          let obj = {};
          if (type === 2) {
            obj = lodashExports.cloneDeep(list.local[index]);
            obj.title = val;
            obj.id = id;
            obj.userId = userInfo.value?.id ?? null;
            obj.isCheck = false;
            obj.status = false;
          } else {
            obj = {
              userId: userInfo.value?.id ?? null,
              id,
              title: val,
              data: type === 1 ? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] : [...frequenciesVal.value],
              status: false,
              isCheck: false
            };
          }
          list.local.unshift(obj);
          customList.value = lodashExports.cloneDeep(list);
          updataData();
          isEditPopup.value = false;
          editPopupSave.value = void 0;
          showLoading.value = false;
          msg(
            t(type === 2 ? "earphones.copySuccess" : "earphones.operationSuccess"),
            "success"
          );
          handleNav(2);
        };
        if (isLogin.value) {
          const eq_config = type === 2 ? list.local[index].data : type === 1 ? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] : [...frequenciesVal.value];
          saveEQ({
            title: val,
            eq_config: JSON.stringify(eq_config),
            source: 0,
            cloud_id: 0
          }).then((res) => {
            requestApi(Number(res));
          }).catch((err) => {
            showLoading.value = false;
            msg(
              t(
                err?.msg ?? (type === 2 ? "earphones.copyFail" : "earphones.operationFailed")
              ),
              "error"
            );
          });
        } else {
          requestApi();
        }
      };
      isEditPopup.value = true;
    }
    function handleDel(idx, type) {
      let index = idx;
      if (idx === null) {
        index = customList.value?.cloud.findIndex((item) => item.isCheck);
      }
      if (type === 1 && !isLogin.value) {
        return msg(t("earphones.eqTip2"));
      }
      customPopup.value = {
        title: t("earphones.delTip1", {
          name: customList.value?.[type === 0 ? "local" : "cloud"]?.[index].title
        }),
        content: "",
        btns: [
          {
            name: t("cancel"),
            cancel: true,
            callback: () => {
              isPopup.value = false;
              customPopup.value = void 0;
            }
          },
          {
            name: t("confirm"),
            callback: async () => {
              isPopup.value = false;
              customPopup.value = void 0;
              showLoading.value = true;
              let list = lodashExports.cloneDeep(customList.value);
              const obj = customList.value[type === 0 ? "local" : "cloud"][index];
              list[type === 0 ? "local" : "cloud"].splice(index, 1);
              const requestApi = async () => {
                if (obj.isCheck) {
                  const eq = officialList.value[0].child[0]?.child?.length > 0 ? officialList.value[0].child[0].child[0].data : officialList.value[0].child[0].data;
                  navIndex.value = 0;
                  navChildIndex.value = 0;
                  navChildsIndex.value = 0;
                  isDisabled.value = true;
                  customList.value = lodashExports.cloneDeep(list);
                  const result = await serve.value.setParamEQ(eq);
                  if (result) {
                    dealOfficialData();
                    dealCustomData();
                    curData.value = lodashExports.cloneDeep(officialList.value[0].child[0]);
                  } else {
                    dealOfficialData(null);
                    dealCustomData();
                    curData.value = void 0;
                  }
                  handleInitGraphic();
                  calibrateSliderPosition(null, null, true);
                  updataData();
                  await delay(200);
                  showLoading.value = false;
                } else {
                  customList.value = lodashExports.cloneDeep(list);
                  updataData();
                  showLoading.value = false;
                  msg(t("earphones.delSuccess"), "success");
                }
              };
              if (isLogin.value) {
                const idArr = [
                  customList.value?.[type === 0 ? "local" : "cloud"]?.[index].id ?? 0
                ];
                delEQ({ id: JSON.stringify(idArr) }).then(async () => {
                  await requestApi();
                }).catch((err) => {
                  showLoading.value = false;
                  msg(t("earphones.delFail"), "error");
                });
              } else {
                await requestApi();
              }
            }
          }
        ]
      };
      isPopup.value = true;
    }
    function handleShare() {
      if (!isLogin.value) {
        return msg(t("earphones.eqTip2"));
      }
      cloudShareType.value = 0;
      cloudShareData.value = {
        title: curData.value.title ?? "",
        status: curData.value.status ?? false
      };
      cloudShareSave.value = async (data) => {
        showLoading.value = true;
        const param = {
          title: data.title,
          eq_config: JSON.stringify(frequenciesVal.value),
          class_name: data.typeName,
          game_name: data.tabName,
          source: 1,
          cloud_id: curData.value.id ?? 0
        };
        await saveEQ(param).then(() => {
          const idx = customList.value.local.findIndex((item) => item.isCheck);
          curData.value.status = true;
          customList.value.local[idx].status = true;
          updataData();
          showLoading.value = false;
          msg(t("earphones.shareSuccess"), "success");
        }).catch((err) => {
          showLoading.value = false;
          msg(t(err?.msg ?? "earphones.shareFail"), "error");
        });
      };
      isCloudShare.value = true;
    }
    async function handleImport() {
      const result = await ipcRenderer.invoke("handleImport", {
        title: t("earphones.importData"),
        name: "equalizer",
        suffix: "equalizer"
      });
      if (result) {
        const status = (str) => {
          try {
            JSON.parse(str);
            return true;
          } catch (e) {
            return false;
          }
        };
        if (status(result)) {
          const data = JSON.parse(result);
          if (data.data && !Array.isArray(data.data)) {
            popupType.value = "eqError";
            isPopup.value = true;
            return false;
          }
          editParam.value = {
            title: t("earphones.customName"),
            value: data?.title ?? "",
            placeholder: t("earphones.pleaseEnterACustomName"),
            isLimit: true
          };
          editPopupSave.value = async (val) => {
            let names = customList.value?.local?.map((item) => item.title) ?? [];
            const findVal = names.findIndex((item) => item === val);
            if (findVal !== -1) {
              return msg(t("earphones.sameNameTip"));
            }
            showLoading.value = true;
            const eq = data.data.map((item) => Number(item) ?? 0);
            const requestApi = (id = null) => {
              let list = lodashExports.cloneDeep(customList.value);
              const obj = {
                id,
                title: val,
                data: eq.concat(Array(Math.max(0, 10 - eq.length)).fill(0)).slice(0, 10),
                status: false,
                isCheck: false
              };
              list.local.unshift(obj);
              customList.value = lodashExports.cloneDeep(list);
              updataData();
              isEditPopup.value = false;
              editPopupSave.value = void 0;
              showLoading.value = false;
              msg(t("importSuccess"), "success");
            };
            if (isLogin.value) {
              saveEQ({
                title: val,
                eq_config: JSON.stringify(
                  eq.concat(Array(Math.max(0, 10 - eq.length)).fill(0)).slice(0, 10)
                ),
                source: 0,
                cloud_id: 0
              }).then((res) => {
                requestApi(Number(res));
              }).catch((err) => {
                showLoading.value = false;
                msg(t(err?.msg ?? "importFail"), "error");
              });
            } else {
              requestApi();
            }
          };
          isEditPopup.value = true;
        } else {
          popupType.value = "eqError";
          isPopup.value = true;
        }
      } else if (!result && result !== null) {
        msg(t("importFail"), "error");
      }
    }
    async function handleExport() {
      const data = curData.value?.child?.length > 0 ? curData.value.child.filter((i) => i.isCheck)[0] : curData.value;
      const obj = {
        title: data.title,
        data: data.data
      };
      const result = await ipcRenderer.invoke("handleExport", {
        title: t("earphones.exportData"),
        name: obj.title,
        suffix: "equalizer",
        data: JSON.stringify(obj)
      });
      if (result) {
        msg(t("exportSuccess"), "success");
      } else if (!result && result !== null) {
        msg(t("exportFail"), "error");
      }
    }
    async function handleCloudNav(index) {
      cloudNavIndex.value = index;
      if (index === 0) {
        await refreshData();
      } else if (index === 1) {
        getCollectList().then((res) => {
          const arr = res?.map((item) => {
            return {
              id: item.id,
              title: item.title,
              username: item.nickname,
              type: item.class_name,
              tabName: item.game_name,
              downloadNum: item.download_num,
              isZan: !!item.is_like,
              zanNum: item.likes_num,
              isCollect: !!item.is_collection,
              collectNum: item.collection_num,
              isImport: !!item.is_download,
              data: item.eq_config
            };
          });
          cloudList.value = arr;
        }).catch((err) => {
          msg(
            t(
              err?.errCode === -2 ? getCache("ACCESS_TOKEN") ? "loginWarn6" : "loginWarn5" : "earphones.noData1"
            ),
            "error"
          );
        });
      } else {
        getSharetList().then((res) => {
          const arr = res?.map((item) => {
            return {
              id: item.id,
              title: item.title,
              username: item.nickname,
              type: item.class_name,
              tabName: item.game_name,
              downloadNum: item.download_num,
              isZan: !!item.is_like,
              zanNum: item.likes_num,
              isCollect: !!item.is_collection,
              collectNum: item.collection_num,
              isImport: !!item.is_download,
              data: item.eq_config
            };
          });
          cloudList.value = arr;
        }).catch((err) => {
          msg(
            t(
              err?.errCode === -2 ? getCache("ACCESS_TOKEN") ? "loginWarn6" : "loginWarn5" : "earphones.noData1"
            ),
            "error"
          );
        });
      }
    }
    async function refreshData() {
      pages = 1;
      isEnd.value = false;
      cloudList.value = [];
      isListLoading.value = false;
      await handleRequestList();
    }
    async function handleRequestList() {
      if (isListLoading.value) {
        return false;
      }
      isListLoading.value = true;
      getCloudList({
        page: pages,
        search: keyword.value,
        sorting: cloudTabTypeIndex.value,
        member_id: userInfo.value?.id ?? 0
      }).then(async (res) => {
        if (res?.length > 0) {
          const arr = res.map((item) => {
            return {
              id: item.id,
              title: item.title,
              username: item.nickname,
              type: item.class_name,
              tabName: item.game_name,
              downloadNum: item.download_num,
              isZan: !!item.is_like,
              zanNum: item.likes_num,
              isCollect: !!item.is_collection,
              collectNum: item.collection_num,
              isImport: !!item.is_download,
              data: item.eq_config
            };
          });
          cloudList.value = [...cloudList.value, ...arr];
          if (arr.length <= 0) {
            isEnd.value = true;
          } else {
            isEnd.value = false;
          }
          pages++;
        } else {
          cloudList.value = [...cloudList.value];
        }
        isListLoading.value = false;
      }).catch((err) => {
        isListLoading.value = false;
        msg(t("earphones.noData1"), "error");
      });
    }
    async function handleInput(val) {
      keyword.value = val.replace(/^\s+|\s+$/g, "");
    }
    async function handleSearch(val) {
      await refreshData();
    }
    async function handleCloudTabType(index) {
      cloudTabTypeIndex.value = index;
      await refreshData();
    }
    function handleDetail(index) {
      cloudShareType.value = 1;
      cloudShareData.value = {
        ...cloudList.value[index],
        index,
        curEq: frequenciesVal.value,
        typeIndex: cloudNavIndex.value,
        isShare: cloudNavIndex.value === 2 ? true : false
      };
      cloudShareSave.value = async (data) => {
        if (data) {
          if (data.isDel) {
            if (!cloudList.value[index].isCollect) {
              cloudList.value.splice(index, 1);
            }
          }
          if (cloudList.value?.[index]) {
            cloudList.value[index][data.type] = data.status;
            cloudList.value[index][data.numName] = data.num;
          }
          return false;
        }
        if (cloudShareData.value.isShare) {
          await handleShareCancel(index, true);
          return false;
        }
        if (!isLogin.value) {
          return msg(t("earphones.eqTip2"));
        }
        if (customList.value.cloud.length >= 20) {
          return msg(t("earphones.eqTip6", { num: 20 }));
        }
        showLoading.value = true;
        const param = {
          title: cloudList.value[index].title,
          class_name: cloudList.value[index].type,
          game_name: cloudList.value[index].tabName,
          source: 2,
          eq_config: JSON.stringify(cloudList.value[index].data),
          cloud_id: cloudList.value[index].id
        };
        saveEQ(param).then(async (res) => {
          const obj = {
            id: Number(res),
            title: cloudList.value[index].title,
            data: cloudList.value[index].data,
            isCheck: false
          };
          customList.value.cloud.unshift(obj);
          cloudList.value[index].isImport = true;
          cloudList.value[index].downloadNum++;
          if (cloudNavIndex.value === 1 && !cloudList.value[index].isCollect) {
            cloudList.value.splice(index, 1);
          }
          await serve.value.setParamEQ(cloudShareData.value.curEq);
          updataData();
          showLoading.value = false;
          isCloudShare.value = false;
          msg(t("requestData.downloadSuccessful"), "success");
        }).catch((err) => {
          showLoading.value = false;
          msg(t(err?.msg ?? "requestData.downloadFailed"), "error");
        });
      };
      isCloudShare.value = true;
    }
    async function handleDownload(index) {
      if (!isLogin.value) {
        return msg(t("earphones.eqTip2"));
      }
      if (customList.value.cloud.length >= 20) {
        return msg(t("earphones.eqTip7", { num: 20 }));
      }
      if (isLock) {
        return;
      }
      isLock = true;
      await withLoading(async () => {
        const param = {
          title: cloudList.value[index].title,
          class_name: cloudList.value[index].type,
          game_name: cloudList.value[index].tabName,
          source: 2,
          eq_config: JSON.stringify(cloudList.value[index].data),
          cloud_id: cloudList.value[index].id
        };
        await saveEQ(param).then((res) => {
          const obj = {
            id: Number(res),
            title: cloudList.value[index].title,
            data: cloudList.value[index].data,
            isCheck: false
          };
          customList.value.cloud.unshift(obj);
          cloudList.value[index].isImport = true;
          cloudList.value[index].downloadNum++;
          updataData();
          msg(t("requestData.downloadSuccessful"), "success");
        }).catch((err) => {
          msg(t(err?.msg ?? "earphones.downloadFailed"), "error");
        });
        isLock = false;
      });
    }
    async function handleZan(index) {
      if (!isLogin.value) {
        return msg(t("earphones.eqTip2"));
      }
      if (isLock) {
        return;
      }
      isLock = true;
      await withLoading(async () => {
        await likeCloud({
          id: cloudList.value[index].id,
          type: cloudList.value[index].isZan ? 0 : 1
        }).then((res) => {
          cloudList.value[index].isZan = cloudList.value[index].isZan ? false : true;
          if (cloudList.value[index].isZan) {
            cloudList.value[index].zanNum++;
          } else {
            cloudList.value[index].zanNum--;
          }
        }).catch((err) => {
          msg(
            t(
              err?.errCode === -2 ? getCache("ACCESS_TOKEN") ? "loginWarn6" : "loginWarn5" : err?.errCode === -3 || err.msg === "" ? "operationFailed" : err.msg
            ),
            "error"
          );
        });
        isLock = false;
      });
    }
    async function handleCollect(index) {
      if (!isLogin.value) {
        return msg(t("earphones.eqTip2"));
      }
      if (isLock) {
        return;
      }
      isLock = true;
      await withLoading(async () => {
        await collectCloud({
          id: cloudList.value[index].id,
          type: cloudList.value[index].isCollect ? 0 : 1
        }).then((res) => {
          if (cloudNavIndex.value === 1) {
            cloudList.value.splice(index, 1);
          } else {
            cloudList.value[index].isCollect = cloudList.value[index].isCollect ? false : true;
            if (cloudList.value[index].isCollect) {
              cloudList.value[index].collectNum++;
            } else {
              cloudList.value[index].collectNum--;
            }
          }
        }).catch((err) => {
          msg(
            t(
              err?.errCode === -2 ? getCache("ACCESS_TOKEN") ? "loginWarn6" : "loginWarn5" : err?.errCode === -3 || err.msg === "" ? "operationFailed" : err.msg
            ),
            "error"
          );
        });
        isLock = false;
      });
    }
    function handleShareCancel(index, status) {
      customPopup.value = {
        title: t("earphones.eqTip9", { name: cloudList.value?.[index].title }),
        content: "",
        btns: [
          {
            name: t("cancel"),
            cancel: true,
            callback: () => {
              isPopup.value = false;
              customPopup.value = void 0;
            }
          },
          {
            name: t("confirm"),
            callback: async () => {
              isPopup.value = false;
              customPopup.value = void 0;
              if (!isLogin.value) {
                return msg(t("earphones.eqTip2"));
              }
              if (isLock) {
                return;
              }
              isLock = true;
              await withLoading(async () => {
                const idArr = [cloudList.value?.[index].id ?? 0];
                await delEQ({ id: JSON.stringify(idArr) }).then(() => {
                  cloudList.value.splice(index, 1);
                  customList.value?.local.forEach((item) => {
                    if (item.isCheck) {
                      item.status = false;
                    }
                  });
                  curData.value.status = false;
                  if (status) {
                    isCloudShare.value = false;
                  }
                  updataData();
                  msg(t("earphones.cancelSuccess"), "success");
                }).catch((err) => {
                  msg(t("earphones.cancelFail"), "error");
                });
                isLock = false;
              });
            }
          }
        ]
      };
      isPopup.value = true;
    }
    function updataData() {
      const name = "earphoneEqCustom-" + deviceBasicData.value.title;
      const obj = {
        officialList: officialList.value ?? [],
        local: customList.value.local ?? [],
        cloud: customList.value.cloud ?? []
      };
      setCache(name, JSON.stringify(obj));
    }
    async function getDataDeal() {
      showLoading.value = true;
      let params = [];
      customList.value?.local?.forEach((item) => {
        if (!item.id) {
          params.push({
            title: item.title,
            eq_config: JSON.stringify(item.data),
            source: 0,
            cloud_id: 0
          });
        }
      });
      const requestApi = () => {
        getUserCloudList().then(async (res) => {
          const status1 = customList.value?.local?.filter((item) => item.isCheck)?.length > 0 ? true : false;
          const status2 = customList.value?.cloud?.filter((item) => item.isCheck)?.length > 0 ? true : false;
          const searchObj = customList.value?.local?.filter(
            (item) => item.isCheck && (!item.userId || item.userId === userInfo.value?.id)
          )[0];
          const flObj = customList.value?.local.filter(
            (item) => item.isCheck && item.userId === userInfo.value?.id
          )[0];
          let list2 = res.custom?.map((item) => {
            return {
              userId: userInfo.value?.id ?? null,
              id: item.id,
              title: item.title,
              data: item.eq_config,
              status: !!item.is_share,
              isCheck: (searchObj?.id ? item.id === searchObj.id : searchObj?.title === item.title && JSON.stringify(searchObj?.data) === JSON.stringify(item.eq_config)) ? true : false
            };
          });
          const fcObj = customList.value?.cloud.filter(
            (item) => item.isCheck && item.userId === userInfo.value?.id
          )[0];
          let clist = res.cloud?.map((item) => {
            return {
              userId: userInfo.value?.id ?? null,
              id: item.id,
              title: item.title,
              data: item.eq_config,
              isCheck: fcObj?.id === item.id ? true : false
            };
          });
          let curDataObj = void 0;
          if (status1 && flObj) {
            const obj = list2.filter((item) => item.isCheck)[0];
            curDataObj = lodashExports.cloneDeep(obj);
            handleInitGraphic();
            calibrateSliderPosition(null, null, true);
          } else if (status2 && fcObj) {
            clist.filter((item) => item.isCheck)[0];
            curDataObj = lodashExports.cloneDeep(fcObj);
          }
          if (status1 || status2) {
            curData.value = curDataObj;
          }
          customList.value.local = lodashExports.cloneDeep(list2);
          customList.value.cloud = lodashExports.cloneDeep(clist);
          updataData();
          await delay(200);
          showLoading.value = false;
        }).catch((err) => {
          customList.value.local = lodashExports.cloneDeep(
            customList.value?.local.filter(
              (item) => !item.userId && item.userId === userInfo.value?.id
            )
          );
          updataData();
          showLoading.value = false;
        });
      };
      if (params.length > 0) {
        saveMulEQ({ data: JSON.stringify(params) }).then(async (res) => {
          requestApi();
        }).catch((err) => {
          requestApi();
        });
      } else {
        requestApi();
      }
    }
    function handleUserGuide() {
      userGuideParam.value = {
        type: 0
      };
      isUserGuide.value = true;
    }
    async function handlePreviews() {
      if (isShowPreview.value || isRequestingAudition.value) {
        return;
      }
      isRequestingAudition.value = true;
      showLoading.value = true;
      try {
        const res = await getAudition();
        if (res?.length > 0) {
          previewList.value = res;
        } else {
          previewList.value = [];
        }
        curPreviewIndex.value = 0;
        isShowPreview.value = true;
      } catch (err) {
        previewList.value = [];
        msg(t("earphones.noData1"), "error");
      } finally {
        showLoading.value = false;
        isRequestingAudition.value = false;
      }
    }
    function handlePreviewType(index) {
      curPreviewIndex.value = index;
      const scroll = scrollRef.value;
      if (scroll) {
        scroll.scrollTo({ top: 0, behavior: "instant" });
      }
    }
    function handlePreviewPlay(index) {
      userGuideParam.value = {
        type: 1,
        curIndex: index,
        list: previewList.value[curPreviewIndex.value]?.children ?? []
      };
      isUserGuide.value = true;
    }
    onMounted(async () => {
      if (["vgn-zhouWireless", "vgn-zhouWired"].includes(deviceBasicData.value?.title)) {
        const tipName = "earphone-userguide-" + deviceBasicData.value.title;
        if (!getCache(tipName)) {
          handleUserGuide();
        }
      }
      const name = "earphoneEqCustom-" + deviceBasicData.value.title;
      if (deviceInfo.value?.provider == "lx") {
        await serve.value.queryDeviceEq();
      }
      const cacheData = getCache(name) && JSON.parse(getCache(name));
      const results = await Promise.allSettled([
        getOfficialPreset(),
        getUserCloudList()
      ]);
      let arr1 = [], arr2 = {}, ids = [], curObj = void 0;
      if (results[0].status === "fulfilled") {
        const getObj = (data, name2) => {
          return {
            id: data.id,
            title: data[name2].title,
            en_title: data[name2].en_title,
            jajp_title: data[name2].jajp_title,
            kokr_title: data[name2].kokr_title,
            data: data.eq_config,
            isCheck: false
          };
        };
        arr1 = results[0].value?.map((item) => {
          let objData = getObj(item, "class_name");
          if (item.children?.length > 0) {
            objData.child = item.children?.map((citem) => {
              let cobjData = getObj(citem, "title");
              if (citem.children?.length > 0) {
                cobjData.child = citem.children?.map((ccitem) => {
                  return getObj(ccitem, "name");
                });
              }
              return cobjData;
            });
          }
          return objData;
        });
      }
      if (results[1].status === "fulfilled") {
        arr2 = {
          local: results[1].value?.custom?.map((item) => {
            return {
              userId: userInfo.value?.id ?? null,
              id: item.id,
              title: item.title,
              data: item.eq_config,
              status: !!item.is_share,
              isCheck: false
            };
          }),
          cloud: results[1].value?.cloud?.map((item) => {
            return {
              userId: userInfo.value?.id ?? null,
              id: item.id,
              title: item.title,
              data: item.eq_config,
              isCheck: false
            };
          })
        };
      } else {
        arr2 = {
          local: [],
          cloud: []
        };
      }
      if (!cacheData) {
        if (arr1.length > 0) {
          curObj = arr1[0].child[0];
          arr1[0].isCheck = true;
          arr1[0].child[0].isCheck = true;
        }
      } else {
        cacheData?.officialList?.forEach((item) => {
          if (item.isCheck) {
            ids.push(item.id);
            item.child.forEach((citem) => {
              if (citem.isCheck) {
                ids.push(citem.id);
                if (citem.child?.length > 0) {
                  citem.child.forEach((ccitem) => {
                    if (ccitem.isCheck) {
                      ids.push(ccitem.id);
                    }
                  });
                }
              }
            });
          }
        });
        if (ids.length > 0) {
          arr1.forEach((item, index) => {
            if (item.id === ids[0] && item.child?.length > 0) {
              item.child.forEach((citem, cindex) => {
                if (citem.id === ids[1]) {
                  if (citem.child?.length > 0) {
                    citem.child.forEach((ccitem) => {
                      if (ccitem.id === ids[2]) {
                        ccitem.isCheck = true;
                        citem.isCheck = true;
                        item.isCheck = true;
                        curObj = citem;
                        curNavIndex.value = 0;
                        navChildIndex.value = index;
                        navChildsIndex.value = cindex;
                        isDisabled.value = true;
                      }
                    });
                  } else {
                    citem.isCheck = true;
                    item.isCheck = true;
                    curObj = citem;
                    curNavIndex.value = 0;
                    navChildIndex.value = index;
                    navChildsIndex.value = cindex;
                    isDisabled.value = true;
                  }
                }
              });
            }
          });
        }
        if (arr2.local.length > 0) {
          arr2.local.forEach((item) => {
            const searchObj = cacheData?.local?.filter(
              (citem) => citem.isCheck && citem.id === item.id && citem.userId === item.userId
            )[0];
            if (searchObj) {
              item.isCheck = true;
              curObj = item;
              curNavIndex.value = 2;
              navChildIndex.value = 0;
              isDisabled.value = false;
              navChildsIndex.value = null;
            }
          });
        } else {
          arr2.local = userInfo.value ? cacheData?.local?.filter(
            (citem) => citem.userId === userInfo.value?.id
          ) ?? [] : cacheData?.local;
          const searchObj = arr2.local.filter((item) => item.isCheck)[0];
          if (searchObj) {
            curObj = searchObj;
            curNavIndex.value = 2;
            navChildIndex.value = 0;
            isDisabled.value = false;
            navChildsIndex.value = null;
          }
        }
        if (arr2.cloud.length > 0) {
          arr2.cloud.forEach((item) => {
            const searchObj = cacheData?.cloud?.filter(
              (citem) => citem.isCheck && citem.id === item.id && citem.userId === item.userId
            )[0];
            if (searchObj) {
              item.isCheck = true;
              curObj = item;
              curNavIndex.value = 3;
              navChildIndex.value = 0;
              isDisabled.value = false;
              navChildsIndex.value = null;
            }
          });
        } else {
          arr2.cloud = userInfo.value ? [] : cacheData?.cloud;
          const searchObj = arr2.cloud.filter((item) => item.isCheck)[0];
          if (searchObj) {
            curObj = searchObj;
            curNavIndex.value = 3;
            navChildIndex.value = 0;
            isDisabled.value = false;
            navChildsIndex.value = null;
          }
        }
      }
      curData.value = curObj ? lodashExports.cloneDeep(curObj) : void 0;
      if (curObj) {
        let searchEq = [];
        if (curObj.child?.filter((i) => i.isCheck)?.[0]?.data) {
          searchEq = curObj.child?.filter((i) => i.isCheck)?.[0]?.data;
        } else if (curObj.data) {
          searchEq = curObj.data;
        }
        if (JSON.stringify(searchEq) !== JSON.stringify(frequenciesVal.value)) {
          await serve.value.setParamEQ(curObj.data);
        }
      }
      handleInitChart();
      await delay(200);
      officialList.value = arr1;
      customList.value = arr2;
      showLoading.value = false;
      if (!cacheData) {
        updataData();
      }
      document.addEventListener("mouseup", resetDragState);
      document.addEventListener("mouseleave", resetDragState);
    });
    onUnmounted(() => {
      document.removeEventListener("mouseup", resetDragState);
      document.removeEventListener("mouseleave", resetDragState);
      if (myChart) {
        myChart.dispose();
        myChart = null;
      }
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      const _component_el_input = ElInput;
      const _component_el_tooltip = ElTooltip;
      const _directive_infinite_scroll = ElInfiniteScroll;
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["setContainer flex column", { disabled: !isOpen.value }])
      }, [
        createBaseVNode("div", _hoisted_1$6, [
          createTextVNode(toDisplayString(_ctx.$t("earphones.equalizer")) + " ", 1),
          createVNode(_component_el_switch, {
            class: "switchs",
            modelValue: isOpen.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isOpen.value = $event),
            style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
            onChange: handleSwitch
          }, null, 8, ["modelValue"]),
          ["vgn-zhouWireless", "vgn-zhouWired"].includes(unref(deviceBasicData)?.title) ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: "opsBtn flex-1 flex align-center flex-end",
            onClick: handlePreviews
          }, [
            createBaseVNode("div", _hoisted_2$6, [
              _cache[16] || (_cache[16] = createBaseVNode("img", {
                class: "icon",
                src: _imports_0$1
              }, null, -1)),
              createTextVNode(toDisplayString(_ctx.$t("earphones.previews")), 1)
            ]),
            createBaseVNode("div", {
              class: "btn flex align-center",
              onClick: handleUserGuide
            }, [
              _cache[17] || (_cache[17] = createBaseVNode("img", {
                class: "icon",
                src: _imports_1$1
              }, null, -1)),
              createTextVNode(toDisplayString(_ctx.$t("earphones.userGuides")), 1)
            ])
          ])) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_3$5, [
          createBaseVNode("div", _hoisted_4$5, [
            createBaseVNode("div", _hoisted_5$5, [
              createBaseVNode("div", {
                class: normalizeClass(["navItem", { act: unref(navIndex) === 0 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[1] || (_cache[1] = ($event) => handleNav(0))
              }, toDisplayString(_ctx.$t("earphones.officialPresets")), 7),
              createBaseVNode("div", {
                class: normalizeClass(["navItem", { act: unref(navIndex) === 1 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[2] || (_cache[2] = ($event) => handleNav(1))
              }, toDisplayString(_ctx.$t("earphones.cloud")), 7),
              createBaseVNode("div", {
                class: normalizeClass(["navItem", { act: unref(navIndex) === 2 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[3] || (_cache[3] = ($event) => handleNav(2))
              }, toDisplayString(_ctx.$t("earphones.custom")), 7)
            ]),
            unref(navIndex) === 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("div", _hoisted_6$5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(officialList), (item, index) => {
                  return openBlock(), createElementBlock("a", {
                    key: index,
                    class: normalizeClass([
                      "tabItem",
                      {
                        act: item.isCheck && unref(navChildIndex) === index || unref(navChildIndex) === index
                      }
                    ]),
                    onClick: ($event) => handleNavChild(index, 1)
                  }, toDisplayString(_ctx.$t(item[curLocalName.value])), 11, _hoisted_7$4);
                }), 128))
              ]),
              createBaseVNode("div", _hoisted_8$4, [
                unref(officialList)[unref(navChildIndex)]?.child?.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_9$4, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(officialList)[unref(navChildIndex)]?.child, (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: normalizeClass(["items", { act: item.isCheck }]),
                      onClick: ($event) => item.isCheck ? "" : handleNavChild(index, 2)
                    }, toDisplayString(_ctx.$t(item[curLocalName.value])), 11, _hoisted_10$4);
                  }), 128))
                ])) : (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: "noData",
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                }, toDisplayString(_ctx.$t("earphones.noData0")), 5))
              ])
            ], 64)) : createCommentVNode("", true),
            unref(navIndex) === 1 ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createBaseVNode("div", _hoisted_11$4, [
                createBaseVNode("div", {
                  class: normalizeClass(["tabItem", { act: unref(cloudNavIndex) === 0 }]),
                  onClick: _cache[4] || (_cache[4] = ($event) => handleCloudNav(0))
                }, toDisplayString(_ctx.$t("earphones.cloudSharing")), 3),
                unref(isLogin) ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["tabItem", { act: unref(cloudNavIndex) === 1 }]),
                  onClick: _cache[5] || (_cache[5] = ($event) => handleCloudNav(1))
                }, toDisplayString(_ctx.$t("earphones.collected")), 3)) : createCommentVNode("", true),
                unref(isLogin) ? (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: normalizeClass(["tabItem", { act: unref(cloudNavIndex) === 2 }]),
                  onClick: _cache[6] || (_cache[6] = ($event) => handleCloudNav(2))
                }, toDisplayString(_ctx.$t("earphones.mySharing")), 3)) : createCommentVNode("", true)
              ]),
              unref(cloudNavIndex) === 0 ? (openBlock(), createElementBlock("div", _hoisted_12$4, [
                createVNode(_component_el_input, {
                  class: "ipts",
                  placeholder: _ctx.$t("earphones.search"),
                  modelValue: unref(keyword),
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => isRef(keyword) ? keyword.value = $event : keyword = $event),
                  onInput: handleInput,
                  onChange: handleSearch
                }, null, 8, ["placeholder", "modelValue"]),
                _cache[18] || (_cache[18] = createBaseVNode("img", {
                  class: "icon",
                  src: _imports_2$2
                }, null, -1))
              ])) : createCommentVNode("", true),
              unref(cloudNavIndex) === 0 ? (openBlock(), createElementBlock("div", _hoisted_13$4, [
                createBaseVNode("div", {
                  class: normalizeClass(["tabItem", { act: unref(cloudTabTypeIndex) === 0 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[8] || (_cache[8] = ($event) => handleCloudTabType(0))
                }, toDisplayString(_ctx.$t("earphones.mostUsed")), 7),
                createBaseVNode("div", {
                  class: normalizeClass(["tabItem", { act: unref(cloudTabTypeIndex) === 1 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[9] || (_cache[9] = ($event) => handleCloudTabType(1))
                }, toDisplayString(_ctx.$t("earphones.like")), 7),
                createBaseVNode("div", {
                  class: normalizeClass(["tabItem", { act: unref(cloudTabTypeIndex) === 2 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[10] || (_cache[10] = ($event) => handleCloudTabType(2))
                }, toDisplayString(_ctx.$t("earphones.collection")), 7),
                createBaseVNode("div", {
                  class: normalizeClass(["tabItem", { act: unref(cloudTabTypeIndex) === 3 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[11] || (_cache[11] = ($event) => handleCloudTabType(3))
                }, toDisplayString(_ctx.$t("earphones.latest")), 7)
              ])) : createCommentVNode("", true),
              createBaseVNode("div", _hoisted_14$4, [
                unref(cloudNavIndex) === 0 && unref(cloudList).length > 0 ? withDirectives((openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "scrollBox wh",
                  "infinite-scroll-disabled": unref(isEnd),
                  "infinite-scroll-distance": 5,
                  "infinite-scroll-immediate": false
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(cloudList), (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: "citem",
                      onClick: ($event) => handleDetail(index)
                    }, [
                      index === 0 ? (openBlock(), createElementBlock("img", _hoisted_17$4)) : createCommentVNode("", true),
                      index === 1 ? (openBlock(), createElementBlock("img", _hoisted_18$2)) : createCommentVNode("", true),
                      index === 2 ? (openBlock(), createElementBlock("img", _hoisted_19)) : createCommentVNode("", true),
                      createBaseVNode("div", _hoisted_20, [
                        createBaseVNode("div", _hoisted_21, [
                          createBaseVNode("p", _hoisted_22, toDisplayString(item.title), 1),
                          createBaseVNode("div", _hoisted_23, [
                            createBaseVNode("p", _hoisted_24, [
                              createBaseVNode("span", {
                                style: normalizeStyle({
                                  color: unref(RGBA)(unref(themeInfo).color, 0.7),
                                  flexShrink: 0,
                                  marginRight: "2px"
                                })
                              }, toDisplayString(_ctx.$t("earphones.author")), 5),
                              createTextVNode(toDisplayString(item.username), 1)
                            ]),
                            createBaseVNode("p", _hoisted_25, [
                              createBaseVNode("span", {
                                style: normalizeStyle({
                                  color: unref(RGBA)(unref(themeInfo).color, 0.7),
                                  flexShrink: 0,
                                  marginRight: "2px"
                                })
                              }, toDisplayString(item.type), 5),
                              createTextVNode(toDisplayString(item.tabName), 1)
                            ])
                          ])
                        ]),
                        createBaseVNode("a", {
                          class: normalizeClass(["btns", { disabled: item.isImport }]),
                          onClick: withModifiers(($event) => handleDownload(index), ["stop"])
                        }, toDisplayString(unref(cloudNavIndex) === 2 ? _ctx.$t("earphones.shareCancel") : item.isImport ? _ctx.$t("earphones.see") : _ctx.$t("earphones.import")), 11, _hoisted_26)
                      ]),
                      _cache[19] || (_cache[19] = createBaseVNode("div", { class: "line" }, null, -1)),
                      createBaseVNode("div", _hoisted_27, [
                        createBaseVNode("div", {
                          class: "opsItem flex-1 flex align-center oh",
                          style: normalizeStyle(item.isImport ? "cursor: default;" : "")
                        }, [
                          item.isImport ? (openBlock(), createElementBlock("img", _hoisted_28)) : (openBlock(), createElementBlock("img", {
                            key: 1,
                            class: "icon",
                            src: _imports_7$1,
                            onClick: withModifiers(($event) => handleDownload(index), ["stop"])
                          }, null, 8, _hoisted_29)),
                          createBaseVNode("p", {
                            onClick: withModifiers(($event) => item.isImport ? "" : handleDownload(index), ["stop"])
                          }, [
                            createTextVNode(toDisplayString(_ctx.$t("earphones.download")), 1),
                            createBaseVNode("span", {
                              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                            }, toDisplayString(item.downloadNum), 5)
                          ], 8, _hoisted_30)
                        ], 4),
                        createBaseVNode("div", _hoisted_31, [
                          item.isZan ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            class: "icon",
                            src: _imports_8$1,
                            onClick: withModifiers(($event) => handleZan(index), ["stop"])
                          }, null, 8, _hoisted_32)) : (openBlock(), createElementBlock("img", {
                            key: 1,
                            class: "icon",
                            src: _imports_9$1,
                            onClick: withModifiers(($event) => handleZan(index), ["stop"])
                          }, null, 8, _hoisted_33)),
                          createBaseVNode("p", {
                            onClick: withModifiers(($event) => handleZan(index), ["stop"])
                          }, [
                            createTextVNode(toDisplayString(_ctx.$t("earphones.like")), 1),
                            createBaseVNode("span", {
                              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                            }, toDisplayString(item.zanNum), 5)
                          ], 8, _hoisted_34)
                        ]),
                        createBaseVNode("div", _hoisted_35, [
                          item.isCollect ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            class: "icon",
                            src: _imports_10$1,
                            onClick: withModifiers(($event) => handleCollect(index), ["stop"])
                          }, null, 8, _hoisted_36)) : (openBlock(), createElementBlock("img", {
                            key: 1,
                            class: "icon",
                            src: _imports_11,
                            onClick: withModifiers(($event) => handleCollect(index), ["stop"])
                          }, null, 8, _hoisted_37)),
                          createBaseVNode("p", {
                            onClick: withModifiers(($event) => handleCollect(index), ["stop"])
                          }, [
                            createTextVNode(toDisplayString(_ctx.$t("earphones.collection")), 1),
                            createBaseVNode("span", {
                              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                            }, toDisplayString(item.collectNum), 5)
                          ], 8, _hoisted_38)
                        ])
                      ])
                    ], 8, _hoisted_16$4);
                  }), 128)),
                  unref(isListLoading) ? (openBlock(), createElementBlock("p", {
                    key: 0,
                    class: "ends",
                    style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                  }, toDisplayString(_ctx.$t("earphones.loading")), 5)) : createCommentVNode("", true),
                  unref(isEnd) ? (openBlock(), createElementBlock("p", {
                    key: 1,
                    clas: "ends",
                    style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                  }, toDisplayString(_ctx.$t("earphones.end")), 5)) : createCommentVNode("", true)
                ], 8, _hoisted_15$4)), [
                  [_directive_infinite_scroll, handleRequestList]
                ]) : createCommentVNode("", true),
                unref(cloudNavIndex) !== 0 && unref(cloudList).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_39, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(cloudList), (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: "citem",
                      onClick: ($event) => handleDetail(index)
                    }, [
                      index === 0 ? (openBlock(), createElementBlock("img", _hoisted_41)) : createCommentVNode("", true),
                      index === 1 ? (openBlock(), createElementBlock("img", _hoisted_42)) : createCommentVNode("", true),
                      index === 2 ? (openBlock(), createElementBlock("img", _hoisted_43)) : createCommentVNode("", true),
                      createBaseVNode("div", _hoisted_44, [
                        createBaseVNode("div", _hoisted_45, [
                          createBaseVNode("p", _hoisted_46, toDisplayString(item.title), 1),
                          createBaseVNode("div", _hoisted_47, [
                            createBaseVNode("p", _hoisted_48, [
                              createBaseVNode("span", {
                                style: normalizeStyle({
                                  color: unref(RGBA)(unref(themeInfo).color, 0.7),
                                  flexShrink: 0,
                                  marginRight: "2px"
                                })
                              }, toDisplayString(_ctx.$t("earphones.author")), 5),
                              createTextVNode(toDisplayString(item.username), 1)
                            ]),
                            createBaseVNode("p", _hoisted_49, [
                              createBaseVNode("span", {
                                style: normalizeStyle({
                                  color: unref(RGBA)(unref(themeInfo).color, 0.7),
                                  flexShrink: 0,
                                  marginRight: "2px"
                                })
                              }, toDisplayString(item.type), 5),
                              createTextVNode(toDisplayString(item.tabName), 1)
                            ])
                          ])
                        ]),
                        createBaseVNode("a", {
                          class: normalizeClass(["btns", { disabled: item.isImport }]),
                          onClick: withModifiers(($event) => unref(cloudNavIndex) === 2 ? handleShareCancel(index) : handleDownload(index), ["stop"])
                        }, toDisplayString(unref(cloudNavIndex) === 2 ? _ctx.$t("earphones.shareCancel") : item.isImport ? _ctx.$t("earphones.see") : _ctx.$t("earphones.import")), 11, _hoisted_50)
                      ]),
                      _cache[20] || (_cache[20] = createBaseVNode("div", { class: "line" }, null, -1)),
                      createBaseVNode("div", _hoisted_51, [
                        createBaseVNode("div", {
                          class: "opsItem flex-1 flex align-center oh",
                          style: normalizeStyle(item.isImport ? "cursor: default;" : "")
                        }, [
                          item.isImport ? (openBlock(), createElementBlock("img", _hoisted_52)) : (openBlock(), createElementBlock("img", {
                            key: 1,
                            class: "icon",
                            src: _imports_7$1,
                            onClick: withModifiers(($event) => handleDownload(index), ["stop"])
                          }, null, 8, _hoisted_53)),
                          createBaseVNode("p", {
                            onClick: withModifiers(($event) => item.isImport ? "" : handleDownload(index), ["stop"])
                          }, [
                            createTextVNode(toDisplayString(_ctx.$t("earphones.download")), 1),
                            createBaseVNode("span", {
                              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                            }, toDisplayString(item.downloadNum), 5)
                          ], 8, _hoisted_54)
                        ], 4),
                        createBaseVNode("div", _hoisted_55, [
                          item.isZan ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            class: "icon",
                            src: _imports_8$1,
                            onClick: withModifiers(($event) => handleZan(index), ["stop"])
                          }, null, 8, _hoisted_56)) : (openBlock(), createElementBlock("img", {
                            key: 1,
                            class: "icon",
                            src: _imports_9$1,
                            onClick: withModifiers(($event) => handleZan(index), ["stop"])
                          }, null, 8, _hoisted_57)),
                          createBaseVNode("p", {
                            onClick: withModifiers(($event) => handleZan(index), ["stop"])
                          }, [
                            createTextVNode(toDisplayString(_ctx.$t("earphones.like")), 1),
                            createBaseVNode("span", {
                              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                            }, toDisplayString(item.zanNum), 5)
                          ], 8, _hoisted_58)
                        ]),
                        createBaseVNode("div", _hoisted_59, [
                          item.isCollect ? (openBlock(), createElementBlock("img", {
                            key: 0,
                            class: "icon",
                            src: _imports_10$1,
                            onClick: withModifiers(($event) => handleCollect(index), ["stop"])
                          }, null, 8, _hoisted_60)) : (openBlock(), createElementBlock("img", {
                            key: 1,
                            class: "icon",
                            src: _imports_11,
                            onClick: withModifiers(($event) => handleCollect(index), ["stop"])
                          }, null, 8, _hoisted_61)),
                          createBaseVNode("p", {
                            onClick: withModifiers(($event) => handleCollect(index), ["stop"])
                          }, [
                            createTextVNode(toDisplayString(_ctx.$t("earphones.collection")), 1),
                            createBaseVNode("span", {
                              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                            }, toDisplayString(item.collectNum), 5)
                          ], 8, _hoisted_62)
                        ])
                      ])
                    ], 8, _hoisted_40);
                  }), 128))
                ])) : createCommentVNode("", true),
                unref(cloudList).length <= 0 ? (openBlock(), createElementBlock("div", {
                  key: 2,
                  class: "noData",
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                }, toDisplayString(unref(cloudNavIndex) === 1 ? _ctx.$t("earphones.noData4") : unref(cloudNavIndex) === 2 ? _ctx.$t("earphones.noData2") : _ctx.$t("earphones.noData3")), 5)) : createCommentVNode("", true)
              ])
            ], 64)) : createCommentVNode("", true),
            unref(navIndex) === 2 ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createBaseVNode("div", _hoisted_63, [
                createBaseVNode("p", {
                  class: "flex-1",
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) })
                }, toDisplayString(_ctx.$t("earphones.myCreations")), 5),
                createBaseVNode("div", {
                  class: "btns flex center align-center",
                  onClick: _cache[12] || (_cache[12] = ($event) => handleSaveCustom(1))
                }, [
                  _cache[21] || (_cache[21] = createBaseVNode("img", {
                    class: "icons",
                    src: _imports_12
                  }, null, -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("earphones.custom")), 1)
                ]),
                createBaseVNode("div", {
                  class: "btns flex center align-center",
                  style: { "min-width": "120px" },
                  onClick: handleImport
                }, [
                  _cache[22] || (_cache[22] = createBaseVNode("img", {
                    class: "icons",
                    src: _imports_13
                  }, null, -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("earphones.importLocally")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_64, [
                unref(customList)?.local?.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_65, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(customList)?.local, (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: normalizeClass(["items flex align-center", { act: item.isCheck }]),
                      onClick: ($event) => item.isCheck ? "" : handleCustomSelect(index, 0)
                    }, [
                      createBaseVNode("p", _hoisted_67, toDisplayString(item.title), 1),
                      createBaseVNode("img", {
                        class: "icons",
                        src: _imports_0$2,
                        onClick: withModifiers(($event) => handleModifyName(index), ["stop"])
                      }, null, 8, _hoisted_68),
                      createBaseVNode("img", {
                        class: "icons",
                        src: _imports_15,
                        onClick: withModifiers(($event) => handleSaveCustom(2, index), ["stop"])
                      }, null, 8, _hoisted_69),
                      createBaseVNode("img", {
                        class: "icons",
                        src: _imports_16,
                        onClick: withModifiers(($event) => handleDel(index, 0), ["stop"])
                      }, null, 8, _hoisted_70)
                    ], 10, _hoisted_66);
                  }), 128))
                ])) : (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: "noData",
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                }, toDisplayString(_ctx.$t("earphones.noData0")), 5))
              ]),
              createBaseVNode("p", {
                class: "cloudName sameZindex",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) })
              }, toDisplayString(_ctx.$t("earphones.cloudimport") + "(" + (unref(customList)?.cloud?.length ?? 0) + "/20)"), 5),
              createBaseVNode("div", _hoisted_71, [
                unref(customList)?.cloud?.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_72, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(customList)?.cloud, (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: normalizeClass(["items flex align-center", { act: item.isCheck }]),
                      onClick: ($event) => item.isCheck ? "" : handleCustomSelect(index, 1)
                    }, [
                      createBaseVNode("p", _hoisted_74, toDisplayString(item.title), 1),
                      createBaseVNode("img", {
                        class: "icons",
                        src: _imports_16,
                        onClick: withModifiers(($event) => handleDel(index, 1), ["stop"])
                      }, null, 8, _hoisted_75)
                    ], 10, _hoisted_73);
                  }), 128))
                ])) : (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: "noData",
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                }, toDisplayString(_ctx.$t("earphones.noData0")), 5))
              ])
            ], 64)) : createCommentVNode("", true)
          ]),
          withDirectives(createBaseVNode("div", _hoisted_76, [
            createBaseVNode("div", {
              class: "topBox flex align-start sameZindex",
              style: normalizeStyle(!unref(curData) ? "pointer-events: none; opacity: 0;" : "")
            }, [
              unref(curNavIndex) === 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                unref(curData)?.child?.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_77, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(curData).child, (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      class: normalizeClass(["tabitems", { act: item.isCheck }]),
                      onClick: ($event) => item.isCheck ? "" : handleTabs(index)
                    }, toDisplayString(item[curLocalName.value]), 11, _hoisted_78);
                  }), 256))
                ])) : (openBlock(), createElementBlock("p", _hoisted_79, toDisplayString(curDataName.value ?? ""), 1)),
                createBaseVNode("a", {
                  class: "btn",
                  onClick: _cache[13] || (_cache[13] = ($event) => handleSaveCustom(0))
                }, toDisplayString(_ctx.$t("earphones.saveAsCustom")), 1)
              ], 64)) : createCommentVNode("", true),
              unref(curNavIndex) === 2 || unref(curNavIndex) === 3 ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleBottom",
                  content: curDataName.value,
                  placement: "bottom-start",
                  offset: 4,
                  "show-arrow": false,
                  "show-after": 300,
                  enterable: false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("p", _hoisted_80, [
                      createTextVNode(toDisplayString(curDataName.value), 1),
                      unref(curData)?.status ? (openBlock(), createElementBlock("span", _hoisted_81, toDisplayString(_ctx.$t("earphones.shared")), 1)) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["content"]),
                unref(curNavIndex) === 2 ? (openBlock(), createElementBlock("a", {
                  key: 0,
                  class: "btn",
                  onClick: handleShare
                }, toDisplayString(_ctx.$t("earphones.cloudShare")), 1)) : createCommentVNode("", true),
                unref(curNavIndex) === 2 ? (openBlock(), createElementBlock("a", {
                  key: 1,
                  class: "btn s1",
                  onClick: handleExport
                }, toDisplayString(_ctx.$t("earphones.export")), 1)) : createCommentVNode("", true),
                unref(curNavIndex) === 3 ? (openBlock(), createElementBlock("a", {
                  key: 2,
                  class: "btn s1",
                  onClick: _cache[14] || (_cache[14] = ($event) => handleDel(null, 1))
                }, toDisplayString(_ctx.$t("earphones.del")), 1)) : createCommentVNode("", true)
              ], 64)) : createCommentVNode("", true)
            ], 4),
            createBaseVNode("div", {
              ref_key: "lineChart",
              ref: lineChart,
              class: "chartBox sameZindex"
            }, null, 512)
          ], 512), [
            [vShow, !unref(isShowPreview)]
          ]),
          unref(isShowPreview) ? (openBlock(), createElementBlock("div", _hoisted_82, [
            createBaseVNode("div", {
              class: "backBox flex align-center sameZindex",
              onClick: _cache[15] || (_cache[15] = ($event) => isRef(isShowPreview) ? isShowPreview.value = false : isShowPreview = false)
            }, [
              _cache[23] || (_cache[23] = createBaseVNode("img", {
                class: "icon",
                src: _imports_17
              }, null, -1)),
              createTextVNode(toDisplayString(_ctx.$t("earphones.previews")), 1)
            ]),
            createBaseVNode("div", _hoisted_83, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(previewList), (item, index) => {
                return openBlock(), createElementBlock("div", {
                  key: index,
                  class: normalizeClass(["nitem", { "act": unref(curPreviewIndex) === index }]),
                  onClick: ($event) => handlePreviewType(index)
                }, toDisplayString(item.class_name[curLocalName.value]), 11, _hoisted_84);
              }), 128))
            ]),
            createBaseVNode("div", {
              ref_key: "scrollRef",
              ref: scrollRef,
              class: "scrollBox flex-1 flex wrap sameZindex"
            }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(previewList)[unref(curPreviewIndex)]?.children ?? [], (citem, cindex) => {
                return openBlock(), createElementBlock("div", {
                  key: cindex,
                  class: "items"
                }, [
                  createBaseVNode("div", {
                    class: "videoBox oh",
                    onClick: ($event) => handlePreviewPlay(cindex)
                  }, [
                    createBaseVNode("img", {
                      class: "wh",
                      src: citem.image
                    }, null, 8, _hoisted_86),
                    _cache[24] || (_cache[24] = createBaseVNode("div", { class: "icon" }, [
                      createBaseVNode("img", {
                        class: "wh",
                        src: _imports_18
                      })
                    ], -1))
                  ], 8, _hoisted_85),
                  createBaseVNode("p", _hoisted_87, toDisplayString(citem.title[curLocalName.value]), 1)
                ]);
              }), 128))
            ], 512)
          ])) : createCommentVNode("", true)
        ])
      ], 2);
    };
  }
});

/* unplugin-vue-components disabled */

const Equalizer = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-93d985a0"]]);

const _imports_2$1 = ""+new URL('icon86-Nnopf5Qn.png', import.meta.url).href+"";

const _imports_3$1 = ""+new URL('icon87-DAUCsHxW.png', import.meta.url).href+"";

const _imports_5$1 = ""+new URL('icon88-Dv1THh1n.png', import.meta.url).href+"";

const _imports_5 = ""+new URL('icon85-CJ2y5z4G.png', import.meta.url).href+"";

const _imports_6$1 = ""+new URL('icon84-DerLqrDl.png', import.meta.url).href+"";

const _hoisted_1$5 = { class: "setContainer" };
const _hoisted_2$5 = { class: "title sameZindex" };
const _hoisted_3$4 = { class: "topBox sameZindex" };
const _hoisted_4$4 = { class: "label" };
const _hoisted_5$4 = { class: "radioItem flex align-center" };
const _hoisted_6$4 = {
  key: 0,
  class: "icons",
  src: _imports_0$3
};
const _hoisted_7$3 = { class: "radioItem flex align-center" };
const _hoisted_8$3 = {
  key: 0,
  class: "icons",
  src: _imports_0$3
};
const _hoisted_9$3 = { class: "bottomBox sameZindex flex" };
const _hoisted_10$3 = { class: "testBox same flex column flex-1" };
const _hoisted_11$3 = { class: "name sameZindex" };
const _hoisted_12$3 = { class: "outerCircle flex center align-center" };
const _hoisted_13$3 = ["onClick"];
const _hoisted_14$3 = { class: "innerCircle flex center align-center" };
const _hoisted_15$3 = { class: "name" };
const _hoisted_16$3 = { class: "list" };
const _hoisted_17$3 = ["onClick"];
const _hoisted_18$1 = { class: "txt" };
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "virtualSurroundOne",
  setup(__props) {
    const { ipcRenderer } = window, hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { deviceBasicData, themeInfo, showLoading, loadingType } = storeToRefs(indexInfoStore);
    const roomlist = computed(() => {
      let arr = [];
      if (["vgn-zhouWireless"].includes(deviceBasicData.value?.title)) {
        arr = [
          {
            name: "earphones.small",
            value: 2
          },
          {
            name: "earphones.medium",
            value: 1
          },
          {
            name: "earphones.large",
            value: 0
          }
        ];
      }
      return arr;
    });
    let isPlay = ref(false), isStopped = ref(false), isPlaySingle = ref(false), audioMapUrl = ref([]);
    const music = [
      "/resources/sound/4_LB.wav",
      "/resources/sound/6_LS.wav",
      "/resources/sound/0_L.wav",
      "/resources/sound/2_C.wav",
      "/resources/sound/1_R.wav",
      "/resources/sound/7_RS.wav",
      "/resources/sound/5_RB.wav",
      "/resources/sound/3_W.wav"
    ];
    const isOpenVirtualSurround = computed({
      get() {
        return deviceInfo.value?.xearSurroundEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSurroundEnabled = val;
        }
      }
    });
    const mode = computed({
      get() {
        return deviceInfo.value?.xearSurroundMode ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSurroundMode = val;
        }
      }
    });
    const roomVal = computed({
      get() {
        return deviceInfo.value?.xearSurroundSize ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.xearSurroundSize = val;
        }
      }
    });
    const horns = computed({
      get() {
        return deviceInfo.value?.speakerPositions ?? [
          // 左侧顺时针按顺序开始
          {
            value: 16,
            status: 0
            // 状态 0：未测试  1：已测试  2： 测试中
          },
          {
            value: 512,
            status: 0
          },
          {
            value: 1,
            status: 0
          },
          {
            value: 4,
            status: 0
          },
          {
            value: 2,
            status: 0
          },
          {
            value: 1024,
            status: 0
          },
          {
            value: 32,
            status: 0
          },
          {
            value: 8,
            status: 0
          }
        ];
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.speakerPositions = val;
        }
      }
    });
    const propSetters = {
      isOpenVirtualSurround: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "Enable_CONLAB_HPSPK_LFX",
            name: "xearSurroundEnabled",
            value: val
          };
          await serve.value.setProperties(param);
          await serve.value.setSurround(val);
        });
      },
      mode: async (val) => {
        if (val === mode.value) {
          return false;
        }
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "CONLAB_HPSPK_MODE",
            name: "xearSurroundMode",
            value: val
          };
          await serve.value.setProperties(param);
        });
      },
      roomVal: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "CONLAB_HPSPK_ROOMSIZE",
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
    const initArr = async () => {
      let arr = lodashExports.cloneDeep(deviceInfo.value.speakerPositions);
      arr.forEach((item) => {
        item.status = 0;
      });
      await serve.value.setDataUpdata({ name: "speakerPositions", value: arr });
    };
    async function handleHorn(val, index) {
      if (isPlaySingle.value) {
        return false;
      }
      isPlaySingle.value = true;
      const obj = {
        url: audioMapUrl.value[index],
        value: val,
        index
      };
      let list = lodashExports.cloneDeep(deviceInfo.value.speakerPositions);
      list[index].status = 2;
      await serve.value.setDataUpdata({ name: "speakerPositions", value: list });
      const result = await serve.value.setHornTest(obj);
      if (result) {
        await delay(500);
        let arr = lodashExports.cloneDeep(deviceInfo.value.speakerPositions);
        arr[index].status = 0;
        await serve.value.setDataUpdata({ name: "speakerPositions", value: arr });
      } else {
        await delay(500);
        let arr = lodashExports.cloneDeep(deviceInfo.value.speakerPositions);
        arr[index].status = 0;
        await serve.value.setDataUpdata({ name: "speakerPositions", value: arr });
      }
      isPlaySingle.value = false;
    }
    async function handleTest() {
      isStopped.value = false;
      if (isPlay.value) {
        isStopped.value = true;
        isPlay.value = false;
        await initArr();
        return false;
      }
      await initArr();
      isPlay.value = true;
      const arr = lodashExports.cloneDeep(horns.value);
      for (const [index, item] of arr.entries()) {
        if (isStopped.value) {
          break;
        }
        const obj = {
          url: audioMapUrl.value[index],
          value: item.value,
          index,
          noErr: true
        };
        let curArr = lodashExports.cloneDeep(deviceInfo.value.speakerPositions);
        curArr[index].status = 2;
        await serve.value.setDataUpdata({ name: "speakerPositions", value: curArr });
        const result = await serve.value.setHornTest(obj);
        if (result) {
          await delay(500);
          let arr2 = lodashExports.cloneDeep(deviceInfo.value.speakerPositions);
          arr2[index].status = 1;
          await serve.value.setDataUpdata({ name: "speakerPositions", value: arr2 });
        }
      }
      await initArr();
      isPlay.value = false;
    }
    onMounted(async () => {
      let arr = [];
      for (const item of music) {
        const url = await ipcRenderer.invoke("getFileUrl", item);
        arr.push(url);
      }
      audioMapUrl.value = lodashExports.cloneDeep(arr);
    });
    onUnmounted(() => {
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createBaseVNode("div", _hoisted_2$5, toDisplayString(_ctx.$t("earphones.xearVirtualSurround")), 1),
        createBaseVNode("div", _hoisted_3$4, [
          createBaseVNode("div", {
            class: "switchBox flex align-center",
            style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) })
          }, [
            createTextVNode(toDisplayString(_ctx.$t("earphones.virtualSurroundSwitch")) + " ", 1),
            createVNode(_component_el_switch, {
              class: "switchs",
              modelValue: isOpenVirtualSurround.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isOpenVirtualSurround.value = $event),
              style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
              onChange: _cache[1] || (_cache[1] = ($event) => handleChange($event, "isOpenVirtualSurround"))
            }, null, 8, ["modelValue"])
          ], 4),
          createBaseVNode("p", {
            class: "desc",
            style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
          }, toDisplayString(_ctx.$t("earphones.virtualSurroundSwitchTip")), 5)
        ]),
        createBaseVNode("div", {
          class: normalizeClass(["radioBox sameZindex flex align-center", { "disabled": !isOpenVirtualSurround.value }])
        }, [
          createBaseVNode("span", _hoisted_4$4, toDisplayString(_ctx.$t("earphones.modeSelection")), 1),
          createBaseVNode("div", _hoisted_5$4, [
            mode.value === 0 ? (openBlock(), createElementBlock("img", _hoisted_6$4)) : (openBlock(), createElementBlock("img", {
              key: 1,
              class: "icons",
              src: _imports_1$2,
              onClick: _cache[2] || (_cache[2] = ($event) => handleChange(0, "mode"))
            })),
            createBaseVNode("span", null, toDisplayString(_ctx.$t("earphones.musicGameMode")), 1)
          ]),
          createBaseVNode("div", _hoisted_7$3, [
            mode.value === 1 ? (openBlock(), createElementBlock("img", _hoisted_8$3)) : (openBlock(), createElementBlock("img", {
              key: 1,
              class: "icons",
              src: _imports_1$2,
              onClick: _cache[3] || (_cache[3] = ($event) => handleChange(1, "mode"))
            })),
            createBaseVNode("span", null, toDisplayString(_ctx.$t("earphones.movieMode")), 1)
          ])
        ], 2),
        createBaseVNode("div", _hoisted_9$3, [
          createBaseVNode("div", _hoisted_10$3, [
            createBaseVNode("p", _hoisted_11$3, toDisplayString(_ctx.$t("earphones.speakerTest")), 1),
            createBaseVNode("div", {
              class: normalizeClass(["testContent sameZindex flex-1 flex", { "disabled": unref(isPlay) }])
            }, [
              createBaseVNode("div", _hoisted_12$3, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(horns.value, (item, index) => {
                  return openBlock(), createElementBlock("div", {
                    class: normalizeClass(["hornItem flex center align-center", { "act": item.status === 1, "testing": item.status === 2 }]),
                    onClick: withModifiers(($event) => handleHorn(item.value, index), ["stop"])
                  }, [..._cache[5] || (_cache[5] = [
                    createBaseVNode("img", {
                      class: "icon sameZindex",
                      src: _imports_2$1
                    }, null, -1)
                  ])], 10, _hoisted_13$3);
                }), 256)),
                createBaseVNode("div", _hoisted_14$3, [
                  createBaseVNode("div", {
                    class: normalizeClass(["littleHorn flex center align-center", { "act": horns.value?.[horns.value?.length - 1]?.status === 1, "testing": horns.value?.[horns.value?.length - 1]?.status === 2 }]),
                    onClick: _cache[4] || (_cache[4] = withModifiers(($event) => handleHorn(horns.value?.[horns.value?.length - 1]?.value, 7), ["stop"]))
                  }, [..._cache[6] || (_cache[6] = [
                    createBaseVNode("img", {
                      class: "icon sameZindex",
                      src: _imports_3$1
                    }, null, -1)
                  ])], 2),
                  _cache[7] || (_cache[7] = createBaseVNode("img", {
                    class: "img sameZindex",
                    src: _imports_5$1
                  }, null, -1))
                ])
              ])
            ], 2),
            createBaseVNode("a", {
              class: normalizeClass(["btns sameZindex", { "act": unref(isPlay) }]),
              onClick: handleTest
            }, toDisplayString(unref(isPlay) ? _ctx.$t("earphones.endTest") : _ctx.$t("earphones.startTest")), 3)
          ]),
          createBaseVNode("div", {
            class: normalizeClass(["roomBox same", { "disabled": !isOpenVirtualSurround.value }])
          }, [
            createBaseVNode("p", _hoisted_15$3, toDisplayString(_ctx.$t("earphones.roomSize")), 1),
            createBaseVNode("div", _hoisted_16$3, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(roomlist.value, (item, index) => {
                return openBlock(), createElementBlock("div", {
                  key: index,
                  class: normalizeClass(["item flex center align-center", { "act": roomVal.value === item.value }]),
                  onClick: ($event) => handleChange(item.value, "roomVal")
                }, [
                  createBaseVNode("span", _hoisted_18$1, toDisplayString(_ctx.$t(item.name)), 1),
                  _cache[8] || (_cache[8] = createBaseVNode("img", {
                    class: "imgs",
                    src: _imports_5
                  }, null, -1)),
                  _cache[9] || (_cache[9] = createBaseVNode("img", {
                    class: "icons",
                    src: _imports_6$1
                  }, null, -1))
                ], 10, _hoisted_17$3);
              }), 128))
            ])
          ], 2)
        ])
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const VirtualSurroundOne = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-6bf1c413"]]);

const _imports_0 = ""+new URL('icon97-CyDbkyuZ.png', import.meta.url).href+"";

const _imports_1 = ""+new URL('icon98-BbtIXckv.png', import.meta.url).href+"";

const _imports_2 = ""+new URL('icon99-Dgcpssvz.png', import.meta.url).href+"";

const _imports_3 = ""+new URL('icon100-ns5Qy0WQ.png', import.meta.url).href+"";

const _imports_4 = ""+new URL('icon101-ChMVpkYI.png', import.meta.url).href+"";

const _imports_6 = ""+new URL('icon102-Bqlpnvwz.png', import.meta.url).href+"";

const _imports_7 = ""+new URL('icon93-rZEbT_em.png', import.meta.url).href+"";

const _imports_8 = ""+new URL('icon95-DAWnJ5eQ.png', import.meta.url).href+"";

const _imports_9 = ""+new URL('icon96-CkMx9H_2.png', import.meta.url).href+"";

const _imports_10 = ""+new URL('icon94-BhnOE1i-.png', import.meta.url).href+"";

const _hoisted_1$4 = { class: "setContainer flex column" };
const _hoisted_2$4 = { class: "title sameZindex" };
const _hoisted_3$3 = { class: "topBox sameZindex" };
const _hoisted_4$3 = { class: "switchBox flex align-center" };
const _hoisted_5$3 = { class: "positionBox flex-1 same" };
const _hoisted_6$3 = { class: "name sameZindex" };
const _hoisted_7$2 = { class: "contnts sameZindex flex flex-1" };
const _hoisted_8$2 = { class: "btnList" };
const _hoisted_9$2 = { class: "horns flex-1 flex center" };
const _hoisted_10$2 = ["onMousedown"];
const _hoisted_11$2 = { class: "adjustBox same" };
const _hoisted_12$2 = { class: "adjustBtn sameZindex flex align-center" };
const _hoisted_13$2 = { class: "name flex-1" };
const _hoisted_14$2 = {
  class: "icon",
  src: _imports_8
};
const _hoisted_15$2 = {
  class: "icon",
  src: _imports_9
};
const _hoisted_16$2 = { class: "list sameZindex" };
const _hoisted_17$2 = { class: "label w30" };
const _hoisted_18 = { class: "label w30" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "virtualSurroundTwo",
  setup(__props) {
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo } = storeToRefs(indexInfoStore);
    const circleRef = ref(null), CIRCLE_RADIUS = 140, CIRCLE_RADIUS_1 = 24, CIRCLE_RADIUS_2 = 17, MIN_DISTANCE = 78, dbMappingTable = [
      { values: [50], db: -13 },
      { values: [47, 48, 49], db: -12 },
      { values: [44, 45, 46], db: -11 },
      { values: [42, 43], db: -10 },
      { values: [40, 41], db: -9 },
      { values: [37, 38, 39], db: -8 },
      { values: [35, 36], db: -7 },
      { values: [33, 34], db: -6 },
      { values: [31, 32], db: -5 },
      { values: [30], db: -4 },
      { values: [28, 29], db: -3 },
      { values: [26, 27], db: -2 },
      { values: [25], db: -1 },
      { values: [24], db: 0 },
      { values: [22, 23], db: 1 },
      { values: [21], db: 2 },
      { values: [20], db: 3 },
      { values: [19], db: 4 }
    ], dbToValuesMap = /* @__PURE__ */ new Map(), valueToDbMap = /* @__PURE__ */ new Map();
    dbMappingTable.forEach((item) => {
      item.values.forEach((value) => {
        valueToDbMap.set(value, item.db);
      });
      dbToValuesMap.set(item.db, item.values);
    });
    let curType = ref(null), copyHorns = ref([]), isDragging = ref(false), curIndex = ref(null), curMove = ref({ x: 0, y: 0 }), timer = ref(null), initialAngle = ref(0), lastRequestTime = ref(0);
    const isOpen = computed({
      get() {
        return deviceInfo.value?.vsshiftEnabled || false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.vsshiftEnabled = val;
        }
      }
    });
    const horns = computed({
      get() {
        let arr = deviceInfo.value?.vsshift || [];
        if (arr.length > 0) {
          let narr = [
            {
              name: "L",
              value: 3
            },
            {
              name: "R",
              value: 6
            },
            {
              name: "Ls",
              value: 2
            },
            {
              name: "Rs",
              value: 7
            },
            {
              name: "Lb",
              value: 1
            },
            {
              name: "Rb",
              value: 8
            },
            {
              name: "C",
              value: 4
            },
            {
              name: "W",
              value: 5
            }
          ];
          const newArr = narr.map((item, index) => {
            const findObj = arr.find((citem) => citem.value === item.value);
            const posObj = posXY((findObj?.angle + 360) % 360, index === narr.length - 1 ? CIRCLE_RADIUS_2 : CIRCLE_RADIUS_1, findObj?.dist);
            const obj = {
              id: findObj?.value,
              name: item.name,
              db: findObj?.db,
              dist: findObj?.dist,
              angle: findObj?.angle,
              left: posObj.x,
              top: posObj.y
            };
            return obj;
          });
          arr = lodashExports.cloneDeep(newArr);
        }
        return arr;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.vsshift = val;
        }
      }
    });
    const propSetters = {
      isOpen: async (val) => {
        await withLoading(async () => {
          const param = {
            type: 1,
            method: "Enable_SS_LFX",
            name: "vsshiftEnabled",
            value: val
          };
          await serve.value.setProperties(param);
          if (timer.value) {
            await handleStopTime();
          }
        });
      }
    };
    const posXY = (angle, radius, dist) => {
      const effectiveRadius = CIRCLE_RADIUS - Math.abs(dist - 50) * 2;
      return {
        x: (effectiveRadius * Math.cos((angle + 90) * Math.PI / 180) + (CIRCLE_RADIUS - radius)).toFixed(2),
        y: (effectiveRadius * Math.sin((angle + 90) * Math.PI / 180) + (CIRCLE_RADIUS - radius)).toFixed(2)
      };
    };
    const hornRotation = (angle) => {
      return angle ? angle + 180 : 0;
    };
    const calculationArr = () => {
      const arr = Array.from({ length: 8 }, (_, index) => index + 1);
      const newArr = arr.map((item) => {
        const findObj = horns.value.find((citem) => citem.id === item);
        const obj = {
          value: findObj.id,
          angle: findObj.angle,
          dist: findObj.dist,
          db: findObj.db
        };
        return obj;
      });
      return newArr;
    };
    watch(() => isOpen.value, (newVal) => {
      curType.value = newVal ? 4 : 0;
    }, { immediate: true });
    function handleChange(val, type) {
      if (propSetters[type]) {
        propSetters[type](val);
      }
    }
    async function handleStopTime() {
      clearInterval(timer.value);
      const newArr = calculationArr();
      await serve.value.setSpeakerDisplacement(newArr);
      timer.value = null;
      lastRequestTime.value = 0;
    }
    async function handleClickBtn(type) {
      if (type === curType.value) {
        return false;
      }
      if (timer.value) {
        await handleStopTime();
      }
      if (type === 5) {
        curType.value = type;
        await serve.value.setResetSDDefault();
        await delay(200);
        curType.value = 4;
        return false;
      }
      if (type === 1) {
        await delay(200);
        timer.value = setInterval(async () => {
          const arr = Array.from({ length: 8 }, (_, index) => index + 1);
          const newArr = arr.map((item) => {
            const findObj = horns.value.find((citem) => citem.id === item);
            const obj = {
              value: findObj.id,
              angle: (findObj.angle + 2 + 360) % 360,
              dist: findObj.dist,
              db: findObj.db
            };
            return obj;
          });
          horns.value = newArr;
          const currentTime = Date.now();
          if (currentTime - lastRequestTime.value >= 1e3) {
            await serve.value.setSpeakerDisplacement(newArr);
            lastRequestTime.value = currentTime;
          }
        }, 200);
      } else if (type === 2) {
        await delay(200);
        timer.value = setInterval(async () => {
          const arr = Array.from({ length: 8 }, (_, index) => index + 1);
          const newArr = arr.map((item) => {
            const findObj = horns.value.find((citem) => citem.id === item);
            const obj = {
              value: findObj.id,
              angle: (findObj.angle - 2 + 360) % 360,
              dist: findObj.dist,
              db: findObj.db
            };
            return obj;
          });
          horns.value = newArr;
          const currentTime = Date.now();
          if (currentTime - lastRequestTime.value >= 1e3) {
            await serve.value.setSpeakerDisplacement(newArr);
            lastRequestTime.value = currentTime;
          }
        }, 200);
      }
      curType.value = type;
    }
    function handleMouseDownDirection(event) {
      event.stopPropagation();
      const clientX = event.clientX, clientY = event.clientY;
      const circleRect = circleRef.value?.getBoundingClientRect();
      const centerX = circleRect.left + circleRect.width / 2;
      const centerY = circleRect.top + circleRect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const radians = Math.atan2(dy, dx);
      initialAngle.value = (radians * (180 / Math.PI) - 90 + 360) % 360;
      copyHorns.value = lodashExports.cloneDeep(horns.value);
      isDragging.value = true;
    }
    function handleMouseDown(event, index) {
      event.stopPropagation();
      curIndex.value = index;
      curMove.value = {
        x: horns.value[index].left,
        y: horns.value[index].top
      };
      isDragging.value = true;
    }
    function handleMouseMove(event) {
      if (curType.value !== 3 && curType.value !== 4) {
        return false;
      }
      if (!isDragging.value || !circleRef.value || curType.value === 4 && curIndex.value === null) {
        return false;
      }
      const clientX = event.clientX, clientY = event.clientY;
      const circleRect = circleRef.value?.getBoundingClientRect();
      const centerX = circleRect.left + circleRect.width / 2;
      const centerY = circleRect.top + circleRect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const radians = Math.atan2(dy, dx);
      const dist = Math.sqrt(dx * dx + dy * dy);
      const newAngle = (radians * (180 / Math.PI) - 90 + 360) % 360;
      if (curType.value === 3) {
        const da = newAngle - initialAngle.value;
        const arr = Array.from({ length: 8 }, (_, index) => index + 1);
        const newArr = arr.map((item) => {
          const findObj = copyHorns.value.find((citem) => citem.id === item);
          const obj = {
            value: findObj.id,
            angle: Math.round((findObj.angle + da + 360) % 360),
            dist: findObj.dist,
            db: findObj.db
          };
          return obj;
        });
        horns.value = lodashExports.cloneDeep(newArr);
      } else {
        const r = curIndex.value === horns.value.length - 1 ? CIRCLE_RADIUS_2 : CIRCLE_RADIUS_1;
        const limitedDist = dist >= CIRCLE_RADIUS ? CIRCLE_RADIUS : dist <= MIN_DISTANCE ? MIN_DISTANCE : dist;
        let rdist = Math.floor((CIRCLE_RADIUS - limitedDist) / 2);
        rdist = Math.abs(rdist - 31) + 19;
        let arr = calculationArr();
        arr.forEach((item) => {
          if (item.value === horns.value[curIndex.value].id) {
            item.angle = (Math.round(newAngle) + 360) % 360;
            item.dist = rdist;
            item.db = getDbFromValue(rdist);
          }
        });
        const findObj = arr.find((item) => item.value === horns.value[curIndex.value].id);
        const posObj = posXY((findObj.angle + 360) % 360, r, findObj.dist);
        curMove.value.x = Number(posObj.x);
        curMove.value.y = Number(posObj.y);
        horns.value = lodashExports.cloneDeep(arr);
      }
    }
    async function handleMouseUp() {
      if (isDragging.value) {
        if (curType.value === 3) {
          const newArr = calculationArr();
          await serve.value.setSpeakerDisplacement(newArr);
        } else if (curType.value === 4) {
          const newArr = calculationArr();
          await serve.value.setSpeakerDisplacement(newArr);
        }
      }
      isDragging.value = false;
      curIndex.value = null;
      copyHorns.value = [];
      curMove.value = { x: 0, y: 0 };
      initialAngle.value = 0;
    }
    function getDbFromValue(val) {
      if (valueToDbMap.has(val)) {
        return valueToDbMap.get(val);
      }
      if (val > 50) return -13;
      if (val < 19) return 4;
      return -4;
    }
    async function handleAddSubtract(type) {
      const arrlen = Array.from({ length: 8 }, (_, index) => index + 1);
      let arr = lodashExports.cloneDeep(horns.value), newArr = [];
      if (type === "add") {
        if (arr.filter((item) => item.db >= 4).length >= 8) {
          return false;
        }
        newArr = arr.map((item) => {
          item.db = item.db + 1 >= 4 ? 4 : item.db + 1;
          const dv = dbToValuesMap.get(item.db);
          item.dist = dv?.[0] ?? 30;
          return item;
        });
      } else {
        if (arr.filter((item) => item.db <= -13).length >= 8) {
          return false;
        }
        newArr = arr.map((item) => {
          item.db = item.db - 1 <= -13 ? -13 : item.db - 1;
          const dv = dbToValuesMap.get(item.db);
          item.dist = dv?.[0] ?? 30;
          return item;
        });
      }
      const list = arrlen.map((item) => {
        const findObj = newArr.find((citem) => citem.id === item);
        const obj = {
          value: findObj.id,
          angle: findObj.angle,
          dist: findObj.dist,
          db: findObj.db
        };
        return obj;
      });
      await serve.value.setSpeakerDisplacement(list);
    }
    onMounted(() => {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("mouseleave", handleMouseUp);
    });
    onUnmounted(() => {
      if (timer.value) {
        handleStopTime();
      }
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseUp);
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      const _component_el_tooltip = ElTooltip;
      const _component_el_slider = ElSlider;
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        createBaseVNode("div", _hoisted_2$4, toDisplayString(_ctx.$t("earphones.virtualSpeakerDisplacementDevice")), 1),
        createBaseVNode("div", _hoisted_3$3, [
          createBaseVNode("div", _hoisted_4$3, [
            createTextVNode(toDisplayString(_ctx.$t("earphones.virtualSpeakerDisplacementSwitch")) + " ", 1),
            createVNode(_component_el_switch, {
              class: "switchs",
              modelValue: isOpen.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isOpen.value = $event),
              style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
              onChange: _cache[1] || (_cache[1] = ($event) => handleChange($event, "isOpen"))
            }, null, 8, ["modelValue"])
          ]),
          createBaseVNode("p", {
            class: "desc",
            style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
          }, toDisplayString(_ctx.$t("earphones.virtualSpeakerDisplacementSwitchTip")), 5)
        ]),
        createBaseVNode("div", {
          class: normalizeClass(["bottomBox sameZindex flex-1 flex", { "disabled": !isOpen.value }])
        }, [
          createBaseVNode("div", _hoisted_5$3, [
            createBaseVNode("p", _hoisted_6$3, toDisplayString(_ctx.$t("earphones.position")), 1),
            createBaseVNode("div", _hoisted_7$2, [
              createBaseVNode("div", _hoisted_8$2, [
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.clockwiseRotation"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 1 }]),
                      onClick: _cache[2] || (_cache[2] = ($event) => handleClickBtn(1))
                    }, [..._cache[9] || (_cache[9] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_0
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.counterclockwiseRotation"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 2 }]),
                      onClick: _cache[3] || (_cache[3] = ($event) => handleClickBtn(2))
                    }, [..._cache[10] || (_cache[10] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_1
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.manualRotation"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 3 }]),
                      onClick: _cache[4] || (_cache[4] = ($event) => handleClickBtn(3))
                    }, [..._cache[11] || (_cache[11] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_2
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.manualPan"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 4 }]),
                      onClick: _cache[5] || (_cache[5] = ($event) => handleClickBtn(4))
                    }, [..._cache[12] || (_cache[12] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_3
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.reset"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: "btn flex center align-center",
                      onClick: _cache[6] || (_cache[6] = ($event) => handleClickBtn(5))
                    }, [..._cache[13] || (_cache[13] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_4
                        })
                      ], -1)
                    ])])
                  ]),
                  _: 1
                }, 8, ["content"])
              ]),
              createBaseVNode("div", _hoisted_9$2, [
                createBaseVNode("div", {
                  class: "outerCircle flex center align-center",
                  style: normalizeStyle({ pointerEvents: unref(curType) === 3 || unref(curType) === 4 ? "auto" : "none" })
                }, [
                  _cache[15] || (_cache[15] = createBaseVNode("div", { class: "innerCircle flex center align-center" }, [
                    createBaseVNode("img", {
                      class: "img sameZindex",
                      src: _imports_5$1
                    })
                  ], -1)),
                  createBaseVNode("div", {
                    ref_key: "circleRef",
                    ref: circleRef,
                    class: "hornlist wh"
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(horns.value, (item, index) => {
                      return openBlock(), createElementBlock("div", {
                        class: normalizeClass(["littleHorn", { "small": index === horns.value.length - 1 }]),
                        style: normalizeStyle({ left: unref(curIndex) === index ? `${Math.floor(unref(curMove).x ?? 0)}px` : `${Math.floor(item.left ?? 0)}px`, top: unref(curIndex) === index ? `${Math.floor(unref(curMove).y ?? 0)}px` : `${Math.floor(item.top ?? 0)}px`, transform: `rotate(${hornRotation(item.angle ?? 0)}deg)`, zIndex: unref(curIndex) === index ? "2" : "1" }),
                        onMousedown: ($event) => unref(curType) === 3 ? handleMouseDownDirection($event) : handleMouseDown($event, index)
                      }, [
                        _cache[14] || (_cache[14] = createBaseVNode("img", {
                          class: "icons",
                          src: _imports_6
                        }, null, -1)),
                        createBaseVNode("p", null, toDisplayString(item.name), 1)
                      ], 46, _hoisted_10$2);
                    }), 256))
                  ], 512)
                ], 4)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_11$2, [
            createBaseVNode("div", _hoisted_12$2, [
              createBaseVNode("p", _hoisted_13$2, toDisplayString(_ctx.$t("earphones.adjust")), 1),
              createBaseVNode("div", {
                class: "icon arrow oh",
                onClick: _cache[7] || (_cache[7] = ($event) => handleAddSubtract("sub"))
              }, [..._cache[16] || (_cache[16] = [
                createBaseVNode("img", {
                  class: "wh",
                  src: _imports_7
                }, null, -1)
              ])]),
              withDirectives(createBaseVNode("img", _hoisted_14$2, null, 512), [
                [vShow, !isOpen.value]
              ]),
              withDirectives(createBaseVNode("img", _hoisted_15$2, null, 512), [
                [vShow, isOpen.value]
              ]),
              createBaseVNode("div", {
                class: "icon arrow oh",
                onClick: _cache[8] || (_cache[8] = ($event) => handleAddSubtract("add"))
              }, [..._cache[17] || (_cache[17] = [
                createBaseVNode("img", {
                  class: "wh",
                  src: _imports_10
                }, null, -1)
              ])])
            ]),
            createBaseVNode("div", _hoisted_16$2, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(horns.value, (item, index) => {
                return openBlock(), createElementBlock("div", {
                  class: "item flex align-center",
                  key: index
                }, [
                  createBaseVNode("span", _hoisted_17$2, toDisplayString(item.name), 1),
                  createVNode(_component_el_slider, {
                    class: "slider flex-1",
                    "show-tooltip": false,
                    modelValue: item.db,
                    "onUpdate:modelValue": ($event) => item.db = $event,
                    min: -13,
                    max: 4,
                    step: 1
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createBaseVNode("span", _hoisted_18, toDisplayString(item.db), 1),
                  _cache[18] || (_cache[18] = createBaseVNode("span", { class: "label" }, "dB", -1))
                ]);
              }), 128))
            ])
          ])
        ], 2)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const VirtualSurroundTwo = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-324462e8"]]);

const _hoisted_1$3 = { class: "setContainer flex column" };
const _hoisted_2$3 = { class: "title sameZindex" };
const _hoisted_3$2 = { class: "topBox sameZindex" };
const _hoisted_4$2 = { class: "switchBox flex align-center" };
const _hoisted_5$2 = { class: "positionBox flex-1 same" };
const _hoisted_6$2 = { class: "name sameZindex" };
const _hoisted_7$1 = { class: "contnts sameZindex flex flex-1" };
const _hoisted_8$1 = { class: "btnList" };
const _hoisted_9$1 = { class: "horns flex-1 flex center" };
const _hoisted_10$1 = { class: "adjustBox same" };
const _hoisted_11$1 = { class: "adjustBtn sameZindex flex align-center" };
const _hoisted_12$1 = { class: "name flex-1" };
const _hoisted_13$1 = {
  class: "icon",
  src: _imports_8
};
const _hoisted_14$1 = {
  class: "icon",
  src: _imports_9
};
const _hoisted_15$1 = { class: "list sameZindex" };
const _hoisted_16$1 = { class: "label w30" };
const _hoisted_17$1 = { class: "label w30" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "soundLocalization",
  setup(__props) {
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, showLoading, loadingType } = storeToRefs(indexInfoStore);
    const circleRef = ref(null), CIRCLE_RADIUS = 140, CIRCLE_RADIUS_1 = 24;
    const posXY = (angle) => {
      return {
        left: (CIRCLE_RADIUS * Math.cos((angle + 90) * Math.PI / 180) + (CIRCLE_RADIUS - CIRCLE_RADIUS_1)).toFixed(2),
        top: (CIRCLE_RADIUS * Math.sin((angle + 90) * Math.PI / 180) + (CIRCLE_RADIUS - CIRCLE_RADIUS_1)).toFixed(2)
      };
    };
    const hornslist = [
      {
        id: 1,
        name: "L",
        angle: 110,
        ...posXY(110)
      },
      {
        id: 2,
        name: "R",
        angle: -110,
        ...posXY(-110)
      },
      {
        id: 3,
        name: "Ls",
        angle: 70,
        ...posXY(70)
      },
      {
        id: 4,
        name: "Rs",
        angle: -70,
        ...posXY(-70)
      },
      {
        id: 5,
        name: "Lb",
        angle: 20,
        ...posXY(20)
      },
      {
        id: 6,
        name: "Rb",
        angle: -20,
        ...posXY(-20)
      },
      {
        id: 7,
        name: "C",
        angle: 160,
        ...posXY(160)
      },
      {
        id: 8,
        name: "W",
        angle: -160,
        ...posXY(-160)
      }
    ];
    let curType = ref(null), timer = ref(null), currentAngle = ref(0);
    const isOpen = computed({
      get() {
        return deviceInfo.value?.vsshiftEnabled ?? false;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.vsshiftEnabled = val;
        }
      }
    });
    const hornsArr = computed({
      get() {
        return deviceInfo.value?.vsshift || [0, 0, 0, 0, 0, 0, 0, 0];
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.vsshift = val;
        }
      }
    });
    const horns = computed({
      get() {
        let arr = deviceInfo.value?.vsshift || [0, 0, 0, 0, 0, 0, 0, 0];
        const newArr = lodashExports.cloneDeep(hornslist).map((item, index) => {
          item.value = arr[index];
          return item;
        });
        arr = lodashExports.cloneDeep(newArr);
        return arr;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.vsshift = val;
        }
      }
    });
    async function handleSwitch(val) {
      await withLoading(async () => {
        const param = {
          type: 1,
          method: "fieldOn_Off",
          name: "vsshiftEnabled",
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
        if (deviceInfo.value.spaceEffectEnabled) {
          const params = {
            type: 1,
            method: "effect3DOn_Off",
            name: "spaceEffectEnabled",
            value: false
          };
          await serve.value.setProperties(params);
        }
      }
      if (timer.value) {
        await handleStopTime();
        currentAngle.value = 0;
      }
    }
    async function handleStopTime() {
      clearInterval(timer.value);
      timer.value = null;
    }
    async function handleClickBtn(type) {
      if (type === curType.value) {
        return false;
      }
      if (timer.value) {
        await handleStopTime();
      }
      curType.value = type;
      await withLoading(async () => {
        const param = {
          type: 1,
          method: "fieldfunction_type",
          name: "",
          value: type === 5 ? 4 : type
        };
        await serve.value.setProperties(param);
      });
      if (type === 5) {
        await serve.value.setSoundLocalizationDefault();
        currentAngle.value = 0;
      }
      if (type === 1) {
        timer.value = setInterval(async () => {
          currentAngle.value += 2;
        }, 200);
      } else if (type === 2) {
        timer.value = setInterval(async () => {
          currentAngle.value -= 2;
        }, 200);
      } else if (type === 4) {
        currentAngle.value = 0;
      }
    }
    async function handleChange(val, index) {
      let arr = lodashExports.cloneDeep(horns.value).map((item) => item.value);
      await serve.value.setSoundLocalization(arr);
    }
    async function handleAddSubtract(type) {
      let arr = lodashExports.cloneDeep(horns.value), newArr = [];
      if (type === "add") {
        if (arr.filter((item) => item.value >= 4).length >= 8) {
          return false;
        }
        newArr = arr.map((item) => {
          item.value = item.value + 1 >= 4 ? 4 : item.value + 1;
          return item;
        });
      } else {
        if (arr.filter((item) => item.value <= -13).length >= 8) {
          return false;
        }
        newArr = arr.map((item) => {
          item.value = item.value - 1 <= -13 ? -13 : item.value - 1;
          return item;
        });
      }
      const list = newArr.map((item) => item.value);
      await serve.value.setSoundLocalization(list);
    }
    onMounted(() => {
    });
    onUnmounted(() => {
      if (timer.value) {
        handleStopTime();
      }
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      const _component_el_tooltip = ElTooltip;
      const _component_el_slider = ElSlider;
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("div", _hoisted_2$3, toDisplayString(_ctx.$t("earphones.soundPos")), 1),
        createBaseVNode("div", _hoisted_3$2, [
          createBaseVNode("div", _hoisted_4$2, [
            createTextVNode(toDisplayString(_ctx.$t("earphones.soundFieldPositioningSwitch")) + " ", 1),
            createVNode(_component_el_switch, {
              class: "switchs",
              modelValue: isOpen.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isOpen.value = $event),
              style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
              onChange: _cache[1] || (_cache[1] = ($event) => handleSwitch($event))
            }, null, 8, ["modelValue"])
          ])
        ]),
        createBaseVNode("div", {
          class: normalizeClass(["bottomBox sameZindex flex-1 flex", { "disabled": !isOpen.value }])
        }, [
          createBaseVNode("div", _hoisted_5$2, [
            createBaseVNode("p", _hoisted_6$2, toDisplayString(_ctx.$t("earphones.position")), 1),
            createBaseVNode("div", _hoisted_7$1, [
              createBaseVNode("div", _hoisted_8$1, [
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.clockwiseRotation"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 1 }]),
                      onClick: _cache[2] || (_cache[2] = ($event) => handleClickBtn(1))
                    }, [..._cache[9] || (_cache[9] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_0
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.counterclockwiseRotation"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 2 }]),
                      onClick: _cache[3] || (_cache[3] = ($event) => handleClickBtn(2))
                    }, [..._cache[10] || (_cache[10] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_1
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.fixedAngle"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 3 }]),
                      onClick: _cache[4] || (_cache[4] = ($event) => handleClickBtn(3))
                    }, [..._cache[11] || (_cache[11] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_2$3
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.centerAlignment"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: normalizeClass(["btn flex center align-center", { "act": unref(curType) === 4 }]),
                      onClick: _cache[5] || (_cache[5] = ($event) => handleClickBtn(4))
                    }, [..._cache[12] || (_cache[12] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_3$3
                        })
                      ], -1)
                    ])], 2)
                  ]),
                  _: 1
                }, 8, ["content"]),
                createVNode(_component_el_tooltip, {
                  class: "name",
                  "popper-class": "tooltipStyleRight",
                  effect: "dark",
                  content: _ctx.$t("earphones.reset"),
                  placement: "right",
                  offset: 10,
                  "show-arrow": false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", {
                      class: "btn flex center align-center",
                      onClick: _cache[6] || (_cache[6] = ($event) => handleClickBtn(5))
                    }, [..._cache[13] || (_cache[13] = [
                      createBaseVNode("div", { class: "icons oh" }, [
                        createBaseVNode("img", {
                          class: "wh",
                          src: _imports_4
                        })
                      ], -1)
                    ])])
                  ]),
                  _: 1
                }, 8, ["content"])
              ]),
              createBaseVNode("div", _hoisted_9$1, [
                createBaseVNode("div", {
                  class: "outerCircle flex center align-center",
                  style: normalizeStyle({ pointerEvents: unref(curType) === 3 || unref(curType) === 4 ? "auto" : "none" })
                }, [
                  _cache[15] || (_cache[15] = createBaseVNode("div", { class: "innerCircle flex center align-center" }, [
                    createBaseVNode("img", {
                      class: "img sameZindex",
                      src: _imports_5$1
                    })
                  ], -1)),
                  createBaseVNode("div", {
                    ref_key: "circleRef",
                    ref: circleRef,
                    class: "hornlist wh",
                    style: normalizeStyle({ transform: `rotate(${unref(currentAngle)}deg)` })
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(horns.value, (item, index) => {
                      return openBlock(), createElementBlock("div", {
                        class: "littleHorn",
                        style: normalizeStyle({ left: `${Math.floor(item.left ?? 0)}px`, top: `${Math.floor(item.top ?? 0)}px`, transform: `rotate(${item.angle + 180}deg)` })
                      }, [
                        _cache[14] || (_cache[14] = createBaseVNode("img", {
                          class: "icons",
                          src: _imports_6
                        }, null, -1)),
                        createBaseVNode("p", null, toDisplayString(item.name), 1)
                      ], 4);
                    }), 256))
                  ], 4)
                ], 4)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_10$1, [
            createBaseVNode("div", _hoisted_11$1, [
              createBaseVNode("p", _hoisted_12$1, toDisplayString(_ctx.$t("earphones.adjust")), 1),
              createBaseVNode("div", {
                class: "icon arrow oh",
                onClick: _cache[7] || (_cache[7] = ($event) => handleAddSubtract("sub"))
              }, [..._cache[16] || (_cache[16] = [
                createBaseVNode("img", {
                  class: "wh",
                  src: _imports_7
                }, null, -1)
              ])]),
              withDirectives(createBaseVNode("img", _hoisted_13$1, null, 512), [
                [vShow, !isOpen.value]
              ]),
              withDirectives(createBaseVNode("img", _hoisted_14$1, null, 512), [
                [vShow, isOpen.value]
              ]),
              createBaseVNode("div", {
                class: "icon arrow oh",
                onClick: _cache[8] || (_cache[8] = ($event) => handleAddSubtract("add"))
              }, [..._cache[17] || (_cache[17] = [
                createBaseVNode("img", {
                  class: "wh",
                  src: _imports_10
                }, null, -1)
              ])])
            ]),
            createBaseVNode("div", _hoisted_15$1, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(horns.value, (item, index) => {
                return openBlock(), createElementBlock("div", {
                  class: "item flex align-center",
                  key: index
                }, [
                  createBaseVNode("span", _hoisted_16$1, toDisplayString(item.name), 1),
                  createVNode(_component_el_slider, {
                    class: "slider flex-1",
                    "show-tooltip": false,
                    modelValue: hornsArr.value[index],
                    "onUpdate:modelValue": ($event) => hornsArr.value[index] = $event,
                    min: -13,
                    max: 4,
                    step: 1,
                    onChange: ($event) => handleChange()
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                  createBaseVNode("span", _hoisted_17$1, toDisplayString(item.value), 1),
                  _cache[18] || (_cache[18] = createBaseVNode("span", { class: "label" }, "dB", -1))
                ]);
              }), 128))
            ])
          ])
        ], 2)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const SoundLocalization = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-93e81250"]]);

const _hoisted_1$2 = { class: "sameZindex title" };
const _hoisted_2$2 = { class: "sameZindex bottomBox flex" };
const _hoisted_3$1 = { class: "leftBox same" };
const _hoisted_4$1 = { class: "sameZindex titles" };
const _hoisted_5$1 = { class: "sameZindex list" };
const _hoisted_6$1 = {
  key: 0,
  class: "scrollBox wh"
};
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "topBox flex align-center" };
const _hoisted_9 = { class: "flex-1" };
const _hoisted_10 = { class: "num" };
const _hoisted_11 = { class: "sameZindex titles" };
const _hoisted_12 = { class: "sameZindex names flex align-center" };
const _hoisted_13 = { class: "flex-1" };
const _hoisted_14 = { class: "sameZindex flex" };
const _hoisted_15 = { class: "colorPanel" };
const _hoisted_16 = { class: "colorlist flex-1 flex wrap" };
const _hoisted_17 = ["onClick"];
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "lights",
  setup(__props) {
    const hidStore = useHIDStore(), { deviceInfo, serve } = storeToRefs(hidStore);
    const colorGroups = [
      "#F62F25",
      "#FF7200",
      "#FFF005",
      "#004891",
      "#FFA800",
      "#00D70F",
      "#EE00F1",
      "#FF008A",
      "#3153FF",
      "#0099FF",
      "#3DEFFF",
      "#8DFF8D",
      "#5E01D2"
    ];
    let colors = ref("#C0DF16");
    const isOpen = computed(() => {
      return deviceInfo.value?.lightEnabled ?? false;
    });
    const modeVal = computed({
      get() {
        return deviceInfo.value?.lightMode ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.lightMode = val;
        }
      }
    });
    const selectModeData = computed(() => {
      let obj = void 0;
      if (deviceInfo.value?.lights?.length > 0) {
        obj = deviceInfo.value.lights.filter((item) => item.value === modeVal.value)[0];
      }
      return obj;
    });
    const speedVal = computed({
      get() {
        return deviceInfo.value?.lightSpeed ?? 0;
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.lightSpeed = val;
        }
      }
    });
    const rgbColorArr = (val) => {
      let arr = [0, 0, 0];
      const obj = hex2rgb(val);
      arr[0] = obj?.r ?? 0;
      arr[1] = obj?.g ?? 0;
      arr[2] = obj?.b ?? 0;
      return arr;
    };
    watch(() => colors.value, (newVal) => {
      debouncedEvent();
    });
    const propSetters = {
      modeVal: async (val) => {
        await withLoading(async () => {
          await serve.value.setLight(isOpen.value ? 1 : 0, val, rgbColorArr(colors.value), colors.value, speedVal.value);
        });
      },
      speedVal: async (val) => {
        await withLoading(async () => {
          await serve.value.setLight(isOpen.value ? 1 : 0, modeVal.value, rgbColorArr(colors.value), colors.value, val);
        });
      },
      colors: (val) => {
        colors.value = val;
      }
    };
    function handleChange(val, type) {
      if (propSetters[type]) {
        propSetters[type](val);
      }
    }
    async function handleColorChange() {
      await withLoading(async () => {
        await serve.value.setLight(isOpen.value ? 1 : 0, modeVal.value, rgbColorArr(colors.value), colors.value, speedVal.value);
      });
    }
    const debouncedEvent = lodashExports.debounce(handleColorChange, 200);
    onMounted(() => {
    });
    onUnmounted(() => {
      debouncedEvent.cancel();
    });
    return (_ctx, _cache) => {
      const _component_el_slider = ElSlider;
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["setContainer", { "disabled": !isOpen.value }])
      }, [
        createBaseVNode("div", _hoisted_1$2, toDisplayString(_ctx.$t("lightEffectSettings")), 1),
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("div", _hoisted_3$1, [
            createBaseVNode("p", _hoisted_4$1, toDisplayString(_ctx.$t("earphones.lightingMode")), 1),
            createBaseVNode("div", _hoisted_5$1, [
              unref(deviceInfo)?.lights?.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_6$1, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(deviceInfo).lights, (item, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: normalizeClass(["item ellipsisOne", { "act": Number(item.value) === Number(modeVal.value) }]),
                    onClick: ($event) => handleChange(item.value, "modeVal")
                  }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_7);
                }), 128))
              ])) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", {
              class: normalizeClass(["sameZindex sliderBox", { "disabled": selectModeData.value?.isDisableSpeed }])
            }, [
              createBaseVNode("div", _hoisted_8, [
                createBaseVNode("span", _hoisted_9, toDisplayString(_ctx.$t("speed")), 1),
                createBaseVNode("span", _hoisted_10, toDisplayString(speedVal.value ?? 0) + "MS", 1)
              ]),
              createVNode(_component_el_slider, {
                class: normalizeClass(["slider", { "disabled": !isOpen.value }]),
                disabled: !isOpen.value,
                modelValue: speedVal.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => speedVal.value = $event),
                min: unref(deviceInfo)?.lightSpeedArea?.min ?? 0,
                max: unref(deviceInfo)?.lightSpeedArea?.max ?? 100,
                "show-tooltip": false,
                onChange: _cache[1] || (_cache[1] = ($event) => handleChange($event, "speedVal"))
              }, null, 8, ["class", "disabled", "modelValue", "min", "max"])
            ], 2)
          ]),
          createBaseVNode("div", {
            class: normalizeClass(["rightBox same flex-1", { "disabled": selectModeData.value?.isDisableColor }])
          }, [
            createBaseVNode("p", _hoisted_11, toDisplayString(_ctx.$t("setLights")), 1),
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("p", _hoisted_13, toDisplayString(_ctx.$t("color")), 1),
              createBaseVNode("div", {
                class: "color",
                style: normalizeStyle({ background: unref(colors) })
              }, null, 4)
            ]),
            createBaseVNode("div", _hoisted_14, [
              createBaseVNode("div", _hoisted_15, [
                createVNode(unref(ColorPicker), {
                  value: unref(colors),
                  "onUpdate:value": _cache[2] || (_cache[2] = ($event) => isRef(colors) ? colors.value = $event : colors = $event)
                }, null, 8, ["value"])
              ]),
              createBaseVNode("div", _hoisted_16, [
                (openBlock(), createElementBlock(Fragment, null, renderList(colorGroups, (item, index) => {
                  return createBaseVNode("div", {
                    key: index,
                    class: "colorItem",
                    style: normalizeStyle({ background: item }),
                    onClick: ($event) => handleChange(item, "colors")
                  }, null, 12, _hoisted_17);
                }), 64))
              ])
            ])
          ], 2)
        ])
      ], 2);
    };
  }
});

/* unplugin-vue-components disabled */

const Lights = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-dd70f848"]]);

const _hoisted_1$1 = { class: "setContainer flex-1 flex column oh" };
const _hoisted_2$1 = { class: "title" };
const _hoisted_3 = { class: "group flex align-center" };
const _hoisted_4 = { class: "flex-1 oh" };
const _hoisted_5 = { class: "name" };
const _hoisted_6 = { class: "txt" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "miscSettings",
  setup(__props) {
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo } = storeToRefs(hidStore), { themeInfo, devicelist, deviceBasicData } = storeToRefs(indexInfoStore);
    const parentRef = ref(null);
    onMounted(() => {
    });
    onUnmounted(() => {
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, toDisplayString(_ctx.$t("otherSettings")), 1),
        createBaseVNode("div", {
          ref_key: "parentRef",
          ref: parentRef,
          class: "scroll flex-1 flex wrap"
        }, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("earphones.earphoneInformation")), 1),
              createBaseVNode("p", _hoisted_6, toDisplayString(_ctx.$t("earphones.earphoneName")) + toDisplayString(unref(deviceBasicData).product || unref(deviceInfo).productName || "VGN Earphone"), 1)
            ])
          ])
        ], 512)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const MiscSettings = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-f65741be"]]);

const _hoisted_1 = { class: "wrapper userSelect" };
const _hoisted_2 = {
  key: 0,
  class: "container wh flex column center"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo } = storeToRefs(hidStore), { deviceBasicData, showLoading, isTheme, isRefresh, isSetting, isSwitchCfg, isShowUpgrade, isPopup, customPopup, isEditPopup, isCloudShare } = storeToRefs(indexInfoStore);
    let leftType = ref(0), showUpdateIcon = ref(false);
    watch(() => leftType.value, (newVal) => {
      if (newVal !== 0 && isTheme.value) {
        isTheme.value = false;
      }
    });
    watch(() => isTheme.value, (newVal) => {
      if (newVal) {
        leftType.value = 0;
      }
    });
    watch(() => isSetting.value, (newVal) => {
      if (newVal) {
        leftType.value = 0;
      } else if (!isTheme.value) {
        leftType.value = 1;
      }
    });
    watch(() => isSwitchCfg.value, (newVal) => {
      if (newVal) {
        leftType.value = 0;
      } else if (!isTheme.value) {
        leftType.value = 1;
      }
    });
    watch(() => isRefresh.value, (newVal) => {
      const val = leftType.value;
      if (newVal) {
        leftType.value = 0;
        setTimeout(() => {
          leftType.value = val;
          isRefresh.value = false;
        }, 0);
      }
    });
    onMounted(async () => {
      leftType.value = 1;
      showLoading.value = false;
    });
    onUnmounted(() => {
      deviceBasicData.value = void 0;
      isTheme.value = false;
      showLoading.value = false;
      isPopup.value = false;
      customPopup.value = void 0;
      isEditPopup.value = false;
      isCloudShare.value = false;
      if (!isShowUpgrade.value) {
        isSetting.value = false;
        isSwitchCfg.value = false;
      }
    });
    return (_ctx, _cache) => {
      const _component_Header = resolveComponent("Header");
      const _component_LeftFixed = resolveComponent("LeftFixed");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[3] || (_cache[3] = createBaseVNode("img", {
          class: "bg1",
          src: _imports_0$4
        }, null, -1)),
        _cache[4] || (_cache[4] = createBaseVNode("img", {
          class: "bg2",
          src: _imports_1$3
        }, null, -1)),
        createVNode(_component_Header, { type: 1 }),
        !unref(isSetting) && !unref(isSwitchCfg) ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createVNode(_component_LeftFixed, {
            leftType: unref(leftType),
            "onUpdate:leftType": _cache[0] || (_cache[0] = ($event) => isRef(leftType) ? leftType.value = $event : leftType = $event),
            showUpdateIcon: unref(showUpdateIcon),
            "onUpdate:showUpdateIcon": _cache[1] || (_cache[1] = ($event) => isRef(showUpdateIcon) ? showUpdateIcon.value = $event : showUpdateIcon = $event)
          }, null, 8, ["leftType", "showUpdateIcon"]),
          unref(leftType) !== 0 && unref(leftType) !== 2 && unref(leftType) !== 3 && unref(leftType) !== 6 ? (openBlock(), createBlock(unref(Earphone), {
            key: 0,
            leftType: unref(leftType),
            "onUpdate:leftType": _cache[2] || (_cache[2] = ($event) => isRef(leftType) ? leftType.value = $event : leftType = $event)
          }, null, 8, ["leftType"])) : createCommentVNode("", true),
          unref(leftType) === 1 ? (openBlock(), createBlock(unref(_sfc_main$7), { key: 1 })) : createCommentVNode("", true),
          unref(leftType) === 2 ? (openBlock(), createBlock(unref(Equalizer), { key: 2 })) : createCommentVNode("", true),
          unref(leftType) === 3 && ["vgn-zhouWireless"].includes(unref(deviceBasicData)?.title) ? (openBlock(), createBlock(unref(VirtualSurroundOne), { key: 3 })) : createCommentVNode("", true),
          unref(leftType) === 3 && ["vgn-zhouWired"].includes(unref(deviceBasicData)?.title) ? (openBlock(), createBlock(unref(VirtualSurroundTwo), { key: 4 })) : createCommentVNode("", true),
          unref(leftType) === 3 && ["vgn-sirenV2Wireless"].includes(unref(deviceBasicData)?.title) ? (openBlock(), createBlock(unref(SoundLocalization), { key: 5 })) : createCommentVNode("", true),
          unref(leftType) === 4 ? (openBlock(), createBlock(unref(Lights), { key: 6 })) : createCommentVNode("", true),
          unref(leftType) === 5 ? (openBlock(), createBlock(unref(MiscSettings), { key: 7 })) : createCommentVNode("", true)
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-082b71c8"]]);

export { index as default };
