import { C as defineComponent, u as useHIDStore, a as useIndexInfoStore, F as storeToRefs, G as watch, H as onMounted, ao as nextTick, T as ref, Z as computed, I as onUnmounted, K as createElementBlock, a4 as openBlock, S as normalizeStyle, P as createBaseVNode, L as createCommentVNode, W as Fragment, X as renderList, N as createVNode, R as toDisplayString, as as ElSwitch, M as unref, an as isRef, b as getCache, k as setCache, a7 as _export_sfc, D as useI18n, aw as inject, U as normalizeClass, _ as RGBA, ag as createBlock, bI as createSlots, ai as withCtx, am as createTextVNode, h as hex2rgb, at as ElTooltip, ap as withLoading, l as lodashExports, m as msg, r as rgb2hex } from './index-seCjVZ2a.js';
import { _ as _imports_0 } from './icon46-BC_Yx6xU.js';
import { k as keyData$1, h as handleIcon, a as keyData$2, b as keyData$3, c as keyData$4, d as keyData$6, V as V98ProV3WpsKeyData, N as N87KeyData, f as f75KeyCodeMap, n as neon75KeyCodeMap, e as extremeFlashKeyCodeMap, g as byKeyCodeMap1, i as neon75RyKeyCodeMap, j as flash68KeyCodeMap, l as byKeyCodeMap2, y as yjxKeyCodeMap, w as wsKeyCodeMap, m as gameHandleKeyAB } from './index-CP3w-6Rw.js';
import { J as Flash68KeyData, O as V98ProV4KeyData, M as V87ProV2KeyData, e as S99KeyData, a as V98ProV2KeyData, c as V98ProKeyData, o as V87KeyData, g as S87KeyData, i as VXE75KeyData, l as VXE75V2KeyData, N as N75ProKeyData, v as V98ProV3KeyData, k as keyData$5, G as V87ProKeyData, w as V87V2KeyData, H as N75V2KeyData, y as V108KeyData, K as V108ProKeyData } from './v108Pro.keyboard.assets-DWNGBfVA.js';
import { k as keyData$7 } from './neon68Ry.keyboard.assets-BPxcV15T.js';
import './bg3-Duc2d4cy.js';
import './icon122-CRUnT4sQ.js';
import './icon43-CfifxFTE.js';

const keyData = [
  {
    index: 0,
    keyCode: 27,
    code: "Escape",
    key: "Escape",
    name: "Esc",
    isFnDisable: true,
    value: [0, 0, 41, 0],
    left: "16",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 1,
    keyCode: 192,
    code: "Backquote",
    key: "`",
    name: "`~",
    value: [0, 0, 53, 0],
    left: "16",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 2,
    keyCode: 9,
    code: "Tab",
    key: "Tab",
    name: "Tab",
    value: [0, 0, 43, 0],
    left: "16",
    top: "102",
    width: "48",
    height: "38"
  },
  {
    index: 3,
    keyCode: 20,
    code: "CapsLock",
    key: "CapsLock",
    name: "CapsLock",
    value: [0, 0, 57, 0],
    left: "16",
    top: "143",
    width: "59",
    height: "38"
  },
  {
    index: 4,
    keyCode: 16,
    code: "ShiftLeft",
    key: "Shift",
    name: "Left Shift",
    location: 1,
    value: [0, 0, 225, 0],
    left: "16",
    top: "184",
    width: "66",
    height: "38"
  },
  {
    index: 5,
    keyCode: 17,
    code: "ControlLeft",
    key: "Control",
    name: "Left Ctrl",
    location: 1,
    value: [0, 0, 224, 0],
    left: "16",
    top: "225",
    width: "46",
    height: "38"
  },
  {
    index: 6,
    keyCode: 112,
    code: "F1",
    key: "F1",
    name: "F1",
    value: [0, 0, 58, 0],
    left: "66",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 7,
    keyCode: 49,
    code: "Digit1",
    key: "1",
    name: "1!",
    isFnDisable: true,
    type: "2",
    value: [0, 0, 30, 0],
    left: "57",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 8,
    keyCode: 81,
    code: "KeyQ",
    key: "Q",
    name: "Q",
    type: "3",
    value: [0, 0, 20, 0],
    left: "67",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 9,
    keyCode: 65,
    code: "KeyA",
    key: "A",
    name: "A",
    type: "1",
    isFnDisable: true,
    value: [0, 0, 4, 0],
    left: "78",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 10,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 11,
    keyCode: 91,
    code: "MetaLeft",
    key: "Meta",
    name: "Left Win",
    isFnDisable: true,
    location: 1,
    value: [0, 0, 227, 0],
    left: "65",
    top: "225",
    width: "46",
    height: "38"
  },
  {
    index: 12,
    keyCode: 113,
    code: "F2",
    key: "F2",
    name: "F2",
    value: [0, 0, 59, 0],
    left: "107",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 13,
    keyCode: 50,
    code: "Digit2",
    key: "2",
    name: "2@",
    isFnDisable: true,
    type: "2",
    value: [0, 0, 31, 0],
    left: "98",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 14,
    keyCode: 87,
    code: "KeyW",
    key: "W",
    name: "W",
    type: "1",
    value: [0, 0, 26, 0],
    left: "108",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 15,
    keyCode: 83,
    code: "KeyS",
    key: "S",
    name: "S",
    isFnDisable: true,
    type: "1",
    value: [0, 0, 22, 0],
    left: "119",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 16,
    keyCode: 90,
    code: "KeyZ",
    key: "Z",
    name: "Z",
    type: "3",
    value: [0, 0, 29, 0],
    left: "85",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 17,
    keyCode: 18,
    code: "AltLeft",
    key: "Alt",
    name: "Left Alt",
    location: 1,
    value: [0, 0, 226, 0],
    left: "114",
    top: "225",
    width: "46",
    height: "38"
  },
  {
    index: 18,
    keyCode: 114,
    code: "F3",
    key: "F3",
    name: "F3",
    value: [0, 0, 60, 0],
    left: "148",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 19,
    keyCode: 51,
    code: "Digit3",
    key: "3",
    name: "3#",
    isFnDisable: true,
    type: "2",
    value: [0, 0, 32, 0],
    left: "139",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 20,
    keyCode: 69,
    code: "KeyE",
    key: "E",
    name: "E",
    type: "3",
    value: [0, 0, 8, 0],
    left: "149",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 21,
    keyCode: 68,
    code: "KeyD",
    key: "D",
    name: "D",
    type: "1",
    value: [0, 0, 7, 0],
    left: "160",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 22,
    keyCode: 88,
    code: "KeyX",
    key: "X",
    name: "X",
    isFnDisable: true,
    type: "3",
    value: [0, 0, 27, 0],
    left: "126",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 23,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 24,
    keyCode: 115,
    code: "F4",
    key: "F4",
    name: "F4",
    value: [0, 0, 61, 0],
    left: "189",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 25,
    keyCode: 52,
    code: "Digit4",
    key: "4",
    name: "4$",
    isFnDisable: true,
    type: "2",
    value: [0, 0, 33, 0],
    left: "180",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 26,
    keyCode: 82,
    code: "KeyR",
    key: "R",
    name: "R",
    type: "3",
    value: [0, 0, 21, 0],
    left: "190",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 27,
    keyCode: 70,
    code: "KeyF",
    key: "F",
    name: "F",
    type: "3",
    value: [0, 0, 9, 0],
    left: "201",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 28,
    keyCode: 67,
    code: "KeyC",
    key: "C",
    name: "C",
    type: "3",
    value: [0, 0, 6, 0],
    left: "167",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 29,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 30,
    keyCode: 116,
    code: "F5",
    key: "F5",
    name: "F5",
    value: [0, 0, 62, 0],
    left: "236",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 31,
    keyCode: 53,
    code: "Digit5",
    key: "5",
    name: "5%",
    type: "2",
    value: [0, 0, 34, 0],
    left: "221",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 32,
    keyCode: 84,
    code: "KeyT",
    key: "T",
    name: "T",
    type: "3",
    value: [0, 0, 23, 0],
    left: "231",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 33,
    keyCode: 71,
    code: "KeyG",
    key: "G",
    name: "G",
    type: "3",
    value: [0, 0, 10, 0],
    left: "242",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 34,
    keyCode: 86,
    code: "KeyV",
    key: "V",
    name: "V",
    type: "3",
    value: [0, 0, 25, 0],
    left: "208",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 35,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 36,
    keyCode: 117,
    code: "F6",
    key: "F6",
    name: "F6",
    value: [0, 0, 63, 0],
    left: "277",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 37,
    keyCode: 54,
    code: "Digit6",
    key: "6",
    name: "6^",
    type: "2",
    value: [0, 0, 35, 0],
    left: "262",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 38,
    keyCode: 89,
    code: "KeyY",
    key: "Y",
    name: "Y",
    type: "3",
    value: [0, 0, 28, 0],
    left: "272",
    top: "102",
    width: "39",
    height: "38"
  },
  {
    index: 39,
    keyCode: 72,
    code: "KeyH",
    key: "H",
    name: "H",
    type: "3",
    value: [0, 0, 11, 0],
    left: "283",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 40,
    keyCode: 66,
    code: "KeyB",
    key: "B",
    name: "B",
    type: "3",
    value: [0, 0, 5, 0],
    left: "249",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 41,
    keyCode: 32,
    code: "Space",
    key: " ",
    name: "Space",
    isFnDisable: true,
    value: [0, 0, 44, 0],
    left: "163",
    top: "225",
    width: "235",
    height: "38"
  },
  {
    index: 42,
    keyCode: 118,
    code: "F7",
    key: "F7",
    name: "F7",
    value: [0, 0, 64, 0],
    left: "318",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 43,
    keyCode: 55,
    code: "Digit7",
    key: "7",
    name: "7&",
    type: "2",
    value: [0, 0, 36, 0],
    left: "303",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 44,
    keyCode: 85,
    code: "KeyU",
    key: "U",
    name: "U",
    type: "3",
    value: [0, 0, 24, 0],
    left: "313",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 45,
    keyCode: 74,
    code: "KeyJ",
    key: "J",
    name: "J",
    type: "3",
    value: [0, 0, 13, 0],
    left: "324",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 46,
    keyCode: 78,
    code: "KeyN",
    key: "N",
    name: "N",
    type: "3",
    value: [0, 0, 17, 0],
    left: "290",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 47,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 48,
    keyCode: 119,
    code: "F8",
    key: "F8",
    name: "F8",
    value: [0, 0, 65, 0],
    left: "359",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 49,
    keyCode: 56,
    code: "Digit8",
    key: "8",
    name: "8*",
    type: "2",
    value: [0, 0, 37, 0],
    left: "344",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 50,
    keyCode: 73,
    code: "KeyI",
    key: "I",
    name: "I",
    type: "3",
    value: [0, 0, 12, 0],
    left: "354",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 51,
    keyCode: 75,
    code: "KeyK",
    key: "K",
    name: "K",
    type: "3",
    value: [0, 0, 14, 0],
    left: "365",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 52,
    keyCode: 77,
    code: "KeyM",
    key: "M",
    name: "M",
    type: "3",
    value: [0, 0, 16, 0],
    left: "331",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 53,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 54,
    keyCode: 120,
    code: "F9",
    key: "F9",
    name: "F9",
    value: [0, 0, 66, 0],
    left: "407",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 55,
    keyCode: 57,
    code: "Digit9",
    key: "9",
    name: "9(",
    type: "2",
    value: [0, 0, 38, 0],
    left: "385",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 56,
    keyCode: 79,
    code: "KeyO",
    key: "O",
    name: "O",
    type: "3",
    value: [0, 0, 18, 0],
    left: "395",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 57,
    keyCode: 76,
    code: "KeyL",
    key: "L",
    name: "L",
    type: "3",
    value: [0, 0, 15, 0],
    left: "406",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 58,
    keyCode: 188,
    code: "Comma",
    key: ",",
    name: ",<",
    value: [0, 0, 54, 0],
    left: "372",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 59,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 60,
    keyCode: 121,
    code: "F10",
    key: "F10",
    name: "F10",
    value: [0, 0, 67, 0],
    left: "448",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 61,
    keyCode: 48,
    code: "Digit0",
    key: "0)",
    name: "0)",
    type: "2",
    value: [0, 0, 39, 0],
    left: "426",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 62,
    keyCode: 80,
    code: "KeyP",
    key: "P",
    name: "P",
    type: "3",
    value: [0, 0, 19, 0],
    left: "436",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 63,
    keyCode: 186,
    code: "Semicolon",
    key: ";",
    name: ";:",
    value: [0, 0, 51, 0],
    left: "447",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 64,
    keyCode: 190,
    code: "Period",
    key: ".",
    name: ".>",
    value: [0, 0, 55, 0],
    left: "413",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 65,
    keyCode: 18,
    code: "AltRight",
    key: "Alt",
    name: "Right Alt",
    location: 2,
    value: [0, 0, 230, 0],
    left: "401",
    top: "225",
    width: "46",
    height: "38"
  },
  {
    index: 66,
    keyCode: 122,
    code: "F11",
    key: "F11",
    name: "F11",
    value: [0, 0, 68, 0],
    left: "489",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 67,
    keyCode: 189,
    code: "Minus",
    key: "-",
    name: "-_",
    isFnDisable: true,
    value: [0, 0, 45, 0],
    left: "467",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 68,
    keyCode: 219,
    code: "BracketLeft",
    key: "[",
    name: "[{",
    value: [0, 0, 47, 0],
    left: "477",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 69,
    keyCode: 222,
    code: "Quote",
    key: "'",
    name: `'"`,
    value: [0, 0, 52, 0],
    left: "488",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 70,
    keyCode: 191,
    code: "Slash",
    key: "/",
    name: "/?",
    value: [0, 0, 56, 0],
    left: "454",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 71,
    keyCode: null,
    name: "Fn",
    key: "Fn",
    code: "Fn",
    isFnDisable: true,
    value: [10, 1, 0, 0],
    left: "450",
    top: "225",
    width: "46",
    height: "38"
  },
  // fn 键不支持修改
  {
    index: 72,
    keyCode: 123,
    code: "F12",
    key: "F12",
    name: "F12",
    value: [0, 0, 69, 0],
    left: "530",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 73,
    keyCode: 187,
    code: "Equal",
    key: "=",
    name: "=+",
    isFnDisable: true,
    value: [0, 0, 46, 0],
    left: "508",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 74,
    keyCode: 221,
    code: "BracketRight",
    key: "]",
    name: "]}",
    isFnDisable: true,
    value: [0, 0, 48, 0],
    left: "518",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 75,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 76,
    keyCode: 16,
    code: "ShiftRight",
    key: "Shift",
    name: "Right Shift",
    location: 2,
    value: [0, 0, 229, 0],
    left: "495",
    top: "184",
    width: "80",
    height: "38"
  },
  {
    index: 77,
    keyCode: 37,
    code: "ArrowLeft",
    key: "ArrowLeft",
    name: "←",
    isFnDisable: true,
    value: [0, 0, 80, 0],
    left: "537",
    top: "225",
    width: "38",
    height: "38"
  },
  {
    index: 78,
    keyCode: 44,
    code: "PrintScreen",
    key: "PrintScreen",
    name: "Print Screen",
    value: [0, 0, 70, 0],
    left: "578",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 79,
    keyCode: 8,
    code: "Backspace",
    key: "Backspace",
    name: "BackSpace",
    value: [0, 0, 42, 0],
    left: "549",
    top: "61",
    width: "67",
    height: "38"
  },
  {
    index: 80,
    keyCode: 220,
    code: "Backslash",
    key: "\\",
    name: "\\|",
    value: [0, 0, 49, 0],
    left: "559",
    top: "102",
    width: "57",
    height: "38"
  },
  {
    index: 81,
    keyCode: 13,
    code: "Enter",
    key: "Enter",
    name: "Enter",
    value: [0, 0, 40, 0],
    left: "529",
    top: "143",
    width: "88",
    height: "38"
  },
  {
    index: 82,
    keyCode: 38,
    code: "ArrowUp",
    key: "ArrowUp",
    name: "↑",
    isFnDisable: true,
    value: [0, 0, 82, 0],
    left: "578",
    top: "184",
    width: "38",
    height: "38"
  },
  {
    index: 83,
    keyCode: 40,
    code: "ArrowDown",
    key: "ArrowDown",
    name: "↓",
    isFnDisable: true,
    value: [0, 0, 81, 0],
    left: "578",
    top: "225",
    width: "38",
    height: "38"
  },
  {
    index: 84,
    keyCode: 46,
    code: "Delete",
    key: "Delete",
    name: "Del",
    value: [0, 0, 76, 0],
    left: "619",
    top: "17",
    width: "38",
    height: "38"
  },
  {
    index: 85,
    keyCode: 45,
    code: "Insert",
    key: "Insert",
    name: "Insert",
    value: [0, 0, 73, 0],
    left: "619",
    top: "61",
    width: "38",
    height: "38"
  },
  {
    index: 86,
    keyCode: 33,
    code: "PageUp",
    key: "PageUp",
    name: "PgUp",
    value: [0, 0, 75, 0],
    left: "619",
    top: "102",
    width: "38",
    height: "38"
  },
  {
    index: 87,
    keyCode: 34,
    code: "PageDown",
    key: "PageDown",
    name: "PgDn",
    value: [0, 0, 78, 0],
    left: "619",
    top: "143",
    width: "38",
    height: "38"
  },
  {
    index: 88,
    keyCode: 0,
    code: "",
    key: "",
    name: "",
    value: null,
    left: "0",
    top: "0",
    width: "0",
    height: "0"
  },
  {
    index: 89,
    keyCode: 39,
    code: "ArrowRight",
    key: "ArrowRight",
    name: "→",
    isFnDisable: true,
    value: [0, 0, 79, 0],
    left: "619",
    top: "225",
    width: "38",
    height: "38"
  }
  // { index: 90, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 91, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 92, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 93, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 94, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 95, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 96, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' },
  // { index: 97, keyCode: 0, code: '', key: '', name: '', value: null, left: '0', top: '0', width: '0', height: '0' }
];

const _hoisted_1$1 = {
  key: 1,
  class: "bottomBox flex align-center"
};
const _hoisted_2$1 = { class: "flex-1" };
const KEYBOARD_SCALE_FACTOR = 0.8;
const KEY_GAP_PX = 0.5;
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "lightCanvas",
  props: {
    width: { default: 480 },
    height: { default: 200 },
    type: { default: "bars" },
    config: { default: () => {
      const heights = new Array(48).fill(0).map((_, i) => 0);
      return { count: 48, color: "#C0DF17", heights };
    } },
    speed: { default: 0.08 },
    showSwitch: { type: Boolean, default: true },
    activeColors: { default: () => [] },
    showKeyboard: { type: Boolean, default: true },
    keyboardData: { default: () => keyData$1 }
  },
  setup(__props) {
    const stageSnapshot = ref(null);
    function handleSnapshot(_e, data) {
      stageSnapshot.value = data;
    }
    const props = __props;
    const hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { serve } = storeToRefs(hidStore), { ipcRenderer } = window, { deviceBasicData, isOpenLightShow, lightShowModeVal } = storeToRefs(indexInfoStore);
    const canvasRef = ref(null);
    let animationId = null;
    let ctx = null;
    let displayHeights = [];
    let displayRadius = 0;
    const canvasW = computed(() => props.width || 480);
    const canvasH = computed(() => props.height || 200);
    const keyboardBounds = computed(() => {
      const raw = props.keyboardData;
      if (!raw || raw.length === 0) return { minL: 0, minT: 0, maxR: 1, maxB: 1 };
      let minL = Infinity, minT = Infinity, maxR = -Infinity, maxB = -Infinity;
      for (const k of raw) {
        const l = parseFloat(k.left) || 0;
        const t = parseFloat(k.top) || 0;
        const r = l + (parseFloat(k.width) || 0);
        const b = t + (parseFloat(k.height) || 0);
        if (l < minL) minL = l;
        if (t < minT) minT = t;
        if (r > maxR) maxR = r;
        if (b > maxB) maxB = b;
      }
      return {
        minL: isFinite(minL) ? minL : 0,
        minT: isFinite(minT) ? minT : 0,
        maxR: isFinite(maxR) ? maxR : 1,
        maxB: isFinite(maxB) ? maxB : 1
      };
    });
    const kbNatW = computed(() => keyboardBounds.value.maxR - keyboardBounds.value.minL);
    const kbNatH = computed(() => keyboardBounds.value.maxB - keyboardBounds.value.minT);
    const kbPxW = computed(() => canvasW.value * KEYBOARD_SCALE_FACTOR);
    const kbPxH = computed(() => {
      const ratio = kbNatH.value / (kbNatW.value || 1);
      return kbPxW.value * ratio;
    });
    const pixelKeys = computed(() => {
      const raw = props.keyboardData;
      const bl = keyboardBounds.value.minL;
      const bt = keyboardBounds.value.minT;
      const natW = kbNatW.value || 1;
      const natH = kbNatH.value || 1;
      const arr = [];
      for (const k of raw) {
        arr.push({
          value: k.value,
          name: k.name,
          left: (parseFloat(k.left) - bl) / natW * kbPxW.value,
          top: (parseFloat(k.top) - bt) / natH * kbPxH.value,
          width: parseFloat(k.width) / natW * kbPxW.value,
          height: parseFloat(k.height) / natH * kbPxH.value
        });
      }
      return arr;
    });
    const chassisStyle = computed(() => ({
      position: "absolute",
      left: "0px",
      top: "0px",
      width: "100%",
      height: "100%"
    }));
    function getKeycapStyle(k) {
      const w = Math.max(1, k.width - KEY_GAP_PX);
      const h = Math.max(1, k.height - KEY_GAP_PX);
      return {
        position: "absolute",
        left: `${k.left + KEY_GAP_PX / 2}px`,
        top: `${k.top + KEY_GAP_PX / 2}px`,
        width: `${w}px`,
        height: `${h}px`,
        borderRadius: "4px",
        background: "rgba(40, 40, 48, 0.55)",
        border: "1px solid rgba(120, 120, 135, 0.5)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.35)",
        boxSizing: "border-box"
      };
    }
    const kbOffsetX = ref(0);
    const kbOffsetY = ref(0);
    let isDragging = false;
    let dragStart = { mx: 0, my: 0, ox: 0, oy: 0 };
    let lastPlacementSend = 0;
    const kbTransformStyle = computed(() => ({
      transform: `translate(${kbOffsetX.value}px, ${kbOffsetY.value}px)`
    }));
    function computePlacement() {
      const W = canvasW.value;
      const H = canvasH.value;
      const kw = kbPxW.value;
      const kh = kbPxH.value;
      let sx = kw / W;
      let sy = kh / H;
      const ox = kbOffsetX.value / W;
      const oy = 1 - (kbOffsetY.value + kh) / H;
      sx = Math.max(0.01, Math.min(1, sx));
      sy = Math.max(0.01, Math.min(1, sy));
      return { ox, oy, sx, sy };
    }
    async function sendPlacement(tag = "drag") {
      try {
        const p = computePlacement();
        await ipcRenderer.invoke("updateStagePlacement", {
          vid: deviceBasicData.value?.vid,
          pid: deviceBasicData.value?.pid,
          kbName: deviceBasicData.value?.title,
          ox: p.ox,
          oy: p.oy,
          sx: p.sx,
          sy: p.sy
        });
      } catch (e) {
        console.warn("[lightCanvas] sendPlacement failed:", e, tag);
      }
    }
    function onKeyMouseDown(e) {
      isDragging = true;
      dragStart = { mx: e.clientX, my: e.clientY, ox: kbOffsetX.value, oy: kbOffsetY.value };
      e.preventDefault();
    }
    function onMouseMove(e) {
      if (!isDragging) return;
      kbOffsetX.value = dragStart.ox + (e.clientX - dragStart.mx);
      kbOffsetY.value = dragStart.oy + (e.clientY - dragStart.my);
      const now = Date.now();
      if (now - lastPlacementSend > 60) {
        lastPlacementSend = now;
        sendPlacement("drag");
      }
    }
    function onMouseUp() {
      if (isDragging) {
        isDragging = false;
        sendPlacement("drag-end");
      }
    }
    const barsConfig = computed(() => props.type === "bars" ? props.config : null);
    const trianglesConfig = computed(
      () => props.type === "triangles" ? props.config : null
    );
    const circleConfig = computed(
      () => props.type === "circle" ? props.config : null
    );
    async function handleLightShowChange(val) {
      if ([8214, 10759].includes(deviceBasicData.value?.pid)) {
        const model = val ? 0 : 1;
        await serve.value?.setLighting({ mode: model });
      }
      let cacheData = getCache("lightShowMode-" + deviceBasicData.value.title) || void 0;
      if (cacheData && cacheData != void 0) cacheData = JSON.parse(cacheData) || {};
      if (val) {
        let cacheObj = null;
        cacheObj = cacheData?.data || LightShow[0];
        setCache(
          "lightShowMode-" + deviceBasicData.value.title,
          JSON.stringify({ state: 1, data: cacheObj })
        );
        await ipcRenderer.invoke("startStage", {
          vid: deviceBasicData.value?.vid,
          pid: deviceBasicData.value?.pid,
          kbName: deviceBasicData.value?.title,
          mode: cacheObj?.mode,
          colors: cacheObj?.colors
        });
        ipcRenderer.invoke("startStageSnapshot");
        sendPlacement("init");
        indexInfoStore.lightShowModeVal = cacheObj?.value || 0;
      } else {
        indexInfoStore.isOpenLightShow = false;
        indexInfoStore.lightShowModeVal = 0;
        cacheData.state = 0;
        setCache("lightShowMode-" + deviceBasicData.value.title, JSON.stringify(cacheData));
        ipcRenderer.invoke("stopStage", {
          vid: deviceBasicData.value?.vid,
          pid: deviceBasicData.value?.pid,
          kbName: deviceBasicData.value?.title
        });
      }
    }
    function setupCanvas() {
      const canvas = canvasRef.value;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const cw = canvasW.value;
      const ch = canvasH.value;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      if (ctx) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
      }
    }
    function initDisplayHeights() {
      const count = barsConfig.value?.count || trianglesConfig.value?.heights.length || 0;
      displayHeights = new Array(count).fill(0);
      displayRadius = 0;
    }
    function updateHeights(targetHeights) {
      for (let i = 0; i < displayHeights.length; i++) {
        const target = targetHeights[i] ?? 0;
        displayHeights[i] += (target - displayHeights[i]) * props.speed;
      }
    }
    function updateRadius(targetRadius) {
      displayRadius += (targetRadius - displayRadius) * props.speed;
    }
    function drawBars(colorOverride) {
      const config = barsConfig.value;
      if (!ctx) return;
      const { width, height } = bgSize();
      const n = config ? config.count : displayHeights.length;
      const bw = width / n;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colorOverride || (config ? config.color : "#C0DF17");
      for (let i = 0; i < n; i++) {
        const h = displayHeights[i] * height;
        ctx.fillRect(i * bw, height - h, bw * 0.85, h);
      }
    }
    function drawTriangles(colorsOverride) {
      const config = trianglesConfig.value;
      if (!ctx) return;
      const { width: W, height: H } = bgSize();
      const colors = colorsOverride || (config ? config.colors : ["#C0DF17", "#4ade80", "#22d3ee"]);
      const c1 = colors[0], c2 = colors[1] || c1, c3 = colors[2] || c1;
      const leftH = (displayHeights[0] || 0) * H;
      const midH = (displayHeights[1] || 0) * H;
      const rightH = (displayHeights[2] || 0) * H;
      const mleft = 0.3 * W, mright = 0.7 * W;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(mleft / 2, H - leftH);
      ctx.lineTo(mleft, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.moveTo(mleft, H);
      ctx.lineTo((mleft + mright) / 2, H - midH);
      ctx.lineTo(mright, H);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c3;
      ctx.beginPath();
      ctx.moveTo(mright, H);
      ctx.lineTo((mright + W) / 2, H - rightH);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();
    }
    function drawCircle(color1Override, color2Override) {
      const config = circleConfig.value;
      if (!ctx) return;
      const { width: W, height: H } = bgSize();
      const maxR = Math.max(W, H) / 2;
      const r = Math.min(Math.max(displayRadius, 0), 1) * maxR;
      const c1 = color1Override || (config ? config.color1 : "#C0DF17");
      const c2 = color2Override || (config ? config.color2 : "#22d3ee");
      ctx.clearRect(0, 0, W, H);
      const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, r);
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }
    function ensureDisplayLength(n) {
      if (displayHeights.length === n) return;
      while (displayHeights.length < n) displayHeights.push(0);
      displayHeights.length = n;
    }
    function bgSize() {
      return { width: canvasW.value, height: canvasH.value };
    }
    function animate() {
      if (!isOpenLightShow.value) {
        animationId = null;
        return;
      }
      const snap = snapshotTargets();
      if (snap) {
        if (snap.type === "bars") {
          ensureDisplayLength(snap.heights.length);
          updateHeights(snap.heights);
          drawBars(snap.color);
        } else if (snap.type === "triangles") {
          ensureDisplayLength(snap.heights.length);
          updateHeights(snap.heights);
          drawTriangles(snap.colors);
        } else if (snap.type === "circle") {
          updateRadius(snap.radius);
          drawCircle(snap.color1, snap.color2);
        }
      }
      animationId = requestAnimationFrame(animate);
    }
    function startAnimation() {
      if (!animationId) animationId = requestAnimationFrame(animate);
    }
    function stopAnimation() {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    }
    function clearCanvas() {
      if (!ctx) return;
      const { width, height } = bgSize();
      ctx.clearRect(0, 0, width, height);
    }
    function handleToggle(val) {
      val ? startAnimation() : (stopAnimation(), clearCanvas());
    }
    watch(isOpenLightShow, handleToggle);
    watch(
      () => props.config,
      () => initDisplayHeights(),
      { deep: true }
    );
    watch(
      () => [props.width, props.height],
      () => {
        setupCanvas();
        initDisplayHeights();
        if (isOpenLightShow.value) clearCanvas();
      }
    );
    function snapshotTargets() {
      const s = stageSnapshot.value;
      if (!s || !s.kind || s.kind === "none") return null;
      const k = String(s.kind).toLowerCase();
      const ac = props.activeColors || [];
      if (k === "spectrum")
        return {
          type: "bars",
          heights: s.heights,
          color: ac[0] || s.colors && s.colors[0] || "#C0DF16"
        };
      if (k === "triangle")
        return {
          type: "triangles",
          heights: [s.left, s.mid, s.right],
          colors: ac.length ? ac : s.colors || ["#C0DF16", "#4ade80", "#22d3ee"]
        };
      if (k === "centerexpansion" || k === "center_expansion" || k === "center")
        return {
          type: "circle",
          radius: s.radius,
          color1: ac[0] || s.colors && s.colors[0] || "#C0DF16",
          color2: ac[1] || s.colors && s.colors[1] || "#22d3ee"
        };
      return null;
    }
    onMounted(async () => {
      await nextTick();
      const canvas = canvasRef.value;
      if (!canvas) return;
      ctx = canvas.getContext("2d");
      if (!ctx) return;
      setupCanvas();
      initDisplayHeights();
      kbOffsetX.value = Math.max(0, (canvasW.value - kbPxW.value) / 2);
      kbOffsetY.value = Math.max(0, (canvasH.value - kbPxH.value) / 2);
      if (isOpenLightShow.value) {
        await window.ipcRenderer.invoke("startStageSnapshot");
        startAnimation();
        sendPlacement("mount");
      }
      window.ipcRenderer.on("stageSnapshot", handleSnapshot);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    });
    onUnmounted(() => {
      stopAnimation();
      window.ipcRenderer.removeListener("stageSnapshot", handleSnapshot);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      return openBlock(), createElementBlock("div", {
        class: "light-canvas-wrapper",
        ref: "wrapperRef",
        style: normalizeStyle({ width: `${canvasW.value}px`, height: `${canvasH.value}px` })
      }, [
        createBaseVNode("canvas", {
          ref_key: "canvasRef",
          ref: canvasRef,
          class: "light-canvas-bg",
          style: normalizeStyle({ width: `${canvasW.value}px`, height: `${canvasH.value}px` })
        }, null, 4),
        __props.showKeyboard ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "keyboard-overlay",
          style: normalizeStyle({
            ...kbTransformStyle.value,
            width: `${kbPxW.value}px`,
            height: `${kbPxH.value}px`
          }),
          onMousedown: onKeyMouseDown
        }, [
          createBaseVNode("div", {
            class: "keyboard-chassis",
            style: normalizeStyle(chassisStyle.value)
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(pixelKeys.value, (k) => {
              return openBlock(), createElementBlock("div", {
                key: k.value,
                class: "keycap",
                style: normalizeStyle(getKeycapStyle(k))
              }, null, 4);
            }), 128))
          ], 4)
        ], 36)) : createCommentVNode("", true),
        __props.showSwitch ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
          createBaseVNode("p", _hoisted_2$1, toDisplayString(_ctx.$t("lightShow.title")), 1),
          createVNode(_component_el_switch, {
            class: "switchs",
            modelValue: unref(isOpenLightShow),
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(isOpenLightShow) ? isOpenLightShow.value = $event : null),
            onChange: handleLightShowChange,
            style: { "--el-switch-on-color": "var(--primary)", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" }
          }, null, 8, ["modelValue"])
        ])) : createCommentVNode("", true)
      ], 4);
    };
  }
});

/* unplugin-vue-components disabled */

const LightCanvas = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-dfc4212e"]]);

const _hoisted_1 = {
  key: 0,
  class: "keypadsBox"
};
const _hoisted_2 = ["onDragstart", "draggable", "onClick"];
const _hoisted_3 = ["onDragstart", "onClick"];
const _hoisted_4 = {
  key: 0,
  class: "navs flex center align-center"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = {
  key: 0,
  class: "tips"
};
const _hoisted_7 = {
  key: 1,
  class: "keypadsBox"
};
const _hoisted_8 = ["onClick"];
const _hoisted_9 = {
  key: 2,
  class: "icons",
  src: _imports_0
};
const _hoisted_10 = ["src"];
const _hoisted_11 = {
  key: 0,
  class: "tips"
};
const _hoisted_12 = {
  key: 2,
  class: "decorativeBox"
};
const _hoisted_13 = { class: "decorativeList flex wrap" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = {
  key: 0,
  class: "icons",
  src: _imports_0
};
const _hoisted_16 = { class: "tips" };
const _hoisted_17 = ["onClick"];
const _hoisted_18 = {
  key: 2,
  class: "numTop"
};
const _hoisted_19 = {
  key: 3,
  class: "numTop"
};
const _hoisted_20 = {
  key: 0,
  class: "numBottom"
};
const _hoisted_21 = {
  key: 1,
  class: "nums flex align-center"
};
const _hoisted_22 = { class: "n1 flex-1" };
const _hoisted_23 = { class: "n2 flex-1" };
const _hoisted_24 = {
  key: 0,
  class: "numBottom"
};
const _hoisted_25 = {
  key: 1,
  class: "nums flex align-center"
};
const _hoisted_26 = { class: "n1 flex-1" };
const _hoisted_27 = { class: "n2 flex-1" };
const _hoisted_28 = {
  key: 6,
  class: "axisname ellipsisOne"
};
const _hoisted_29 = {
  key: 7,
  class: "axisname ellipsisOne"
};
const _hoisted_30 = ["src"];
const _hoisted_31 = {
  key: 9,
  class: "name"
};
const _hoisted_32 = {
  key: 0,
  class: "btnsBox flex column flex-end"
};
const _hoisted_33 = {
  key: 0,
  class: "travelBtns flex center"
};
const _hoisted_34 = {
  key: 1,
  class: "tips1"
};
const _hoisted_35 = { class: "color" };
const _hoisted_36 = {
  key: 2,
  class: "tips"
};
const _hoisted_37 = {
  key: 4,
  class: "light-show-canvas-box"
};
const _hoisted_38 = {
  key: 5,
  class: "keypadsBox"
};
const _hoisted_39 = {
  key: 0,
  class: "btnsBox flex column flex-end"
};
const _hoisted_40 = { class: "flex-1 oh" };
const _hoisted_41 = ["src"];
const _hoisted_42 = {
  key: 1,
  class: "name"
};
const _hoisted_43 = ["onDrop", "onClick"];
const _hoisted_44 = {
  key: 0,
  class: "advancedName"
};
const _hoisted_45 = ["src"];
const _hoisted_46 = {
  key: 2,
  class: "name"
};
const _hoisted_47 = {
  key: 0,
  class: "tips"
};
const _hoisted_48 = {
  key: 1,
  class: "tips"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "keypads",
  props: {
    // 左侧菜单当前类型
    leftType: {
      type: Number,
      default: 0
    }
  },
  setup(__props) {
    const { t } = useI18n(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, deviceBasicData, showLoading, keypadLevel, isShowKeypads, loadingCallback, isPopup, popupType } = storeToRefs(indexInfoStore), props = __props;
    const dragTargetRef = ref(null), timerColor = ref(null), keySetChooseData = inject("keySetChooseData"), isCleanChooseKey = inject("isCleanChooseKey"), classifyComb = inject("classifyComb"), advancedType = inject("advancedType"), advancedClickData = inject("advancedClickData"), customLightColor = inject("customLightColor"), isShowLightTip = inject("isShowLightTip"), lightType = inject("lightType"), lightModeCustom = inject("lightModeCustom"), lightModeRhythm = inject("lightModeRhythm"), magneticAxisType = inject("magneticAxisType"), isPreset = inject("isPreset"), presetKeysData = inject("presetKeysData"), lightShowColors = inject("lightShowColors"), isCloud = inject("isCloud"), cloudType = inject("cloudType"), cloudKeysData = inject("cloudKeysData"), magneticAxisKeys = inject("magneticAxisKeys"), cloudBtnType = inject("cloudBtnType");
    let chooseKey = ref(void 0), navIndex = ref(0), isPlay = ref(false), timerTravel = ref(null);
    watch(() => props.leftType, async (newVal) => {
      if (isPlay.value || timerTravel.value) {
        handleSaveTravel();
      }
      keySetChooseData.value = void 0;
      chooseKey.value = void 0;
      keypadLevel.value = 0;
      lightType.value = 0;
      advancedType.value = 0;
      if (newVal === 2) {
        if (["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
          if (timerColor.value) {
            clearInterval(timerColor.value);
            timerColor.value = null;
          }
          timerColor.value = setInterval(() => {
            serve.value.getLightingCustom();
          }, ["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? 300 : 200);
        }
      } else {
        if (timerColor.value) {
          clearInterval(timerColor.value);
          timerColor.value = null;
        }
      }
    });
    watch(() => keypadLevel.value, async (newVal) => {
      await serve.value?.setLevel?.(newVal);
    });
    watch(() => lightType.value, (newVal) => {
      if (timerColor.value) {
        clearInterval(timerColor.value);
        timerColor.value = null;
      }
      if (props.leftType === 2 && ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        if (newVal === 0) {
          timerColor.value = setInterval(() => {
            serve.value.getLightingCustom();
          }, ["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? 300 : 200);
        } else if (newVal === 1 && !["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
          timerColor.value = setInterval(() => {
            serve.value.getDecorateCustom();
          }, 80);
        }
      }
    });
    watch(() => isShowKeypads.value, (newVal) => {
      if (newVal) {
        navIndex.value = 0;
      }
    });
    watch(() => isCleanChooseKey.value, (newVal) => {
      if (newVal) {
        chooseKey.value = void 0;
        isCleanChooseKey.value = false;
      }
    });
    const lightCanvasKeyData = computed(() => {
      const title = deviceBasicData.value.title;
      if (title === "vgn-f75") return keyData$1;
      if (["vgn-neon75-flash", "vgn-neon75-extreme"].includes(title)) return keyData$2;
      if (title === "vgn-extreme-flash") return keyData$3;
      if (title === "vgn-neon68-extreme") return keyData$4;
      if (["vgn-flash68", "vgn-flash68+"].includes(title)) return Flash68KeyData;
      if (title === "vgn-V98ProV4") return V98ProV4KeyData;
      if (title === "vgn-V87ProV2") return V87ProV2KeyData;
      return keyData$1;
    });
    const loopCount = computed(() => {
      return ["vgn-neon68-extreme"].includes(deviceBasicData.value.title) ? 50 : 52;
    });
    const macrolist = computed(() => {
      let arr = [];
      const macroData = getCache("macro-" + deviceBasicData.value.title);
      if (macroData) {
        arr = lodashExports.cloneDeep(JSON.parse(macroData).list) || [];
      }
      return arr;
    });
    const getMacroName = (val) => {
      let name = "Macro";
      if (macrolist.value && macrolist.value.length > 0) {
        let obj = void 0;
        if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title)) {
          obj = macrolist.value.filter((item) => item.id === val)[0];
        } else {
          obj = macrolist.value[val];
        }
        if (obj) {
          name = obj.name;
        }
      }
      return name;
    };
    const getMacroId = (val) => {
      let id = -1;
      if (macrolist.value && macrolist.value.length > 0) {
        let obj = void 0;
        obj = macrolist.value[val];
        if (obj) {
          id = obj.id;
        }
      }
      return id;
    };
    const initkeyboardKeys = computed(() => {
      let arr = [];
      if (deviceBasicData.value.title === "vgn-f75") {
        arr = keyData$1;
      } else if (["vgn-neon75-flash", "vgn-neon75-extreme"].includes(deviceBasicData.value.title)) {
        arr = props.leftType === 2 ? lodashExports.cloneDeep(keyData$2).filter((item) => item.keyCode !== 32 || item.keyCode === 32 && item.isSpecial) : lodashExports.cloneDeep(keyData$2).filter((item) => !item.isSpecial);
      } else if (deviceBasicData.value.title === "vgn-extreme-flash") {
        arr = props.leftType === 2 ? lodashExports.cloneDeep(keyData$3).filter((item) => item.keyCode !== 32 || item.keyCode === 32 && item.isSpecial) : lodashExports.cloneDeep(keyData$3).filter((item) => !item.isSpecial);
      } else if (deviceBasicData.value.title === "vgn-S99") {
        arr = S99KeyData;
      } else if (deviceBasicData.value.title === "vgn-V98ProV2") {
        arr = V98ProV2KeyData;
      } else if (deviceBasicData.value.title === "vgn-V98Pro") {
        arr = V98ProKeyData;
      } else if (deviceBasicData.value.title === "vgn-V87") {
        arr = V87KeyData;
      } else if (deviceBasicData.value.title === "vgn-S87") {
        arr = S87KeyData;
      } else if (deviceBasicData.value.title === "vgn-VXE75") {
        arr = VXE75KeyData;
      } else if (deviceBasicData.value.title === "vgn-VXE75V2") {
        arr = VXE75V2KeyData;
      } else if (deviceBasicData.value.title === "vgn-N75Pro") {
        arr = N75ProKeyData;
      } else if (deviceBasicData.value.title === "vgn-V98ProV3") {
        arr = V98ProV3KeyData;
      } else if (["vgn-neon75-ry", "vgn-neon75He-ry"].includes(deviceBasicData.value.title)) {
        arr = keyData$5;
        if ([8205, 10757, 8207].includes(deviceBasicData.value.pid)) {
          arr = keyData;
        }
      } else if (deviceBasicData.value.title === "vgn-V87Pro") {
        arr = V87ProKeyData;
      } else if (deviceBasicData.value.title === "vgn-neon75-rycj") {
        arr = keyData$6;
      } else if (deviceBasicData.value.title === "vgn-V87V2") {
        arr = V87V2KeyData;
      } else if (deviceBasicData.value.title === "vgn-V98ProV3WPS") {
        arr = V98ProV3WpsKeyData;
      } else if (deviceBasicData.value.title === "vgn-neon68-extreme") {
        arr = props.leftType === 2 ? lodashExports.cloneDeep(keyData$4).filter((item) => item.keyCode !== 32 || item.keyCode === 32 && item.isSpecial) : lodashExports.cloneDeep(keyData$4).filter((item) => !item.isSpecial);
      } else if (deviceBasicData.value.title === "vgn-neon68-extreme-ry") {
        arr = keyData$7;
      } else if (deviceBasicData.value.title === "vgn-N75V2") {
        arr = N75V2KeyData;
      } else if (deviceBasicData.value.title === "vgn-V108") {
        arr = V108KeyData;
      } else if (["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        arr = props.leftType === 2 ? lodashExports.cloneDeep(Flash68KeyData).filter((item) => item.value !== null && !item.isMedia && (item.name !== "" && item.keyCode !== 32 || item.keyCode === 32 && item.isSpecial)) : lodashExports.cloneDeep(Flash68KeyData).filter((item) => item.name !== "" && item.value !== null && !item.isMedia && !item.isSpecial);
      } else if (deviceBasicData.value.title === "vgn-V98ProV4") {
        arr = V98ProV4KeyData;
      } else if (deviceBasicData.value.title === "vgn-V87ProV2") {
        arr = V87ProV2KeyData;
      } else if (deviceBasicData.value.title === "vgn-V108Pro") {
        arr = V108ProKeyData;
      } else if (deviceBasicData.value.title === "vgn-N87") {
        arr = N87KeyData;
      }
      return lodashExports.cloneDeep(arr);
    });
    const keyboardKeys = computed(() => {
      let list = [], keyCodeMap = [], allKeys = [];
      if (["vgn-f75"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(f75KeyCodeMap);
      } else if (["vgn-neon75-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(neon75KeyCodeMap);
      } else if (["vgn-extreme-flash"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(extremeFlashKeyCodeMap);
      } else if (["vgn-V98ProV3", "vgn-V87Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(byKeyCodeMap1);
      } else if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(neon75RyKeyCodeMap);
      } else if (["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(flash68KeyCodeMap);
      } else if (["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(byKeyCodeMap2);
      } else if (["vgn-N87"].includes(deviceBasicData.value.title)) {
        keyCodeMap = lodashExports.cloneDeep(yjxKeyCodeMap);
      } else {
        keyCodeMap = lodashExports.cloneDeep(wsKeyCodeMap);
      }
      keyCodeMap.forEach((item) => {
        if (item.child) {
          allKeys.push(...item.child);
        }
      });
      let arr = deviceInfo.value && deviceInfo.value.fn1 || [];
      if (initkeyboardKeys.value && initkeyboardKeys.value.length > 0 && arr.length > 0) {
        if (deviceInfo.value) {
          arr = keypadLevel.value === 1 ? deviceInfo.value.fn2 : keypadLevel.value === 2 ? deviceInfo.value.fn3 : keypadLevel.value === 3 ? deviceInfo.value.fn4 : deviceInfo.value.fn1;
        }
        if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
          list = initkeyboardKeys.value.map((item, index) => {
            const oldObj = arr.filter((citem) => citem.key === item.value)[0];
            let searchObj = allKeys.filter((citem) => citem.value === oldObj?.value)[0];
            let obj = {
              left: item.left,
              top: item.top,
              width: item.width,
              height: item.height
            };
            if (item.type) {
              obj.type = item.type;
            }
            if (item.isFnDisable) {
              obj.isFnDisable = true;
            }
            if (item.isSpecial) {
              obj.isSpecial = true;
            }
            if (["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
              obj.index = item.index;
            }
            if (!searchObj) {
              if (!["vgn-f75"].includes(deviceBasicData.value.title) && oldObj?.value === 0 || ["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
                searchObj = {
                  keyCode: null,
                  code: "",
                  key: "",
                  name: " ",
                  value: 0
                };
              } else {
                searchObj = allKeys.filter((citem) => citem.value === (["vgn-f75"].includes(deviceBasicData.value.title) ? 0 : 1))[0];
              }
            }
            obj = {
              ...searchObj,
              ...obj
            };
            if (!["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title) && oldObj?.macroId) {
              obj.macroName = getMacroName(oldObj.macroId);
              obj.delay = oldObj.delay || 1;
              obj.macroId = oldObj.macroId;
              obj.mode = oldObj.mode;
              obj.num = oldObj.num;
            }
            if (["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title) && oldObj?.macroId !== void 0 && oldObj?.macroId !== null) {
              obj.macroId = getMacroId(oldObj.macroId);
              obj.macroName = getMacroName(oldObj.macroId);
              obj.mode = oldObj.mode;
              obj.num = oldObj.num;
            }
            if (oldObj?.modifiers?.length > 0) {
              obj.isCombs = true;
              obj.modifierArr = [oldObj.modifiers.includes(224), oldObj.modifiers.includes(225), oldObj.modifiers.includes(226), oldObj.modifiers.includes(227)];
              let str = "";
              str += obj.modifierArr[0] ? "Ctrl + " : "";
              str += obj.modifierArr[1] ? "Shift + " : "";
              str += obj.modifierArr[2] ? "Alt + " : "";
              str += obj.modifierArr[3] ? "Win + " : "";
              obj.combsName = str + obj.name;
            }
            return obj;
          });
        } else {
          list = initkeyboardKeys.value.map((item, index) => {
            if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title) && item.value === null) {
              return item;
            }
            const oldObj = arr.filter((citem) => JSON.stringify(citem.key) === JSON.stringify(item.value))[0];
            const searchObj = allKeys.filter((citem) => JSON.stringify(citem.value) === JSON.stringify(oldObj?.value))[0];
            let obj = {
              index: item.index,
              left: item.left,
              top: item.top,
              width: item.width,
              height: item.height
            };
            if (item.type) {
              obj.type = item.type;
            }
            if (item.isFnDisable) {
              obj.isFnDisable = true;
            }
            if (item.isMedia) {
              obj.isMedia = true;
            }
            if (item.isSpecial) {
              obj.isSpecial = true;
            }
            if (!searchObj) {
              let searchJoystick = void 0;
              if (["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
                searchJoystick = gameHandleKeyAB.filter((citem) => JSON.stringify(citem.value) === JSON.stringify(oldObj?.value))[0];
                if (searchJoystick) {
                  obj = {
                    ...searchJoystick,
                    ...obj
                  };
                  obj.isJoystick = true;
                }
              }
              if (!searchJoystick) {
                let searchObjs = allKeys.filter((citem) => JSON.stringify(citem.value) === JSON.stringify(item.value))[0];
                if (!searchObjs) {
                  searchObjs = item;
                }
                obj = {
                  ...searchObjs,
                  ...obj
                };
              }
              if (["vgn-V98ProV3", "vgn-V87Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(deviceBasicData.value.title)) {
                if (oldObj.value[0] === 3) {
                  obj.macroId = getMacroId(oldObj.value[3]);
                  obj.macroName = getMacroName(oldObj.value[3]);
                  obj.mode = oldObj.value[1];
                  obj.num = oldObj.value[2];
                }
                if (oldObj.value[0] === 1 && oldObj.value[1] === 1 && oldObj.value[3] !== 0) {
                  obj.isFire = true;
                  obj.fireDelay = oldObj.value[3];
                  obj.fireNum = oldObj.value[2] === 255 ? 0 : oldObj.value[2] - 1;
                }
                if (oldObj.value[0] === 0 && oldObj.value[1] !== 0) {
                  if (oldObj.wps) {
                    obj.wps = true;
                  } else {
                    obj.isCombination = true;
                    obj.combinationKey = oldObj.value[3];
                    obj.modifire = oldObj.value[1];
                  }
                }
              } else if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title)) {
                if (oldObj.value[0] === 0) {
                  let str = [];
                  const s1 = oldObj.value[1] ? keyCodeMap[0].child.filter((k) => k.value[2] === oldObj.value[1])[0] : void 0;
                  const s2 = oldObj.value[2] ? keyCodeMap[0].child.filter((k) => k.value[2] === oldObj.value[2])[0] : void 0;
                  const s3 = oldObj.value[3] ? keyCodeMap[0].child.filter((k) => k.value[2] === oldObj.value[3])[0] : void 0;
                  str = [s1 && s1.name || "", s2 && s2.name || "", s3 && s3.name || ""].filter((s) => s !== "");
                  obj.name = str.join(" + ");
                }
                if (oldObj.value[0] === 9) {
                  obj.macroId = getMacroId(oldObj.value[2]);
                  obj.macroName = getMacroName(oldObj.value[2]);
                  obj.mode = oldObj.value[1] || 0;
                  obj.num = oldObj.value[3] || 1;
                }
              } else if (["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
                if (oldObj?.value[0] === 112) {
                  obj.macroId = getMacroId(oldObj.value[1]);
                  obj.macroName = getMacroName(oldObj.value[1]);
                  obj.mode = oldObj.value[2] || 0;
                }
              } else if (["vgn-N87"].includes(deviceBasicData.value.title)) {
                if (oldObj?.value?.[0] === 112) {
                  obj.macroId = getMacroId(oldObj.value[1]);
                  obj.macroName = getMacroName(oldObj.value[1]);
                  obj.mode = Number(oldObj.value[3]) === 0 ? 1 : Number(oldObj.value[3]);
                  obj.num = oldObj.value[2] || 1;
                }
              } else {
                if (oldObj.value[0] === 112 || oldObj.value[0] === 113) {
                  obj.macroId = getMacroId(oldObj.value[1]);
                  obj.macroName = getMacroName(oldObj.value[1]);
                  obj.mode = oldObj.value[0] === 112 ? oldObj.value[2] : 0;
                  obj.num = oldObj.value[0] === 113 ? oldObj.value[2] : 1;
                }
                if (oldObj.value[0] === 20) {
                  obj.isFire = true;
                  obj.fireDelay = oldObj.value[1];
                  obj.fireNum = oldObj.value[2];
                }
                if (oldObj.value[0] === 32 && oldObj.value[1] !== 0) {
                  obj.isCombination = true;
                  obj.combinationKey = oldObj.value[2];
                  obj.modifire = oldObj.value[1];
                }
              }
            } else {
              obj = {
                ...searchObj,
                ...obj
              };
            }
            return obj;
          });
          if (["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
            if (props.leftType !== 2) {
              return list.filter((item) => item.name !== "");
            }
          } else if (!["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title)) {
            return list.filter((item) => item.name !== "");
          }
        }
      }
      return list;
    });
    const advancedkeyboardList = computed(() => {
      let arr = [];
      if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
        arr = ["vgn-neon75-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title) ? lodashExports.cloneDeep(neon75KeyCodeMap) : ["vgn-extreme-flash"].includes(deviceBasicData.value.title) ? lodashExports.cloneDeep(extremeFlashKeyCodeMap) : ["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title) ? lodashExports.cloneDeep(byKeyCodeMap2) : lodashExports.cloneDeep(f75KeyCodeMap);
        arr.forEach((item) => {
          if (item.child) {
            item.child = item.child.map((citem) => {
              if (citem.isAdvancedHide) {
                return "";
              }
              return citem;
            }).filter((citem) => citem !== "");
          }
        });
        if (["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title)) {
          arr = arr.filter((item, index) => index < 2);
        } else if (["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
          arr = arr.filter((item, index) => index !== arr.length - 1);
        } else {
          arr = arr.filter((item, index) => index !== 3 && index !== arr.length - 1 && index !== arr.length - 2);
        }
      } else {
        arr = ["vgn-V98ProV3", "vgn-V87Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(deviceBasicData.value.title) ? lodashExports.cloneDeep(byKeyCodeMap1) : ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title) ? lodashExports.cloneDeep(neon75RyKeyCodeMap) : ["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? lodashExports.cloneDeep(flash68KeyCodeMap) : lodashExports.cloneDeep(wsKeyCodeMap);
        arr = [arr[0]];
        arr.forEach((item) => {
          if (item.child) {
            item.child.forEach((citem) => {
              const obj = initkeyboardKeys.value.filter((ccitem) => JSON.stringify(ccitem.value) === JSON.stringify(citem.value))[0];
              if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
                if (obj) {
                  citem.index = obj.index;
                } else {
                  citem.isDisabled = true;
                }
              }
            });
          }
        });
      }
      return arr;
    });
    const customLightColorKey = computed(() => {
      let arr = [];
      if (initkeyboardKeys.value.length > 0) {
        if (deviceInfo.value.customLighting && deviceInfo.value.customLighting.length > 0) {
          if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
            arr = initkeyboardKeys.value.map((item) => {
              const obj = deviceInfo.value.customLighting.filter((c) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(c.keyValue) === JSON.stringify(item.value) && c.index === item.index : c.keyValue === item.value)[0];
              if (obj) {
                if (["vgn-f75", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
                  return {
                    r: obj.r,
                    g: obj.g,
                    b: obj.b
                  };
                } else {
                  return {
                    r: obj.r,
                    g: obj.g,
                    b: obj.b,
                    isCustom: obj.isCustom
                  };
                }
              } else {
                return null;
              }
            });
          } else {
            arr = initkeyboardKeys.value.filter((item) => !["vgn-V87V2", "vgn-N75V2"].includes(deviceBasicData.value.title) ? item.name : item.name || item.isMedia).map((item) => {
              const obj = deviceInfo.value.customLighting.filter((c) => ["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title) ? c.keyValue === item.value : JSON.stringify(c.keyValue) === JSON.stringify(item.value))[0];
              if (obj) {
                return {
                  r: obj.r,
                  g: obj.g,
                  b: obj.b
                };
              } else {
                return null;
              }
            });
          }
        }
      }
      return arr;
    });
    const decorativeLight = computed(() => {
      let arr = [];
      if (["vgn-neon75-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title) && props.leftType === 2 && deviceInfo.value.decorateCustomLighting?.length > 0) {
        arr = deviceInfo.value.decorateCustomLighting.map((item) => {
          return {
            r: item.R,
            g: item.G,
            b: item.B,
            isCustom: item.isCustom
          };
        });
      }
      return arr;
    });
    const advancedKeys = computed(() => {
      let list = [];
      if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
        if (initkeyboardKeys.value && initkeyboardKeys.value.length > 0) {
          if (deviceInfo.value && deviceInfo.value.advancedKey && deviceInfo.value.advancedKey.length > 0) {
            list = initkeyboardKeys.value.map((item) => {
              const searchObj = deviceInfo.value.advancedKey.filter((citem) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title) ? JSON.stringify(citem.keyValue) === JSON.stringify(item.value) : ["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(citem.keyValue) === JSON.stringify(item.value) && citem.level === keypadLevel.value : citem.keyValue === item.value)[0];
              return searchObj;
            });
          }
        }
      }
      return list;
    });
    const travelKeys = computed(() => {
      let list = [];
      if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        if (initkeyboardKeys.value) {
          if (deviceInfo.value?.performanceModes?.length > 0) {
            list = initkeyboardKeys.value.map((item, index) => {
              const searchObj = deviceInfo.value.performanceModes.filter((citem) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(citem.keyValue) === JSON.stringify(item.value) && citem.keyIndex === item.index : citem.keyValue === item.value)[0];
              return searchObj;
            });
          }
        }
      }
      return list;
    });
    const presetKeys = computed(() => {
      let list = [];
      if (["vgn-f75", "vgn-neon75-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        const arr = lodashExports.cloneDeep(cloudKeysData.value?.length > 0 ? cloudKeysData.value : presetKeysData.value);
        if (initkeyboardKeys.value?.length > 0 && arr?.length > 0) {
          list = initkeyboardKeys.value.map((item, index) => {
            const searchObj = arr?.filter((citem) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(citem.keyValue) === JSON.stringify(item.value) && citem.keyIndex === item.index : citem.keyValue === item.value)[0];
            return searchObj;
          });
        }
      }
      return list;
    });
    const travelCalibrationsKeys = computed(() => {
      let list = [];
      if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        if (props.leftType === 7 && initkeyboardKeys.value) {
          if (deviceInfo.value?.calibrations?.length > 0) {
            list = initkeyboardKeys.value.map((item, index) => {
              const searchObj = deviceInfo.value.calibrations.filter((citem) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(citem.keyValue) === JSON.stringify(item.value) && citem.keyIndex === item.index : citem.keyValue === item.value)[0];
              return searchObj;
            });
          }
        }
      }
      return list;
    });
    const textColor = (color) => {
      const brightness = (color.r * 299 + color.g * 587 + color.b * 114) / 1e3;
      return brightness > 128 ? "#000" : "#fff";
    };
    async function handleReset() {
      await withLoading(async () => {
        await serve.value.clearAllKey();
      });
    }
    async function handleMode(val) {
      if (val === deviceInfo.value?.systemMode) {
        return false;
      }
      showLoading.value = true;
      keypadLevel.value = 0;
      await serve.value.switchSystemMode(val);
      keySetChooseData.value = void 0;
      chooseKey.value = void 0;
      setTimeout(() => {
        showLoading.value = false;
      }, 1500);
    }
    async function handleLevel(val) {
      if (val === keypadLevel.value) {
        return false;
      }
      showLoading.value = true;
      keypadLevel.value = val;
      chooseKey.value = void 0;
      keySetChooseData.value = void 0;
      setTimeout(() => {
        showLoading.value = false;
      }, 1500);
    }
    function handleDrag(event, item) {
      if (event === null) {
        advancedClickData.value = lodashExports.cloneDeep(item);
        return;
      }
      event.dataTransfer.setData("text/plain", JSON.stringify(item));
      const crt = event.target.cloneNode(true);
      crt.style.cssText = `
      position: absolute;
      top: -1000px;
      padding: 10px 6px;
      min-width: 50px;
      height: 50px;
      line-height: 20px;
      font-size: 14px;
      color: #fff;
      text-align: center;
      font-family: 'HarmonyOS_Sans_SC_Medium';
      background: rgba(255, 255, 255, 0.4);
      border-radius: 4px;
      filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.15));
      backdrop-filter: blur(12.5px);
    `;
      document.body.appendChild(crt);
      event.dataTransfer.setDragImage(crt, 20, 20);
      setTimeout(() => {
        document.body.removeChild(crt);
      }, 0);
    }
    function handleDragOver(event) {
      if (props.leftType === 1 || props.leftType === 10) {
        event.preventDefault();
      } else {
        return;
      }
    }
    async function handleDrop(event, item, index) {
      if (props.leftType !== 1 && props.leftType !== 10) {
        return false;
      }
      await withLoading(async () => {
        const data = JSON.parse(event.dataTransfer.getData("text/plain"));
        if (["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title)) {
          if (data.isMacro) {
            if (["vgn-f75"].includes(deviceBasicData.value.title) && keyboardKeys.value.filter((item2) => item2.macroId).length >= 8) {
              return msg(t("macroKeyboardBindTip"));
            }
            let obj = {
              index: data.id,
              layout: keypadLevel.value,
              mode: data.mode || 0,
              key: initkeyboardKeys.value[index].value,
              num: data.num || 1
            };
            if (["vgn-f75"].includes(deviceBasicData.value.title)) {
              obj.delay = data.delay || 1;
            }
            if (["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title)) {
              obj.num = obj.mode === 4 || obj.mode === 5 ? 65535 : obj.num;
            }
            const macroData = data.content && data.content.map((item2, index2, array) => {
              let delay2 = item2.delay;
              if (["vgn-f75"].includes(deviceBasicData.value.title)) {
                delay2 = index2 === 0 ? 0 : array[index2 - 1].delay;
              }
              const timeField = ["vgn-f75"].includes(deviceBasicData.value.title) ? "timeDifference" : "delay";
              return {
                keyCode: item2.value,
                [timeField]: delay2,
                status: item2.keyStatus
              };
            });
            const result = await serve.value.setMacro(obj, macroData);
            if (result === false) {
              return msg(t("setFail"));
            }
          } else {
            const setKey = {
              key: initkeyboardKeys.value[index].value,
              // 需要被改按键原始值
              layout: keypadLevel.value,
              value: data.value
              // 按键改成值
            };
            let isMacro = 0;
            if (item.macroId) {
              isMacro = 1;
            }
            await serve.value.setKey(setKey, isMacro);
          }
        } else if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title)) {
          if (data.isMacro) {
            let obj = {
              layout: keypadLevel.value,
              keyIndex: item.index,
              macroIndex: data.index,
              macroType: data.mode,
              repeat: data.num,
              actions: data.content && data.content.map((item2, index2, array) => {
                return {
                  keyCode: item2.value,
                  delay: item2.delay,
                  status: item2.keyStatus
                };
              }) || []
            };
            const result = await serve.value.setMacro(obj);
            if (result === false) {
              return msg(t("setFail"));
            }
          } else {
            const setKey = {
              key: item.index,
              layout: keypadLevel.value,
              value: data.value
            };
            await serve.value.setKey(setKey);
          }
        } else {
          if (data.isMacro) {
            let obj = {
              key: item.index,
              layout: keypadLevel.value
            };
            if (["vgn-V98ProV3", "vgn-V87Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(deviceBasicData.value.title)) {
              obj.value = [3, data.mode, Number(data.mode) === 1 ? data.num : 1, Number(data.index)];
            } else if (["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
              obj.value = [
                112,
                Number(data.index),
                data.mode === 0 ? data.num ?? 1 : data.mode === 1 ? 0 : 255
              ];
            } else if (["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(deviceBasicData.value.title)) {
              obj.value = initkeyboardKeys.value[index].value;
              obj.mode = data.mode || 0;
              obj.macroId = Number(data.index);
              obj.num = data.num || 1;
            } else if (["vgn-N87"].includes(deviceBasicData.value.title)) {
              const loop = Number(data.mode) === 1 ? Math.min(Math.max(Number(data.num) || 1, 1), 255) : 0;
              const repeat = Number(data.mode) === 1 ? 0 : Number(data.mode);
              obj.value = [112, Number(data.index), loop, repeat];
            } else {
              obj.value = [
                data.mode ? 112 : 113,
                Number(data.index),
                data.mode || data.num
              ];
            }
            const result = await serve.value.setKey(obj);
            if (result === false) {
              return msg(t("setFail"));
            }
          } else {
            const setKey = {
              key: item.index,
              layout: keypadLevel.value,
              value: data.value
            };
            await serve.value.setKey(setKey);
          }
        }
      });
    }
    function handleDragend(event) {
      event.target.classList.remove("dragging");
    }
    async function handleKeyClick(index) {
      if (props.leftType === 1 || props.leftType === 8 || props.leftType === 10) {
        let list = lodashExports.cloneDeep(initkeyboardKeys.value);
        if (["vgn-V87V2"].includes(deviceBasicData.value.title)) {
          list = list.filter((item) => item.name !== "" || item.name === "" && item.isMedia);
        } else if (!["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
          list = list.filter((item) => item.name !== "");
        }
        if (index === chooseKey.value?.curIndex) {
          chooseKey.value = void 0;
          keySetChooseData.value = void 0;
        } else {
          chooseKey.value = lodashExports.cloneDeep({ ...list[index], curIndex: index });
          keySetChooseData.value = lodashExports.cloneDeep({ ...keyboardKeys.value[index], originalName: list[index].name, originalVal: list[index].value, curIndex: index });
        }
      } else if (props.leftType === 6) {
        let obj = {};
        if (initkeyboardKeys.value[index]) {
          if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
            obj.index = initkeyboardKeys.value[index].index;
          }
          obj.value = initkeyboardKeys.value[index].value;
        }
        let arr = lodashExports.cloneDeep(magneticAxisKeys.value);
        if (arr.filter((item) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(item.value) === JSON.stringify(obj.value) : item.value === obj.value).length > 0) {
          arr = arr.filter((item) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? JSON.stringify(item.value) !== JSON.stringify(obj.value) : item.value !== obj.value);
        } else {
          if (travelKeys.value[index]) {
            obj = { ...obj, ...travelKeys.value[index] };
          }
          arr.push(obj);
        }
        magneticAxisKeys.value = lodashExports.cloneDeep(arr);
      }
    }
    async function handleBtnClick(type) {
      if (type === 5) {
        if (magneticAxisKeys.value.length > 0) {
          const keyValueArray = magneticAxisKeys.value.map((i) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? i.index : i.value);
          await serve.value.resetDistance(keyValueArray);
        }
        return false;
      }
      if (type === 6 || type === 7 || type === 8) {
        cloudBtnType.value = null;
        setTimeout(() => {
          cloudBtnType.value = type === 6 ? 0 : type === 7 ? 1 : 2;
        }, 0);
        return false;
      }
      if (type === 0) {
        magneticAxisKeys.value = [];
      } else if (type === 4) {
        magneticAxisKeys.value = initkeyboardKeys.value.map((item) => {
          let obj = ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? { index: item.index, value: item.value } : { value: item.value };
          const searchObj = travelKeys.value.filter((citem) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? citem.keyIndex === obj.index && JSON.stringify(citem.keyValue) === JSON.stringify(obj.value) : citem.keyValue === obj.value)[0];
          obj = { ...obj, ...searchObj };
          return obj;
        }).filter((item) => item.value !== null);
      } else {
        magneticAxisKeys.value = [];
        const arr1 = initkeyboardKeys.value.filter((item) => type === 3 ? Number(item.type) === 1 || Number(item.type) === type : Number(item.type) === type).map((item) => {
          let obj = ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? { index: item.index, value: item.value } : { value: item.value };
          const searchObj = travelKeys.value.filter((citem) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? citem.keyIndex === obj.index && JSON.stringify(citem.keyValue) === JSON.stringify(obj.value) : citem.keyValue === obj.value)[0];
          obj = { ...obj, ...searchObj };
          return obj;
        });
        const arr2 = magneticAxisKeys.value.filter((item) => !(["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? arr1.some((citem) => JSON.stringify(citem.value) === JSON.stringify(item.value)) : arr1.includes(item.value)));
        magneticAxisKeys.value = [...arr1, ...arr2];
      }
    }
    async function handleLightColor(data, index) {
      await withLoading(async () => {
        let param = {};
        if (["vgn-f75"].includes(deviceBasicData.value.title)) {
          param = {
            key: initkeyboardKeys.value[index].value,
            ...hex2rgb(customLightColor.value)
          };
        } else if (["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(deviceBasicData.value.title)) {
          const hex = rgb2hex({ r: customLightColorKey.value[index].r, g: customLightColorKey.value[index].g, b: customLightColorKey.value[index].b });
          if (customLightColorKey.value[index].isCustom && hex === customLightColor.value.toUpperCase()) {
            param = {
              key: initkeyboardKeys.value[index].value,
              ...hex2rgb(customLightColor.value),
              isCustom: false
            };
          } else {
            param = {
              key: initkeyboardKeys.value[index].value,
              ...hex2rgb(customLightColor.value),
              isCustom: true
            };
          }
        } else if (["vgn-V87", "vgn-V87Pro"].includes(deviceBasicData.value.title)) {
          param = {
            colorIndex: customLightColor.value,
            index: data.index
          };
        } else if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
          param = {
            key: data.index,
            ...hex2rgb(customLightColor.value)
          };
        } else {
          param = {
            ...hex2rgb(customLightColor.value),
            index: data.index
          };
        }
        await serve.value.customSetLighting(param);
      });
    }
    async function handleDecorativeColor(index) {
      await withLoading(async () => {
        let param = {};
        const hex = rgb2hex({ r: decorativeLight.value[index].r, g: decorativeLight.value[index].g, b: decorativeLight.value[index].b });
        if (decorativeLight.value[index].isCustom && hex === customLightColor.value.toUpperCase()) {
          param = {
            key: index,
            ...hex2rgb(customLightColor.value),
            isCustom: false
          };
        } else {
          param = {
            key: index,
            ...hex2rgb(customLightColor.value),
            isCustom: true
          };
        }
        await serve.value.setDecorateCustom(param);
      });
    }
    function handleNav(index) {
      navIndex.value = index;
    }
    async function handlePlay() {
      if (isPlay.value) {
        handleSaveTravel();
      } else {
        if (["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(deviceBasicData.value.title) && deviceInfo.value.dongle) {
          isPopup.value = true;
          popupType.value = "calibrations";
          return false;
        }
        isPlay.value = true;
        showLoading.value = true;
        const result = await serve.value.calibrationStart();
        if (result == true) {
          showLoading.value = false;
        }
        timerTravel.value = setInterval(async () => {
          const { calibrations } = await serve.value.getRm6X21Calibration();
          deviceInfo.value.calibrations = calibrations || [];
        }, 50);
      }
    }
    async function handleSaveTravel() {
      isPlay.value = false;
      clearInterval(timerTravel.value);
      timerTravel.value = null;
      showLoading.value = true;
      const result = await serve.value.calibrationEnd();
      if (result == true) {
        showLoading.value = false;
      }
    }
    onMounted(() => {
      if (props.leftType === 2 && ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title)) {
        if (timerColor.value) {
          clearInterval(timerColor.value);
          timerColor.value = null;
        }
        timerColor.value = setInterval(() => {
          serve.value.getLightingCustom();
        }, ["vgn-flash68", "vgn-flash68+"].includes(deviceBasicData.value.title) ? 300 : 200);
      }
    });
    onUnmounted(() => {
      keypadLevel.value = 0;
      serve.value?.setLevel?.(0);
      if (timerColor.value) {
        clearInterval(timerColor.value);
        timerColor.value = null;
      }
      if (isPlay.value || timerTravel.value) {
        handleSaveTravel();
      }
    });
    return (_ctx, _cache) => {
      const _component_el_tooltip = ElTooltip;
      return unref(isShowKeypads) ? (openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: normalizeClass(["opsKeypadsBox flex column center align-center", { "other": ["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(unref(deviceBasicData).title) && ![6, 8].includes(unref(advancedType)) && !unref(classifyComb) }])
        }, [
          createBaseVNode("div", {
            class: normalizeClass(["inside", { "others flex wrap": unref(navIndex) !== 0 }])
          }, [
            unref(navIndex) === 0 ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(advancedkeyboardList.value[unref(navIndex)].child, (item, index) => {
              return openBlock(), createElementBlock(Fragment, null, [
                !["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) && unref(advancedType) === 2 && item.isModifier || ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) && item.isDisabled || ["vgn-extreme-flash"].includes(unref(deviceBasicData).title) && item.isDisabled && unref(advancedType) === 5 || ["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) && (unref(advancedType) === 9 && item.isModifier || (unref(advancedType) === 6 || unref(advancedType) === 8) && item.isDisabledRsSocd) || ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData).title) && item.isModifier && unref(classifyComb) ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "keyItem disabled flex align-center center",
                  style: normalizeStyle("left: " + item.left + "px; top: " + item.top + "px; width: " + item.width + "px; height: " + item.height + "px; color: " + unref(RGBA)(unref(themeInfo).color, 0.7) + ";")
                }, toDisplayString(_ctx.$t(item.name)), 5)) : (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: "keyItem flex align-center center",
                  style: normalizeStyle("left: " + item.left + "px; top: " + item.top + "px; width: " + item.width + "px; height: " + item.height + "px; color: " + unref(RGBA)(unref(themeInfo).color, 0.7) + ";"),
                  onDragstart: ($event) => handleDrag($event, item),
                  draggable: !(["vgn-V87", "vgn-V87Pro", "vgn-S99", "vgn-V98Pro", "vgn-V98ProV2", "vgn-V98ProV3", "vgn-S87", "vgn-VXE75", "vgn-VXE75V2", "vgn-N75Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(unref(deviceBasicData).title) && unref(advancedType) === 1) ? true : false,
                  onDragend: _cache[0] || (_cache[0] = ($event) => handleDragend($event)),
                  onClick: ($event) => !(["vgn-V87", "vgn-V87Pro", "vgn-S99", "vgn-V98Pro", "vgn-V98ProV2", "vgn-V98ProV3", "vgn-S87", "vgn-VXE75", "vgn-VXE75V2", "vgn-N75Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(unref(deviceBasicData).title) && unref(advancedType) === 1) ? handleDrag(null, item) : ""
                }, toDisplayString(_ctx.$t(item.name)), 45, _hoisted_2))
              ], 64);
            }), 256)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(advancedkeyboardList.value[unref(navIndex)].child, (item, index) => {
              return openBlock(), createElementBlock("div", {
                key: index,
                class: "keyItems flex align-center center",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) }),
                onDragstart: ($event) => handleDrag($event, item),
                draggable: "true",
                onDragend: handleDragend,
                onClick: ($event) => handleDrag(null, item)
              }, toDisplayString(_ctx.$t(item.name)), 45, _hoisted_3);
            }), 128))
          ], 2),
          ["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(unref(deviceBasicData).title) && unref(advancedType) !== 6 && unref(advancedType) !== 8 && !unref(classifyComb) ? (openBlock(), createElementBlock("div", _hoisted_4, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(advancedkeyboardList.value, (item, index) => {
              return openBlock(), createElementBlock("a", {
                key: index,
                class: normalizeClass(["navItem", { "act": unref(navIndex) === index }]),
                onClick: ($event) => handleNav(index)
              }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_5);
            }), 128))
          ])) : createCommentVNode("", true)
        ], 2),
        !(["vgn-V87", "vgn-V87Pro", "vgn-S99", "vgn-V98Pro", "vgn-V98ProV2", "vgn-V98ProV3", "vgn-S87", "vgn-VXE75", "vgn-VXE75V2", "vgn-N75Pro", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(unref(deviceBasicData).title) && unref(advancedType) === 1) ? (openBlock(), createElementBlock("p", _hoisted_6, toDisplayString(_ctx.$t("keySetTip5")), 1)) : createCommentVNode("", true)
      ])) : props.leftType === 2 && unref(lightType) === 0 && (unref(lightModeCustom) || ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title)) ? (openBlock(), createElementBlock("div", _hoisted_7, [
        createBaseVNode("div", {
          class: normalizeClass(["lightKeypadsBox", { "w672": ["vgn-VXE75", "vgn-N75Pro", "vgn-VXE75V2", "vgn-f75", "vgn-extreme-flash", "vgn-neon75-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-N75V2"].includes(unref(deviceBasicData)?.title), "w740": ["vgn-S87", "vgn-V87", "vgn-V87Pro", "vgn-V87V2", "vgn-V87ProV2", "vgn-N87"].includes(unref(deviceBasicData)?.title), "w838": ["vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title), "w846": ["vgn-V98ProV4", "vgn-V108", "vgn-V108Pro"].includes(unref(deviceBasicData)?.title), "w814": ["vgn-S99", "vgn-V98Pro", "vgn-V98ProV2", "vgn-V98ProV3", "vgn-V98ProV3WPS"].includes(unref(deviceBasicData)?.title) }])
        }, [
          _cache[17] || (_cache[17] = createBaseVNode("div", { class: "keyBg wh" }, null, -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(keyboardKeys.value, (item, index) => {
            return openBlock(), createElementBlock(Fragment, null, [
              item.name !== "" && !item.isMedia ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "keyItem flex align-center center",
                style: normalizeStyle("left: " + item.left + "px; top: " + item.top + "px; width: " + item.width + "px; height: " + item.height + "px; cursor: " + (props.leftType === 2 && ["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title) && !unref(lightModeCustom) ? "default" : "pointer")),
                onClick: ($event) => unref(lightModeCustom) ? handleLightColor(item, index) : ""
              }, [
                props.leftType === 2 && !["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData)?.title) && unref(lightModeCustom) && (customLightColorKey.value?.[index] && (customLightColorKey.value[index].r || customLightColorKey.value[index].g || customLightColorKey.value[index].b)) ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: "keyOverlay",
                  style: normalizeStyle({ backgroundColor: `rgba(${customLightColorKey.value[index].r ?? 0}, ${customLightColorKey.value[index].g ?? 0}, ${customLightColorKey.value[index].b ?? 0}, 0.7)` })
                }, null, 4)) : createCommentVNode("", true),
                props.leftType === 2 && (["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData)?.title) || ["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title) && !unref(lightModeCustom)) ? (openBlock(), createElementBlock("div", {
                  key: 1,
                  class: normalizeClass(["keyOverlay", { "disabled": ["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title) && !unref(lightModeCustom) }]),
                  style: normalizeStyle({ backgroundColor: customLightColorKey.value[index] ? `rgb(${customLightColorKey.value[index]?.r ?? 0}, ${customLightColorKey.value[index]?.g ?? 0}, ${customLightColorKey.value[index]?.b ?? 0})` : "" })
                }, null, 6)) : createCommentVNode("", true),
                props.leftType === 2 && ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData)?.title) && customLightColorKey.value?.[index]?.isCustom && !unref(lightModeRhythm) ? (openBlock(), createElementBlock("img", _hoisted_9)) : createCommentVNode("", true),
                item?.isJoystick && unref(handleIcon)[item?.icon] ? (openBlock(), createElementBlock("img", {
                  key: 3,
                  class: "icon",
                  src: unref(handleIcon)[item.icon]
                }, null, 8, _hoisted_10)) : (openBlock(), createElementBlock("p", {
                  key: 4,
                  class: "name",
                  style: normalizeStyle(["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme", "vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title) ? "color: " + textColor({ r: customLightColorKey.value[index]?.r ?? 255, g: customLightColorKey.value[index]?.g ?? 255, b: customLightColorKey.value[index]?.b ?? 255 }) + ";" : "")
                }, toDisplayString(item.isFire ? _ctx.$t("fireKey") : item.isCombination || item.isCombs ? _ctx.$t("combKey") : item.wps ? "WPS" : item.macroName ? item.macroName : _ctx.$t(item.name)), 5))
              ], 12, _hoisted_8)) : createCommentVNode("", true)
            ], 64);
          }), 256))
        ], 2),
        unref(isShowLightTip) ? (openBlock(), createElementBlock("p", _hoisted_11, toDisplayString(unref(lightModeCustom) ? _ctx.$t("keySetLightTip") : _ctx.$t("keySetLightTip1")), 1)) : createCommentVNode("", true)
      ])) : props.leftType === 2 && unref(lightType) === 1 && ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData)?.title) ? (openBlock(), createElementBlock("div", _hoisted_12, [
        createBaseVNode("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(loopCount.value, (index) => {
            return openBlock(), createElementBlock("div", {
              key: index - 1,
              class: "lightItem oh",
              onClick: ($event) => unref(lightModeCustom) ? handleDecorativeColor(index - 1) : ""
            }, [
              createBaseVNode("div", {
                style: normalizeStyle({ background: decorativeLight.value[index - 1] ? `rgb(${decorativeLight.value[index - 1].r ?? 0}, ${decorativeLight.value[index - 1].g ?? 0}, ${decorativeLight.value[index - 1].b ?? 0})` : "#000" }),
                class: "keyOverlay wh"
              }, [
                decorativeLight.value[index - 1]?.isCustom ? (openBlock(), createElementBlock("img", _hoisted_15)) : createCommentVNode("", true)
              ], 4)
            ], 8, _hoisted_14);
          }), 128))
        ]),
        createBaseVNode("p", _hoisted_16, toDisplayString(unref(lightModeCustom) ? _ctx.$t("keySetLightTip2") : _ctx.$t("keySetLightTip1")), 1)
      ])) : props.leftType === 6 || props.leftType === 7 ? (openBlock(), createElementBlock("div", {
        key: 3,
        class: "keypadsBox",
        style: normalizeStyle(props.leftType === 7 ? "padding-bottom: 150px;" : "")
      }, [
        createBaseVNode("div", {
          class: normalizeClass(["travelKeypadsBox", { "w672": ["vgn-VXE75", "vgn-N75Pro", "vgn-VXE75V2", "vgn-f75", "vgn-extreme-flash", "vgn-neon75-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-N75V2"].includes(unref(deviceBasicData)?.title), "w740": ["vgn-S87", "vgn-V87", "vgn-V87Pro", "vgn-V87V2", "vgn-V87ProV2", "vgn-N87"].includes(unref(deviceBasicData)?.title), "w838": ["vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title), "w846": ["vgn-V98ProV4", "vgn-V108", "vgn-V108Pro"].includes(unref(deviceBasicData)?.title), "w814": ["vgn-S99", "vgn-V98Pro", "vgn-V98ProV2", "vgn-V98ProV3", "vgn-V98ProV3WPS"].includes(unref(deviceBasicData)?.title) }])
        }, [
          _cache[30] || (_cache[30] = createBaseVNode("div", { class: "keyBg wh" }, null, -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(keyboardKeys.value, (item, index) => {
            return openBlock(), createElementBlock(Fragment, null, [
              item.name !== "" ? (openBlock(), createBlock(_component_el_tooltip, {
                key: 0,
                class: "name",
                "popper-class": props.leftType === 6 && unref(magneticAxisType) === 0 ? "tooltipStyleleft" : "tooltipStyle",
                content: item.isFire ? _ctx.$t("fireKey") : item.isCombination ? _ctx.$t("combKey") : item.wps ? "WPS" : item.isCombs ? item.combsName : item.macroName ? item.macroName : _ctx.$t(item.name),
                placement: "top",
                offset: 4,
                "show-arrow": false,
                "show-after": 300,
                enterable: false,
                "hide-after": 0
              }, createSlots({
                default: withCtx(() => [
                  createBaseVNode("div", {
                    class: normalizeClass(["keyItem flex align-center center", { "act": unref(magneticAxisKeys).filter((k) => ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? JSON.stringify(k.value) === JSON.stringify(initkeyboardKeys.value[index].value) : k.value === initkeyboardKeys.value[index].value)[0] }]),
                    style: normalizeStyle("left: " + item.left + "px; top: " + item.top + "px; width: " + item.width + "px; height: " + item.height + "px; color: " + unref(RGBA)(unref(themeInfo).color, 0.7) + "; cursor: " + (props.leftType === 6 && presetKeys.value.length <= 0 && !unref(isCloud) ? "pointer" : "default") + ";"),
                    onClick: ($event) => props.leftType === 6 && presetKeys.value.length <= 0 && !unref(isCloud) ? handleKeyClick(index) : ""
                  }, [
                    props.leftType === 7 ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: normalizeClass(["keyOverlay", { "success": travelCalibrationsKeys.value[index]?.type === 1 }])
                    }, null, 2)) : createCommentVNode("", true),
                    props.leftType === 6 && presetKeys.value[index]?.color ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: "keyOverlay",
                      style: normalizeStyle({ background: unref(RGBA)(unref(hex2rgb)(presetKeys.value[index].color), 0.4), boxShadow: `${unref(RGBA)(unref(hex2rgb)(presetKeys.value[index].color), 0.4)} 0px 0px 12px 0px`, border: "0.5px solid rgba(255, 255, 255, 0.2)" })
                    }, null, 4)) : createCommentVNode("", true),
                    unref(magneticAxisType) === 0 && presetKeys.value.length <= 0 ? (openBlock(), createElementBlock("p", _hoisted_18, toDisplayString(props.leftType === 7 ? travelCalibrationsKeys.value[index]?.value ?? "" : ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData).title) && travelKeys.value[index]?.touchMode === "rt" ? travelKeys.value[index]?.rtFirstTouch?.toFixed((travelKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000" : travelKeys.value[index]?.touchMode === "single" || travelKeys.value[index]?.touchMode === "rt" ? travelKeys.value[index]?.singleTravel?.toFixed((travelKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000" : ""), 1)) : createCommentVNode("", true),
                    unref(magneticAxisType) === 0 && presetKeys.value.length > 0 ? (openBlock(), createElementBlock("p", _hoisted_19, toDisplayString(["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData).title) && presetKeys.value[index]?.touchMode === "rt" ? presetKeys.value[index]?.rtFirstTouch?.toFixed(3) ?? "0.000" : presetKeys.value[index]?.touchMode === "single" || presetKeys.value[index]?.touchMode === "rt" ? presetKeys.value[index]?.singleTravel?.toFixed((presetKeys.value[index].precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000" : ""), 1)) : createCommentVNode("", true),
                    props.leftType === 6 && unref(magneticAxisType) === 0 && presetKeys.value.length <= 0 ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                      ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) && travelKeys.value[index]?.touchMode === "single" ? (openBlock(), createElementBlock("p", _hoisted_20, toDisplayString(travelKeys.value[index]?.normalRelease.toFixed((travelKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? 0), 1)) : createCommentVNode("", true),
                      travelKeys.value[index]?.touchMode === "rt" ? (openBlock(), createElementBlock("div", _hoisted_21, [
                        createBaseVNode("p", _hoisted_22, toDisplayString(travelKeys.value[index].pressTravel.toFixed((travelKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "pressPrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"), 1),
                        createBaseVNode("p", _hoisted_23, toDisplayString(travelKeys.value[index].releaseTravel?.toFixed((travelKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "releasePrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"), 1)
                      ])) : createCommentVNode("", true)
                    ], 64)) : createCommentVNode("", true),
                    props.leftType === 6 && unref(magneticAxisType) === 0 && presetKeys.value.length > 0 ? (openBlock(), createElementBlock(Fragment, { key: 5 }, [
                      ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) && presetKeys.value[index]?.touchMode === "single" ? (openBlock(), createElementBlock("p", _hoisted_24, toDisplayString(presetKeys.value[index]?.normalRelease.toFixed((presetKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"), 1)) : createCommentVNode("", true),
                      presetKeys.value[index]?.touchMode === "rt" ? (openBlock(), createElementBlock("div", _hoisted_25, [
                        createBaseVNode("p", _hoisted_26, toDisplayString(presetKeys.value[index].pressTravel.toFixed((presetKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "pressPrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"), 1),
                        createBaseVNode("p", _hoisted_27, toDisplayString(presetKeys.value[index].releaseTravel?.toFixed((presetKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "releasePrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"), 1)
                      ])) : createCommentVNode("", true)
                    ], 64)) : createCommentVNode("", true),
                    props.leftType === 6 && unref(magneticAxisType) === 1 && presetKeys.value.length <= 0 ? (openBlock(), createElementBlock("p", _hoisted_28, toDisplayString(travelKeys.value[index]?.axisName ? _ctx.$t(travelKeys.value[index].axisName) : ""), 1)) : createCommentVNode("", true),
                    props.leftType === 6 && unref(magneticAxisType) === 1 && presetKeys.value.length > 0 ? (openBlock(), createElementBlock("p", _hoisted_29, toDisplayString(presetKeys.value[index]?.axisName ? _ctx.$t(presetKeys.value[index].axisName) : ""), 1)) : createCommentVNode("", true),
                    item?.isJoystick && unref(handleIcon)[item?.icon] ? (openBlock(), createElementBlock("img", {
                      key: 8,
                      class: "icon",
                      src: unref(handleIcon)[item.icon]
                    }, null, 8, _hoisted_30)) : item.name !== "" ? (openBlock(), createElementBlock("p", _hoisted_31, toDisplayString(item.isFire ? _ctx.$t("fireKey") : item.isCombination || item.isCombs ? _ctx.$t("combKey") : item.wps ? "WPS" : item.macroName ? item.macroName : _ctx.$t(item.name)), 1)) : createCommentVNode("", true)
                  ], 14, _hoisted_17)
                ]),
                _: 2
              }, [
                props.leftType === 6 && unref(magneticAxisType) === 0 && presetKeys.value.length <= 0 ? {
                  name: "content",
                  fn: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("travel.triggerMode")) + "： " + toDisplayString(travelKeys.value[index]?.touchMode === "single" ? _ctx.$t("travel.singleTrigger") : travelKeys.value[index]?.touchMode === "rt" ? _ctx.$t("travel.quickTrigger") : ""), 1),
                    _cache[21] || (_cache[21] = createBaseVNode("br", null, null, -1)),
                    createTextVNode(" " + toDisplayString(_ctx.$t("travel.triggerStroke")) + "： " + toDisplayString(travelKeys.value[index] ? ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData)?.title) && travelKeys.value[index].touchMode === "rt" ? `${travelKeys.value[index].rtFirstTouch?.toFixed(3) ?? "0.000"}mm` : `${travelKeys.value[index].singleTravel?.toFixed((travelKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm` : "0.000mm"), 1),
                    _cache[22] || (_cache[22] = createBaseVNode("br", null, null, -1)),
                    travelKeys.value[index]?.touchMode === "rt" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(toDisplayString(_ctx.$t("travel.pushStroke")) + "： " + toDisplayString(`${travelKeys.value[index]?.pressTravel?.toFixed((travelKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "pressPrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm`), 1),
                      _cache[18] || (_cache[18] = createBaseVNode("br", null, null, -1)),
                      createTextVNode(" " + toDisplayString(_ctx.$t("travel.liftStroke")) + "： " + toDisplayString(`${travelKeys.value[index]?.releaseTravel?.toFixed((travelKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "releasePrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm`), 1),
                      _cache[19] || (_cache[19] = createBaseVNode("br", null, null, -1))
                    ], 64)) : createCommentVNode("", true),
                    ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) && travelKeys.value[index]?.touchMode === "single" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(_ctx.$t("travel.liftStroke")) + "： " + toDisplayString(`${travelKeys.value[index]?.normalRelease?.toFixed((travelKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm`), 1),
                      _cache[20] || (_cache[20] = createBaseVNode("br", null, null, -1))
                    ], 64)) : createCommentVNode("", true),
                    createTextVNode(" " + toDisplayString(_ctx.$t("travel.deadPush")) + "： " + toDisplayString(travelKeys.value[index]?.pressDead ?? 0), 1),
                    _cache[23] || (_cache[23] = createBaseVNode("br", null, null, -1)),
                    createTextVNode(" " + toDisplayString(_ctx.$t("travel.deadLift")) + "： " + toDisplayString(travelKeys.value[index]?.releaseDead ?? 0), 1)
                  ]),
                  key: "0"
                } : void 0,
                props.leftType === 6 && unref(magneticAxisType) === 0 && presetKeys.value.length > 0 ? {
                  name: "content",
                  fn: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("travel.triggerMode")) + "： " + toDisplayString(presetKeys.value[index]?.touchMode === "single" ? _ctx.$t("travel.singleTrigger") : presetKeys.value[index]?.touchMode === "rt" ? _ctx.$t("travel.quickTrigger") : ""), 1),
                    _cache[27] || (_cache[27] = createBaseVNode("br", null, null, -1)),
                    createTextVNode(" " + toDisplayString(_ctx.$t("travel.triggerStroke")) + "： " + toDisplayString(presetKeys.value[index] ? ["vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData).title) && presetKeys.value[index].touchMode === "rt" ? `${presetKeys.value[index].rtFirstTouch?.toFixed((presetKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm` : `${presetKeys.value[index].singleTravel?.toFixed(3) ?? "0.000"}mm` : "0.000mm"), 1),
                    _cache[28] || (_cache[28] = createBaseVNode("br", null, null, -1)),
                    presetKeys.value[index]?.touchMode === "rt" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createTextVNode(toDisplayString(_ctx.$t("travel.pushStroke")) + "： " + toDisplayString(`${presetKeys.value[index]?.pressTravel?.toFixed((presetKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "pressPrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm`), 1),
                      _cache[24] || (_cache[24] = createBaseVNode("br", null, null, -1)),
                      createTextVNode(" " + toDisplayString(_ctx.$t("travel.liftStroke")) + "： " + toDisplayString(`${presetKeys.value[index]?.releaseTravel?.toFixed((presetKeys.value[index]?.[["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) ? "releasePrecision" : "precision"]?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm`), 1),
                      _cache[25] || (_cache[25] = createBaseVNode("br", null, null, -1))
                    ], 64)) : createCommentVNode("", true),
                    ["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) && presetKeys.value[index]?.touchMode === "single" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createTextVNode(toDisplayString(_ctx.$t("travel.liftStroke")) + "： " + toDisplayString(`${presetKeys.value[index]?.normalRelease?.toFixed((presetKeys.value[index]?.precision?.toString()?.split(".")[1] || "")?.length || 3) ?? "0.000"}mm`), 1),
                      _cache[26] || (_cache[26] = createBaseVNode("br", null, null, -1))
                    ], 64)) : createCommentVNode("", true),
                    createTextVNode(" " + toDisplayString(_ctx.$t("travel.deadPush")) + "： " + toDisplayString(presetKeys.value[index]?.pressDead ?? 0), 1),
                    _cache[29] || (_cache[29] = createBaseVNode("br", null, null, -1)),
                    createTextVNode(" " + toDisplayString(_ctx.$t("travel.deadLift")) + "： " + toDisplayString(presetKeys.value[index]?.releaseDead ?? 0), 1)
                  ]),
                  key: "1"
                } : void 0,
                props.leftType === 6 && unref(magneticAxisType) === 1 && (unref(isCloud) ? presetKeys.value?.[index]?.axisName : travelKeys.value?.[index]?.axisName) ? {
                  name: "content",
                  fn: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("travel.axisname")) + "： " + toDisplayString(unref(isCloud) ? presetKeys.value?.[index]?.axisName && _ctx.$t(presetKeys.value?.[index]?.axisName) || "" : travelKeys.value?.[index]?.axisName && _ctx.$t(travelKeys.value?.[index]?.axisName) || ""), 1)
                  ]),
                  key: "2"
                } : void 0
              ]), 1032, ["popper-class", "content"])) : createCommentVNode("", true)
            ], 64);
          }), 256)),
          props.leftType === 6 ? (openBlock(), createElementBlock("div", _hoisted_32, [
            !unref(isPreset) && !unref(isCloud) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("div", {
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[1] || (_cache[1] = ($event) => handleBtnClick(4))
              }, toDisplayString(_ctx.$t("travel.selectAll")), 5),
              createBaseVNode("div", {
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[2] || (_cache[2] = ($event) => handleBtnClick(1))
              }, "WASD", 4),
              createBaseVNode("div", {
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[3] || (_cache[3] = ($event) => handleBtnClick(2))
              }, toDisplayString(_ctx.$t("travel.numericKeys")), 5),
              createBaseVNode("div", {
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[4] || (_cache[4] = ($event) => handleBtnClick(3))
              }, toDisplayString(_ctx.$t("travel.alphabeticKeys")), 5),
              createBaseVNode("div", {
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[5] || (_cache[5] = ($event) => handleBtnClick(0))
              }, toDisplayString(_ctx.$t("travel.unchecked")), 5),
              !["vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme-ry"].includes(unref(deviceBasicData).title) ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[6] || (_cache[6] = ($event) => handleBtnClick(5))
              }, toDisplayString(_ctx.$t("travel.resetTravel")), 5)) : createCommentVNode("", true)
            ], 64)) : createCommentVNode("", true),
            unref(isCloud) ? (openBlock(), createElementBlock("div", {
              key: 1,
              class: "btns",
              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
              onClick: _cache[7] || (_cache[7] = ($event) => handleBtnClick(6))
            }, toDisplayString(_ctx.$t("travel.shareBtn")), 5)) : createCommentVNode("", true),
            unref(isCloud) && unref(cloudType) === 1 ? (openBlock(), createElementBlock("div", {
              key: 2,
              class: "btns",
              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
              onClick: _cache[8] || (_cache[8] = ($event) => handleBtnClick(7))
            }, toDisplayString(_ctx.$t("travel.importBtn")), 5)) : createCommentVNode("", true),
            unref(isCloud) ? (openBlock(), createElementBlock("div", {
              key: 3,
              class: "btns",
              style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
              onClick: _cache[9] || (_cache[9] = ($event) => handleBtnClick(8))
            }, toDisplayString(_ctx.$t("travel.exportBtn")), 5)) : createCommentVNode("", true)
          ])) : createCommentVNode("", true)
        ], 2),
        props.leftType === 7 ? (openBlock(), createElementBlock("div", _hoisted_33, [
          createBaseVNode("div", {
            class: normalizeClass(["travelBtn", { "act": unref(isPlay) }]),
            onClick: handlePlay
          }, toDisplayString(unref(isPlay) ? _ctx.$t("travel.saveKeyCalibration") : _ctx.$t("travel.startKeyCalibration")), 3)
        ])) : createCommentVNode("", true),
        props.leftType === 7 ? (openBlock(), createElementBlock("p", _hoisted_34, [
          createTextVNode(toDisplayString(_ctx.$t("travel.tip12")) + " ", 1),
          createBaseVNode("span", _hoisted_35, toDisplayString(_ctx.$t("travel.green")), 1),
          createTextVNode(" " + toDisplayString(_ctx.$t("travel.tip13")), 1)
        ])) : createCommentVNode("", true),
        props.leftType === 6 && !unref(isPreset) && !unref(isCloud) ? (openBlock(), createElementBlock("p", _hoisted_36, toDisplayString(_ctx.$t("travel.tips")), 1)) : createCommentVNode("", true)
      ], 4)) : props.leftType === 2 && unref(lightType) === 3 ? (openBlock(), createElementBlock("div", _hoisted_37, [
        createVNode(LightCanvas, {
          "active-colors": unref(lightShowColors),
          "keyboard-data": lightCanvasKeyData.value
        }, null, 8, ["active-colors", "keyboard-data"])
      ])) : (openBlock(), createElementBlock("div", _hoisted_38, [
        createBaseVNode("div", {
          class: normalizeClass(["keysContainer", { "w672": ["vgn-VXE75", "vgn-N75Pro", "vgn-VXE75V2", "vgn-f75", "vgn-extreme-flash", "vgn-neon75-flash", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-extreme", "vgn-neon75-rycj", "vgn-N75V2"].includes(unref(deviceBasicData)?.title), "w740": ["vgn-S87", "vgn-V87", "vgn-V87Pro", "vgn-V87V2", "vgn-V87ProV2", "vgn-N87"].includes(unref(deviceBasicData)?.title), "w838": ["vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData)?.title), "w846": ["vgn-V98ProV4", "vgn-V108", "vgn-V108Pro"].includes(unref(deviceBasicData)?.title), "w814": ["vgn-S99", "vgn-V98Pro", "vgn-V98ProV2", "vgn-V98ProV3", "vgn-V98ProV3WPS"].includes(unref(deviceBasicData)?.title) }])
        }, [
          _cache[31] || (_cache[31] = createBaseVNode("div", { class: "keyBg wh" }, null, -1)),
          props.leftType === 1 || props.leftType === 8 || props.leftType === 10 ? (openBlock(), createElementBlock("div", _hoisted_39, [
            createBaseVNode("div", _hoisted_40, [
              createBaseVNode("div", {
                class: "btns",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9), marginTop: "1px", whiteSpace: "normal", height: "auto", lineHeight: "18px", padding: "5px" }),
                onClick: handleReset
              }, toDisplayString(_ctx.$t("restoreDefault")), 5)
            ]),
            ["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon68-extreme"].includes(unref(deviceBasicData).title) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createBaseVNode("div", {
                class: normalizeClass(["btns", { "act": (unref(deviceInfo)?.systemMode || 0) === 0 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[10] || (_cache[10] = ($event) => handleMode(0))
              }, "Win", 6),
              createBaseVNode("div", {
                class: normalizeClass(["btns", { "act": unref(deviceInfo)?.systemMode === 1 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[11] || (_cache[11] = ($event) => handleMode(1))
              }, "Mac", 6)
            ], 64)) : createCommentVNode("", true),
            props.leftType !== 8 || !["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-neon75-extreme", "vgn-neon75-ry", "vgn-neon75He-ry", "vgn-neon75-rycj", "vgn-neon68-extreme", "vgn-neon68-extreme-ry", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(unref(deviceBasicData).title) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createBaseVNode("div", {
                class: normalizeClass(["btns", { "act": unref(keypadLevel) === 0 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[12] || (_cache[12] = ($event) => handleLevel(0))
              }, toDisplayString(_ctx.$t("mainLayer")), 7),
              ["vgn-f75", "vgn-neon75-flash", "vgn-extreme-flash", "vgn-V98ProV3", "vgn-neon75-extreme", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-neon68-extreme", "vgn-N75V2", "vgn-V108", "vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(unref(deviceBasicData).title) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                createBaseVNode("div", {
                  class: normalizeClass(["btns", { "act": unref(keypadLevel) === 1 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[13] || (_cache[13] = ($event) => handleLevel(1))
                }, "Fn", 6),
                createBaseVNode("div", {
                  class: normalizeClass(["btns", { "act": unref(keypadLevel) === 2 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[14] || (_cache[14] = ($event) => handleLevel(2))
                }, "Fn2", 6),
                !["vgn-V98ProV4", "vgn-V87ProV2", "vgn-V108Pro"].includes(unref(deviceBasicData).title) ? (openBlock(), createElementBlock("div", {
                  key: 0,
                  class: normalizeClass(["btns", { "act": unref(keypadLevel) === 3 }]),
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                  onClick: _cache[15] || (_cache[15] = ($event) => handleLevel(3))
                }, toDisplayString(["vgn-V98ProV3", "vgn-V87V2", "vgn-V98ProV3WPS", "vgn-N75V2", "vgn-V108"].includes(unref(deviceBasicData).title) ? "Tap" : "Fn3"), 7)) : createCommentVNode("", true)
              ], 64)) : (openBlock(), createElementBlock("div", {
                key: 1,
                class: normalizeClass(["btns", { "act": unref(keypadLevel) === 1 }]),
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) }),
                onClick: _cache[16] || (_cache[16] = ($event) => handleLevel(1))
              }, "Fn", 6))
            ], 64)) : createCommentVNode("", true)
          ])) : createCommentVNode("", true),
          keyboardKeys.value.length > 0 ? (openBlock(), createElementBlock("div", {
            key: 1,
            ref_key: "dragTargetRef",
            ref: dragTargetRef,
            class: "keyList wh"
          }, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(keyboardKeys.value, (item, index) => {
              return openBlock(), createElementBlock(Fragment, { key: index }, [
                item.name !== "" ? (openBlock(), createBlock(_component_el_tooltip, {
                  key: 0,
                  class: "name",
                  "popper-class": "tooltipStyle",
                  content: item.isFire ? _ctx.$t("fireKey") : item.isCombination ? _ctx.$t("combKey") : item.wps ? "WPS" : item.isCombs ? item.combsName : item.macroName ? item.macroName : _ctx.$t(item.name),
                  placement: "top",
                  offset: 4,
                  "show-arrow": false,
                  "show-after": 300,
                  enterable: false,
                  "hide-after": 0
                }, {
                  default: withCtx(() => [
                    unref(keypadLevel) === 1 && item.isFnDisable ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: "keyItem disabled flex center align-center oh",
                      style: normalizeStyle({ left: `${item.left}px`, top: `${item.top}px`, width: `${item.width}px`, height: `${item.height}px` })
                    }, [
                      item?.isJoystick && unref(handleIcon)[item?.icon] ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        class: "icon",
                        src: unref(handleIcon)[item.icon]
                      }, null, 8, _hoisted_41)) : item.name !== "" ? (openBlock(), createElementBlock("p", _hoisted_42, toDisplayString(item.isFire ? _ctx.$t("fireKey") : item.isCombination || item.isCombs ? _ctx.$t("combKey") : item.wps ? "WPS" : item.macroName ? item.macroName : _ctx.$t(item.name)), 1)) : createCommentVNode("", true)
                    ], 4)) : createCommentVNode("", true),
                    item.isMedia ? (openBlock(), createElementBlock("div", {
                      key: 1,
                      class: "keyItem media flex center align-center oh",
                      style: normalizeStyle({ left: `${item.left}px`, top: `${item.top}px`, width: `${item.width}px`, height: `${item.height}px` })
                    }, null, 4)) : (openBlock(), createElementBlock("div", {
                      key: 2,
                      class: normalizeClass(["keyItem flex center align-center oh", { "act": index === (unref(chooseKey) && unref(chooseKey).curIndex) }]),
                      style: normalizeStyle({ left: `${item.left}px`, top: `${item.top}px`, width: `${item.width}px`, height: `${item.height}px`, cursor: `${props.leftType === 1 || props.leftType === 2 || props.leftType === 8 || props.leftType === 10 ? "pointer" : "default"}` }),
                      onDragover: handleDragOver,
                      onDrop: ($event) => props.leftType === 1 || props.leftType === 8 || props.leftType === 10 ? handleDrop($event, item, index) : "",
                      onClick: ($event) => handleKeyClick(index)
                    }, [
                      !["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) && unref(keypadLevel) === 0 && advancedKeys.value[index]?.keyType || ["vgn-flash68", "vgn-flash68+"].includes(unref(deviceBasicData).title) && advancedKeys.value[index]?.keyType && advancedKeys.value[index]?.level === unref(keypadLevel) ? (openBlock(), createElementBlock("p", _hoisted_44, toDisplayString(advancedKeys.value[index]?.keyType === "SNAP" ? "SOCD" : advancedKeys.value[index]?.keyType), 1)) : createCommentVNode("", true),
                      item?.isJoystick && unref(handleIcon)[item?.icon] ? (openBlock(), createElementBlock("img", {
                        key: 1,
                        class: "icon",
                        src: unref(handleIcon)[item.icon]
                      }, null, 8, _hoisted_45)) : item.name !== "" ? (openBlock(), createElementBlock("p", _hoisted_46, toDisplayString(item.isFire ? _ctx.$t("fireKey") : item.isCombination || item.isCombs ? _ctx.$t("combKey") : item.wps ? "WPS" : item.macroName ? item.macroName : _ctx.$t(item.name)), 1)) : createCommentVNode("", true)
                    ], 46, _hoisted_43))
                  ]),
                  _: 2
                }, 1032, ["content"])) : createCommentVNode("", true)
              ], 64);
            }), 128))
          ], 512)) : createCommentVNode("", true)
        ], 2),
        props.leftType === 1 || props.leftType === 8 || props.leftType === 10 ? (openBlock(), createElementBlock("p", _hoisted_47, toDisplayString(unref(chooseKey) ? unref(chooseKey).isWps ? "WPS" : _ctx.$t(unref(chooseKey).name) : _ctx.$t("keySetTip")), 1)) : createCommentVNode("", true),
        props.leftType === 2 && unref(isShowLightTip) ? (openBlock(), createElementBlock("p", _hoisted_48, toDisplayString(_ctx.$t("keySetLightTip1")), 1)) : createCommentVNode("", true)
      ]));
    };
  }
});

/* unplugin-vue-components disabled */

const keypads = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-07e132e5"]]);

export { keypads as default };
