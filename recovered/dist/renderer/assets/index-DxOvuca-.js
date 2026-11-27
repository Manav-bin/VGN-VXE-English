import { C as defineComponent, D as useI18n, a as useIndexInfoStore, F as storeToRefs, u as useHIDStore, a8 as reactive, a9 as toRefs, H as onMounted, b as getCache, l as lodashExports, T as ref, I as onUnmounted, K as createElementBlock, U as normalizeClass, M as unref, P as createBaseVNode, L as createCommentVNode, V as KeyboardAssets, W as Fragment, X as renderList, R as toDisplayString, Z as computed, aa as withDirectives, ab as vModelText, Y as withModifiers, ac as MouseKeyFunction, m as msg, a4 as openBlock, ad as hexToDecimal, a7 as _export_sfc, ae as useCssVars, N as createVNode, af as ElSlider, ag as createBlock, ah as _imports_16, ai as withCtx, aj as ElInputNumber, S as normalizeStyle, ak as Transition, al as _imports_4$1, _ as RGBA, am as createTextVNode, an as isRef, ao as nextTick, k as setCache, ap as withLoading, aq as renderSlot, ar as firmware, a0 as useRouter, G as watch, as as ElSwitch, at as ElTooltip, au as ColorPicker, av as init, O as resolveComponent } from './index-seCjVZ2a.js';
import { _ as _imports_0$2, a as _imports_1$2 } from './bg3-Duc2d4cy.js';
import { _ as _imports_7, a as _imports_6$1, b as _imports_1$1, c as _imports_3$1, d as _imports_4$2, e as _imports_5$1 } from './icon43-CfifxFTE.js';
import { _ as _imports_0$1 } from './icon46-BC_Yx6xU.js';

const keyCodeMap = [
  {
    name: "mouse.keysName.LetterAndNumberKeys",
    child: [
      {
        keyCode: 65,
        code: "KeyA",
        key: "A",
        name: "A",
        value: 4,
        type: 1
      },
      {
        keyCode: 66,
        code: "KeyB",
        key: "B",
        name: "B",
        value: 5,
        type: 1
      },
      {
        keyCode: 67,
        code: "KeyC",
        key: "C",
        name: "C",
        value: 6,
        type: 1
      },
      {
        keyCode: 68,
        code: "KeyD",
        key: "D",
        name: "D",
        value: 7,
        type: 1
      },
      {
        keyCode: 69,
        code: "KeyE",
        key: "E",
        name: "E",
        value: 8,
        type: 1
      },
      {
        keyCode: 70,
        code: "KeyF",
        key: "F",
        name: "F",
        value: 9,
        type: 1
      },
      {
        keyCode: 71,
        code: "KeyG",
        key: "G",
        name: "G",
        value: 10,
        type: 1
      },
      {
        keyCode: 72,
        code: "KeyH",
        key: "H",
        name: "H",
        value: 11,
        type: 1
      },
      {
        keyCode: 73,
        code: "KeyI",
        key: "I",
        name: "I",
        value: 12,
        type: 1
      },
      {
        keyCode: 74,
        code: "KeyJ",
        key: "J",
        name: "J",
        value: 13,
        type: 1
      },
      {
        keyCode: 75,
        code: "KeyK",
        key: "K",
        name: "K",
        value: 14,
        type: 1
      },
      {
        keyCode: 76,
        code: "KeyL",
        key: "L",
        name: "L",
        value: 15,
        type: 1
      },
      {
        keyCode: 77,
        code: "KeyM",
        key: "M",
        name: "M",
        value: 16,
        type: 1
      },
      {
        keyCode: 78,
        code: "KeyN",
        key: "N",
        name: "N",
        value: 17,
        type: 1
      },
      {
        keyCode: 79,
        code: "KeyO",
        key: "O",
        name: "O",
        value: 18,
        type: 1
      },
      {
        keyCode: 80,
        code: "KeyP",
        key: "P",
        name: "P",
        value: 19,
        type: 1
      },
      {
        keyCode: 81,
        code: "KeyQ",
        key: "Q",
        name: "Q",
        value: 20,
        type: 1
      },
      {
        keyCode: 82,
        code: "KeyR",
        key: "R",
        name: "R",
        value: 21,
        type: 1
      },
      {
        keyCode: 83,
        code: "KeyS",
        key: "S",
        name: "S",
        value: 22,
        type: 1
      },
      {
        keyCode: 84,
        code: "KeyT",
        key: "T",
        name: "T",
        value: 23,
        type: 1
      },
      {
        keyCode: 85,
        code: "KeyU",
        key: "U",
        name: "U",
        value: 24,
        type: 1
      },
      {
        keyCode: 86,
        code: "KeyV",
        key: "V",
        name: "V",
        value: 25,
        type: 1
      },
      {
        keyCode: 87,
        code: "KeyW",
        key: "W",
        name: "W",
        value: 26,
        type: 1
      },
      {
        keyCode: 88,
        code: "KeyX",
        key: "X",
        name: "X",
        value: 27,
        type: 1
      },
      {
        keyCode: 89,
        code: "KeyY",
        key: "Y",
        name: "Y",
        value: 28,
        type: 1
      },
      {
        keyCode: 90,
        code: "KeyZ",
        key: "Z",
        name: "Z",
        value: 29,
        type: 1
      },
      {
        keyCode: 49,
        code: "Digit1",
        key: "1",
        name: "!1",
        value: 30,
        type: 1
      },
      {
        keyCode: 50,
        code: "Digit2",
        key: "2",
        name: "@2",
        value: 31,
        type: 1
      },
      {
        keyCode: 51,
        code: "Digit3",
        key: "3",
        name: "#3",
        value: 32,
        type: 1
      },
      {
        keyCode: 52,
        code: "Digit4",
        key: "4",
        name: "$4",
        value: 33,
        type: 1
      },
      {
        keyCode: 53,
        code: "Digit5",
        key: "5",
        name: "%5",
        value: 34,
        type: 1
      },
      {
        keyCode: 54,
        code: "Digit6",
        key: "6",
        name: "^6",
        value: 35,
        type: 1
      },
      {
        keyCode: 55,
        code: "Digit7",
        key: "7",
        name: "&7",
        value: 36,
        type: 1
      },
      {
        keyCode: 56,
        code: "Digit8",
        key: "8",
        name: "*8",
        value: 37,
        type: 1
      },
      {
        keyCode: 57,
        code: "Digit9",
        key: "9",
        name: "(9",
        value: 38,
        type: 1
      },
      {
        keyCode: 48,
        code: "Digit0",
        key: "0",
        name: ")0",
        value: 39,
        type: 1
      }
    ]
  },
  {
    name: "mouse.keysName.FunctionKeys",
    child: [
      {
        keyCode: 112,
        code: "F1",
        key: "F1",
        name: "F1",
        value: 58,
        type: 1
      },
      {
        keyCode: 113,
        code: "F2",
        key: "F2",
        name: "F2",
        value: 59,
        type: 1
      },
      {
        keyCode: 114,
        code: "F3",
        key: "F3",
        name: "F3",
        value: 60,
        type: 1
      },
      {
        keyCode: 115,
        code: "F4",
        key: "F4",
        name: "F4",
        value: 61,
        type: 1
      },
      {
        keyCode: 116,
        code: "F5",
        key: "F5",
        name: "F5",
        value: 62,
        type: 1
      },
      {
        keyCode: 117,
        code: "F6",
        key: "F6",
        name: "F6",
        value: 63,
        type: 1
      },
      {
        keyCode: 118,
        code: "F7",
        key: "F7",
        name: "F7",
        value: 64,
        type: 1
      },
      {
        keyCode: 119,
        code: "F8",
        key: "F8",
        name: "F8",
        value: 65,
        type: 1
      },
      {
        keyCode: 120,
        code: "F9",
        key: "F9",
        name: "F9",
        value: 66,
        type: 1
      },
      {
        keyCode: 121,
        code: "F10",
        key: "F10",
        name: "F10",
        value: 67,
        type: 1
      },
      {
        keyCode: 122,
        code: "F11",
        key: "F11",
        name: "F11",
        value: 68,
        type: 1
      },
      {
        keyCode: 123,
        code: "F12",
        key: "F12",
        name: "F12",
        value: 69,
        type: 1
      }
    ]
  },
  {
    name: "mouse.keysName.NumericKeypad",
    child: [
      {
        keyCode: 111,
        code: "NumpadDivide",
        key: "/",
        name: "Num /",
        value: 84,
        type: 1
      },
      {
        keyCode: 106,
        code: "NumpadMultiply",
        key: "*",
        name: "Num *",
        value: 85,
        type: 1
      },
      {
        keyCode: 109,
        code: "NumpadSubtract",
        key: "-",
        name: "Num -",
        value: 86,
        type: 1
      },
      {
        keyCode: 107,
        code: "NumpadAdd",
        key: "+",
        name: "Num +",
        value: 87,
        type: 1
      },
      {
        keyCode: 110,
        code: "NumpadDecimal",
        key: ".",
        name: "Num .",
        value: 99,
        type: 1
      },
      {
        keyCode: 13,
        code: "NumpadEnter",
        key: "Enter",
        name: "Num enter",
        location: 3,
        value: 88,
        type: 1
      },
      {
        keyCode: 97,
        code: "Numpad1",
        key: "1",
        name: "Num 1",
        value: 89,
        type: 1
      },
      {
        keyCode: 98,
        code: "Numpad2",
        key: "2",
        name: "Num 2",
        value: 90,
        type: 1
      },
      {
        keyCode: 99,
        code: "Numpad3",
        key: "3",
        name: "Num 3",
        value: 91,
        type: 1
      },
      {
        keyCode: 100,
        code: "Numpad4",
        key: "4",
        name: "Num 4",
        value: 92,
        type: 1
      },
      {
        keyCode: 101,
        code: "Numpad5",
        key: "5",
        name: "Num 5",
        value: 93,
        type: 1
      },
      {
        keyCode: 102,
        code: "Numpad6",
        key: "6",
        name: "Num 6",
        value: 94,
        type: 1
      },
      {
        keyCode: 103,
        code: "Numpad7",
        key: "7",
        name: "Num 7",
        value: 95,
        type: 1
      },
      {
        keyCode: 104,
        code: "Numpad8",
        key: "8",
        name: "Num 8",
        value: 96,
        type: 1
      },
      {
        keyCode: 105,
        code: "Numpad9",
        key: "9",
        name: "Num 9",
        value: 97,
        type: 1
      },
      {
        keyCode: 96,
        code: "Numpad0",
        key: "0",
        name: "Num 0",
        value: 98,
        type: 1
      }
    ]
  },
  {
    name: "mouse.keysName.ModifierkeysandCharacterkeys",
    child: [
      {
        keyCode: 192,
        code: "Backquote",
        key: "~`",
        name: "~`",
        value: 53,
        type: 1
      },
      {
        keyCode: 189,
        code: "Minus",
        key: "-_",
        name: "-_",
        value: 45,
        type: 1
      },
      {
        keyCode: 187,
        code: "Equal",
        key: "+=",
        name: "+=",
        value: 46,
        type: 1
      },
      {
        keyCode: 219,
        code: "BracketLeft",
        key: "[{",
        name: "[{",
        value: 47,
        type: 1
      },
      {
        keyCode: 221,
        code: "BracketRight",
        key: "}]",
        name: "}]",
        value: 48,
        type: 1
      },
      {
        keyCode: 220,
        code: "Backslash",
        key: "|\\",
        name: "|\\",
        value: 49,
        type: 1
      },
      {
        keyCode: 186,
        code: "Semicolon",
        key: ":;",
        name: ":;",
        value: 51,
        type: 1
      },
      {
        keyCode: 222,
        code: "Quote",
        key: `"'`,
        name: `"'`,
        value: 52,
        type: 1
      },
      {
        keyCode: 188,
        code: "Comma",
        key: "<,",
        name: "<,",
        value: 54,
        type: 1
      },
      {
        keyCode: 190,
        code: "Period",
        key: ">.",
        name: ">.",
        value: 55,
        type: 1
      },
      {
        keyCode: 191,
        code: "Slash",
        key: "?/",
        name: "?/",
        value: 56,
        type: 1
      },
      {
        keyCode: 27,
        code: "Escape",
        key: "Escape",
        name: "Esc",
        value: 41,
        type: 1
      },
      {
        keyCode: 9,
        code: "Tab",
        key: "Tab",
        name: "Tab",
        value: 43,
        type: 1
      },
      {
        keyCode: 8,
        code: "Backspace",
        key: "Backspace",
        name: "Back Space",
        value: 42,
        type: 1
      },
      {
        keyCode: 13,
        code: "Enter",
        key: "Enter",
        name: "Enter",
        location: 0,
        value: 40,
        type: 1
      },
      {
        keyCode: 32,
        code: "Space",
        key: " ",
        name: "Space",
        value: 44,
        type: 1
      },
      {
        keyCode: 91,
        code: "MetaLeft",
        key: "Meta",
        name: "Left Win",
        location: 1,
        value: 8,
        type: 0
      },
      {
        keyCode: 91,
        code: "MetaRight",
        key: "Meta",
        name: "Right Win",
        location: 2,
        value: 128,
        type: 0
      },
      {
        keyCode: 17,
        code: "ControlLeft",
        key: "Control",
        name: "Left Ctrl",
        location: 1,
        value: 1,
        type: 0
      },
      {
        keyCode: 17,
        code: "ControlRight",
        key: "Control",
        name: "Right Ctrl",
        location: 2,
        value: 16,
        type: 0
      },
      {
        keyCode: 18,
        code: "AltLeft",
        key: "Alt",
        name: "Left Alt",
        location: 1,
        value: 4,
        type: 0
      },
      {
        keyCode: 18,
        code: "AltRight",
        key: "Alt",
        name: "Right Alt",
        location: 2,
        value: 64,
        type: 0
      },
      {
        keyCode: 16,
        code: "ShiftLeft",
        key: "Shift",
        name: "Left Shift",
        location: 1,
        value: 2,
        type: 0
      },
      {
        keyCode: 16,
        code: "ShiftRight",
        key: "Shift",
        name: "Right Shift",
        location: 2,
        value: 32,
        type: 0
      },
      {
        keyCode: 38,
        code: "ArrowUp",
        key: "ArrowUp",
        name: "Arrow Up",
        value: 82,
        type: 1
      },
      {
        keyCode: 37,
        code: "ArrowLeft",
        key: "ArrowLeft",
        name: "Arrow Left",
        value: 80,
        type: 1
      },
      {
        keyCode: 40,
        code: "ArrowDown",
        key: "ArrowDown",
        name: "Arrow Down",
        value: 81,
        type: 1
      },
      {
        keyCode: 39,
        code: "ArrowRight",
        key: "ArrowRight",
        name: "Arrow Right",
        value: 79,
        type: 1
      },
      {
        keyCode: 44,
        code: "PrintScreen",
        key: "PrintScreen",
        name: "Print Screen",
        value: 70,
        type: 1
      },
      {
        keyCode: 93,
        code: "ContextMenu",
        key: "ContextMenu",
        name: "Menu",
        value: 101,
        type: 1
      },
      {
        keyCode: 145,
        code: "ScrollLock",
        key: "ScrollLock",
        name: "Scroll Lock",
        value: 71,
        type: 1
      },
      {
        keyCode: 19,
        code: "Pause",
        key: "Pause",
        name: "Pause",
        value: 72,
        type: 1
      },
      {
        keyCode: 45,
        code: "Insert",
        key: "Insert",
        name: "Insert",
        value: 73,
        type: 1
      },
      {
        keyCode: 36,
        code: "Home",
        key: "Home",
        name: "Home",
        value: 74,
        type: 1
      },
      {
        keyCode: 46,
        code: "Delete",
        key: "Delete",
        name: "Delete",
        value: 76,
        type: 1
      },
      {
        keyCode: 35,
        code: "End",
        key: "End",
        name: "End",
        value: 77,
        type: 1
      },
      {
        keyCode: 33,
        code: "PageUp",
        key: "PageUp",
        name: "Page Up",
        value: 75,
        type: 1
      },
      {
        keyCode: 34,
        code: "PageDown",
        key: "PageDown",
        name: "Page Down",
        value: 78,
        type: 1
      },
      {
        keyCode: 20,
        code: "CapsLock",
        key: "CapsLock",
        name: "Caps Lock",
        value: 57,
        type: 1
      },
      {
        keyCode: 144,
        code: "NumLock",
        key: "NumLock",
        name: "Num Lock",
        value: 83,
        type: 1
      }
    ]
  }
];
const mouseCodeMap = [
  {
    keyCode: 0,
    name: "keysName.LeftMouseButton",
    value: 256,
    type: 4
  },
  {
    keyCode: 1,
    name: "keysName.MiddleMouseButton",
    value: 1024,
    type: 4
  },
  {
    keyCode: 2,
    name: "keysName.RightMouseButton",
    value: 512,
    type: 4
  },
  {
    keyCode: 3,
    name: "keysName.MouseBack",
    value: 2048,
    type: 4
  },
  {
    keyCode: 4,
    name: "keysName.MouseForward",
    value: 4096,
    type: 4
  }
];
const DPICodeMap = [
  {
    keyCode: 1,
    name: "mouse.keysName.DPICycle",
    value: 256,
    type: 6
  },
  {
    keyCode: 2,
    name: "DPI +",
    type: 6,
    value: 512
  },
  {
    keyCode: 3,
    name: "DPI -",
    type: 6,
    value: 768
  }
];
const DPILockMap = [
  {
    keyCode: 1,
    name: "400",
    value: 400,
    type: 9
  },
  {
    keyCode: 2,
    name: "800",
    type: 9,
    value: 800
  },
  {
    keyCode: 3,
    name: "1600",
    type: 9,
    value: 1600
  },
  {
    keyCode: 4,
    name: "3200",
    type: 9,
    value: 3200
  },
  {
    keyCode: 5,
    name: "6400",
    type: 9,
    value: 6400
  },
  {
    keyCode: 6,
    name: "50000",
    type: 9,
    value: 5e4
  }
];
const ProfileSwitchCodeMap = [
  // {
  // 	keyCode: 1,
  // 	name: 'mouse.keysName.ConfigFile1',
  // 	value: 0xA100,
  // 	type: 7,
  // }, {
  // 	keyCode: 2,
  // 	name: 'mouse.keysName.ConfigFile2',
  // 	value: 0xA200,
  // 	type: 7,
  // }, {
  // 	keyCode: 3,
  // 	name: 'mouse.keysName.ConfigFile3',
  // 	type: 7,
  // 	value: 0xA300
  // }, {
  // 	keyCode: 4,
  // 	name: 'mouse.keysName.ConfigFile4',
  // 	type: 7,
  // 	value: 0xA400
  // },
  {
    keyCode: 5,
    name: "mouse.keysName.ConfigFileCycle",
    type: 7,
    value: 0
  }
];
const mouseRollerMap = [
  {
    keyCode: 251,
    name: "mouse.keysName.RollLeft",
    value: 256,
    type: 8,
    msType: 3
  },
  {
    keyCode: 252,
    name: "mouse.keysName.RollRight",
    type: 8,
    value: 512,
    msType: 3
  },
  {
    keyCode: 249,
    name: "mouse.keysName.ScrollUp",
    type: 8,
    value: 256,
    msType: 11
  },
  {
    keyCode: 250,
    name: "mouse.keysName.ScrollDown",
    type: 8,
    value: 512,
    msType: 11
  }
];
const multimediaCodeMap = [
  {
    keyCode: 111,
    name: "mouse.keysName.Brightness+",
    value: "0x006F",
    type: 2
  },
  {
    keyCode: 112,
    name: "mouse.keysName.Brightness-",
    value: "0x0070",
    type: 2
  },
  {
    keyCode: 387,
    name: "mouse.keysName.MediaPlayer",
    value: "0x0183",
    type: 2
  },
  {
    keyCode: 183,
    name: "mouse.keysName.StopPlayback",
    value: "0x00B7",
    type: 2
  },
  {
    keyCode: 205,
    name: "mouse.keysName.PlayPause",
    value: "0x00CD",
    type: 2
  },
  {
    keyCode: 182,
    name: "mouse.keysName.PreviousTrack",
    value: "0x00B6",
    type: 2
  },
  {
    keyCode: 181,
    name: "mouse.keysName.NextTrack",
    value: "0x00B5",
    type: 2
  },
  {
    keyCode: 226,
    name: "mouse.keysName.Mute",
    value: "0x00E2",
    type: 2
  },
  {
    keyCode: 234,
    name: "mouse.keysName.Volume-",
    value: "0x00EA",
    type: 2
  },
  {
    keyCode: 233,
    name: "mouse.keysName.Volume+",
    value: "0x00E9",
    type: 2
  },
  {
    keyCode: 394,
    name: "mouse.keysName.Mail",
    value: "0x018A",
    type: 2
  },
  {
    keyCode: 547,
    name: "mouse.keysName.Homepage",
    value: "0x0223",
    type: 2
  },
  {
    keyCode: 545,
    name: "mouse.keysName.Search",
    value: "0x0221",
    type: 2
  },
  {
    keyCode: 551,
    name: "mouse.keysName.Refresh",
    value: "0x0227",
    type: 2
  },
  {
    keyCode: 554,
    name: "mouse.keysName.Favorites",
    value: "0x022A",
    type: 2
  },
  {
    keyCode: 550,
    name: "mouse.keysName.StopLoading",
    value: "0x0226",
    type: 2
  },
  {
    keyCode: 549,
    name: "mouse.keysName.WebBackward",
    value: "0x0225",
    type: 2
  },
  {
    keyCode: 548,
    name: "mouse.keysName.WebForward",
    value: "0x0224",
    type: 2
  },
  {
    keyCode: 402,
    name: "mouse.keysName.Computer",
    value: "0x0192",
    type: 2
  },
  {
    keyCode: 404,
    name: "mouse.keysName.MyComputer",
    value: "0x0194",
    type: 2
  }
];
const keyboardCodeMap = [
  {
    name: "mouse.keysName.FunctionKeys",
    child: [
      {
        keyCode: 27,
        code: "Escape",
        key: "Escape",
        name: "Esc",
        value: 41,
        type: 1
      },
      {
        keyCode: 112,
        code: "F1",
        key: "F1",
        name: "F1",
        value: 58,
        type: 1
      },
      {
        keyCode: 113,
        code: "F2",
        key: "F2",
        name: "F2",
        value: 59,
        type: 1
      },
      {
        keyCode: 114,
        code: "F3",
        key: "F3",
        name: "F3",
        value: 60,
        type: 1
      },
      {
        keyCode: 115,
        code: "F4",
        key: "F4",
        name: "F4",
        value: 61,
        type: 1
      },
      {
        keyCode: 116,
        code: "F5",
        key: "F5",
        name: "F5",
        value: 62,
        type: 1
      },
      {
        keyCode: 117,
        code: "F6",
        key: "F6",
        name: "F6",
        value: 63,
        type: 1
      },
      {
        keyCode: 118,
        code: "F7",
        key: "F7",
        name: "F7",
        value: 64,
        type: 1
      },
      {
        keyCode: 119,
        code: "F8",
        key: "F8",
        name: "F8",
        value: 65,
        type: 1
      },
      {
        keyCode: 120,
        code: "F9",
        key: "F9",
        name: "F9",
        value: 66,
        type: 1
      },
      {
        keyCode: 121,
        code: "F10",
        key: "F10",
        name: "F10",
        value: 67,
        type: 1
      },
      {
        keyCode: 122,
        code: "F11",
        key: "F11",
        name: "F11",
        value: 68,
        type: 1
      },
      {
        keyCode: 123,
        code: "F12",
        key: "F12",
        name: "F12",
        value: 69,
        type: 1
      }
    ]
  },
  {
    name: "mouse.keysName.LetterAndNumberKeys",
    child: [
      {
        keyCode: 192,
        code: "Backquote",
        key: "~`",
        name: "~`",
        value: 53,
        type: 1
      },
      {
        keyCode: 49,
        code: "Digit1",
        key: "1",
        name: "1!",
        value: 30,
        type: 1
      },
      {
        keyCode: 50,
        code: "Digit2",
        key: "2",
        name: "2@",
        value: 31,
        type: 1
      },
      {
        keyCode: 51,
        code: "Digit3",
        key: "3",
        name: "3#",
        value: 32,
        type: 1
      },
      {
        keyCode: 52,
        code: "Digit4",
        key: "4",
        name: "4$",
        value: 33,
        type: 1
      },
      {
        keyCode: 53,
        code: "Digit5",
        key: "5",
        name: "5%",
        value: 34,
        type: 1
      },
      {
        keyCode: 54,
        code: "Digit6",
        key: "6",
        name: "6^",
        value: 35,
        type: 1
      },
      {
        keyCode: 55,
        code: "Digit7",
        key: "7",
        name: "7&",
        value: 36,
        type: 1
      },
      {
        keyCode: 56,
        code: "Digit8",
        key: "8",
        name: "8*",
        value: 37,
        type: 1
      },
      {
        keyCode: 57,
        code: "Digit9",
        key: "9",
        name: "9(",
        value: 38,
        type: 1
      },
      {
        keyCode: 48,
        code: "Digit0",
        key: "0",
        name: "0)",
        value: 39,
        type: 1
      },
      {
        keyCode: 189,
        code: "Minus",
        key: "-—",
        name: "- —",
        value: 45,
        type: 1
      },
      {
        keyCode: 187,
        code: "Equal",
        key: "+=",
        name: "+ =",
        value: 46,
        type: 1
      },
      {
        keyCode: 8,
        code: "Backspace",
        key: "Backspace",
        name: "Back Space",
        value: 42,
        type: 1
      },
      {
        keyCode: 9,
        code: "Tab",
        key: "Tab",
        name: "Tab",
        value: 43,
        type: 1
      },
      {
        keyCode: 81,
        code: "KeyQ",
        key: "Q",
        name: "Q",
        value: 20,
        type: 1
      },
      {
        keyCode: 87,
        code: "KeyW",
        key: "W",
        name: "W",
        value: 26,
        type: 1
      },
      {
        keyCode: 69,
        code: "KeyE",
        key: "E",
        name: "E",
        value: 8,
        type: 1
      },
      {
        keyCode: 82,
        code: "KeyR",
        key: "R",
        name: "R",
        value: 21,
        type: 1
      },
      {
        keyCode: 84,
        code: "KeyT",
        key: "T",
        name: "T",
        value: 23,
        type: 1
      },
      {
        keyCode: 89,
        code: "KeyY",
        key: "Y",
        name: "Y",
        value: 28,
        type: 1
      },
      {
        keyCode: 85,
        code: "KeyU",
        key: "U",
        name: "U",
        value: 24,
        type: 1
      },
      {
        keyCode: 73,
        code: "KeyI",
        key: "I",
        name: "I",
        value: 12,
        type: 1
      },
      {
        keyCode: 79,
        code: "KeyO",
        key: "O",
        name: "O",
        value: 18,
        type: 1
      },
      {
        keyCode: 80,
        code: "KeyP",
        key: "P",
        name: "P",
        value: 19,
        type: 1
      },
      {
        keyCode: 219,
        code: "BracketLeft",
        key: "[{",
        name: "[{",
        value: 47,
        type: 1
      },
      {
        keyCode: 221,
        code: "BracketRight",
        key: "}]",
        name: "}]",
        value: 48,
        type: 1
      },
      {
        keyCode: 220,
        code: "Backslash",
        key: "|\\",
        name: "\\|",
        value: 49,
        type: 1
      },
      {
        keyCode: 20,
        code: "CapsLock",
        key: "CapsLock",
        name: "Caps Lock",
        value: 57,
        type: 1
      },
      {
        keyCode: 65,
        code: "KeyA",
        key: "A",
        name: "A",
        value: 4,
        type: 1
      },
      {
        keyCode: 83,
        code: "KeyS",
        key: "S",
        name: "S",
        value: 22,
        type: 1
      },
      {
        keyCode: 68,
        code: "KeyD",
        key: "D",
        name: "D",
        value: 7,
        type: 1
      },
      {
        keyCode: 70,
        code: "KeyF",
        key: "F",
        name: "F",
        value: 9,
        type: 1
      },
      {
        keyCode: 71,
        code: "KeyG",
        key: "G",
        name: "G",
        value: 10,
        type: 1
      },
      {
        keyCode: 72,
        code: "KeyH",
        key: "H",
        name: "H",
        value: 11,
        type: 1
      },
      {
        keyCode: 74,
        code: "KeyJ",
        key: "J",
        name: "J",
        value: 13,
        type: 1
      },
      {
        keyCode: 75,
        code: "KeyK",
        key: "K",
        name: "K",
        value: 14,
        type: 1
      },
      {
        keyCode: 76,
        code: "KeyL",
        key: "L",
        name: "L",
        value: 15,
        type: 1
      },
      {
        keyCode: 186,
        code: "Semicolon",
        key: ":;",
        name: ";:",
        value: 51,
        type: 1
      },
      {
        keyCode: 222,
        code: "Quote",
        key: `"'`,
        name: `'"`,
        value: 52,
        type: 1
      },
      {
        keyCode: 13,
        code: "Enter",
        key: "Enter",
        name: "Enter",
        location: 0,
        value: 40,
        type: 1
      },
      {
        keyCode: 16,
        code: "ShiftLeft",
        key: "Shift",
        name: "L-Shift",
        location: 1,
        value: 2,
        type: 0
      },
      {
        keyCode: 90,
        code: "KeyZ",
        key: "Z",
        name: "Z",
        value: 29,
        type: 1
      },
      {
        keyCode: 88,
        code: "KeyX",
        key: "X",
        name: "X",
        value: 27,
        type: 1
      },
      {
        keyCode: 67,
        code: "KeyC",
        key: "C",
        name: "C",
        value: 6,
        type: 1
      },
      {
        keyCode: 86,
        code: "KeyV",
        key: "V",
        name: "V",
        value: 25,
        type: 1
      },
      {
        keyCode: 66,
        code: "KeyB",
        key: "B",
        name: "B",
        value: 5,
        type: 1
      },
      {
        keyCode: 78,
        code: "KeyN",
        key: "N",
        name: "N",
        value: 17,
        type: 1
      },
      {
        keyCode: 77,
        code: "KeyM",
        key: "M",
        name: "M",
        value: 16,
        type: 1
      },
      {
        keyCode: 188,
        code: "Comma",
        key: "<,",
        name: ",<",
        value: 54,
        type: 1
      },
      {
        keyCode: 190,
        code: "Period",
        key: ">.",
        name: ".>",
        value: 55,
        type: 1
      },
      {
        keyCode: 191,
        code: "Slash",
        key: "?/",
        name: "/?",
        value: 56,
        type: 1
      },
      {
        keyCode: 16,
        code: "ShiftRight",
        key: "Shift",
        name: "R-Shift",
        value: 32,
        type: 0
      },
      {
        keyCode: 17,
        code: "ControlLeft",
        key: "Control",
        name: "L-Ctrl",
        value: 1,
        type: 0
      },
      {
        keyCode: 91,
        code: "MetaLeft",
        key: "Meta",
        name: "L-Win",
        value: 8,
        type: 0
      },
      {
        keyCode: 18,
        code: "AltLeft",
        key: "Alt",
        name: "L-Alt",
        value: 4,
        type: 0
      },
      {
        keyCode: 32,
        code: "Space",
        key: " ",
        name: "Space",
        value: 44,
        type: 1
      },
      {
        keyCode: 18,
        code: "AltRight",
        key: "Alt",
        name: "R-Alt",
        value: 64,
        type: 0
      },
      {
        keyCode: 91,
        code: "MetaRight",
        key: "Meta",
        name: "R-Win",
        value: 128,
        type: 0
      },
      {
        keyCode: 93,
        code: "ContextMenu",
        key: "ContextMenu",
        name: "Menu",
        value: 101,
        type: 1
        //原来是7
      },
      {
        keyCode: 17,
        code: "ControlRight",
        key: "Control",
        name: "R-Ctrl",
        value: 16,
        type: 0
      }
    ]
  },
  {
    name: "mouse.keysName.ModifierkeysandCharacterkeys",
    child: [
      {
        keyCode: 44,
        code: "PrintScreen",
        key: "PrintScreen",
        name: "PrtSc",
        value: 70,
        type: 1
      },
      {
        keyCode: 145,
        code: "ScrollLock",
        key: "ScrollLock",
        name: "Scr Lock",
        value: 71,
        type: 1
      },
      {
        keyCode: 19,
        code: "Pause",
        key: "Pause",
        name: "Pause",
        value: 72,
        type: 1
      },
      {
        keyCode: 45,
        code: "Insert",
        key: "Insert",
        name: "Insert",
        value: 73,
        type: 1
      },
      {
        keyCode: 36,
        code: "Home",
        key: "Home",
        name: "Home",
        value: 74,
        type: 1
      },
      {
        keyCode: 33,
        code: "PageUp",
        key: "PageUp",
        name: "Page Up",
        value: 75,
        type: 1
      },
      {
        keyCode: 46,
        code: "Delete",
        key: "Delete",
        name: "Delete",
        value: 76,
        type: 1
      },
      {
        keyCode: 35,
        code: "End",
        key: "End",
        name: "End",
        value: 77,
        type: 1
      },
      {
        keyCode: 34,
        code: "PageDown",
        key: "PageDown",
        name: "Page Down",
        value: 78,
        type: 1
      },
      {
        keyCode: 38,
        code: "ArrowUp",
        key: "ArrowUp",
        name: "↑",
        value: 82,
        type: 1
      },
      {
        keyCode: 37,
        code: "ArrowLeft",
        key: "ArrowLeft",
        name: "←",
        value: 80,
        type: 1
      },
      {
        keyCode: 40,
        code: "ArrowDown",
        key: "ArrowDown",
        name: "↓",
        value: 81,
        type: 1
      },
      {
        keyCode: 39,
        code: "ArrowRight",
        key: "ArrowRight",
        name: "→",
        value: 79,
        type: 1
      }
    ]
  },
  {
    name: "mouse.keysName.NumericKeypad",
    child: [
      {
        keyCode: 144,
        code: "NumLock",
        key: "NumLock",
        name: "Num Lock",
        value: 83,
        type: 1
      },
      {
        keyCode: 111,
        code: "NumpadDivide",
        key: "/",
        name: "/",
        value: 84,
        type: 1
      },
      {
        keyCode: 106,
        code: "NumpadMultiply",
        key: "*",
        name: "*",
        value: 85,
        type: 1
      },
      {
        keyCode: 109,
        code: "NumpadSubtract",
        key: "-",
        name: "-",
        value: 86,
        type: 1
      },
      {
        keyCode: 103,
        code: "Numpad7",
        key: "7",
        name: "7",
        value: 95,
        type: 1
      },
      {
        keyCode: 104,
        code: "Numpad8",
        key: "8",
        name: "8",
        value: 96,
        type: 1
      },
      {
        keyCode: 105,
        code: "9",
        key: "9",
        name: "9",
        value: 97,
        type: 1
      },
      {
        keyCode: 107,
        code: "NumpadAdd",
        key: "+",
        name: "+",
        value: 87,
        type: 1
      },
      {
        keyCode: 100,
        code: "Numpad4",
        key: "4",
        name: "4",
        value: 92,
        type: 1
      },
      {
        keyCode: 101,
        code: "Numpad5",
        key: "5",
        name: "5",
        value: 93,
        type: 1
      },
      {
        keyCode: 102,
        code: "Numpad6",
        key: "6",
        name: "6",
        value: 94,
        type: 1
      },
      {
        keyCode: 97,
        code: "Numpad1",
        key: "1",
        name: "1",
        value: 89,
        type: 1
      },
      {
        keyCode: 98,
        code: "Numpad2",
        key: "2",
        name: "2",
        value: 90,
        type: 1
      },
      {
        keyCode: 99,
        code: "Numpad3",
        key: "3",
        name: "3",
        value: 91,
        type: 1
      },
      {
        keyCode: 13,
        code: "NumpadEnter",
        key: "Enter",
        name: "Num Enter",
        location: 3,
        value: 88,
        type: 1
      },
      {
        keyCode: 96,
        code: "Numpad0",
        key: "0",
        name: "0",
        value: 98,
        type: 1
      },
      {
        keyCode: 110,
        code: "NumpadDecimal",
        key: ".",
        name: ".",
        value: 99,
        type: 1
      }
    ]
  }
];
const mouseRollerMapRy = [
  {
    keyCode: 249,
    name: "mouse.keysName.ScrollUp",
    type: 8,
    value: 256,
    msType: 11
  },
  {
    keyCode: 250,
    name: "mouse.keysName.ScrollDown",
    type: 8,
    value: 512,
    msType: 11
  }
];
const multimediaCodeMapRy = [
  {
    keyCode: 111,
    name: "keysName.Brightness+",
    value: "0x006F",
    type: 2
  },
  {
    keyCode: 112,
    name: "keysName.Brightness-",
    value: "0x0070",
    type: 2
  },
  {
    keyCode: 387,
    name: "keysName.MediaPlayer",
    value: "0x0183",
    type: 2
  },
  {
    keyCode: 183,
    name: "keysName.StopPlayback",
    value: "0x00B7",
    type: 2
  },
  {
    keyCode: 205,
    name: "keysName.PlayPause",
    value: "0x00CD",
    type: 2
  },
  {
    keyCode: 182,
    name: "keysName.PreviousTrack",
    value: "0x00B6",
    type: 2
  },
  {
    keyCode: 181,
    name: "keysName.NextTrack",
    value: "0x00B5",
    type: 2
  },
  {
    keyCode: 226,
    name: "keysName.Mute",
    value: "0x00E2",
    type: 2
  },
  {
    keyCode: 234,
    name: "keysName.Volume-",
    value: "0x00EA",
    type: 2
  },
  {
    keyCode: 233,
    name: "keysName.Volume+",
    value: "0x00E9",
    type: 2
  },
  {
    keyCode: 394,
    name: "keysName.Mail",
    value: "0x018A",
    type: 2
  },
  {
    keyCode: 547,
    name: "keysName.Homepage",
    value: "0x0223",
    type: 2
  },
  {
    keyCode: 545,
    name: "keysName.Search",
    value: "0x0221",
    type: 2
  },
  {
    keyCode: 551,
    name: "keysName.Refresh",
    value: "0x0227",
    type: 2
  },
  {
    keyCode: 402,
    name: "keysName.Computer",
    value: "0x0192",
    type: 2
  },
  {
    keyCode: 404,
    name: "keysName.MyComputer",
    value: "0x0194",
    type: 2
  }
];
const basicsQuickKey = [
  {
    name: "shortcutKeyName.bj",
    child: [
      {
        name: "shortcutKeyName.dk",
        type: 2,
        value: 4609
      },
      {
        name: "shortcutKeyName.qx",
        type: 2,
        value: 1025
      },
      {
        name: "shortcutKeyName.fz",
        type: 2,
        value: 1537
      },
      {
        name: "shortcutKeyName.zt",
        type: 2,
        value: 6401
      },
      {
        name: "shortcutKeyName.jq",
        type: 2,
        value: 6913
      },
      {
        name: "shortcutKeyName.ss",
        type: 2,
        value: 2305
      },
      {
        name: "shortcutKeyName.xj",
        type: 2,
        value: 4353
      },
      {
        name: "shortcutKeyName.bc",
        type: 2,
        value: 5633
      },
      {
        name: "shortcutKeyName.cx",
        type: 2,
        value: 7425
      },
      {
        name: "shortcutKeyName.hf",
        type: 2,
        value: 7169
      }
    ]
  },
  {
    name: "Window",
    child: [
      {
        name: "shortcutKeyName.sp",
        type: 2,
        value: 3848
      },
      {
        name: "shortcutKeyName.yx",
        type: 2,
        value: 5384
      },
      {
        name: "shortcutKeyName.tp",
        type: 2,
        value: 3592
      },
      {
        name: "shortcutKeyName.xtsz",
        type: 2,
        value: 3080
      },
      {
        name: "shortcutKeyName.fdj",
        type: 2,
        value: 11784
      },
      {
        name: "shortcutKeyName.rwl",
        type: 2,
        value: 5896
      },
      {
        name: "shortcutKeyName.jsq",
        type: 2,
        value: 402
      },
      {
        name: "shortcutKeyName.wddn",
        type: 2,
        value: 2056
      },
      {
        name: "shortcutKeyName.yyqh",
        type: 2,
        value: 11016
      },
      {
        name: "shortcutKeyName.gbyy",
        type: 2,
        value: 15624
      },
      {
        name: "shortcutKeyName.rwglq",
        type: 2,
        value: 10499
      },
      {
        name: "shortcutKeyName.xszm",
        type: 2,
        value: 1800
      }
    ]
  }
];
const multimediaCodeMapLd = [
  {
    keyCode: 111,
    name: "keysName.Brightness+",
    value: 111,
    type: 2
  },
  {
    keyCode: 112,
    name: "keysName.Brightness-",
    value: 112,
    type: 2
  },
  {
    keyCode: 387,
    name: "keysName.MediaPlayer",
    value: 387,
    type: 2
  },
  {
    keyCode: 183,
    name: "keysName.StopPlayback",
    value: 183,
    type: 2
  },
  {
    keyCode: 205,
    name: "keysName.PlayPause",
    value: 205,
    type: 2
  },
  {
    keyCode: 182,
    name: "keysName.PreviousTrack",
    value: 182,
    type: 2
  },
  {
    keyCode: 181,
    name: "keysName.NextTrack",
    value: 181,
    type: 2
  },
  {
    keyCode: 226,
    name: "keysName.Mute",
    value: 226,
    type: 2
  },
  {
    keyCode: 234,
    name: "keysName.Volume-",
    value: 234,
    type: 2
  },
  {
    keyCode: 233,
    name: "keysName.Volume+",
    value: 233,
    type: 2
  },
  {
    keyCode: 394,
    name: "keysName.Mail",
    value: 394,
    type: 2
  },
  {
    keyCode: 547,
    name: "keysName.Homepage",
    value: 547,
    type: 2
  },
  {
    keyCode: 551,
    name: "keysName.Refresh",
    value: 551,
    type: 2
  }
];

const _hoisted_1$8 = { class: "flex center" };
const _hoisted_2$6 = { class: "front-item" };
const _hoisted_3$6 = ["src"];
const _hoisted_4$5 = ["onClick"];
const _hoisted_5$5 = { class: "title" };
const _hoisted_6$5 = { class: "desc" };
const _hoisted_7$5 = { class: "back-item" };
const _hoisted_8$5 = ["src"];
const _hoisted_9$5 = ["onClick"];
const _hoisted_10$5 = { class: "title" };
const _hoisted_11$5 = { class: "desc" };
const _hoisted_12$5 = {
  key: 0,
  class: "operate-item"
};
const _hoisted_13$5 = {
  key: 0,
  class: "operate-item"
};
const _hoisted_14$5 = {
  key: 0,
  class: "block-card flex-1 oh"
};
const _hoisted_15$5 = { class: "card-head flex align-center" };
const _hoisted_16$5 = { class: "head-title" };
const _hoisted_17$5 = { class: "head-extra flex-1 flex space-between" };
const _hoisted_18$5 = { class: "extra-left" };
const _hoisted_19$5 = ["onClick"];
const _hoisted_20$5 = { class: "card-container" };
const _hoisted_21$5 = {
  key: 0,
  class: "card-body"
};
const _hoisted_22$5 = { class: "row-title" };
const _hoisted_23$4 = { class: "row-btns" };
const _hoisted_24$4 = ["onClick"];
const _hoisted_25$4 = {
  key: 1,
  class: "card-body"
};
const _hoisted_26$4 = { class: "flex" };
const _hoisted_27$4 = ["onClick"];
const _hoisted_28$4 = {
  key: 2,
  class: "card-body"
};
const _hoisted_29$3 = { class: "flex" };
const _hoisted_30$3 = {
  key: 0,
  class: "card-column one"
};
const _hoisted_31$3 = { class: "title mb-10" };
const _hoisted_32$3 = { class: "desc" };
const _hoisted_33$3 = { class: "flex space-between align-center mb-20" };
const _hoisted_34$3 = { class: "title" };
const _hoisted_35$3 = { class: "btn-input" };
const _hoisted_36$3 = { class: "flex space-between align-center mb-20" };
const _hoisted_37$3 = { class: "title" };
const _hoisted_38$3 = { class: "btn-input" };
const _hoisted_39$3 = { class: "input-unit" };
const _hoisted_40$2 = { class: "desc" };
const _hoisted_41$2 = { class: "flex center" };
const _hoisted_42$2 = { class: "card-column two" };
const _hoisted_43$2 = { class: "title mb-10" };
const _hoisted_44$2 = { class: "btns-group flex" };
const _hoisted_45$2 = ["onClick"];
const _hoisted_46$2 = { class: "flex center" };
const _hoisted_47$2 = {
  key: 3,
  class: "card-body"
};
const _hoisted_48$2 = { class: "row-title" };
const _hoisted_49$2 = { class: "row-btns" };
const _hoisted_50$2 = ["onClick"];
const _hoisted_51$2 = {
  key: 4,
  class: "card-body"
};
const _hoisted_52$2 = { class: "card-row" };
const _hoisted_53$2 = {
  key: 0,
  class: "row-btns"
};
const _hoisted_54$2 = ["onClick"];
const _hoisted_55$2 = {
  key: 1,
  class: "row-empty flex column center align-center"
};
const _hoisted_56$2 = { class: "tips" };
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "keyChange",
  emits: ["change"],
  setup(__props, { emit: __emit }) {
    const emits = __emit;
    const { t } = useI18n(), indexInfoStore = useIndexInfoStore(), { deviceBasicData, popupType, isPopup } = storeToRefs(indexInfoStore);
    const systemsCodeMap = [
      {
        keyCode: 0,
        name: "mouse.keysName.disable",
        value: 0,
        type: 4
      },
      ...mouseCodeMap
    ];
    const hidStore = useHIDStore(), { deviceInfo, serve } = storeToRefs(hidStore);
    let disabledKey = [];
    let leftKeyIndex = [];
    let multimediaCodeArray = [];
    if (deviceInfo.value.serveProvider == "fangge") {
      disabledKey = [
        "ControlLeft",
        "MetaLeft",
        "AltLeft",
        "ControlRight",
        "AltRight",
        "MetaRight",
        "ShiftRight",
        "ShiftLeft"
      ];
    } else if (deviceInfo.value.serveProvider == "ryMs") {
      disabledKey = ["MetaRight"];
    }
    const keyboardCodeMapComputed = computed(() => {
      return keyboardCodeMap.map((item) => {
        return {
          ...item,
          child: item.child?.length ? item.child.map((ptem) => {
            let el = {
              ...ptem,
              disabled: false
            };
            if (disabledKey.includes(ptem.code)) el.disabled = true;
            return el;
          }) : []
        };
      });
    });
    const keyCodeMapComputed = computed(() => {
      let arr = [];
      if (keyCodeMap.length > 0) {
        keyCodeMap.forEach((item) => {
          if (item.child.length > 0) {
            arr.push(...item.child);
          }
        });
      }
      return arr;
    });
    const mouseKeys = computed(() => {
      let arrs = [], keys = deviceInfo?.value.mouseCfg?.keys || [], shortCutKey = deviceInfo?.value.mouseCfg?.shortCutKey || [];
      if (deviceInfo.value && deviceInfo.value.mouseCfg) {
        const getType = (vals, index) => {
          let str = "";
          switch (vals) {
            case 4:
              str = "fire";
              break;
            case 5:
              if (shortCutKey[index]?.isMedia) {
                str = "systems";
              } else if (shortCutKey[index]?.contexts.length > 1) {
                str = "keyCombination";
              } else {
                str = "keys";
              }
              break;
            case 6:
              str = "macro";
              break;
            default:
              str = "systems";
              break;
          }
          return str;
        };
        const getKeyDefault = (index) => {
          switch (index) {
            case 0:
              return "mouse.keysName.LeftButton";
            case 1:
              return "mouse.keysName.RightButton";
            case 2:
              return "mouse.keysName.MiddleButton";
            case 3:
              return "mouse.keysName.Backward";
            case 4:
              return "mouse.keysName.Foward";
            case 5:
              return "mouse.keysName.DPICycle";
            default:
              return "";
          }
        };
        keys.forEach((item, index) => {
          if (item?.value) item = item.value;
          let obj = {
            keyName: "",
            keyDefault: getKeyDefault(index),
            value: item[1] + 1,
            valueName: "",
            type: null,
            modify: [],
            time: null,
            categoryType: Number(item[0]),
            categoryName: getType(Number(item[0]), index)
          };
          if (Number(item[0]) === MouseKeyFunction.ShortcutKey) {
            if (shortCutKey[index]?.isMedia) {
              multimediaCodeArray = multimediaCodeMap;
              if (deviceInfo.value.serveProvider == "ldMs") {
                multimediaCodeArray = [...multimediaCodeMapLd, ...basicsQuickKey[0].child, ...basicsQuickKey[1].child];
              } else if (deviceInfo.value.serveProvider == "byMs") {
                multimediaCodeArray = [...multimediaCodeMap, ...basicsQuickKey[0].child, ...basicsQuickKey[1].child];
              }
              obj.type = 2;
              obj.value = shortCutKey[index].contexts[0].value;
              obj.keyName = multimediaCodeArray.filter((d) => d.value === obj.value)[0] ? multimediaCodeArray.filter((d) => d.value === obj.value)[0].name : "";
            } else if (shortCutKey[index]?.contexts.length > 1) {
              const keylist = shortCutKey[index].contexts.map((d) => {
                const findKeys = lodashExports.find(keyCodeMapComputed.value, {
                  value: Number(d.value),
                  type: Number(d.type)
                });
                return findKeys;
              });
              obj.type = keylist[keylist.length - 1].type;
              obj.value = keylist[keylist.length - 1].value;
              obj.valueName = keylist[keylist.length - 1].name;
              obj.keyName = "mouse.keyCombination";
              obj.modify = keylist.map((d) => {
                return d.keyCode;
              });
              obj.modify.pop();
            } else {
              const findKeys = lodashExports.find(keyCodeMapComputed.value, {
                value: Number(shortCutKey[index]?.contexts[0].value),
                type: Number(shortCutKey[index]?.contexts[0].type)
              });
              obj.type = findKeys && findKeys.type || null;
              obj.value = findKeys && findKeys.value || null;
              obj.keyName = findKeys && findKeys.name || "";
            }
          } else if (Number(item[0]) === MouseKeyFunction.FireKey) {
            obj.keyName = "mouse.keyFire";
            obj.value = Number(item[1].substring(4, 6));
            obj.time = hexToDecimal(item[1].substring(2, 4));
          } else if (Number(item[0]) === MouseKeyFunction.Macro) {
            let findMacro = null;
            if (deviceInfo.value.serveProvider == "fangge" || deviceInfo.value.serveProvider == "ryMs" || deviceInfo.value.serveProvider == "yongjiaxin" || deviceInfo.value.serveProvider == "ldMs" || deviceInfo.value.serveProvider == "kcMs2" || deviceInfo.value.serveProvider == "byMs") {
              const mName = "Macro " + (Number(item[1]) + 1);
              findMacro = lodashExports.find(macrolist.value, { name: mName });
            } else {
              const idx = Number(item[1].substring(2, 4));
              const macroItem = deviceInfo.value.mouseCfg.macros[idx];
              findMacro = lodashExports.find(macrolist.value, { name: macroItem.name });
            }
            if (findMacro) {
              obj.keyName = "macros";
              obj.value = findMacro.id;
            } else {
              obj.keyName = "macros";
            }
          } else {
            const getFormattedCode = (code) => {
              if (code.length === 4) code += "00";
              return Number(code);
            };
            let findKeys = void 0;
            if (Number(item[0]) === MouseKeyFunction.Disable || Number(item[0]) === MouseKeyFunction.MouseKey) {
              findKeys = systemsCodeMap.filter((d) => d.value === Number(getFormattedCode(item[1])))[0];
              if (item[1] == 256 && !leftKeyIndex.includes(index)) {
                leftKeyIndex.push(index);
              }
              if (leftKeyIndex.includes(index) && item[1] != 256) {
                let leftIdx = leftKeyIndex.indexOf(index);
                leftKeyIndex.splice(leftIdx, 1);
              }
            } else if (Number(item[0]) === MouseKeyFunction.ProfileSwitch) {
              findKeys = ProfileSwitchCodeMap.filter(
                (d) => d.value === Number(getFormattedCode(item[1]))
              )[0];
            } else if (Number(item[0]) === MouseKeyFunction.DPISwitch) {
              findKeys = DPICodeMap.filter((d) => d.value === Number(getFormattedCode(item[1])))[0];
            } else if (Number(item[0]) === MouseKeyFunction.LeftRightRoll) {
              findKeys = mouseRollerMap.filter((d) => d.value === Number(getFormattedCode(item[1])))[0];
            } else if (parseInt("0x0" + item[0], 16) == MouseKeyFunction.UpDownRoll) {
              findKeys = mouseRollerMap.filter(
                (d) => d.value === Number(item[1]) && d.msType == parseInt("0x0" + item[0], 16)
              )[0];
            } else if (parseInt("0x0" + item[0], 16) === MouseKeyFunction.DPILock) {
              findKeys = DPILockMap.filter((d) => d.value === Number(getFormattedCode(item[1])))[0];
            }
            obj.keyName = findKeys ? findKeys.name : "";
            obj.value = findKeys ? findKeys.value : null;
            obj.type = findKeys ? findKeys.type : null;
          }
          arrs.push(obj);
        });
      }
      return arrs;
    });
    const activeKey = ref(-1);
    const tabsNav = ref([
      "mouse.systemsKeys",
      "mouse.keyboardKeys",
      "mouse.specialKeys",
      "mouse.macroKeys"
    ]);
    const tabsActive = ref(0);
    const state = reactive({
      // 系统字符
      systemSetList: [
        {
          name: "mouse.keysName.MouseKeyboard",
          child: systemsCodeMap
        },
        {
          name: "mouse.keysName.ConfigFile",
          child: ProfileSwitchCodeMap
        },
        {
          name: "mouse.keysName.DPIKey",
          child: DPICodeMap
        },
        {
          name: "mouse.keysName.Wheel",
          child: deviceInfo.value.serveProvider == "ryMs" ? mouseRollerMapRy : mouseRollerMap
        },
        {
          name: "mouse.keysName.Multimedia",
          child: deviceInfo.value.serveProvider == "ryMs" ? multimediaCodeMapRy : deviceInfo.value.serveProvider == "ldMs" ? multimediaCodeMapLd : multimediaCodeMap
        }
      ],
      // 组合键
      comboList: [
        { name: "Ctrl", val: 17 },
        { name: "Shift", val: 16 },
        { name: "Alt", val: 18 },
        { name: "Win", val: 91 }
      ],
      shortcutKeyList: basicsQuickKey
    });
    const { systemSetList, comboList, shortcutKeyList } = toRefs(state);
    if (deviceInfo.value.serveProvider == "fangge" || deviceInfo.value.serveProvider == "ryMs" || deviceInfo.value.serveProvider == "yongjiaxin") {
      systemSetList.value.splice(1, 1);
    } else if (deviceInfo.value.serveProvider == "ldMs") {
      systemSetList.value.splice(1, 3);
    } else if (deviceInfo.value.serveProvider == "kcMs2") {
      systemSetList.value.splice(1, 1);
      systemSetList.value[3].child.splice(12, 6);
    } else if (deviceInfo.value.serveProvider == "byMs") {
      systemSetList.value.splice(1, 1);
      systemSetList.value.splice(2, 1);
      const excludedKeys = [402, 404, 551, 545, 547, 394, 387];
      systemSetList.value[2].child = multimediaCodeMapRy.filter((item) => !excludedKeys.includes(item.keyCode));
    }
    const curFireKey = ref({
      time: 3,
      num: 1
    }), curComboKey = ref({
      modify: [],
      keyName: "",
      type: 1,
      //先写死
      value: 4
      //先写死
    }), keyBindMacro = ref(0), isFocus = ref(false), keyDownEvent = {}, macrolist = ref([]);
    async function backResetHandle() {
      const keys = [256, 512, 1024, 2048, 4096, 256];
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (i == 5) {
          await serve.value.setMsKeyFunction(i, { type: MouseKeyFunction.DPISwitch, param: key });
        } else {
          await serve.value.setMsKeyFunction(i, { type: MouseKeyFunction.MouseKey, param: key });
        }
      }
    }
    function keySelectHandle(key, obj) {
      if (deviceInfo.value.serveProvider == "jm" && deviceInfo.value.dpilockState) {
        if (key === 5) {
          if (systemSetList.value[3].name != "DPILock") {
            systemSetList.value.splice(3, 0, {
              name: "DPILock",
              child: DPILockMap
            });
          }
        } else {
          if (systemSetList.value[3].name == "DPILock") {
            systemSetList.value.splice(3, 1);
          }
        }
      }
      if (leftKeyIndex.includes(key) && leftKeyIndex.length < 2) {
        activeKey.value = -1;
        popupType.value = "mouseLeftChange";
        isPopup.value = true;
        return false;
      }
      if (deviceInfo.value.serveProvider == "yongjiaxin" && key === 5) {
        isPopup.value = true;
        popupType.value = "dpiMouseChange";
        return false;
      }
      curFireKey.value = {
        time: 3,
        num: 1
      };
      curComboKey.value = {
        modify: [],
        keyName: "",
        type: null,
        value: null
      };
      keyBindMacro.value = 0;
      if (obj.categoryName == "fire") {
        curFireKey.value = {
          time: obj.time,
          num: obj.value
        };
        tabsActive.value = 2;
      } else if (obj.categoryName == "keyCombination") {
        curComboKey.value = {
          modify: obj.modify,
          keyName: obj.valueName,
          type: obj.type,
          value: obj.value
        };
        tabsActive.value = 2;
      } else if (obj.categoryName == "macro") {
        if (obj.value) {
          keyBindMacro.value = obj.value;
        }
        tabsActive.value = 3;
      } else {
        if (keyCodeMapComputed.value.filter((item) => item.value === obj.value && (item.type === 1 || item.type === 0)).length > 0) {
          tabsActive.value = 1;
        } else {
          tabsActive.value = 0;
        }
      }
      if (activeKey.value == key) {
        activeKey.value = -1;
      } else {
        activeKey.value = key;
      }
    }
    function keySetChange(key) {
      tabsActive.value = key;
    }
    async function keySystemHandle(data) {
      let param = 0;
      let keyType;
      keyType = MouseKeyFunction.MouseKey;
      if (data.type === 2) {
        keyType = MouseKeyFunction.ShortcutKey;
        await serve.value.setMsMultimedia(activeKey.value, data.value);
      } else if (data.type === 0 || data.type === 1) {
        keyType = MouseKeyFunction.ShortcutKey;
        const shortcut = [{ type: data.type, value: data.value }];
        await serve.value.setMsShortcutKey(activeKey.value, shortcut);
      } else {
        if (data.type === 6) {
          keyType = MouseKeyFunction.DPISwitch;
        } else if (data.type === 8) {
          if (data.keyCode > 250) {
            keyType = MouseKeyFunction.LeftRightRoll;
          } else {
            keyType = MouseKeyFunction.UpDownRoll;
          }
        } else if (data.type === 4) {
          keyType = MouseKeyFunction.MouseKey;
          if (data.value === 0) {
            keyType = MouseKeyFunction.Disable;
          }
        } else if (data.type === 7) {
          keyType = MouseKeyFunction.ProfileSwitch;
          param = data.value;
          await serve.value.setMsKeyFunctionProfile(activeKey.value, { type: keyType, param });
          return true;
        } else if (data.type === 9) {
          keyType = MouseKeyFunction.DPILock;
        }
        param = data.value;
      }
      const keyFunction = { type: keyType, param };
      await serve.value.setMsKeyFunction(activeKey.value, keyFunction);
    }
    async function keyboardHandle(data) {
      if (data.disabled) {
        return msg(t("mouse.disabledKeyTips"));
      }
      let param = 0;
      let keyType;
      keyType = MouseKeyFunction.MouseKey;
      if (data.type === 0 || data.type === 1) {
        keyType = MouseKeyFunction.ShortcutKey;
        const shortcut = [{ type: data.type, value: data.value }];
        await serve.value.setMsShortcutKey(activeKey.value, shortcut);
      }
      const keyFunction = { type: keyType, param };
      await serve.value.setMsKeyFunction(activeKey.value, keyFunction);
    }
    async function submitSpecialHandle(specType) {
      let type = MouseKeyFunction.MouseKey, param = 0;
      if (specType === 1) {
        type = MouseKeyFunction.FireKey;
        param = (curFireKey.value.time << 8) + curFireKey.value.num;
      } else {
        type = MouseKeyFunction.ShortcutKey;
        if (curComboKey.value.modify.length <= 0) {
          return msg(t("mouse.comboKeyTips1"));
        }
        if (curComboKey.value.value === null) {
          return msg(t("mouse.comboKeyTips2"));
        }
        const key = keyCodeMapComputed.value.filter(
          (item) => item.value === curComboKey.value.value && item.type === curComboKey.value.type
        )[0];
        const modifys = curComboKey.value.modify.map((item) => {
          const modifyKey = keyCodeMapComputed.value.filter(
            (k) => k.keyCode === item && k.location === 1
          )[0];
          return { type: modifyKey.type, value: modifyKey.value };
        });
        const shortcut = [...modifys, { type: key.type, value: key.value }];
        await serve.value.setMsShortcutKey(activeKey.value, shortcut);
      }
      await serve.value.setMsKeyFunction(activeKey.value, { type, param });
    }
    function comboBtnHandle(val) {
      if (curComboKey.value.modify.filter((i) => i === val).length > 0) {
        curComboKey.value.modify = curComboKey.value.modify.filter((i) => i !== val);
      } else if (curComboKey.value.modify.length < 2) {
        curComboKey.value.modify.push(val);
      }
    }
    function handleInput() {
      if (isFocus.value) {
        return false;
      }
      isFocus.value = true;
      window.addEventListener("keydown", handleKeydown);
      window.addEventListener("keyup", handleKeyup);
    }
    function handleDivBlur() {
      isFocus.value = false;
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("keyup", handleKeyup);
    }
    function handleKeydown(event) {
      event.preventDefault();
      const e = event || window.event;
      const key = e.keyCode || e.which || e.charCode;
      let obj = JSON.parse(JSON.stringify(curComboKey.value));
      const kindex = key === 16 || key === 17 || key === 18 || key === 91 ? key + "_" + e.location : key;
      if (!keyDownEvent[kindex]) {
        keyDownEvent[kindex] = true;
        if (Object.keys(keyDownEvent).length > 1) {
          if (keyDownEvent["16_1"] || keyDownEvent["16_2"] || keyDownEvent["17_1"] || keyDownEvent["17_2"] || keyDownEvent["18_1"] || keyDownEvent["18_2"] || keyDownEvent["91_1"] || keyDownEvent["91_2"]) {
            return false;
          }
        } else if (key === 16 || key === 17 || key === 18 || key === 91) {
          return false;
        } else if (key === 8) {
          const keyDown = keyCodeMapComputed.value.filter((item) => item.keyCode === key)[0];
          obj.keyName = keyDown.name;
          obj.value = keyDown.value;
          obj.type = keyDown.type;
        } else {
          if (key === 13) {
            const keyDown = keyCodeMapComputed.value.filter(
              (item) => item.keyCode === key && Number(e.location) === Number(item.location)
            )[0];
            obj.keyName = keyDown.name;
            obj.value = keyDown.value;
            obj.type = keyDown.type;
          } else {
            if (!keyCodeMapComputed.value.filter((item) => item.keyCode === key)[0]) {
              return false;
            }
            const keyDown = keyCodeMapComputed.value.filter((item) => item.keyCode === key)[0];
            obj.keyName = keyDown.name;
            obj.value = keyDown.value;
            obj.type = keyDown.type;
          }
        }
        curComboKey.value = JSON.parse(JSON.stringify(obj));
      }
    }
    function handleKeyup(event) {
      event.preventDefault();
      const e = event || window.event;
      const key = e.keyCode || e.which || e.charCode;
      const kindex = key === 16 || key === 17 || key === 18 || key === 91 ? key + "_" + e.location : key;
      if (keyDownEvent[kindex]) {
        delete keyDownEvent[kindex];
      }
    }
    async function checkedMacroHandle(obj) {
      if (deviceInfo.value.serveProvider == "jm") {
        const macroParam = {
          name: obj.name,
          cycleTimes: obj.mode === 0 ? 254 : obj.mode === 1 ? 253 : obj.mode === 2 ? 255 : obj.num,
          contexts: obj.content.length > 0 ? obj.content.map((m) => {
            return {
              delay: m.delay,
              status: m.keyStatus,
              type: m.type,
              value: m.value
            };
          }) : []
        };
        const param = (Number(activeKey.value) << 8) + macroParam.cycleTimes;
        await serve.value.setMsKeyFunction(activeKey.value, { type: MouseKeyFunction.Macro, param });
        await serve.value.setMsMacro(activeKey.value, macroParam);
      } else if (deviceInfo.value.serveProvider == "fangge" || deviceInfo.value.serveProvider == "yongjiaxin" || deviceInfo.value.serveProvider == "byMs") {
        const index = parseInt(obj.id) - 1;
        await serve.value.setMsKeyFunction(activeKey.value, {
          type: MouseKeyFunction.Macro,
          param: index,
          loopType: obj.mode,
          loopNumber: obj.num
        });
      } else if (deviceInfo.value.serveProvider == "ldMs" || deviceInfo.value.serveProvider == "kcMs2") {
        const macroInfo = macrolist.value.filter((item) => item.id == parseInt(obj.id))[0];
        await serve.value.setMsMacro(activeKey.value, macroInfo);
        const index = parseInt(obj.id) - 1;
        await serve.value.setMsKeyFunction(activeKey.value, {
          type: MouseKeyFunction.Macro,
          param: index,
          loopType: obj.mode,
          loopNumber: obj.num
        });
      } else {
        const index = parseInt(obj.id) - 1;
        await serve.value.setMsKeyFunction(activeKey.value, {
          type: MouseKeyFunction.Macro,
          param: index,
          loopType: obj.mode,
          loopNumber: obj.num
        });
        const macroInfo = macrolist.value.filter((item) => item.id == parseInt(obj.id))[0];
        macroInfo.index = index;
        await serve.value.setMsMacro(macroInfo);
      }
      keyBindMacro.value = Number(obj.id);
    }
    function fireKeyTimeVerify() {
      if (curFireKey.value.time > 255) {
        curFireKey.value.time = 255;
      }
      if (curFireKey.value.time < 3) {
        curFireKey.value.time = 3;
      }
      curFireKey.value.time = Math.floor(curFireKey.value.time);
    }
    function fireKeyNumVerify() {
      if (curFireKey.value.num > 3) {
        curFireKey.value.num = 3;
      }
      if (curFireKey.value.num < 0) {
        curFireKey.value.num = 0;
      }
      curFireKey.value.num = Math.floor(curFireKey.value.num);
    }
    function toMacroPath() {
      emits("change", { leftType: 3 });
    }
    onMounted(() => {
      const cacheKey = `macro-${deviceBasicData.value?.title ?? ""}`;
      try {
        const macroDataStr = getCache(cacheKey);
        if (macroDataStr) {
          const macroData = JSON.parse(macroDataStr);
          if (Array.isArray(macroData.list)) {
            const arr = lodashExports.cloneDeep(macroData.list.filter((el) => el.content?.length));
            macrolist.value = arr.map((item) => {
              if (item.content?.length > 0) {
                if (!item.content[0].deviceType) {
                  item.content = lodashExports.cloneDeep(item.content).map((citem) => {
                    return {
                      deviceType: citem.keyType === 4 ? 2 : 1,
                      delay: citem.delay,
                      keyStatus: citem.keyStatus,
                      name: citem.name,
                      value: citem.value,
                      keyCode: citem.keyCode,
                      type: citem.keyType
                    };
                  });
                }
              }
              return item;
            });
          } else {
            console.warn("Invalid macro data structure: list is not an array");
            macrolist.value = [];
          }
        } else {
          macrolist.value = [];
        }
      } catch (error) {
        console.error("Failed to process macro data:", error);
        macrolist.value = [];
      }
    });
    onUnmounted(() => {
      isFocus.value = false;
      window.removeEventListener("keydown", handleKeydown);
      window.removeEventListener("keyup", handleKeyup);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["keyChangeBox flex column center default", {
          y2pro: unref(deviceBasicData).title.includes("VGN Y2"),
          dy2promaxv2: unref(deviceBasicData).title.includes("Dragonfly Y2"),
          f2promax: unref(deviceBasicData).title.includes("VGN F2"),
          king: unref(deviceBasicData).title.includes("King"),
          f2master: unref(deviceBasicData).title.includes("VGN F2 Master") || unref(deviceBasicData).title.includes("Dragonfly F2 Turbo") || unref(deviceBasicData).title.includes("Dragonfly 3 MINI SE")
        }])
      }, [
        createBaseVNode("div", {
          class: normalizeClass(["block-default flex column", { active: activeKey.value != -1 }])
        }, [
          createBaseVNode("div", _hoisted_1$8, [
            createBaseVNode("div", _hoisted_2$6, [
              createBaseVNode("img", {
                class: "item-cover",
                src: unref(KeyboardAssets)[unref(deviceBasicData).cover],
                alt: ""
              }, null, 8, _hoisted_3$6),
              (openBlock(true), createElementBlock(Fragment, null, renderList(mouseKeys.value.slice(0, 5), (item, idx) => {
                return openBlock(), createElementBlock("div", {
                  class: normalizeClass(["item-key", [`pos-${idx}`, { active: activeKey.value == idx }]]),
                  key: idx,
                  onClick: ($event) => keySelectHandle(idx, item)
                }, [
                  createBaseVNode("div", _hoisted_5$5, toDisplayString(_ctx.$t(item.keyDefault)), 1),
                  createBaseVNode("div", _hoisted_6$5, toDisplayString(_ctx.$t(item.keyName)), 1),
                  _cache[4] || (_cache[4] = createBaseVNode("div", { class: "circle" }, null, -1))
                ], 10, _hoisted_4$5);
              }), 128))
            ]),
            createBaseVNode("div", _hoisted_7$5, [
              createBaseVNode("img", {
                class: "item-cover",
                src: unref(KeyboardAssets)[unref(deviceBasicData).backImg],
                alt: ""
              }, null, 8, _hoisted_8$5),
              (openBlock(true), createElementBlock(Fragment, null, renderList(mouseKeys.value.slice(5, 6), (item, idx) => {
                return openBlock(), createElementBlock("div", {
                  class: normalizeClass(["item-key pos-6", { active: activeKey.value == idx + 5 }]),
                  key: idx,
                  onClick: ($event) => keySelectHandle(idx + 5, item)
                }, [
                  createBaseVNode("div", _hoisted_10$5, toDisplayString(_ctx.$t(item.keyDefault)), 1),
                  createBaseVNode("div", _hoisted_11$5, toDisplayString(_ctx.$t(item.keyName)), 1),
                  _cache[5] || (_cache[5] = createBaseVNode("div", { class: "circle" }, null, -1))
                ], 10, _hoisted_9$5);
              }), 128))
            ]),
            activeKey.value != -1 ? (openBlock(), createElementBlock("div", _hoisted_12$5, [
              createBaseVNode("button", {
                class: "btn-default",
                onClick: backResetHandle
              }, toDisplayString(_ctx.$t("mouse.resetDefault")), 1)
            ])) : createCommentVNode("", true)
          ]),
          activeKey.value == -1 ? (openBlock(), createElementBlock("div", _hoisted_13$5, [
            createBaseVNode("button", {
              class: "btn-default",
              onClick: backResetHandle
            }, toDisplayString(_ctx.$t("mouse.resetDefault")), 1)
          ])) : createCommentVNode("", true)
        ], 2),
        activeKey.value != -1 ? (openBlock(), createElementBlock("div", _hoisted_14$5, [
          createBaseVNode("div", _hoisted_15$5, [
            createBaseVNode("div", _hoisted_16$5, toDisplayString(_ctx.$t("mouse.changeKey")), 1),
            createBaseVNode("div", _hoisted_17$5, [
              createBaseVNode("div", _hoisted_18$5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(tabsNav.value, (item, idx) => {
                  return openBlock(), createElementBlock("button", {
                    class: normalizeClass(["btn-default", { active: tabsActive.value == idx }]),
                    onClick: ($event) => keySetChange(idx)
                  }, toDisplayString(_ctx.$t(item)), 11, _hoisted_19$5);
                }), 256))
              ]),
              _cache[6] || (_cache[6] = createBaseVNode("div", { class: "extra-right" }, null, -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_20$5, [
            tabsActive.value == 0 ? (openBlock(), createElementBlock("div", _hoisted_21$5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(systemSetList), (item, idx) => {
                return openBlock(), createElementBlock("div", {
                  class: "card-row",
                  key: idx
                }, [
                  createBaseVNode("div", _hoisted_22$5, toDisplayString(_ctx.$t(item.name)), 1),
                  createBaseVNode("div", _hoisted_23$4, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(item.child, (ptem, pdx) => {
                      return openBlock(), createElementBlock("button", {
                        class: "btn-normal",
                        key: pdx,
                        onClick: ($event) => keySystemHandle(ptem)
                      }, toDisplayString(_ctx.$t(ptem.name)), 9, _hoisted_24$4);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])) : tabsActive.value == 1 ? (openBlock(), createElementBlock("div", _hoisted_25$4, [
              createBaseVNode("div", _hoisted_26$4, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(keyboardCodeMapComputed.value, (item, idx) => {
                  return openBlock(), createElementBlock("div", {
                    class: "key-col",
                    key: idx
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(item.child, (ptem, pdx) => {
                      return openBlock(), createElementBlock("div", {
                        class: normalizeClass(["col-item flex center align-center", { disabled: ptem.disabled }]),
                        key: pdx,
                        onClick: ($event) => keyboardHandle(ptem)
                      }, toDisplayString(ptem.name), 11, _hoisted_27$4);
                    }), 128))
                  ]);
                }), 128))
              ])
            ])) : unref(deviceInfo).serveProvider != "ldMs" && unref(deviceInfo).serveProvider != "byMs" && tabsActive.value == 2 ? (openBlock(), createElementBlock("div", _hoisted_28$4, [
              createBaseVNode("div", _hoisted_29$3, [
                unref(deviceInfo).serveProvider == "jm" ? (openBlock(), createElementBlock("div", _hoisted_30$3, [
                  createBaseVNode("div", _hoisted_31$3, toDisplayString(_ctx.$t("mouse.keyFire")), 1),
                  createBaseVNode("div", _hoisted_32$3, toDisplayString(_ctx.$t("mouse.fireTip1")), 1),
                  createBaseVNode("div", _hoisted_33$3, [
                    createBaseVNode("div", _hoisted_34$3, toDisplayString(_ctx.$t("mouse.clickTime")), 1),
                    createBaseVNode("div", _hoisted_35$3, [
                      withDirectives(createBaseVNode("input", {
                        type: "number",
                        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => curFireKey.value.time = $event),
                        class: "input-num",
                        max: 255,
                        min: 3,
                        onChange: fireKeyTimeVerify
                      }, null, 544), [
                        [vModelText, curFireKey.value.time]
                      ]),
                      _cache[7] || (_cache[7] = createBaseVNode("span", { class: "input-unit" }, "MS", -1))
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_36$3, [
                    createBaseVNode("div", _hoisted_37$3, toDisplayString(_ctx.$t("mouse.clickNum")), 1),
                    createBaseVNode("div", _hoisted_38$3, [
                      withDirectives(createBaseVNode("input", {
                        type: "number",
                        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => curFireKey.value.num = $event),
                        max: 3,
                        min: 1,
                        onChange: fireKeyNumVerify,
                        class: "input-num"
                      }, null, 544), [
                        [vModelText, curFireKey.value.num]
                      ]),
                      createBaseVNode("span", _hoisted_39$3, toDisplayString(_ctx.$t("mouse.secondary")), 1)
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_40$2, toDisplayString(_ctx.$t("mouse.fireTip2")), 1),
                  createBaseVNode("div", _hoisted_41$2, [
                    createBaseVNode("button", {
                      class: "btn-default",
                      onClick: _cache[2] || (_cache[2] = ($event) => submitSpecialHandle(1))
                    }, toDisplayString(_ctx.$t("mouse.saveChoose")), 1)
                  ])
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_42$2, [
                  createBaseVNode("div", _hoisted_43$2, toDisplayString(_ctx.$t("mouse.keyCombination")), 1),
                  createBaseVNode("div", _hoisted_44$2, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(comboList), (item, idx) => {
                      return openBlock(), createElementBlock("button", {
                        class: normalizeClass(["btn-quick", { active: curComboKey.value.modify.includes(item.val) }]),
                        key: idx,
                        onClick: ($event) => comboBtnHandle(item.val)
                      }, toDisplayString(item.name), 11, _hoisted_45$2);
                    }), 128)),
                    _cache[8] || (_cache[8] = createBaseVNode("button", { class: "btn-plus" }, "+", -1)),
                    createBaseVNode("button", {
                      class: normalizeClass(["btn-input", { focus: isFocus.value }]),
                      onClick: withModifiers(handleInput, ["stop"]),
                      onBlur: handleDivBlur
                    }, toDisplayString(curComboKey.value.keyName), 35)
                  ]),
                  createBaseVNode("div", _hoisted_46$2, [
                    createBaseVNode("button", {
                      class: "btn-default",
                      onClick: _cache[3] || (_cache[3] = ($event) => submitSpecialHandle(2))
                    }, toDisplayString(_ctx.$t("mouse.saveChoose")), 1)
                  ])
                ])
              ])
            ])) : (unref(deviceInfo).serveProvider == "ldMs" || unref(deviceInfo).serveProvider == "byMs") && tabsActive.value == 2 ? (openBlock(), createElementBlock("div", _hoisted_47$2, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(shortcutKeyList), (item, idx) => {
                return openBlock(), createElementBlock("div", {
                  class: "card-row",
                  key: idx
                }, [
                  createBaseVNode("div", _hoisted_48$2, toDisplayString(_ctx.$t(item.name)), 1),
                  createBaseVNode("div", _hoisted_49$2, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(item.child, (ptem, pdx) => {
                      return openBlock(), createElementBlock("button", {
                        class: "btn-normal",
                        key: pdx,
                        onClick: ($event) => keySystemHandle(ptem)
                      }, toDisplayString(_ctx.$t(ptem.name)), 9, _hoisted_50$2);
                    }), 128))
                  ])
                ]);
              }), 128))
            ])) : tabsActive.value == 3 ? (openBlock(), createElementBlock("div", _hoisted_51$2, [
              createBaseVNode("div", _hoisted_52$2, [
                macrolist.value?.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_53$2, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(macrolist.value, (item, idx) => {
                    return openBlock(), createElementBlock("button", {
                      class: normalizeClass(["btn-normal large", { active: keyBindMacro.value == item.id }]),
                      key: idx,
                      onClick: ($event) => checkedMacroHandle(item)
                    }, toDisplayString(item.name), 11, _hoisted_54$2);
                  }), 128))
                ])) : (openBlock(), createElementBlock("div", _hoisted_55$2, [
                  createBaseVNode("div", _hoisted_56$2, toDisplayString(_ctx.$t("mouse.macroEmpty")), 1),
                  createBaseVNode("div", null, [
                    createBaseVNode("button", {
                      class: "btn-primary",
                      onClick: toMacroPath
                    }, toDisplayString(_ctx.$t("mouse.macroCreate")), 1)
                  ])
                ]))
              ])
            ])) : createCommentVNode("", true)
          ])
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});

/* unplugin-vue-components disabled */

const KeyChange = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["__scopeId", "data-v-a58af3a5"]]);

/* unplugin-vue-components disabled */

const _hoisted_1$7 = { class: "switch-container" };


const _sfc_main$8 = /*@__PURE__*/Object.assign({
  inheritAttrs: false // 禁止自动继承父组件中的标签属性
}, {
  __name: 'Switch',
  props: {
  width: {
    type: String,
    default: '46px'
  },

  toggle: {
    type: Boolean,
    default: true
  },

  text: {
    type: Boolean,
    default: false
  }
},
  emits: ['switch'],
  setup(__props) {

useCssVars(_ctx => ({
  "v02170197": (unref(width)),
  "v26fa3776": (height.value),
  "v6e372a26": (borderRadius.value),
  "c8882102": (fontSize.value),
  "v1502cb6c": (lrdistance.value)
}));



// 接收父组件传入的属性width,toggle

const props = __props;

// 注册开关事件



const { width, toggle } = toRefs(props);

// class样式属性绑定并初始化

const ecllipseInit = computed(() => {
  return toggle.value ? 'ecllipse-right' : 'ecllipse-left'
});

const circleInit = computed(() => {
  return toggle.value ? 'circle-right' : 'circle-left'
});

const wordInit = computed(() => {
  return toggle.value ? 'word-left' : 'word-right'
});

const wordKey = computed(() => {
  return toggle.value ? 'ON' : 'OFF'
});

// 其余标签属性绑定并初始化

const height = computed(() => {
  return 0.522 * width.value.replace('px', '') + 'px'
});

const borderRadius = computed(() => {
  return height.value.replace('px', '') / 2 + 'px'
});

const fontSize = computed(() => {
  return 0.2 * width.value.replace('px', '') + 6 + 'px'
});

const lrdistance = computed(() => {
  return 0.08 * width.value.replace('px', '') + 'px'
});

return (_ctx, _cache) => {
  return (openBlock(), createElementBlock("div", _hoisted_1$7, [
    createBaseVNode("div", {
      id: "ecllipse",
      class: normalizeClass(ecllipseInit.value),
      onClick: _cache[0] || (_cache[0] = $event => (_ctx.$emit('switch')))
    }, [
      createBaseVNode("div", {
        id: "circle",
        class: normalizeClass(circleInit.value)
      }, null, 2),
      (props.text)
        ? (openBlock(), createElementBlock("div", {
            key: 0,
            id: "word",
            class: normalizeClass(wordInit.value)
          }, toDisplayString(wordKey.value), 3))
        : createCommentVNode("", true)
    ], 2)
  ]))
}
}

});
const Switch = /*#__PURE__*/_export_sfc(_sfc_main$8, [['__scopeId',"data-v-1126fec9"]]);

/* unplugin-vue-components disabled */

const _hoisted_1$6 = { class: "sliderBarBax" };


const _sfc_main$7 = {
  __name: 'SliderBar',
  props: {
    index: {
      type: Number,
      default: 0
    },
    value: {
      type: Number,
      default: 0
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      default: 99999
    },
    step: {
      type: Number,
      default: 1
    }
  },
  emits: ['update:value', 'change'],
  setup(__props, { emit: __emit }) {

const props = __props,
  emits = __emit;

function sliderInput(val) {
  emits('update:value', val);
}
function sliderChange(val) {
  emits('change', {key: props.index, value: val});
}

return (_ctx, _cache) => {
  const _component_el_slider = ElSlider;

  return (openBlock(), createElementBlock("div", _hoisted_1$6, [
    createVNode(_component_el_slider, {
      "model-value": props.value,
      min: props.min,
      max: props.max,
      step: props.step,
      "show-tooltip": false,
      "onUpdate:modelValue": sliderInput,
      onChange: sliderChange
    }, null, 8, ["model-value", "min", "max", "step"])
  ]))
}
}

};
const SliderBar = /*#__PURE__*/_export_sfc(_sfc_main$7, [['__scopeId',"data-v-bd9aea9b"]]);

const _hoisted_1$5 = { class: "flex column center wh" };
const _hoisted_2$5 = { class: "block-default flex column active" };
const _hoisted_3$5 = { class: "flex center" };
const _hoisted_4$4 = { class: "back-item" };
const _hoisted_5$4 = ["src"];
const _hoisted_6$4 = { class: "tips-item" };
const _hoisted_7$4 = { class: "content" };
const _hoisted_8$4 = { class: "block-card flex-1 oh" };
const _hoisted_9$4 = { class: "card-head flex align-center" };
const _hoisted_10$4 = { class: "head-title" };
const _hoisted_11$4 = { class: "head-extra flex-1 flex space-between align-center" };
const _hoisted_12$4 = {
  key: 0,
  class: "extra-right"
};
const _hoisted_13$4 = { class: "card-container" };
const _hoisted_14$4 = { class: "card-body" };
const _hoisted_15$4 = { class: "flex wrap" };
const _hoisted_16$4 = ["onClick"];
const _hoisted_17$4 = { class: "flex space-between block-item" };
const _hoisted_18$4 = ["onUpdate:modelValue", "disabled", "onChange"];
const _hoisted_19$4 = { class: "color-txt" };
const _hoisted_20$4 = {
  key: 0,
  class: "setting-txt"
};
const _hoisted_21$4 = ["src", "onClick"];
const _hoisted_22$4 = {
  key: 0,
  class: "flex space-between"
};
const _hoisted_23$3 = { class: "second-item" };
const _hoisted_24$3 = { class: "flex space-between align-center block-item" };
const _hoisted_25$3 = { class: "second-item" };
const _hoisted_26$3 = { class: "flex space-between align-center block-item" };
const _hoisted_27$3 = { class: "item-count" };
const _hoisted_28$3 = { class: "flex space-between align-center block-item" };
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "DPISetting",
  setup(__props) {
    const { t } = useI18n(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { deviceBasicData, isPopup, popupType, popupSave } = storeToRefs(indexInfoStore);
    const maxDpi = ref(deviceInfo.value.mouseCfg.dpiMax);
    const minDpi = ref(deviceInfo.value.mouseCfg.dpiMin);
    const stepDpi = ref(deviceInfo.value.mouseCfg.dpiStep);
    const isAddingDpi = ref(false);
    const dpilist = computed({
      get: () => {
        const dpiLimit = Math.min(
          deviceInfo?.value.mouseCfg.dpis?.length || 0,
          deviceInfo.value.mouseCfg.maxDpiStage
        );
        return deviceInfo.value.mouseCfg.dpis.slice(0, dpiLimit).map((el) => {
          return {
            ...el,
            checked: el.x !== el.y && deviceInfo.value.mouseCfg.dpiIsXy
          };
        });
      },
      set: (newValue) => {
        deviceInfo.value.mouseCfg.dpis = lodashExports.cloneDeep(newValue);
      }
    });
    const state = reactive({
      dpiList: dpilist.value
    });
    const { dpiList } = toRefs(state);
    async function addDpiHandle() {
      if (isAddingDpi.value) return;
      isAddingDpi.value = true;
      try {
        const defaultDpi = deviceInfo.value.serveProvider === "jm" ? 800 : maxDpi.value;
        const curData = {
          color: "#ff00ff",
          value: defaultDpi,
          x: defaultDpi,
          y: defaultDpi,
          checked: false
        };
        const index = ["ldMs", "ryMs"].includes(deviceInfo.value?.serveProvider) ? dpiList.value.length : deviceInfo.value.mouseCfg.maxDpiStage - 1;
        if (["ryMs"].includes(deviceInfo.value?.serveProvider)) {
          await serve.value?.setMsAddDPI?.(index, curData);
        }
        if (deviceInfo.value.serveProvider == "jm") {
          await serve.value.setMsMaxDPI(dpiList.value.length + 1);
        }
        if (deviceInfo.value.serveProvider == "ldMs") {
          await serve.value.setMsDPIValue(index, curData.value);
          await serve.value.setMsDPIColor(index, curData.color);
        }
        dpiList.value.push(curData);
        if (deviceInfo.value.serveProvider === "jm") {
          for (let i = 0; i < dpiList.value.length; i++) {
            const item = dpiList.value[i];
            if (item.x !== item.y && typeof serve.value.setDpiXYValue === "function") {
              await serve.value.setDpiXYValue(i, item.x, item.y);
            } else {
              await serve.value.setMsDPIValue(i, item.value);
            }
            await serve.value.setMsDPIColor(i, item.color);
          }
        }
      } catch (error) {
        console.error("add dpi error", error);
      } finally {
        isAddingDpi.value = false;
      }
    }
    function delHandle(key) {
      if (key === deviceInfo.value.mouseCfg.currentDpi) {
        return msg(t("mouse.DPIDelTips"));
      }
      isPopup.value = true;
      popupType.value = "DPIDelete";
      popupSave.value = () => {
        deleteDPI(key, dpiList.value).then((data) => {
          if (data) dpiList.value = data;
        });
      };
    }
    async function deleteDPI(key, list) {
      try {
        if (deviceInfo.value.serveProvider == "ldMs" || deviceInfo.value.serveProvider == "ryMs") {
          await serve.value.setMsMaxDPI(key);
        } else {
          await serve.value.setMsMaxDPI(list.length - 1);
          for (let i = 0; i < list.length; i++) {
            if (i <= key) {
              continue;
            }
            if (list[i].x !== list[i].y && typeof serve.value.setDpiXYValue === "function") {
              await serve.value.setDpiXYValue(i - 1, list[i].x, list[i].y);
            } else {
              await serve.value.setMsDPIValue(i - 1, list[i].value);
            }
            await serve.value.setMsDPIColor(i - 1, list[i].color);
          }
        }
        if (deviceInfo.value.serveProvider == "jm" || deviceInfo.value.serveProvider == "ldMs") {
          if (key < deviceInfo.value.mouseCfg.currentDpi) {
            let setCurrentDPI = deviceInfo.value.mouseCfg.currentDpi - 1;
            if (setCurrentDPI < 0) setCurrentDPI = 0;
            await serve.value.setMsCurrentDPI(setCurrentDPI);
          }
        }
        list.splice(key, 1);
        isPopup.value = false;
        popupSave.value = void 0;
        return list;
      } catch (e) {
        console.error("delete dpi error", e);
      }
    }
    async function colorChange(key) {
      await serve.value.setMsDPIColor(key, dpiList.value[key].color);
    }
    async function doToggleSwitch(key) {
      const current = dpiList.value[key].checked;
      Object.assign(dpiList.value[key], { checked: !current });
      if (!current) {
        await serve.value.setMsDPIValue(key, dpiList.value[key].x, dpiList.value[key].y);
      } else {
        dpiList.value[key].value = dpiList.value[key].x;
        dpiList.value[key].y = dpiList.value[key].x;
        await serve.value.setMsDPIValue(key, dpiList.value[key].x, dpiList.value[key].x);
      }
    }
    async function countChange(currentValue, key) {
      const axisChecked = dpiList.value[key].checked;
      let newStep = stepDpi.value;
      if (["jm"].includes(deviceInfo.value?.serveProvider) && ["3955"].includes(deviceInfo.value?.mouseCfg?.sensor?.type) && currentValue > 4e4) {
        newStep = 2;
      }
      let currentInt = currentValue;
      if (currentInt > maxDpi.value) currentInt = maxDpi.value;
      if (currentInt < minDpi.value) currentInt = minDpi.value;
      if (currentValue % newStep) currentInt = Math.floor(currentValue / newStep) * newStep;
      if (axisChecked) {
        if (dpiList.value[key].x == currentValue) dpiList.value[key].x = currentInt;
        if (dpiList.value[key].y == currentValue) dpiList.value[key].y = currentInt;
        await serve.value.setDpiXYValue(key, dpiList.value[key].x, dpiList.value[key].y);
      } else {
        dpiList.value[key].value = currentInt;
        await serve.value.setMsDPIValue(key, dpiList.value[key].value, dpiList.value[key].value);
      }
    }
    async function sliderChange(obj) {
      let newStep = stepDpi.value;
      if (["jm"].includes(deviceInfo.value?.serveProvider) && ["3955"].includes(deviceInfo.value?.mouseCfg?.sensor?.type) && obj.value > 4e4) {
        newStep = 2;
      }
      let newVal = obj.value;
      if (newVal % newStep) {
        newVal = Math.floor(newVal / newStep) * newStep;
      }
      newVal = Math.max(minDpi.value, Math.min(maxDpi.value, newVal));
      dpiList.value[obj.key].value = newVal;
      await serve.value.setMsDPIValue(obj.key, obj.value);
    }
    async function xAxisChange(obj) {
      let newStep = stepDpi.value;
      if (["jm"].includes(deviceInfo.value?.serveProvider) && ["3955"].includes(deviceInfo.value?.mouseCfg?.sensor?.type) && obj.value > 4e4) {
        newStep = 2;
      }
      let newVal = obj.value;
      if (newVal % newStep) {
        newVal = Math.floor(newVal / newStep) * newStep;
      }
      newVal = Math.max(minDpi.value, Math.min(maxDpi.value, newVal));
      dpiList.value[obj.key].x = newVal;
      await serve.value.setDpiXYValue(obj.key, obj.value, dpiList.value[obj.key].y);
    }
    async function yAxisChange(obj) {
      let newStep = stepDpi.value;
      if (["jm"].includes(deviceInfo.value?.serveProvider) && ["3955"].includes(deviceInfo.value?.mouseCfg?.sensor?.type) && obj.value > 4e4) {
        newStep = 2;
      }
      let newVal = obj.value;
      if (newVal % newStep) {
        newVal = Math.floor(newVal / newStep) * newStep;
      }
      newVal = Math.max(minDpi.value, Math.min(maxDpi.value, newVal));
      dpiList.value[obj.key].y = newVal;
      await serve.value.setDpiXYValue(obj.key, dpiList.value[obj.key].x, obj.value);
    }
    async function checkedDpiHandle(key) {
      if (key === deviceInfo.value.mouseCfg.currentDpi) {
        return false;
      }
      await serve.value.setMsCurrentDPI(key);
    }
    return (_ctx, _cache) => {
      const _component_el_input_number = ElInputNumber;
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createBaseVNode("div", _hoisted_2$5, [
          createBaseVNode("div", _hoisted_3$5, [
            createBaseVNode("div", _hoisted_4$4, [
              createBaseVNode("img", {
                class: "item-cover",
                src: unref(KeyboardAssets)[unref(deviceBasicData).backImg],
                alt: ""
              }, null, 8, _hoisted_5$4)
            ])
          ]),
          createBaseVNode("div", _hoisted_6$4, [
            createBaseVNode("span", _hoisted_7$4, toDisplayString(_ctx.$t("mouse.DpiTips", { min: minDpi.value, max: maxDpi.value })), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_8$4, [
          createBaseVNode("div", _hoisted_9$4, [
            createBaseVNode("div", _hoisted_10$4, toDisplayString(_ctx.$t("mouse.dpiSetting")), 1),
            createBaseVNode("div", _hoisted_11$4, [
              _cache[7] || (_cache[7] = createBaseVNode("div", { class: "extra-left" }, null, -1)),
              unref(dpiList).length < unref(deviceInfo)?.mouseCfg?.enableMaxDpi ? (openBlock(), createElementBlock("div", _hoisted_12$4, [
                createBaseVNode("button", {
                  class: "btn-default plus active",
                  onClick: addDpiHandle
                }, toDisplayString(_ctx.$t("mouse.dpiBtnPlus")), 1)
              ])) : createCommentVNode("", true)
            ])
          ]),
          createBaseVNode("div", _hoisted_13$4, [
            createBaseVNode("div", _hoisted_14$4, [
              createBaseVNode("div", _hoisted_15$4, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(dpiList), (item, idx) => {
                  return openBlock(), createElementBlock("div", {
                    class: normalizeClass(["card-column", { active: unref(deviceInfo)?.mouseCfg?.currentDpi == idx }]),
                    key: idx,
                    onClick: ($event) => checkedDpiHandle(idx)
                  }, [
                    createBaseVNode("div", _hoisted_17$4, [
                      createBaseVNode("div", {
                        class: "flex align-center",
                        onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                        }, ["stop"]))
                      }, [
                        withDirectives(createBaseVNode("input", {
                          class: "color-picker",
                          type: "color",
                          "onUpdate:modelValue": ($event) => item.color = $event,
                          disabled: unref(deviceInfo).serveProvider == "byMs" || unref(deviceInfo).serveProvider == "kcMs2" || unref(deviceInfo).serveProvider == "fangge" || unref(deviceInfo).serveProvider == "yongjiaxin",
                          onChange: () => colorChange(idx)
                        }, null, 40, _hoisted_18$4), [
                          [vModelText, item.color]
                        ]),
                        createBaseVNode("span", _hoisted_19$4, toDisplayString(item.color), 1)
                      ]),
                      createBaseVNode("div", {
                        class: "flex align-center",
                        onClick: _cache[1] || (_cache[1] = withModifiers(() => {
                        }, ["stop"]))
                      }, [
                        unref(deviceInfo)?.mouseCfg?.dpiIsXy ? (openBlock(), createElementBlock("span", _hoisted_20$4, toDisplayString(_ctx.$t("mouse.dpiTabAxis")), 1)) : createCommentVNode("", true),
                        unref(deviceInfo)?.mouseCfg?.dpiIsXy ? (openBlock(), createBlock(unref(Switch), {
                          key: 1,
                          toggle: item.checked,
                          onSwitch: ($event) => doToggleSwitch(idx)
                        }, null, 8, ["toggle", "onSwitch"])) : createCommentVNode("", true),
                        unref(deviceInfo).serveProvider != "byMs" && unref(deviceInfo).serveProvider != "kcMs2" && unref(deviceInfo).serveProvider != "yongjiaxin" ? (openBlock(), createElementBlock("img", {
                          key: 2,
                          class: "icon-del",
                          src: unref(_imports_16),
                          onClick: ($event) => delHandle(idx)
                        }, null, 8, _hoisted_21$4)) : createCommentVNode("", true)
                      ])
                    ]),
                    item.checked ? (openBlock(), createElementBlock("div", _hoisted_22$4, [
                      createBaseVNode("div", _hoisted_23$3, [
                        createBaseVNode("div", _hoisted_24$3, [
                          _cache[10] || (_cache[10] = createBaseVNode("div", { class: "item-desc" }, "X", -1)),
                          createBaseVNode("div", {
                            class: "item-count",
                            onClick: _cache[2] || (_cache[2] = withModifiers(() => {
                            }, ["stop"]))
                          }, [
                            createVNode(_component_el_input_number, {
                              min: minDpi.value,
                              max: maxDpi.value,
                              "data-index": ["jm"].includes(unref(deviceInfo)?.serveProvider) && ["3955"].includes(unref(deviceInfo)?.mouseCfg?.sensor?.type) && item.x > 4e4 ? 2 : stepDpi.value,
                              "step-strictly": true,
                              step: ["jm"].includes(unref(deviceInfo)?.serveProvider) && ["3955"].includes(unref(deviceInfo)?.mouseCfg?.sensor?.type) && item.x > 4e4 ? 2 : stepDpi.value,
                              modelValue: item.x,
                              "onUpdate:modelValue": ($event) => item.x = $event,
                              "controls-position": "right",
                              onChange: (curr, old) => countChange(curr, idx)
                            }, {
                              "decrease-icon": withCtx(() => [..._cache[8] || (_cache[8] = [
                                createBaseVNode("img", {
                                  class: "icon",
                                  src: _imports_6$1
                                }, null, -1)
                              ])]),
                              "increase-icon": withCtx(() => [..._cache[9] || (_cache[9] = [
                                createBaseVNode("img", {
                                  class: "icon",
                                  src: _imports_7
                                }, null, -1)
                              ])]),
                              _: 1
                            }, 8, ["min", "max", "data-index", "step", "modelValue", "onUpdate:modelValue", "onChange"])
                          ])
                        ]),
                        createBaseVNode("div", {
                          class: "slider-item",
                          onClick: _cache[3] || (_cache[3] = withModifiers(() => {
                          }, ["stop"]))
                        }, [
                          createVNode(unref(SliderBar), {
                            index: idx,
                            value: item.x,
                            "onUpdate:value": ($event) => item.x = $event,
                            min: minDpi.value,
                            max: maxDpi.value,
                            step: stepDpi.value,
                            onChange: xAxisChange
                          }, null, 8, ["index", "value", "onUpdate:value", "min", "max", "step"])
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_25$3, [
                        createBaseVNode("div", _hoisted_26$3, [
                          _cache[13] || (_cache[13] = createBaseVNode("div", { class: "item-desc" }, "Y", -1)),
                          createBaseVNode("div", _hoisted_27$3, [
                            createVNode(_component_el_input_number, {
                              min: minDpi.value,
                              max: maxDpi.value,
                              "step-strictly": true,
                              step: ["jm"].includes(unref(deviceInfo)?.serveProvider) && ["3955"].includes(unref(deviceInfo)?.mouseCfg?.sensor?.type) && item.y > 4e4 ? 2 : stepDpi.value,
                              modelValue: item.y,
                              "onUpdate:modelValue": ($event) => item.y = $event,
                              "controls-position": "right",
                              onChange: (curr, old) => countChange(curr, idx)
                            }, {
                              "decrease-icon": withCtx(() => [..._cache[11] || (_cache[11] = [
                                createBaseVNode("img", {
                                  class: "icon",
                                  src: _imports_6$1
                                }, null, -1)
                              ])]),
                              "increase-icon": withCtx(() => [..._cache[12] || (_cache[12] = [
                                createBaseVNode("img", {
                                  class: "icon",
                                  src: _imports_7
                                }, null, -1)
                              ])]),
                              _: 1
                            }, 8, ["min", "max", "step", "modelValue", "onUpdate:modelValue", "onChange"])
                          ])
                        ]),
                        createBaseVNode("div", {
                          class: "slider-item",
                          onClick: _cache[4] || (_cache[4] = withModifiers(() => {
                          }, ["stop"]))
                        }, [
                          createVNode(unref(SliderBar), {
                            index: idx,
                            value: item.y,
                            "onUpdate:value": ($event) => item.y = $event,
                            min: minDpi.value,
                            max: maxDpi.value,
                            step: stepDpi.value,
                            onChange: yAxisChange
                          }, null, 8, ["index", "value", "onUpdate:value", "min", "max", "step"])
                        ])
                      ])
                    ])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createBaseVNode("div", _hoisted_28$3, [
                        _cache[16] || (_cache[16] = createBaseVNode("div", { class: "item-desc" }, "X/Y", -1)),
                        createBaseVNode("div", {
                          class: "item-count",
                          onClick: _cache[5] || (_cache[5] = withModifiers(() => {
                          }, ["stop"]))
                        }, [
                          createVNode(_component_el_input_number, {
                            min: minDpi.value,
                            max: maxDpi.value,
                            "step-strictly": true,
                            step: ["jm"].includes(unref(deviceInfo)?.serveProvider) && ["3955"].includes(unref(deviceInfo)?.mouseCfg?.sensor?.type) && item.value > 4e4 ? 2 : stepDpi.value,
                            modelValue: item.value,
                            "onUpdate:modelValue": ($event) => item.value = $event,
                            "controls-position": "right",
                            onChange: (curr, old) => countChange(curr, idx)
                          }, {
                            "decrease-icon": withCtx(() => [..._cache[14] || (_cache[14] = [
                              createBaseVNode("img", {
                                class: "icon",
                                src: _imports_6$1
                              }, null, -1)
                            ])]),
                            "increase-icon": withCtx(() => [..._cache[15] || (_cache[15] = [
                              createBaseVNode("img", {
                                class: "icon",
                                src: _imports_7
                              }, null, -1)
                            ])]),
                            _: 1
                          }, 8, ["min", "max", "step", "modelValue", "onUpdate:modelValue", "onChange"])
                        ])
                      ]),
                      createBaseVNode("div", {
                        class: "slider-item",
                        onClick: _cache[6] || (_cache[6] = withModifiers(() => {
                        }, ["stop"]))
                      }, [
                        createVNode(unref(SliderBar), {
                          index: idx,
                          value: item.value,
                          "onUpdate:value": ($event) => item.value = $event,
                          min: minDpi.value,
                          max: maxDpi.value,
                          step: stepDpi.value,
                          onChange: sliderChange
                        }, null, 8, ["index", "value", "onUpdate:value", "min", "max", "step"])
                      ])
                    ], 64))
                  ], 10, _hoisted_16$4);
                }), 128))
              ])
            ])
          ])
        ])
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const DPISetting = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-ea8b815b"]]);

const _hoisted_1$4 = { class: "mouseBox flex center align-center" };
const _hoisted_2$4 = ["src"];
const _hoisted_3$4 = ["src"];
const _hoisted_4$3 = { class: "setContainer flex-1 oh" };
const _hoisted_5$3 = { class: "navs flex align-center" };
const _hoisted_6$3 = { class: "title flex-1" };
const _hoisted_7$3 = { class: "bottomBox flex" };
const _hoisted_8$3 = { class: "same macros" };
const _hoisted_9$3 = ["onClick"];
const _hoisted_10$3 = { class: "flex-1 ellipsisOne" };
const _hoisted_11$3 = ["onClick", "onBlur"];
const _hoisted_12$3 = { class: "same macroSet flex column" };
const _hoisted_13$3 = { class: "name" };
const _hoisted_14$3 = { class: "label flex-1" };
const _hoisted_15$3 = { class: "wh flex align-center" };
const _hoisted_16$3 = { class: "flex-1 ellipsisOne" };
const _hoisted_17$3 = {
  key: 0,
  class: "dropdown"
};
const _hoisted_18$3 = {
  key: 1,
  class: "ipts flex-1"
};
const _hoisted_19$3 = { class: "group flex align-center" };
const _hoisted_20$3 = { class: "label flex-1" };
const _hoisted_21$3 = { class: "lists flex-1 oh" };
const _hoisted_22$3 = { class: "scrolls wh" };
const _hoisted_23$2 = ["onClick"];
const _hoisted_24$2 = { class: "same macroContent flex-1" };
const _hoisted_25$2 = { class: "name flex align-center" };
const _hoisted_26$2 = { class: "flex-1 flex align-center oh" };
const _hoisted_27$2 = { class: "txt ellipsisOne" };
const _hoisted_28$2 = { style: { "width": "54px" } };
const _hoisted_29$2 = { class: "flex-1" };
const _hoisted_30$2 = { style: { "width": "102px" } };
const _hoisted_31$2 = { style: { "width": "110px" } };
const _hoisted_32$2 = { class: "tableBody" };
const _hoisted_33$2 = { class: "items flex align-center" };
const _hoisted_34$2 = { style: { "width": "54px" } };
const _hoisted_35$2 = { class: "flex-1" };
const _hoisted_36$2 = {
  key: 0,
  class: "flex-1 flex center align-center",
  style: { "width": "102px" }
};
const _hoisted_37$2 = {
  key: 1,
  class: "flex-1 flex center align-center",
  style: { "width": "102px" }
};
const _hoisted_38$2 = {
  class: "flex center align-center",
  style: { "width": "110px" }
};
const _hoisted_39$2 = ["onClick"];
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "macroSetting",
  setup(__props) {
    const { ipcRenderer } = window, { t } = useI18n(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { serve, deviceInfo } = storeToRefs(hidStore), { themeInfo, deviceBasicData, isMacroPlay, isPopup, popupType, popupSave, isEditPopup, editParam, editPopupSave } = storeToRefs(indexInfoStore);
    const macroRef = ref(null), moreMenuRef = ref(null), intervalRef = ref(null), scrollMacro = ref(null);
    let curMacroIndex = ref(0), curMoreIndex = ref(null), macrolist = ref([]), nextMacroId = ref(1), isTransitioning = ref(false), mode = ref(3), intervalType = ref(0), interval = ref(0), isShowType = ref(""), delay = ref(1), num = ref(1), canEditNum = ref(true), macroName = ref(""), macroContent = ref([]), isPlay = ref(false), keyDownEvent = {}, recordTime = null;
    const positions = computed(() => {
      const elements = document.querySelectorAll(".macros .lists .mItem");
      const menuRect = moreMenuRef.value?.getBoundingClientRect() ?? void 0;
      let left = 0, top = 0;
      if (elements.length > 0 && curMacroIndex.value !== null) {
        const rect = elements[curMacroIndex.value].getBoundingClientRect();
        left = rect.right - 25;
        if (rect.top + rect.height + (menuRect?.height ?? 0) > document.documentElement.clientHeight) {
          top = rect.top - (menuRect?.height ?? 0) + 10;
        } else {
          top = rect.top + rect.height - 10;
        }
      }
      return { left: left + "px", top: top + "px" };
    });
    const macroModeList = computed(() => {
      let arr = [
        {
          name: t("mouse.macroMode.macroTypeTip4"),
          value: 3
        },
        {
          name: t("mouse.macroMode.macroTypeTip1"),
          value: 0
        },
        {
          name: t("mouse.macroMode.macroTypeTip2"),
          value: 1
        },
        {
          name: t("mouse.macroMode.macroTypeTip3"),
          value: 2
        }
      ];
      if (deviceInfo.value.serveProvider == "fangge" && (deviceInfo.value.version.device == "3.2.99" || deviceInfo.value.version.device == "3.2.8")) {
        arr = [
          {
            name: t("mouse.macroMode.macroTypeTip4"),
            value: 3
          }
        ];
        canEditNum.value = false;
      }
      if (deviceInfo.value.serveProvider == "ryMs") {
        arr = [
          {
            name: t("mouse.macroMode.macroTypeTip4"),
            value: 3
          },
          {
            name: t("mouse.macroMode.macroTypeTip1"),
            value: 0
          },
          {
            name: t("mouse.macroMode.macroTypeTip2"),
            value: 1
          }
        ];
      }
      if (deviceInfo.value.serveProvider == "ldMs") {
        arr = [
          {
            name: t("mouse.macroMode.macroTypeTip4"),
            value: 3
          },
          {
            name: t("mouse.macroMode.macroTypeTip1"),
            value: 0
          },
          {
            name: t("mouse.macroMode.macroTypeTip3"),
            value: 2
          }
        ];
      }
      return arr;
    });
    const keyCodeMapComputed = computed(() => {
      let arr = [];
      if (keyCodeMap.length > 0) {
        lodashExports.cloneDeep(keyCodeMap).forEach((item) => {
          if (item.child.length > 0) {
            arr.push(...item.child);
          }
        });
      }
      return arr;
    });
    function handleListener(status = false) {
      if (status) {
        isMacroPlay.value = true;
        window.addEventListener("keydown", handleKeydown);
        window.addEventListener("keyup", handleKeyup);
        window.addEventListener("mousedown", handleMousedown);
        window.addEventListener("mouseup", handleMouseup);
      } else {
        isMacroPlay.value = false;
        window.removeEventListener("keydown", handleKeydown);
        window.removeEventListener("keyup", handleKeyup);
        window.removeEventListener("mousedown", handleMousedown);
        window.removeEventListener("mouseup", handleMouseup);
      }
    }
    function handleClickMacro(index) {
      handleListener();
      keyDownEvent = {};
      isPlay.value = false;
      recordTime = null;
      isTransitioning.value = false;
      const obj = macrolist.value[index];
      intervalType.value = 0;
      interval.value = 0;
      num.value = obj.num;
      mode.value = obj.mode;
      delay.value = obj.delay || 1;
      macroName.value = obj.name;
      macroContent.value = obj.content;
      curMacroIndex.value = index;
    }
    function handleMore(index) {
      if (curMacroIndex.value === index && isTransitioning.value) {
        curMoreIndex.value = null;
        isTransitioning.value = false;
        return false;
      }
      curMoreIndex.value = index;
      handleClickMacro(index);
      isTransitioning.value = true;
    }
    function handleBlur(type = "", index = null) {
      setTimeout(() => {
        if (type === "intervalType") {
          if (isShowType.value === type) {
            isShowType.value = "";
          }
        } else {
          if (curMoreIndex.value === index) {
            curMoreIndex.value = null;
            isTransitioning.value = false;
          }
        }
      }, 200);
    }
    function handleToggleType() {
      if (isShowType.value === "intervalType") {
        isShowType.value = "";
        return;
      }
      isShowType.value = "intervalType";
      nextTick(() => {
        intervalRef.value.focus();
      });
    }
    function handleMacroMode(val) {
      mode.value = val;
    }
    function handleChange(val, type, index = null) {
      if (index !== null) {
        macroContent.value[index].delay = val === null ? 0 : val;
        return false;
      }
      if (type === "intervalType") {
        intervalType.value = val;
        isShowType.value = "";
      } else if (type === "interval") {
        interval.value = val === null ? 0 : val;
      } else if (type === "num") {
        num.value = val === null ? 1 : val;
      } else {
        delay.value = val === null ? 1 : val;
      }
    }
    function handleToggle(status) {
      if (isPlay.value) {
        handleListener(status);
      }
    }
    function handleEditName() {
      if (isPlay.value) {
        handleListener();
      }
      editParam.value = { title: t("eidtMacroName"), value: macroName.value, placeholder: t("pleaseEnterTheName") };
      isEditPopup.value = true;
      editPopupSave.value = (val) => {
        let names = macrolist.value.map((item) => item.name);
        names.splice(curMacroIndex.value, 1);
        const findVal = names.findIndex((item) => item === val);
        if (findVal !== -1) {
          return msg(t("sameMacroNameTip"));
        }
        macroName.value = val;
        if (isPlay.value) {
          handleListener(true);
        }
        isEditPopup.value = false;
        editPopupSave.value = void 0;
      };
    }
    function handleClean() {
      keyDownEvent = {};
      recordTime = null;
      macroContent.value = [];
    }
    function handlePlay() {
      if (isPlay.value) {
        recordTime = null;
        handleListener();
      } else {
        macroContent.value = [];
        handleListener(true);
      }
      isPlay.value = !isPlay.value;
    }
    function handleResetAll() {
      popupType.value = "macroReset";
      isPopup.value = true;
      popupSave.value = () => {
        let arr = lodashExports.cloneDeep(macrolist.value);
        arr = arr.map((item) => {
          return {
            id: item.id,
            name: item.name,
            mode: 3,
            num: 1,
            content: []
          };
        });
        macrolist.value = lodashExports.cloneDeep(arr);
        const data = {
          nextMacroId: nextMacroId.value,
          list: lodashExports.cloneDeep(arr)
        };
        setCache("macro-" + deviceBasicData.value.title, JSON.stringify(data));
        handleListener();
        keyDownEvent = {};
        isPlay.value = false;
        recordTime = null;
        isTransitioning.value = false;
        curMacroIndex.value = 0;
        mode.value = arr[0].mode;
        num.value = arr[0].num;
        mode.value = arr[0].mode;
        delay.value = arr[0].delay || 1;
        macroName.value = arr[0].name;
        macroContent.value = arr[0].content;
        popupType.value = "macroResetSuccess";
        popupSave.value = void 0;
      };
    }
    function handleDel(index) {
      let arr = lodashExports.cloneDeep(macroContent.value);
      arr.splice(index, 1);
      macroContent.value = lodashExports.cloneDeep(arr);
    }
    async function handleSave() {
      await withLoading(async () => {
        let arr = lodashExports.cloneDeep(macrolist.value) || [];
        const obj = {
          id: arr[curMacroIndex.value].id,
          name: macroName.value,
          mode: mode.value,
          num: num.value,
          delay: delay.value,
          content: macroContent.value
        };
        arr[curMacroIndex.value] = obj;
        macrolist.value = lodashExports.cloneDeep(arr);
        if (deviceInfo.value.serveProvider == "fangge" || deviceInfo.value.serveProvider == "yongjiaxin" || deviceInfo.value.serveProvider == "byMs") {
          await serve.value.setMsMacro(macrolist.value);
        }
        await nextTick();
        const data = {
          nextMacroId: nextMacroId.value,
          list: macrolist.value
        };
        setCache("macro-" + deviceBasicData.value.title, JSON.stringify(data));
      });
      popupType.value = "macroSuccess";
      isPopup.value = true;
    }
    async function handleImport() {
      const result = await ipcRenderer.invoke("handleImport", {
        title: t("importMacro"),
        name: "macro",
        suffix: "macro"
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
          let origin = lodashExports.cloneDeep(macrolist.value[curMacroIndex.value]);
          if (data.content && !Array.isArray(data.content)) {
            popupType.value = "macroPError";
            isPopup.value = true;
          }
          origin = {
            id: origin.id,
            // name: data.name ?? origin.name,
            name: origin.name,
            mode: data.mode ?? origin.mode,
            num: data.num ?? origin.num,
            delay: data.delay ?? origin.delay,
            content: data.content.length > 0 ? data.content.map((item) => {
              if (item.name && Number(item.deviceType) !== null && Number(item.keyCode) !== null && Number(item.keyStatus) !== null && Number(item.type) !== null && Number(item.value) !== null) {
                return {
                  delay: Number(item?.delay) ?? 0,
                  deviceType: Number(item.deviceType),
                  keyCode: Number(item.keyCode),
                  keyStatus: Number(item.keyStatus),
                  name: item.name,
                  type: Number(item.type),
                  value: Number(item.value)
                };
              } else {
                return void 0;
              }
            }).filter((item) => item !== void 0) : []
          };
          macrolist.value[curMacroIndex.value] = lodashExports.cloneDeep(origin);
          await withLoading(async () => {
            await nextTick();
            if (deviceInfo.value.serveProvider == "fangge" || deviceInfo.value.serveProvider == "yongjiaxin") {
              await serve.value.setMsMacro(macrolist.value);
            }
            const params = {
              nextMacroId: nextMacroId.value,
              list: macrolist.value
            };
            setCache("macro-" + deviceBasicData.value.title, JSON.stringify(params));
          });
          popupType.value = "importSuccess";
          isPopup.value = true;
          mode.value = origin.mode;
          num.value = origin.num;
          mode.value = origin.mode;
          delay.value = origin.delay;
          macroName.value = origin.name;
          macroContent.value = origin.content;
        } else {
          popupType.value = "macroPError";
          isPopup.value = true;
        }
      } else if (!result && result !== null) {
        popupType.value = "importFail";
        isPopup.value = true;
      }
    }
    async function handleExport() {
      const data = lodashExports.cloneDeep(macrolist.value[curMacroIndex.value]);
      delete data.id;
      const result = await ipcRenderer.invoke("handleExport", {
        title: t("exportMacro"),
        name: data.name,
        suffix: "macro",
        data: JSON.stringify(data)
      });
      if (result) {
        popupType.value = "exportSuccess";
        isPopup.value = true;
      } else if (!result && result !== null) {
        popupType.value = "exportFail";
        isPopup.value = true;
      }
    }
    function handleKeydown(event) {
      event.preventDefault();
      const e = event || window.event;
      const key = e.keyCode || e.which || e.charCode, code = e.code === "OSLeft" ? "MetaLeft" : e.code === "OSRight" ? "MetaRight" : e.code === "Help" ? "Insert" : e.code, tm = Date.now();
      let newArr = JSON.parse(JSON.stringify(macroContent.value));
      const kindex = key + code;
      if (!keyDownEvent[kindex]) {
        if (deviceBasicData.value.title == "Dragonfly King" && macroContent.value.length >= 60) {
          if (isPlay.value) {
            handlePlay();
          }
          return msg(t("macroKeyboardRecordTip60"));
        }
        let data = keyCodeMapComputed.value.filter((item) => item.code === code)[0];
        if (!data) {
          keyDownEvent[kindex] = tm;
          return false;
        }
        let obj = {
          deviceType: 1,
          // 1 键盘  2 鼠标
          delay: intervalType.value ? interval.value : 0,
          keyStatus: 0,
          name: data.name,
          value: data.value,
          keyCode: key,
          type: data.type || data.type === 0 ? data.type : null
        };
        keyDownEvent[kindex] = tm;
        if (recordTime !== null && intervalType.value === 0) {
          newArr[newArr.length - 1].delay = tm - recordTime || 0;
        }
        recordTime = tm;
        newArr.push(obj);
        macroContent.value = JSON.parse(JSON.stringify(newArr));
        nextTick(() => {
          const scroll = scrollMacro.value;
          if (scroll) {
            scroll.scrollTo({ top: scroll.scrollHeight, behavior: "smooth" });
          }
        });
      }
    }
    function handleKeyup(event) {
      event.preventDefault();
      const e = event || window.event;
      const key = e.keyCode || e.which || e.charCode, code = e.code === "OSLeft" ? "MetaLeft" : e.code === "OSRight" ? "MetaRight" : e.code === "Help" ? "Insert" : e.code, tm = Date.now();
      let newArr = JSON.parse(JSON.stringify(macroContent.value));
      const kindex = key + code;
      if (keyDownEvent[kindex] || code === "PrintScreen") {
        if (deviceBasicData.value.title == "Dragonfly King" && macroContent.value.length >= 60) {
          if (code !== "PrintScreen") {
            delete keyDownEvent[kindex];
          }
          if (isPlay.value) {
            handlePlay();
          }
          return msg(t("macroKeyboardRecordTip60"));
        }
        let data = keyCodeMapComputed.value.filter((item) => item.code === code)[0];
        if (!data) {
          delete keyDownEvent[kindex];
          return false;
        }
        let obj = {
          deviceType: 1,
          // 1 键盘  2 鼠标
          delay: intervalType.value ? interval.value : 0,
          keyStatus: 1,
          name: data.name,
          value: data.value,
          keyCode: key,
          type: data.type || data.type === 0 ? data.type : null
        };
        if (recordTime !== null && intervalType.value === 0) {
          newArr[newArr.length - 1].delay = tm - recordTime || 0;
        }
        recordTime = tm;
        newArr.push(obj);
        macroContent.value = JSON.parse(JSON.stringify(newArr));
        if (code !== "PrintScreen") {
          delete keyDownEvent[kindex];
        }
        nextTick(() => {
          const scroll = scrollMacro.value;
          if (scroll) {
            scroll.scrollTo({ top: scroll.scrollHeight, behavior: "instant" });
          }
        });
      }
    }
    function handleMousedown(event) {
      event.preventDefault();
      const e = event || window.event;
      const key = e.button, tm = Date.now();
      let newArr = JSON.parse(JSON.stringify(macroContent.value));
      let name = key === 0 ? "keysName.LeftButton" : key === 1 ? "keysName.MiddleButton" : key === 2 ? "keysName.RightButton" : key === 3 ? "keysName.Backward" : key === 4 ? "keysName.Foward" : "";
      if (name === "") {
        return false;
      }
      const kindex = "mouse" + key;
      if (!keyDownEvent[kindex]) {
        if (deviceBasicData.value.title == "Dragonfly King" && macroContent.value.length >= 60) {
          if (isPlay.value) {
            handlePlay();
          }
          return msg(t("macroKeyboardRecordTip60"));
        }
        let data = mouseCodeMap.filter((item) => item.keyCode === key)[0];
        if (!data) {
          keyDownEvent[kindex] = tm;
          return false;
        }
        let obj = {
          deviceType: 2,
          // 1 键盘  2 鼠标
          delay: intervalType.value ? interval.value : 0,
          keyStatus: 0,
          name,
          value: data.value,
          keyCode: key,
          type: data.type || data.type === 0 ? data.type : null
        };
        keyDownEvent[kindex] = tm;
        if (recordTime !== null && intervalType.value === 0) {
          newArr[newArr.length - 1].delay = tm - recordTime || 0;
        }
        recordTime = tm;
        newArr.push(obj);
        macroContent.value = JSON.parse(JSON.stringify(newArr));
        nextTick(() => {
          const scroll = scrollMacro.value;
          if (scroll) {
            scroll.scrollTo({ top: scroll.scrollHeight, behavior: "smooth" });
          }
        });
      }
    }
    function handleMouseup(event) {
      event.preventDefault();
      const e = event || window.event;
      const key = e.button, tm = Date.now();
      let newArr = JSON.parse(JSON.stringify(macroContent.value));
      let name = key === 0 ? "keysName.LeftButton" : key === 1 ? "keysName.MiddleButton" : key === 2 ? "keysName.RightButton" : key === 3 ? "keysName.Backward" : key === 4 ? "keysName.Foward" : "";
      if (name === "") {
        return false;
      }
      const kindex = "mouse" + key;
      if (keyDownEvent[kindex]) {
        if (deviceBasicData.value.title == "Dragonfly King" && macroContent.value.length >= 60) {
          delete keyDownEvent[kindex];
          if (isPlay.value) {
            handlePlay();
          }
          return msg(t("macroKeyboardRecordTip60"));
        }
        let data = mouseCodeMap.filter((item) => item.keyCode === key)[0];
        if (!data) {
          delete keyDownEvent[kindex];
          return false;
        }
        let obj = {
          deviceType: 2,
          // 1 键盘  2 鼠标
          delay: intervalType.value ? interval.value : 0,
          keyStatus: 1,
          name,
          value: data.value,
          keyCode: key,
          type: data.type || data.type === 0 ? data.type : null
        };
        if (recordTime !== null && intervalType.value === 0) {
          newArr[newArr.length - 1].delay = tm - recordTime || 0;
        }
        recordTime = tm;
        newArr.push(obj);
        macroContent.value = JSON.parse(JSON.stringify(newArr));
        delete keyDownEvent[kindex];
        nextTick(() => {
          const scroll = scrollMacro.value;
          if (scroll) {
            scroll.scrollTo({ top: scroll.scrollHeight, behavior: "instant" });
          }
        });
      }
    }
    function handleStop(e) {
      e.preventDefault();
      e.stopPropagation();
    }
    function handleScroll() {
      curMoreIndex.value = null;
      isTransitioning.value = false;
    }
    onMounted(() => {
      let macroData = getCache("macro-" + deviceBasicData.value.title);
      if (macroData) {
        macroData = JSON.parse(macroData);
        const arr = lodashExports.cloneDeep(macroData.list);
        macrolist.value = arr.map((item) => {
          if (item.content?.length > 0) {
            if (!item.content[0].deviceType) {
              item.content = lodashExports.cloneDeep(item.content).map((citem) => {
                return {
                  deviceType: citem.keyType === 4 ? 2 : 1,
                  delay: citem.delay,
                  keyStatus: citem.keyStatus,
                  name: citem.name,
                  value: citem.value,
                  keyCode: citem.keyCode,
                  type: citem.keyType
                };
              });
            }
          }
          return item;
        });
        nextMacroId.value = macroData.nextMacroId;
      } else {
        macrolist.value = Array.from({ length: 16 }).map((_, index) => ({
          id: index + 1,
          name: "Macro " + (index + 1),
          mode: 3,
          num: 1,
          delay: 1,
          content: []
        }));
        nextMacroId.value = 17;
      }
      macroName.value = macrolist.value[0].name;
      macroContent.value = macrolist.value[0].content;
      mode.value = macrolist.value[0].mode;
      delay.value = macrolist.value[0].delay;
      num.value = macrolist.value[0].num;
      macroRef.value?.addEventListener("scroll", handleScroll);
    });
    onUnmounted(() => {
      handleListener();
      macroRef.value?.removeEventListener("scroll", handleScroll);
      isMacroPlay.value = false;
    });
    return (_ctx, _cache) => {
      const _component_el_input_number = ElInputNumber;
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1$4, [
          createBaseVNode("img", {
            class: "imgs",
            src: unref(KeyboardAssets)[unref(deviceBasicData).cover]
          }, null, 8, _hoisted_2$4),
          createBaseVNode("img", {
            class: "imgs",
            src: unref(KeyboardAssets)[unref(deviceBasicData).backImg]
          }, null, 8, _hoisted_3$4)
        ]),
        createBaseVNode("div", _hoisted_4$3, [
          _cache[23] || (_cache[23] = createBaseVNode("div", { class: "blurbg" }, null, -1)),
          createBaseVNode("div", _hoisted_5$3, [
            createBaseVNode("p", _hoisted_6$3, toDisplayString(_ctx.$t("mouse.recordingMacros")), 1),
            createBaseVNode("a", {
              class: "btns",
              onClick: handleResetAll
            }, toDisplayString(_ctx.$t("mouse.reset")), 1),
            createBaseVNode("a", {
              class: "btns save",
              onClick: handleSave
            }, toDisplayString(_ctx.$t("mouse.save")), 1)
          ]),
          createBaseVNode("div", _hoisted_7$3, [
            createBaseVNode("div", _hoisted_8$3, [
              createVNode(Transition, { name: "fade" }, {
                default: withCtx(() => [
                  unref(isTransitioning) && unref(curMoreIndex) !== null ? (openBlock(), createElementBlock("div", {
                    key: 0,
                    ref_key: "moreMenuRef",
                    ref: moreMenuRef,
                    class: "ops",
                    style: normalizeStyle(positions.value),
                    onClick: _cache[0] || (_cache[0] = withModifiers(() => {
                    }, ["stop"]))
                  }, [
                    createBaseVNode("div", {
                      class: "opsItem",
                      onClick: handleImport
                    }, toDisplayString(_ctx.$t("importMacro")), 1),
                    createBaseVNode("div", {
                      class: "opsItem",
                      onClick: handleExport
                    }, toDisplayString(_ctx.$t("exportMacro")), 1)
                  ], 4)) : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createBaseVNode("div", {
                ref_key: "macroRef",
                ref: macroRef,
                class: "lists wh"
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(macrolist), (item, index) => {
                  return openBlock(), createElementBlock("div", {
                    key: index,
                    class: normalizeClass(["mItem flex align-center", { "act": index === unref(curMacroIndex) }]),
                    onClick: ($event) => handleClickMacro(index)
                  }, [
                    createBaseVNode("p", _hoisted_10$3, toDisplayString(item.name), 1),
                    createBaseVNode("img", {
                      class: "icon",
                      src: _imports_1$1,
                      tabindex: "-1",
                      onClick: withModifiers(($event) => handleMore(index), ["stop"]),
                      onBlur: withModifiers(($event) => handleBlur("more", index), ["stop"])
                    }, null, 40, _hoisted_11$3)
                  ], 10, _hoisted_9$3);
                }), 128))
              ], 512)
            ]),
            createBaseVNode("div", _hoisted_12$3, [
              createBaseVNode("div", _hoisted_13$3, toDisplayString(unref(macroName)), 1),
              createBaseVNode("div", {
                ref_key: "intervalRef",
                ref: intervalRef,
                class: "group flex align-center"
              }, [
                createBaseVNode("span", _hoisted_14$3, toDisplayString(_ctx.$t("mouse.interval")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["selectBox", { "act": unref(isShowType) === "intervalType" }]),
                  tabindex: "-1",
                  onBlur: _cache[3] || (_cache[3] = ($event) => handleBlur("intervalType")),
                  onClick: withModifiers(handleToggleType, ["stop"])
                }, [
                  createBaseVNode("div", _hoisted_15$3, [
                    createBaseVNode("div", _hoisted_16$3, toDisplayString(unref(intervalType) === 0 ? _ctx.$t("macroMode.actualTime") : _ctx.$t("macroMode.defaultTime")), 1),
                    _cache[14] || (_cache[14] = createBaseVNode("img", {
                      class: "arrow",
                      src: _imports_4$1
                    }, null, -1))
                  ]),
                  createVNode(Transition, { name: "dropdown" }, {
                    default: withCtx(() => [
                      unref(isShowType) === "intervalType" ? (openBlock(), createElementBlock("div", _hoisted_17$3, [
                        createBaseVNode("div", {
                          class: normalizeClass(["ditem flex align-center", { "act": unref(intervalType) === 0 }]),
                          onClick: _cache[1] || (_cache[1] = withModifiers(($event) => handleChange(0, "intervalType"), ["stop"]))
                        }, toDisplayString(_ctx.$t("macroMode.actualTime")), 3),
                        createBaseVNode("div", {
                          class: normalizeClass(["ditem flex align-center", { "act": unref(intervalType) === 1 }]),
                          onClick: _cache[2] || (_cache[2] = withModifiers(($event) => handleChange(1, "intervalType"), ["stop"]))
                        }, toDisplayString(_ctx.$t("macroMode.defaultTime")), 3)
                      ])) : createCommentVNode("", true)
                    ]),
                    _: 1
                  })
                ], 34),
                createBaseVNode("div", {
                  class: normalizeClass(["iptBox flex align-center", { "disabled": !unref(intervalType) }]),
                  style: normalizeStyle([{ "width": "70px" }, { color: unref(RGBA)(unref(themeInfo).color, 0.7) }]),
                  tabindex: "-1"
                }, [
                  unref(intervalType) ? (openBlock(), createBlock(_component_el_input_number, {
                    key: 0,
                    class: "ipts flex-1",
                    modelValue: unref(interval),
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(interval) ? interval.value = $event : interval = $event),
                    min: 0,
                    max: 65535,
                    controls: false,
                    onFocus: _cache[5] || (_cache[5] = ($event) => handleToggle()),
                    onBlur: _cache[6] || (_cache[6] = ($event) => handleToggle(true)),
                    onChange: _cache[7] || (_cache[7] = ($event) => handleChange($event, "interval"))
                  }, null, 8, ["modelValue"])) : (openBlock(), createElementBlock("span", _hoisted_18$3, "-")),
                  _cache[15] || (_cache[15] = createTextVNode("MS ", -1))
                ], 6)
              ], 512),
              createBaseVNode("div", _hoisted_19$3, [
                createBaseVNode("span", _hoisted_20$3, toDisplayString(_ctx.$t("mouse.startupModel")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["iptBox flex align-center", { "disabled": unref(mode) != 3 || !unref(canEditNum) }]),
                  tabindex: "-1",
                  style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.7) })
                }, [
                  createVNode(_component_el_input_number, {
                    class: "ipts flex-1",
                    modelValue: unref(num),
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => isRef(num) ? num.value = $event : num = $event),
                    disabled: unref(mode) != 3 || !unref(canEditNum),
                    min: 1,
                    max: 250,
                    controls: false,
                    onFocus: _cache[9] || (_cache[9] = ($event) => handleToggle()),
                    onBlur: _cache[10] || (_cache[10] = ($event) => handleToggle(true)),
                    onChange: _cache[11] || (_cache[11] = ($event) => handleChange($event, "num"))
                  }, null, 8, ["modelValue", "disabled"]),
                  createTextVNode(toDisplayString(_ctx.$t("times")), 1)
                ], 6)
              ]),
              createBaseVNode("div", _hoisted_21$3, [
                createBaseVNode("div", _hoisted_22$3, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(macroModeList.value, (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: normalizeClass(["items flex align-center", { "act": item.value === unref(mode) }]),
                      onClick: ($event) => handleMacroMode(item.value)
                    }, toDisplayString(item.name), 11, _hoisted_23$2);
                  }), 128))
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_24$2, [
              createBaseVNode("div", _hoisted_25$2, [
                createBaseVNode("div", _hoisted_26$2, [
                  createBaseVNode("p", _hoisted_27$2, toDisplayString(unref(macroName)), 1),
                  createBaseVNode("img", {
                    class: "icon",
                    src: _imports_0$1,
                    onClick: handleEditName
                  })
                ]),
                createBaseVNode("a", {
                  class: "btns flex center align-center",
                  onClick: withModifiers(handleClean, ["stop"])
                }, toDisplayString(_ctx.$t("clearData")), 1),
                createBaseVNode("a", {
                  class: normalizeClass(["btns play flex center align-center", { "stop": unref(isPlay) }]),
                  onMousedown: handleStop,
                  onClick: handlePlay
                }, [
                  _cache[16] || (_cache[16] = createBaseVNode("span", { class: "icon" }, null, -1)),
                  createTextVNode(" " + toDisplayString(unref(isPlay) ? _ctx.$t("stopRecording") : _ctx.$t("startRecording")), 1)
                ], 34)
              ]),
              createBaseVNode("div", {
                class: "tableHeader flex align-center",
                style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.9) })
              }, [
                createBaseVNode("span", _hoisted_28$2, toDisplayString(_ctx.$t("sequenceNumber")), 1),
                createBaseVNode("span", _hoisted_29$2, toDisplayString(_ctx.$t("key")), 1),
                createBaseVNode("span", _hoisted_30$2, toDisplayString(_ctx.$t("status")), 1),
                createBaseVNode("span", _hoisted_31$2, toDisplayString(_ctx.$t("time")) + "(ms)", 1)
              ], 4),
              createBaseVNode("div", _hoisted_32$2, [
                createBaseVNode("div", {
                  ref_key: "scrollMacro",
                  ref: scrollMacro,
                  class: "scrolls wh"
                }, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(macroContent), (item, index) => {
                    return openBlock(), createElementBlock("div", _hoisted_33$2, [
                      _cache[22] || (_cache[22] = createBaseVNode("img", {
                        class: "icons",
                        src: _imports_3$1
                      }, null, -1)),
                      createBaseVNode("span", _hoisted_34$2, toDisplayString(index + 1), 1),
                      createBaseVNode("span", _hoisted_35$2, toDisplayString(_ctx.$t(item.name)), 1),
                      !item.keyStatus ? (openBlock(), createElementBlock("div", _hoisted_36$2, [
                        _cache[17] || (_cache[17] = createBaseVNode("img", {
                          class: "icon",
                          src: _imports_4$2
                        }, null, -1)),
                        createTextVNode(" " + toDisplayString(_ctx.$t("macroMode.press")), 1)
                      ])) : (openBlock(), createElementBlock("div", _hoisted_37$2, [
                        _cache[18] || (_cache[18] = createBaseVNode("img", {
                          class: "icon",
                          src: _imports_5$1
                        }, null, -1)),
                        createTextVNode(" " + toDisplayString(_ctx.$t("macroMode.release")), 1)
                      ])),
                      createBaseVNode("div", _hoisted_38$2, [
                        createVNode(_component_el_input_number, {
                          class: "ipts",
                          modelValue: item.delay,
                          "onUpdate:modelValue": ($event) => item.delay = $event,
                          min: 0,
                          max: 65535,
                          "controls-position": "right",
                          onFocus: _cache[12] || (_cache[12] = ($event) => handleToggle()),
                          onBlur: _cache[13] || (_cache[13] = ($event) => handleToggle(true)),
                          onChange: ($event) => handleChange($event, "delay", index)
                        }, {
                          suffix: withCtx(() => [..._cache[19] || (_cache[19] = [
                            createBaseVNode("span", null, "ms", -1)
                          ])]),
                          "decrease-icon": withCtx(() => [..._cache[20] || (_cache[20] = [
                            createBaseVNode("img", {
                              class: "icon",
                              src: _imports_6$1
                            }, null, -1)
                          ])]),
                          "increase-icon": withCtx(() => [..._cache[21] || (_cache[21] = [
                            createBaseVNode("img", {
                              class: "icon",
                              src: _imports_7
                            }, null, -1)
                          ])]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                      ]),
                      createBaseVNode("img", {
                        class: "icons",
                        style: { "cursor": "pointer" },
                        src: _imports_16,
                        onClick: ($event) => handleDel(index)
                      }, null, 8, _hoisted_39$2)
                    ]);
                  }), 256)),
                  unref(macroContent).length <= 0 ? (openBlock(), createElementBlock("p", {
                    key: 0,
                    class: "noData wh flex center align-center",
                    style: normalizeStyle({ color: unref(RGBA)(unref(themeInfo).color, 0.5) })
                  }, toDisplayString(_ctx.$t("actionNotYetRecorded")), 5)) : createCommentVNode("", true)
                ], 512)
              ])
            ])
          ])
        ])
      ], 64);
    };
  }
});

/* unplugin-vue-components disabled */

const MacroSetting = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-231bcbc2"]]);

const _hoisted_1$3 = { class: "tabSelectBox flex" };
const _hoisted_2$3 = ["onClick"];
const _hoisted_3$3 = { class: "flex center align-center tab" };
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "TabSelect",
  props: {
    data: {
      type: Array,
      default: []
    },
    checked: {
      type: Number,
      default: 0
    }
  },
  emits: ["update:checked", "change"],
  setup(__props, { emit: __emit }) {
    const props = __props, emits = __emit;
    const checkedChange = (val) => {
      emits("update:checked", Number(val));
      emits("change", val);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(props.data, (item, idx) => {
          return openBlock(), createElementBlock("div", {
            class: normalizeClass(["tab-item flex-1", { active: props.checked == item.value }]),
            key: idx,
            onClick: ($event) => checkedChange(item.value)
          }, [
            renderSlot(_ctx.$slots, "default", {
              item,
              index: idx
            }, () => [
              createBaseVNode("div", _hoisted_3$3, toDisplayString(_ctx.$t(item.option)), 1)
            ], true)
          ], 10, _hoisted_2$3);
        }), 128))
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const TabSelect = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-089e8595"]]);

const _hoisted_1$2 = { class: "block-card" };
const _hoisted_2$2 = { class: "card-head flex align-center" };
const _hoisted_3$2 = { class: "head-title" };
const _hoisted_4$2 = { class: "card-container" };
const _hoisted_5$2 = { class: "card-body" };
const _hoisted_6$2 = { class: "flex" };
const _hoisted_7$2 = {
  class: "flex-1",
  style: { "margin-right": "15px" }
};
const _hoisted_8$2 = { class: "card-block" };
const _hoisted_9$2 = { class: "title" };
const _hoisted_10$2 = { class: "desc" };
const _hoisted_11$2 = {
  key: 0,
  class: "card-block"
};
const _hoisted_12$2 = { class: "title" };
const _hoisted_13$2 = { class: "desc" };
const _hoisted_14$2 = {
  key: 0,
  class: "lod-slider flex space-between align-center block-item"
};
const _hoisted_15$2 = { class: "item-count" };
const _hoisted_16$2 = {
  key: 1,
  class: "card-block"
};
const _hoisted_17$2 = { class: "title" };
const _hoisted_18$2 = { class: "desc" };
const _hoisted_19$2 = { class: "lod-slider flex space-between align-center block-item" };
const _hoisted_20$2 = { class: "item-count" };
const _hoisted_21$2 = {
  key: 2,
  class: "card-block"
};
const _hoisted_22$2 = { class: "title" };
const _hoisted_23$1 = {
  key: 0,
  class: "desc"
};
const _hoisted_24$1 = {
  key: 1,
  class: "desc"
};
const _hoisted_25$1 = {
  key: 3,
  class: "card-block flex space-between align-center"
};
const _hoisted_26$1 = { class: "title" };
const _hoisted_27$1 = { class: "desc" };
const _hoisted_28$1 = {
  key: 4,
  class: "card-block flex space-between align-center"
};
const _hoisted_29$1 = { class: "title" };
const _hoisted_30$1 = { class: "desc" };
const _hoisted_31$1 = {
  key: 5,
  class: "card-block flex space-between align-center"
};
const _hoisted_32$1 = { class: "title" };
const _hoisted_33$1 = { class: "desc" };
const _hoisted_34$1 = {
  key: 6,
  class: "card-block flex space-between align-center"
};
const _hoisted_35$1 = { class: "title" };
const _hoisted_36$1 = { class: "desc" };
const _hoisted_37$1 = {
  key: 7,
  class: "card-block flex space-between align-center"
};
const _hoisted_38$1 = { class: "title" };
const _hoisted_39$1 = { class: "desc" };
const _hoisted_40$1 = { class: "flex-1" };
const _hoisted_41$1 = {
  key: 0,
  class: "card-block"
};
const _hoisted_42$1 = { class: "title" };
const _hoisted_43$1 = { class: "desc" };
const _hoisted_44$1 = { class: "title" };
const _hoisted_45$1 = { class: "desc" };
const _hoisted_46$1 = {
  key: 1,
  class: "card-block"
};
const _hoisted_47$1 = { class: "title" };
const _hoisted_48$1 = { class: "desc" };
const _hoisted_49$1 = {
  key: 2,
  class: "card-block"
};
const _hoisted_50$1 = { class: "title" };
const _hoisted_51$1 = { class: "desc" };
const _hoisted_52$1 = { class: "card-block" };
const _hoisted_53$1 = { class: "title" };
const _hoisted_54$1 = { class: "desc" };
const _hoisted_55$1 = { class: "card-block" };
const _hoisted_56$1 = { class: "title" };
const _hoisted_57$1 = { class: "desc" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "paramsSetting",
  setup(__props) {
    const hidStore = useHIDStore(), { t } = useI18n(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { deviceBasicData } = storeToRefs(indexInfoStore);
    const reportRate = computed(() => {
      const rateOptions = [];
      const deviceRateOption = serve.value?.getReportRate() ?? [];
      for (var i = 0; i < deviceRateOption.length; i++) {
        if (deviceRateOption[i].value <= deviceInfo.value.maxReportRate) {
          rateOptions.push(deviceRateOption[i]);
        }
      }
      return rateOptions;
    });
    const specialMids = [21, 22, 23, 24, 32, 33, 34, 35, 38, 39, 40, 41, 42, 46, 48, 56, 75, 76];
    const supFirmwareMids = [1, 6, 7, 8, 55];
    const firmwareOption = computed(() => {
      if (deviceInfo.value.info.cid === 118 && specialMids.includes(deviceInfo.value.info.mid)) {
        return "mouse.godMvpFw";
      }
      if (deviceInfo.value.isSpecialDevice || deviceInfo.value.info.cid === 118 && supFirmwareMids.includes(deviceInfo.value.info.mid)) {
        return "mouse.supFirmware";
      }
      if (deviceInfo.value.serveProvider === "fangge") {
        return "mouse.godMvpFw";
      }
      return "mouse.firmware";
    });
    const isGtSeries = computed(() => {
      const pid = deviceInfo.value?.info?.pid ?? -1;
      const mid = deviceInfo.value?.info?.mid ?? -1;
      return [57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 71, 72, 73, 74].includes(mid) && [4125, 6682, 4148, 6703, 4146, 4141, 4150, 6705].includes(pid);
    });
    function normalizeWheelDebounceTime(value) {
      const numberValue = Number(value);
      if (!Number.isFinite(numberValue)) {
        return 10;
      }
      return Math.min(100, Math.max(10, Math.round(numberValue)));
    }
    const state = reactive({
      // 轮询率
      pollingRate: {
        list: reportRate,
        checked: deviceInfo.value.mouseCfg.reportRate
      },
      // LOD静默高度
      silentHeight: {
        list: serve.value.getLod(),
        checked: deviceInfo.value.mouseCfg.sensor.lod,
        checkedHeight: deviceInfo.value.mouseCfg.sensor.lodHeight
      },
      // 滚轮防抖时间
      wheelDebounceTime: {
        checked: normalizeWheelDebounceTime(deviceInfo.value.mouseCfg.wheelDebounceTime)
      },
      // 低延迟模式
      delayMode: {
        list: [
          {
            value: 0,
            option: t("mouse.stableMode")
          },
          {
            value: 1,
            option: t("mouse.limitMode")
          }
        ],
        checked: deviceInfo.value.mouseCfg.sensor.delayMode
      },
      // 传感器采样率
      samplingRate: {
        list: [
          { option: "mouse.baseMode", value: 0 },
          {
            option: firmwareOption,
            value: 1
          }
        ],
        checked: Number(deviceInfo.value.mouseCfg.sensor.performanceState)
      },
      samplingRateV2: {
        list: [
          { option: "mouse.baseMode", value: 0 },
          {
            option: deviceInfo.value.mouseCfg.sensor.type == "3955" ? "mouse.superDivineSpeedFw" : "mouse.godMvpFw",
            value: 2
          }
        ],
        checked: Number(deviceInfo.value.mouseCfg.sensor.sensorMode)
      },
      //鼠标滚轮方向
      wheelDirection: {
        list: [
          { option: "mouse.wheelDirectionUp", value: 0 },
          { option: "mouse.wheelDirectionReverse", value: 1 }
        ],
        checked: Number(deviceInfo.value.mouseCfg.wheelDirection)
      },
      // 按键防抖延迟
      antiShake: {
        list: deviceInfo.value.serveProvider === "ryMs" || deviceInfo.value.serveProvider === "byMs" ? [
          { option: "1ms", value: 1 },
          { option: "2ms", value: 2 },
          { option: "3ms", value: 3 },
          { option: "4ms", value: 4 },
          { option: "8ms", value: 8 },
          { option: "15ms", value: 15 },
          { option: "20ms", value: 20 }
        ] : deviceInfo.value.serveProvider === "kcMs2" ? [
          { option: "0ms", value: 0 },
          { option: "1ms", value: 1 },
          { option: "2ms", value: 2 },
          { option: "5ms", value: 5 },
          { option: "8ms", value: 8 },
          { option: "15ms", value: 15 },
          { option: "20ms", value: 20 }
        ] : [
          { option: "0ms", value: 0 },
          { option: "1ms", value: 1 },
          { option: "2ms", value: 2 },
          { option: "4ms", value: 4 },
          { option: "8ms", value: 8 },
          { option: "10ms", value: 10 },
          { option: "15ms", value: 15 },
          { option: "20ms", value: 20 }
        ],
        checked: Number(deviceInfo.value.mouseCfg.debounceTime)
      },
      // 休眠时间设置
      sleepDuring: {
        list: serve.value.getSleeptime(),
        checked: deviceInfo.value.mouseCfg.sleepTime
      },
      rollerSetting: {
        list: [
          { option: "mouse.scrollRow", value: 1 },
          { option: "mouse.scrollPage", value: 2 }
        ],
        checked: 1,
        rowsNum: 1
      },
      // 无线射频策略
      frPower: {
        list: [
          { value: 0, option: "mouse.frPower1" },
          { value: 1, option: "mouse.frPower2" }
        ],
        checked: deviceInfo.value.mouseCfg.sensor.frPowerModel
      }
    });
    const {
      pollingRate,
      silentHeight,
      wheelDebounceTime,
      samplingRate,
      samplingRateV2,
      antiShake,
      sleepDuring,
      rollerSetting,
      wheelDirection,
      delayMode,
      frPower
    } = toRefs(state);
    const syncSwitch = ref(false);
    const straightSwitch = ref(true);
    const rippleSwitch = ref(true);
    const distanceSwitch = ref(true);
    const fps20kSwitch = ref(false);
    const samplingRateDesc = computed(() => {
      if (samplingRate.value.checked == 1) {
        if (deviceInfo.value.info.cid == 118 && (specialMids.includes(deviceInfo.value.info.mid) || supFirmwareMids.includes(deviceInfo.value.info.mid))) {
          return t("mouse.supFirmwareTips");
        }
        if (deviceInfo.value.serveProvider == "fangge") {
          return t("mouse.godMvpFwTips");
        }
        if (deviceInfo.value.fps20kTipsState == true) {
          return t("mouse.fps20kTips");
        }
      }
      if (samplingRate.value.checked == 0) {
        return t("mouse.samplingRateTips");
      }
      return t("mouse.samplingRateEsportsTips");
    });
    const samplingRateDescV2 = computed(() => {
      if (samplingRateV2.value.checked == 2) {
        return t("mouse.supFirmwareTips");
      }
      if (samplingRateV2.value.checked == 0) {
        return t("mouse.samplingRateTips");
      }
    });
    syncSwitch.value = deviceInfo.value.mouseCfg.sensor.motionSync;
    straightSwitch.value = deviceInfo.value.mouseCfg.sensor.angle;
    rippleSwitch.value = deviceInfo.value.mouseCfg.sensor.ripple;
    distanceSwitch.value = deviceInfo.value.mouseCfg.longDistance;
    fps20kSwitch.value = deviceInfo.value.mouseCfg.sensor.fps20k == 1;
    async function handlePollingRateChange(val) {
      await serve.value.setMsReportRate(val);
    }
    async function handleSilentHeightChange(val) {
      await serve.value.setMsLOD(val);
    }
    async function handleSliderLodChange(obj) {
      await serve.value.setMsLOD(obj.value);
    }
    async function handleWheelDebounceTimeChange(val) {
      const value = normalizeWheelDebounceTime(val);
      wheelDebounceTime.value.checked = value;
      await serve.value.setMsWheelDebounceTime(value);
    }
    async function handleSliderWheelDebounceChange(obj) {
      await handleWheelDebounceTimeChange(obj.value);
    }
    async function handleDelayModeChange(val) {
      await serve.value.setMsDelayMode(val);
    }
    async function wheelDirectionChange(val) {
      await serve.value.setWheelDirection(val);
    }
    async function handleChangeAntiShake(val) {
      await serve.value.setMsDebounceTime(val);
    }
    async function handleChangeSleepDuring(val) {
      await serve.value.setMsLightOffTime(val);
    }
    async function handleChangeSamplingRate(val) {
      await serve.value.setMsPerformanceState(val);
    }
    async function handleChangeSamplingRateV2(val) {
      await serve.value.setMsSensorMode(val);
    }
    async function handleFrPowerChange(val) {
      await serve.value.setMsRfPower(val);
    }
    async function doToggleSwitch(type) {
      switch (type) {
        case "sync":
          syncSwitch.value = !syncSwitch.value;
          await serve.value.setMsMotionSync(syncSwitch.value ? 1 : 0);
          break;
        case "straight":
          straightSwitch.value = !straightSwitch.value;
          await serve.value.setMsAngle(straightSwitch.value ? 1 : 0);
          break;
        case "ripple":
          rippleSwitch.value = !rippleSwitch.value;
          await serve.value.setMsRipple(rippleSwitch.value ? 1 : 0);
          break;
        case "distance":
          distanceSwitch.value = !distanceSwitch.value;
          await serve.value.setDeviceLongDistance(distanceSwitch.value ? 1 : 0);
          break;
        case "fps20k":
          fps20kSwitch.value = !fps20kSwitch.value;
          await serve.value.setMsSensorFPS20K(fps20kSwitch.value ? 1 : 0);
          break;
      }
    }
    onMounted(() => {
    });
    return (_ctx, _cache) => {
      const _component_el_input_number = ElInputNumber;
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        createBaseVNode("div", _hoisted_2$2, [
          createBaseVNode("div", _hoisted_3$2, toDisplayString(_ctx.$t("mouse.paramsSetting")), 1)
        ]),
        createBaseVNode("div", _hoisted_4$2, [
          createBaseVNode("div", _hoisted_5$2, [
            createBaseVNode("div", _hoisted_6$2, [
              createBaseVNode("div", _hoisted_7$2, [
                createBaseVNode("div", _hoisted_8$2, [
                  createBaseVNode("div", _hoisted_9$2, toDisplayString(_ctx.$t("mouse.pollingRate")), 1),
                  createBaseVNode("div", _hoisted_10$2, toDisplayString(_ctx.$t("mouse.pollingRateTips")), 1),
                  createVNode(unref(TabSelect), {
                    data: unref(pollingRate).list,
                    checked: unref(pollingRate).checked,
                    "onUpdate:checked": _cache[0] || (_cache[0] = ($event) => unref(pollingRate).checked = $event),
                    onChange: handlePollingRateChange
                  }, null, 8, ["data", "checked"])
                ]),
                unref(deviceInfo).lodState ? (openBlock(), createElementBlock("div", _hoisted_11$2, [
                  createBaseVNode("div", _hoisted_12$2, toDisplayString(_ctx.$t("mouse.silentHeight")), 1),
                  createBaseVNode("div", _hoisted_13$2, toDisplayString(_ctx.$t("mouse.silentHeightTips")), 1),
                  !unref(deviceInfo).sliderLodState ? (openBlock(), createBlock(unref(TabSelect), {
                    key: 0,
                    data: unref(silentHeight).list,
                    checked: unref(silentHeight).checked,
                    "onUpdate:checked": _cache[1] || (_cache[1] = ($event) => unref(silentHeight).checked = $event),
                    onChange: handleSilentHeightChange
                  }, null, 8, ["data", "checked"])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    unref(deviceInfo).sliderLodState ? (openBlock(), createElementBlock("div", _hoisted_14$2, [
                      createBaseVNode("div", {
                        class: "slider-item",
                        onClick: _cache[3] || (_cache[3] = withModifiers(() => {
                        }, ["stop"]))
                      }, [
                        createVNode(unref(SliderBar), {
                          index: 0,
                          value: unref(silentHeight).checkedHeight,
                          "onUpdate:value": _cache[2] || (_cache[2] = ($event) => unref(silentHeight).checkedHeight = $event),
                          min: 0.7,
                          max: 1.7,
                          step: 0.1,
                          onChange: handleSliderLodChange
                        }, null, 8, ["value"])
                      ]),
                      createBaseVNode("div", _hoisted_15$2, [
                        createVNode(_component_el_input_number, {
                          min: 0.7,
                          max: 1.7,
                          precision: 1,
                          step: 0.1,
                          modelValue: unref(silentHeight).checkedHeight,
                          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(silentHeight).checkedHeight = $event),
                          "controls-position": "right",
                          onChange: _cache[5] || (_cache[5] = (curr, old) => handleSilentHeightChange(curr))
                        }, {
                          suffix: withCtx(() => [..._cache[22] || (_cache[22] = [
                            createBaseVNode("span", { style: { "margin-left": "5px" } }, "mm", -1)
                          ])]),
                          "decrease-icon": withCtx(() => [..._cache[23] || (_cache[23] = [
                            createBaseVNode("img", {
                              class: "icon",
                              src: _imports_6$1
                            }, null, -1)
                          ])]),
                          "increase-icon": withCtx(() => [..._cache[24] || (_cache[24] = [
                            createBaseVNode("img", {
                              class: "icon",
                              src: _imports_7
                            }, null, -1)
                          ])]),
                          _: 1
                        }, 8, ["modelValue"])
                      ])
                    ])) : createCommentVNode("", true)
                  ], 64))
                ])) : createCommentVNode("", true),
                unref(deviceInfo).wheelDebounceState ? (openBlock(), createElementBlock("div", _hoisted_16$2, [
                  createBaseVNode("div", _hoisted_17$2, toDisplayString(_ctx.$t("mouse.wheelDebounce")), 1),
                  createBaseVNode("div", _hoisted_18$2, toDisplayString(_ctx.$t("mouse.wheelDebounceTips")), 1),
                  createBaseVNode("div", _hoisted_19$2, [
                    createBaseVNode("div", {
                      class: "slider-item",
                      onClick: _cache[7] || (_cache[7] = withModifiers(() => {
                      }, ["stop"]))
                    }, [
                      createVNode(unref(SliderBar), {
                        index: 0,
                        value: unref(wheelDebounceTime).checked,
                        "onUpdate:value": _cache[6] || (_cache[6] = ($event) => unref(wheelDebounceTime).checked = $event),
                        min: 10,
                        max: 100,
                        step: 1,
                        onChange: handleSliderWheelDebounceChange
                      }, null, 8, ["value"])
                    ]),
                    createBaseVNode("div", _hoisted_20$2, [
                      createVNode(_component_el_input_number, {
                        min: 10,
                        max: 100,
                        precision: 0,
                        step: 1,
                        modelValue: unref(wheelDebounceTime).checked,
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(wheelDebounceTime).checked = $event),
                        "controls-position": "right",
                        onChange: _cache[9] || (_cache[9] = (curr) => handleWheelDebounceTimeChange(curr))
                      }, {
                        suffix: withCtx(() => [..._cache[25] || (_cache[25] = [
                          createBaseVNode("span", { style: { "margin-left": "5px" } }, "ms", -1)
                        ])]),
                        "decrease-icon": withCtx(() => [..._cache[26] || (_cache[26] = [
                          createBaseVNode("img", {
                            class: "icon",
                            src: _imports_6$1
                          }, null, -1)
                        ])]),
                        "increase-icon": withCtx(() => [..._cache[27] || (_cache[27] = [
                          createBaseVNode("img", {
                            class: "icon",
                            src: _imports_7
                          }, null, -1)
                        ])]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).frPowerState && !unref(deviceInfo).isWired ? (openBlock(), createElementBlock("div", _hoisted_21$2, [
                  createBaseVNode("div", _hoisted_22$2, toDisplayString(_ctx.$t("mouse.frPower")), 1),
                  unref(deviceInfo).mouseCfg.sensor.frPowerModel == 0 ? (openBlock(), createElementBlock("div", _hoisted_23$1, toDisplayString(_ctx.$t("mouse.frPowerTips1")), 1)) : createCommentVNode("", true),
                  unref(deviceInfo).mouseCfg.sensor.frPowerModel == 1 ? (openBlock(), createElementBlock("div", _hoisted_24$1, toDisplayString(_ctx.$t("mouse.frPowerTips2")), 1)) : createCommentVNode("", true),
                  createVNode(unref(TabSelect), {
                    data: unref(frPower).list,
                    checked: unref(frPower).checked,
                    "onUpdate:checked": _cache[10] || (_cache[10] = ($event) => unref(frPower).checked = $event),
                    onChange: handleFrPowerChange
                  }, null, 8, ["data", "checked"])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).moveSyncState ? (openBlock(), createElementBlock("div", _hoisted_25$1, [
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_26$1, toDisplayString(_ctx.$t("mouse.moveSync")), 1),
                    createBaseVNode("div", _hoisted_27$1, toDisplayString(_ctx.$t("mouse.moveSyncTips")), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createVNode(unref(Switch), {
                      toggle: syncSwitch.value,
                      onSwitch: _cache[11] || (_cache[11] = ($event) => doToggleSwitch("sync"))
                    }, null, 8, ["toggle"])
                  ])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).straightLineState ? (openBlock(), createElementBlock("div", _hoisted_28$1, [
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_29$1, toDisplayString(_ctx.$t("mouse.straightLine")), 1),
                    createBaseVNode("div", _hoisted_30$1, toDisplayString(_ctx.$t("mouse.straightLineTips")), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createVNode(unref(Switch), {
                      toggle: straightSwitch.value,
                      onSwitch: _cache[12] || (_cache[12] = ($event) => doToggleSwitch("straight"))
                    }, null, 8, ["toggle"])
                  ])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).wavyLineState ? (openBlock(), createElementBlock("div", _hoisted_31$1, [
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_32$1, toDisplayString(_ctx.$t("mouse.wavyLine")), 1),
                    createBaseVNode("div", _hoisted_33$1, toDisplayString(_ctx.$t("mouse.wavyLineTips")), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createVNode(unref(Switch), {
                      toggle: rippleSwitch.value,
                      onSwitch: _cache[13] || (_cache[13] = ($event) => doToggleSwitch("ripple"))
                    }, null, 8, ["toggle"])
                  ])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).serveProvider == "jm" && !unref(deviceInfo).isWired && !unref(deviceInfo).frPowerState ? (openBlock(), createElementBlock("div", _hoisted_34$1, [
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_35$1, toDisplayString(_ctx.$t("mouse.remoteDistance")), 1),
                    createBaseVNode("div", _hoisted_36$1, toDisplayString(_ctx.$t("mouse.remoteDistanceTips")), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createVNode(unref(Switch), {
                      toggle: distanceSwitch.value,
                      onSwitch: _cache[14] || (_cache[14] = ($event) => doToggleSwitch("distance"))
                    }, null, 8, ["toggle"])
                  ])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).fps20kState ? (openBlock(), createElementBlock("div", _hoisted_37$1, [
                  createBaseVNode("div", null, [
                    createBaseVNode("div", _hoisted_38$1, toDisplayString(_ctx.$t("mouse.fps20k")), 1),
                    createBaseVNode("div", _hoisted_39$1, toDisplayString(_ctx.$t("mouse.fps20kTips")), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createVNode(unref(Switch), {
                      toggle: fps20kSwitch.value,
                      onSwitch: _cache[15] || (_cache[15] = ($event) => doToggleSwitch("fps20k"))
                    }, null, 8, ["toggle"])
                  ])
                ])) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_40$1, [
                unref(deviceInfo).modeState ? (openBlock(), createElementBlock("div", _hoisted_41$1, [
                  isGtSeries.value || unref(deviceInfo).isGtSeries || unref(deviceInfo).devpt == "54L" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createBaseVNode("div", _hoisted_42$1, toDisplayString(_ctx.$t("mouse.samplingRate")), 1),
                    createBaseVNode("div", _hoisted_43$1, toDisplayString(samplingRateDescV2.value), 1),
                    createVNode(unref(TabSelect), {
                      data: unref(samplingRateV2).list,
                      checked: unref(samplingRateV2).checked,
                      "onUpdate:checked": _cache[16] || (_cache[16] = ($event) => unref(samplingRateV2).checked = $event),
                      onChange: handleChangeSamplingRateV2
                    }, null, 8, ["data", "checked"])
                  ], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createBaseVNode("div", _hoisted_44$1, toDisplayString(_ctx.$t("mouse.samplingRate")), 1),
                    createBaseVNode("div", _hoisted_45$1, toDisplayString(samplingRateDesc.value), 1),
                    createVNode(unref(TabSelect), {
                      data: unref(samplingRate).list,
                      checked: unref(samplingRate).checked,
                      "onUpdate:checked": _cache[17] || (_cache[17] = ($event) => unref(samplingRate).checked = $event),
                      onChange: handleChangeSamplingRate
                    }, null, 8, ["data", "checked"])
                  ], 64))
                ])) : createCommentVNode("", true),
                unref(deviceInfo).delayModeState ? (openBlock(), createElementBlock("div", _hoisted_46$1, [
                  createBaseVNode("div", _hoisted_47$1, toDisplayString(_ctx.$t("performances.tip21")), 1),
                  createBaseVNode("div", _hoisted_48$1, toDisplayString(_ctx.$t("performances.tip22")), 1),
                  createVNode(unref(TabSelect), {
                    data: unref(delayMode).list,
                    checked: unref(delayMode).checked,
                    "onUpdate:checked": _cache[18] || (_cache[18] = ($event) => unref(delayMode).checked = $event),
                    onChange: handleDelayModeChange
                  }, null, 8, ["data", "checked"])
                ])) : createCommentVNode("", true),
                unref(deviceInfo).serveProvider == "yongjiaxin" ? (openBlock(), createElementBlock("div", _hoisted_49$1, [
                  createBaseVNode("div", _hoisted_50$1, toDisplayString(_ctx.$t("mouse.wheelDirection")), 1),
                  createBaseVNode("div", _hoisted_51$1, toDisplayString(_ctx.$t("mouse.wheelDirectionTips")), 1),
                  createVNode(unref(TabSelect), {
                    data: unref(wheelDirection).list,
                    checked: unref(wheelDirection).checked,
                    "onUpdate:checked": _cache[19] || (_cache[19] = ($event) => unref(wheelDirection).checked = $event),
                    onChange: wheelDirectionChange
                  }, null, 8, ["data", "checked"])
                ])) : createCommentVNode("", true),
                createBaseVNode("div", _hoisted_52$1, [
                  createBaseVNode("div", _hoisted_53$1, toDisplayString(_ctx.$t("mouse.antiShake")), 1),
                  createBaseVNode("div", _hoisted_54$1, toDisplayString(_ctx.$t("mouse.antiShakeTips")), 1),
                  createVNode(unref(TabSelect), {
                    data: unref(antiShake).list,
                    checked: unref(antiShake).checked,
                    "onUpdate:checked": _cache[20] || (_cache[20] = ($event) => unref(antiShake).checked = $event),
                    onChange: handleChangeAntiShake
                  }, null, 8, ["data", "checked"])
                ]),
                createBaseVNode("div", _hoisted_55$1, [
                  createBaseVNode("div", _hoisted_56$1, toDisplayString(_ctx.$t("mouse.sleepDuring")), 1),
                  createBaseVNode("div", _hoisted_57$1, toDisplayString(_ctx.$t("mouse.sleepDuringTips")), 1),
                  createVNode(unref(TabSelect), {
                    data: unref(sleepDuring).list,
                    checked: unref(sleepDuring).checked,
                    "onUpdate:checked": _cache[21] || (_cache[21] = ($event) => unref(sleepDuring).checked = $event),
                    onChange: handleChangeSleepDuring
                  }, null, 8, ["data", "checked"])
                ])
              ])
            ])
          ])
        ])
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const ParamsSetting = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-5550731a"]]);

const _hoisted_1$1 = { class: "setContainer flex column oh" };
const _hoisted_2$1 = ["src"];
const _hoisted_3$1 = { class: "title" };
const _hoisted_4$1 = { class: "scroll flex-1 flex wrap" };
const _hoisted_5$1 = { class: "group flex align-center" };
const _hoisted_6$1 = { class: "flex-1 oh" };
const _hoisted_7$1 = { class: "name" };
const _hoisted_8$1 = { class: "txt" };
const _hoisted_9$1 = {
  key: 0,
  class: "txt"
};
const _hoisted_10$1 = { key: 0 };
const _hoisted_11$1 = {
  key: 0,
  class: "group flex align-center"
};
const _hoisted_12$1 = { class: "flex-1 oh" };
const _hoisted_13$1 = { class: "name" };
const _hoisted_14$1 = { class: "txt" };
const _hoisted_15$1 = { key: 0 };
const _hoisted_16$1 = { class: "group flex align-center" };
const _hoisted_17$1 = { class: "flex-1 oh" };
const _hoisted_18$1 = { class: "name" };
const _hoisted_19$1 = { class: "txt" };
const _hoisted_20$1 = {
  key: 1,
  class: "group flex align-center"
};
const _hoisted_21$1 = { class: "flex-1 oh" };
const _hoisted_22$1 = { class: "name" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "othersSetting",
  setup(__props) {
    const { ipcRenderer } = window, { t } = useI18n(), router = useRouter(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { deviceBasicData, showLoading, loadingType, isPopup, popupType, popupSave, isDisabledJump, isShowUpgrade, isUsbUpdate, fwUpdateDownload, showPair, downloadProgress } = storeToRefs(indexInfoStore);
    const parentRef = ref(null);
    let versionData = ref(void 0);
    const isLatest = (curVer, newVer) => {
      const localParts = curVer.split(".").map(Number);
      const remoteParts = newVer.split(".").map(Number);
      for (let i = 0; i < Math.max(localParts.length, remoteParts.length); i++) {
        const local = localParts[i] || 0;
        const remote = remoteParts[i] || 0;
        if (remote > local) {
          return false;
        } else if (remote < local) {
          return true;
        }
      }
      return true;
    };
    const usbVersion = computed(() => {
      let val = void 0;
      if (deviceInfo.value?.version?.dongle && versionData.value) {
        if (deviceInfo.value?.info?.type === 3 || deviceInfo.value?.info?.type === 5) {
          if (deviceInfo.value?.info?.pid === 64330 || deviceInfo.value?.info?.pid === 64331) {
            val = versionData.value["8kUFO"] ?? void 0;
          } else {
            val = versionData.value["8k"] ?? void 0;
          }
        } else if (deviceInfo.value?.info?.type === 1) {
          val = versionData.value["4k"] ?? void 0;
        } else {
          val = versionData.value["1k"] ?? void 0;
        }
      }
      return val;
    });
    const isLastVersion = computed(() => {
      let status = true;
      if (deviceInfo.value?.version?.device && versionData.value?.version) {
        status = isLatest(deviceInfo.value?.version?.device, versionData.value?.version);
      }
      return status;
    });
    const isLastUsbVersion = computed(() => {
      let status = true;
      if (deviceInfo.value?.version?.dongle && usbVersion.value?.version) {
        status = isLatest(deviceInfo.value?.version?.dongle, usbVersion.value?.version);
      }
      return status;
    });
    async function handleShowUpgrade() {
      if (versionData.value?.downloadType === "exe") {
        await ipcRenderer.invoke("showSaveExe", true);
        ipcRenderer.invoke("firmware:download", versionData.value.url);
      } else {
        if (deviceInfo.value?.version?.dongle) {
          return msg(t("upgrade.updateModeTypeTip"));
        }
        await ipcRenderer.invoke("showSaveExe", false);
        isUsbUpdate.value = false;
        fwUpdateDownload.value = versionData.value.url;
        isShowUpgrade.value = true;
      }
    }
    async function handleShowUsbUpgrade() {
      if (versionData.value?.downloadType === "exe") {
        await ipcRenderer.invoke("showSaveExe", true);
        ipcRenderer.invoke("firmware:download", usbVersion.value.url);
      } else {
        await ipcRenderer.invoke("showSaveExe", false);
        isUsbUpdate.value = true;
        fwUpdateDownload.value = usbVersion.value.url;
        isShowUpgrade.value = true;
      }
    }
    function handlePair() {
      showPair.value = true;
    }
    function handleRecover() {
      isPopup.value = true;
      popupType.value = "restore";
      popupSave.value = async () => {
        isPopup.value = false;
        showLoading.value = true;
        const isFg = deviceInfo.value.serveProvider == "fangge";
        if (isFg) {
          isDisabledJump.value = true;
        }
        await serve.value?.deviceRestore();
        popupSave.value = void 0;
        setTimeout(() => {
          showLoading.value = false;
          if (isFg) {
            router.push("/");
          } else {
            popupType.value = "restoreSuccess";
            isPopup.value = true;
          }
        }, 4e3);
      };
    }
    function handleDownloadFile(event, args) {
      if (args?.state === 3) {
        showLoading.value = false;
        popupType.value = "downloadSuccess";
        isPopup.value = true;
      } else if (args?.state === 0 || args?.state === 2) {
        showLoading.value = false;
        popupType.value = "downloadFail";
        isPopup.value = true;
      } else {
        if (!showLoading.value) {
          loadingType.value = 3;
          showLoading.value = true;
        }
        downloadProgress.value = args?.progress ?? 0;
      }
    }
    onMounted(() => {
      let params = {
        pid: deviceInfo.value?.info?.pid,
        vid: deviceInfo.value?.info?.vid,
        mid: deviceInfo.value?.info?.mid,
        cid: deviceInfo.value?.info?.cid,
        product: deviceBasicData.value.title.replace(/\s/g, "")
      };
      firmware(params).then((res) => {
        versionData.value = res ?? void 0;
      }).catch((err) => {
        versionData.value = void 0;
      });
      ipcRenderer.on("fwDownloadExe", handleDownloadFile);
    });
    onUnmounted(() => {
      fwUpdateDownload.value = void 0;
      ipcRenderer.removeListener("fwDownloadExe", handleDownloadFile);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("img", {
          class: "cover",
          src: unref(KeyboardAssets)[unref(deviceBasicData).cover]
        }, null, 8, _hoisted_2$1),
        createBaseVNode("div", {
          ref_key: "parentRef",
          ref: parentRef,
          class: "bottomBox flex-1 flex column oh"
        }, [
          createBaseVNode("div", _hoisted_3$1, toDisplayString(_ctx.$t("otherSettings")), 1),
          createBaseVNode("div", _hoisted_4$1, [
            createBaseVNode("div", _hoisted_5$1, [
              createBaseVNode("div", _hoisted_6$1, [
                createBaseVNode("p", _hoisted_7$1, toDisplayString(_ctx.$t("mouseInformation")), 1),
                createBaseVNode("p", _hoisted_8$1, toDisplayString(_ctx.$t("mouseName")) + toDisplayString(unref(deviceBasicData).product || "VGN Mouse"), 1),
                unref(deviceInfo)?.version?.device ? (openBlock(), createElementBlock("p", _hoisted_9$1, [
                  createTextVNode(toDisplayString(_ctx.$t("firmwareVersion")) + "：V" + toDisplayString(unref(deviceInfo).version.device) + " ", 1),
                  !isLastVersion.value && unref(versionData)?.url ? (openBlock(), createElementBlock("span", _hoisted_10$1, "(" + toDisplayString(_ctx.$t("latestVersion") + "V" + unref(versionData).version) + ")", 1)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true)
              ]),
              !isLastVersion.value && unref(versionData)?.url ? (openBlock(), createElementBlock("a", {
                key: 0,
                class: "btns",
                onClick: handleShowUpgrade
              }, toDisplayString(unref(versionData)?.downloadType === "exe" ? _ctx.$t("upgrade.downloadFirmware") : _ctx.$t("mouse.downloadVersion")), 1)) : createCommentVNode("", true)
            ]),
            unref(deviceInfo)?.version?.dongle ? (openBlock(), createElementBlock("div", _hoisted_11$1, [
              createBaseVNode("div", _hoisted_12$1, [
                createBaseVNode("p", _hoisted_13$1, toDisplayString(_ctx.$t("usbInformation")), 1),
                createBaseVNode("p", _hoisted_14$1, [
                  createTextVNode(toDisplayString(_ctx.$t("firmwareVersion")) + "：V" + toDisplayString(unref(deviceInfo).version.dongle) + " ", 1),
                  !isLastUsbVersion.value && usbVersion.value?.url ? (openBlock(), createElementBlock("span", _hoisted_15$1, "(" + toDisplayString(_ctx.$t("latestVersion") + "V" + usbVersion.value.version) + ")", 1)) : createCommentVNode("", true)
                ])
              ]),
              !isLastUsbVersion.value && usbVersion.value?.url ? (openBlock(), createElementBlock("a", {
                key: 0,
                class: "btns",
                onClick: handleShowUsbUpgrade
              }, toDisplayString(unref(versionData)?.downloadType === "exe" ? _ctx.$t("upgrade.downloadFirmware") : _ctx.$t("mouse.downloadVersion")), 1)) : createCommentVNode("", true)
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_16$1, [
              createBaseVNode("div", _hoisted_17$1, [
                createBaseVNode("p", _hoisted_18$1, toDisplayString(_ctx.$t("restorefactorysettings")), 1),
                createBaseVNode("p", _hoisted_19$1, toDisplayString(_ctx.$t("restorefactorysettingsTip")), 1)
              ]),
              createBaseVNode("a", {
                class: "btns",
                onClick: handleRecover
              }, toDisplayString(_ctx.$t("restorefactorysettingsBtn")), 1)
            ]),
            unref(deviceInfo)?.supportPair ? (openBlock(), createElementBlock("div", _hoisted_20$1, [
              createBaseVNode("div", _hoisted_21$1, [
                createBaseVNode("p", _hoisted_22$1, toDisplayString(_ctx.$t("mouse.pairedReceiver")), 1)
              ]),
              createBaseVNode("a", {
                class: "btns",
                onClick: handlePair
              }, toDisplayString(_ctx.$t("mouse.pairing")), 1)
            ])) : createCommentVNode("", true)
          ])
        ], 512)
      ]);
    };
  }
});

/* unplugin-vue-components disabled */

const OthersSetting = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-a71d1dd8"]]);

const _imports_0 = ""+new URL('icon161-Dkw2ZfqZ.png', import.meta.url).href+"";

const _imports_1 = ""+new URL('icon160-C_7lr4aw.png', import.meta.url).href+"";

const _imports_2 = ""+new URL('icon158-Dpf3GCIv.png', import.meta.url).href+"";

const _imports_3 = ""+new URL('icon120-ABnyREa3.png', import.meta.url).href+"";

const _imports_4 = ""+new URL('icon159-YZppre4S.png', import.meta.url).href+"";

const _imports_5 = ""+new URL('icon163-iB-r9ZSJ.png', import.meta.url).href+"";

const _imports_6 = ""+new URL('icon162-BF2umUJ0.png', import.meta.url).href+"";

const _hoisted_1 = { class: "imgBox" };
const _hoisted_2 = {
  key: 0,
  class: "cover",
  src: _imports_0
};
const _hoisted_3 = ["src"];
const _hoisted_4 = ["src"];
const _hoisted_5 = { class: "setContainer flex-1 flex column oh" };
const _hoisted_6 = { class: "topNavs flex align-center" };
const _hoisted_7 = { class: "navs flex-1 flex oh" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "bottomBox flex-1 oh" };
const _hoisted_10 = {
  key: 0,
  class: "scrollBoxThree flex wh"
};
const _hoisted_11 = { class: "part flex-1 flex column" };
const _hoisted_12 = { class: "title fontBold mb18" };
const _hoisted_13 = { class: "scrolls wh flex wrap align-content-start" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "part flex-1 flex column" };
const _hoisted_16 = { class: "title fontBold mb18" };
const _hoisted_17 = { class: "scrolls wh" };
const _hoisted_18 = { class: "silderBox" };
const _hoisted_19 = { class: "label" };
const _hoisted_20 = { class: "flex align-center mt10" };
const _hoisted_21 = { class: "txt" };
const _hoisted_22 = { class: "silderBox mt30" };
const _hoisted_23 = { class: "label" };
const _hoisted_24 = { class: "flex align-center mt10" };
const _hoisted_25 = { class: "txt" };
const _hoisted_26 = {
  key: 1,
  class: "scrollBoxOne flex wh"
};
const _hoisted_27 = { class: "group flex-1" };
const _hoisted_28 = { class: "topBox flex" };
const _hoisted_29 = { class: "flex align-center flex-1 oh" };
const _hoisted_30 = { class: "title fontBold" };
const _hoisted_31 = { class: "leftBtns flex column center" };
const _hoisted_32 = {
  key: 0,
  class: "imgs",
  src: _imports_2
};
const _hoisted_33 = {
  key: 1,
  class: "imgs",
  src: _imports_3
};
const _hoisted_34 = { class: "numTxt fontBold" };
const _hoisted_35 = { class: "rightBtns flex column center" };
const _hoisted_36 = { class: "group flex-1 flex center oh" };
const _hoisted_37 = {
  key: 2,
  class: "scrollBoxTwo flex wh"
};
const _hoisted_38 = { class: "group w34 oh" };
const _hoisted_39 = { class: "title fontBold" };
const _hoisted_40 = { class: "items mt20" };
const _hoisted_41 = { class: "label" };
const _hoisted_42 = { class: "list flex" };
const _hoisted_43 = ["onClick"];
const _hoisted_44 = { class: "items mt30" };
const _hoisted_45 = { class: "label" };
const _hoisted_46 = { class: "list flex" };
const _hoisted_47 = ["onClick"];
const _hoisted_48 = { class: "items mt30" };
const _hoisted_49 = { class: "label" };
const _hoisted_50 = { class: "list flex" };
const _hoisted_51 = ["onClick"];
const _hoisted_52 = { class: "group flex-1 oh" };
const _hoisted_53 = { class: "title fontBold" };
const _hoisted_54 = { class: "items mt15" };
const _hoisted_55 = { class: "label" };
const _hoisted_56 = { class: "lists flex align-content-start wrap" };
const _hoisted_57 = { class: "items mt20" };
const _hoisted_58 = { class: "label" };
const _hoisted_59 = { class: "lists flex align-content-start wrap" };
const _hoisted_60 = { class: "items mt20" };
const _hoisted_61 = { class: "label" };
const _hoisted_62 = { class: "lists flex align-content-start wrap" };
const _hoisted_63 = {
  key: 3,
  class: "scrollBoxThree flex wh"
};
const _hoisted_64 = { class: "part flex-1 flex column" };
const _hoisted_65 = { class: "title fontBold mb18" };
const _hoisted_66 = { class: "scrolls wh flex wrap align-content-start" };
const _hoisted_67 = ["onClick"];
const _hoisted_68 = { class: "part flex-1 flex column" };
const _hoisted_69 = { class: "title fontBold mb18" };
const _hoisted_70 = { class: "scrolls wh" };
const _hoisted_71 = { class: "silderBox" };
const _hoisted_72 = { class: "label" };
const _hoisted_73 = { class: "flex align-center mt10" };
const _hoisted_74 = { class: "txt" };
const _hoisted_75 = { class: "silderBox mt30" };
const _hoisted_76 = { class: "label" };
const _hoisted_77 = { class: "flex align-center mt10" };
const _hoisted_78 = { class: "txt" };
const _hoisted_79 = { class: "part flex-1 flex column" };
const _hoisted_80 = { class: "title fontBold mb18" };
const _hoisted_81 = { class: "scrolls wh flex center" };
const _hoisted_82 = { class: "limitWidth flex align-start space-between" };
const _hoisted_83 = { class: "colorPanel flex-1" };
const _hoisted_84 = { class: "colorGroup flex wrap" };
const _hoisted_85 = ["onClick"];
const _hoisted_86 = {
  key: 4,
  class: "scrollBoxFour flex wh"
};
const _hoisted_87 = { class: "group w36 flex column" };
const _hoisted_88 = { class: "title fontBold flex" };
const _hoisted_89 = { class: "scrolls flex-1 oh" };
const _hoisted_90 = ["onClick"];
const _hoisted_91 = {
  key: 0,
  class: "icon",
  src: _imports_5
};
const _hoisted_92 = {
  key: 1,
  class: "icon",
  src: _imports_6
};
const _hoisted_93 = { class: "flex-1 oh" };
const _hoisted_94 = { class: "group flex-1 flex column" };
const _hoisted_95 = { class: "title fontBold" };
const luminanceLen = 2;
const speedlen = 2;
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "advancedSettings",
  setup(__props) {
    const { t, locale } = useI18n(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo, serve } = storeToRefs(hidStore), { themeInfo, deviceBasicData, showLoading } = storeToRefs(indexInfoStore);
    const containerRef = ref(null), progressCanvas = ref(null), chartResizeRef = ref(null), lineChart = ref(null);
    const curLocalName = computed(() => {
      return locale.value === "zhCN" ? "title" : "en_title";
    });
    const indicatorLight = [
      { value: 0, name: "mouse.indicatorLightVal1" },
      { value: 1, name: "mouse.indicatorLightVal2" },
      { value: 2, name: "mouse.indicatorLightVal3" },
      { value: 3, name: "mouse.indicatorLightVal4" }
    ];
    const batteryLevel = [
      { name: "70% ~ 100%", color: "#44CA56" },
      { name: "40% ~ 70%", color: "#F1D200" },
      { name: "10% ~ 40%", color: "#FD6100" },
      { name: "< 10%", color: "#E04343" }
    ];
    const connectionQuality = [
      { name: "mouse.veryGood", color: "#44CA56" },
      { name: "mouse.good", color: "#F1D200" },
      { name: "mouse.normal", color: "#FD6100" },
      { name: "mouse.poor", color: "#E04343" }
    ];
    const pollingRate = [
      { name: "8000Hz", color: "#04D8D9" },
      { name: "4000Hz", color: "#44CA56" },
      { name: "2000Hz", color: "#C301AF" },
      { name: "1000Hz", color: "#FD6100", isDefault: true },
      { name: "500Hz", color: "#F1D200" },
      { name: "250Hz", color: "#2267E1" },
      { name: "125Hz", color: "#E04343" }
    ];
    const dpiLightMode = [
      { value: 1, name: "mouse.brightAlways" },
      { value: 2, name: "mouse.breath" }
    ];
    const dpiSpeedOption = [
      { option: "mouse.speedSlowest", value: 1 },
      { option: "mouse.speedMiddle", value: 3 },
      { option: "mouse.speedFastest", value: 5 }
    ];
    const dpiBrightOption = [
      { option: "mouse.brightDarkest", value: 1 },
      { option: "mouse.brightMiddle", value: 5 },
      { option: "mouse.brightBrightest", value: 10 }
    ];
    const receiverLightMode = [
      { value: 2, name: "mouse.singleBreathe" },
      { value: 3, name: "mouse.singleBright" },
      { value: 4, name: "mouse.neon" },
      { value: 5, name: "mouse.mixedBreathe" },
      { value: 6, name: "mouse.colorfulBright" }
    ];
    const receiverSpeedOption = [
      { option: "mouse.speedSlowest", value: 1 },
      { option: "mouse.speedMiddle", value: 5 },
      { option: "mouse.speedFastest", value: 9 }
    ];
    const receiverBrightOption = [
      { option: "mouse.brightDarkest", value: 1 },
      { option: "mouse.brightMiddle", value: 5 },
      { option: "mouse.brightBrightest", value: 9 }
    ];
    const luminanceMark = { 0: "", 1: "", 2: "" };
    const speedMark = { 0: "", 1: "", 2: "" };
    const colorGroups = [
      "#FFF005",
      "#00D70F",
      "#3153FF",
      "#5E01D2",
      "#3DEFFF",
      "#FFA800",
      "#004891",
      "#EE00F1",
      "#8DFF8D",
      "#FF008A",
      "#0099FF",
      "#F62F25",
      "#FFFFFF",
      "#000000"
    ];
    const angleMax = deviceInfo.value?.mouseCfg?.angleTuneType === 1 ? 90 : 30;
    let resizeObserver = null, navIndex = ref(0), customColor = ref(deviceInfo.value?.dongleRGBBar?.color ?? "#C0DF16"), myChart = null, isDisabled = ref(true), isDragging = false, isMove = false, graphicElements = [], dragIndex = -1, lineX = ref([]), lineY = ref([]), curData = ref([]);
    const propSetters = {
      isSensorRotation: (val) => {
        withLoading(async () => {
          await serve.value?.setSensorAngleTuneState?.(Number(val));
        });
      },
      isDpi: (val) => {
        withLoading(async () => {
          if (val) {
            await serve.value?.setMsDPILightMode?.(2);
          } else {
            await serve.value?.setMsDPILightOff?.();
          }
        });
      },
      dpiMode: (val) => {
        withLoading(async () => {
          await serve.value?.setMsDPILightMode?.(val);
        });
      },
      dpiSpeed: (val) => {
        withLoading(async () => {
          await serve.value?.setMsDPILightSpeed?.(val);
        });
      },
      dpiBright: (val) => {
        withLoading(async () => {
          await serve.value?.setMsDPILightBrightness?.(val);
        });
      },
      isReceiver: (val) => {
        withLoading(async () => {
          if (val) {
            await serve.value?.setDeviceDongleRGBBar?.(4, 5);
          } else {
            await serve.value?.setDeviceDongleRGBBar?.(0);
          }
        });
      },
      receiverMode: (val) => {
        withLoading(async () => {
          await serve.value?.setDeviceDongleRGBBar?.(
            val,
            receiverSpeedOption[receiverSpeed.value].value,
            receiverBrightOption[receiverBright.value].value,
            customColor.value
          );
        });
      },
      receiverSpeed: (val) => {
        withLoading(async () => {
          await serve.value?.setDeviceDongleRGBBar?.(
            receiverMode.value,
            receiverSpeedOption[val].value,
            receiverBrightOption[receiverBright.value].value,
            customColor.value
          );
        });
      },
      receiverBright: (val) => {
        withLoading(async () => {
          await serve.value?.setDeviceDongleRGBBar?.(
            receiverMode.value,
            receiverSpeedOption[receiverSpeed.value].value,
            receiverBrightOption[val].value,
            customColor.value
          );
        });
      }
    };
    const navs = computed(() => {
      let arr = [];
      if (["jm"].includes(deviceInfo.value?.serveProvider) && deviceInfo.value?.dpilightState) {
        arr.push({
          value: 0,
          name: "mouse.dpiLight"
        });
      }
      if (deviceInfo.value?.angleValueState) {
        arr.push({
          value: 1,
          name: "mouse.sensorRotation"
        });
      }
      if (deviceInfo.value?.dongleLedState && !deviceInfo.value?.isWired) {
        arr.push({
          value: 2,
          name: "mouse.indicatorLightEffects"
        });
      }
      if ([64330, 64331].includes(deviceInfo.value?.info?.pid)) {
        arr.push({
          value: 3,
          name: "mouse.fsrLightingEffects"
        });
      }
      if (deviceInfo.value?.isDpiDynSenState) {
        arr.push({
          value: 4,
          name: "mouse.dynamicSensitivity"
        });
      }
      return arr;
    });
    const isSensorRotation = computed({
      get() {
        const val = Number(deviceInfo.value?.mouseCfg?.angleTuneState);
        if (val !== null && val >= 0) {
          return !!val;
        }
        return true;
      },
      set(val) {
        if (deviceInfo.value?.mouseCfg) {
          deviceInfo.value.mouseCfg.angleTuneState = val ? 1 : 0;
        }
      }
    });
    const sensorRotationAngle = computed(() => {
      return deviceInfo.value?.mouseCfg?.angleTune ?? 0;
    });
    const ledLight = computed({
      get() {
        return deviceInfo.value?.dongleLed ?? [0, 0, 0];
      },
      set(val) {
        if (deviceInfo.value) {
          deviceInfo.value.dongleLed = val;
        }
      }
    });
    const isDpi = computed({
      get() {
        const val = deviceInfo.value?.mouseCfg?.dpiEffect?.state ?? true;
        return !!val;
      },
      set(val) {
        if (deviceInfo.value?.mouseCfg?.dpiEffect) {
          deviceInfo.value.mouseCfg.dpiEffect.state = val;
        }
      }
    });
    const dpiMode = computed({
      get() {
        return deviceInfo.value?.mouseCfg?.dpiEffect?.mode ?? null;
      },
      set(val) {
        if (deviceInfo.value?.mouseCfg?.dpiEffect) {
          deviceInfo.value.mouseCfg.dpiEffect.mode = val;
        }
      }
    });
    const dpiSpeed = computed({
      get() {
        const val = deviceInfo.value?.mouseCfg?.dpiEffect?.speed ?? 5;
        const index = dpiSpeedOption.findIndex((item) => item.value === val);
        return index >= 0 ? index : 2;
      },
      set(val) {
        if (deviceInfo.value?.mouseCfg?.dpiEffect) {
          deviceInfo.value.mouseCfg.dpiEffect.speed = dpiSpeedOption[val].value;
        }
      }
    });
    const dpiBright = computed({
      get() {
        const val = deviceInfo.value?.mouseCfg?.dpiEffect?.brightness ?? 10;
        const index = dpiBrightOption.findIndex((item) => item.value === val);
        return index >= 0 ? index : 2;
      },
      set(val) {
        if (deviceInfo.value?.mouseCfg?.dpiEffect) {
          deviceInfo.value.mouseCfg.dpiEffect.brightness = dpiBrightOption[val].value;
        }
      }
    });
    const isReceiver = computed({
      get() {
        const val = deviceInfo.value?.dongleRGBBar?.state ?? true;
        return !!val;
      },
      set(val) {
        if (deviceInfo.value?.dongleRGBBar) {
          deviceInfo.value.dongleRGBBar.state = val;
        }
      }
    });
    const receiverMode = computed({
      get() {
        return deviceInfo.value?.dongleRGBBar?.mode ?? null;
      },
      set(val) {
        if (deviceInfo.value?.dongleRGBBar) {
          deviceInfo.value.dongleRGBBar.mode = val;
        }
      }
    });
    const receiverSpeed = computed({
      get() {
        const val = deviceInfo.value?.dongleRGBBar?.speed ?? 1;
        const index = receiverSpeedOption.findIndex((item) => item.value === val);
        return index >= 0 ? index : 2;
      },
      set(val) {
        if (deviceInfo.value?.dongleRGBBar) {
          deviceInfo.value.dongleRGBBar.speed = receiverSpeedOption[val].value;
        }
      }
    });
    const receiverBright = computed({
      get() {
        const val = deviceInfo.value?.dongleRGBBar?.brightness ?? 1;
        const index = receiverBrightOption.findIndex((item) => item.value === val);
        return index >= 0 ? index : 2;
      },
      set(val) {
        if (deviceInfo.value?.dongleRGBBar) {
          deviceInfo.value.dongleRGBBar.brightness = receiverBrightOption[val].value;
        }
      }
    });
    const modelist = computed(() => {
      return deviceInfo.value?.mouseCfg?.dpiDynSenList ?? [];
    });
    const modeVal = computed(() => {
      const obj = modelist.value.find((item) => item.check);
      isDisabled.value = obj?.isDrag ? false : true;
      lineX.value = lodashExports.cloneDeep(obj?.init?.x ?? []);
      lineY.value = lodashExports.cloneDeep(obj?.init?.y ?? []);
      return obj?.mode ?? null;
    });
    const dpiDS = computed(() => {
      const obj = modelist.value?.find?.((item) => item.check);
      const list = lodashExports.cloneDeep(obj?.list ?? []);
      return list;
    });
    watch(() => sensorRotationAngle.value, (newVal) => {
      drawArc();
    });
    watch(() => customColor.value, (newVal) => {
      debouncedEvent();
    });
    watch(() => locale.value, (newVal) => {
      myChart?.setOption({
        xAxis: {
          name: ["ldMs"].includes(deviceInfo.value?.serveProvider) ? t("mouse.inputSpeed") : t("mouse.inputSpeed1")
        },
        yAxis: {
          name: t("mouse.outputMultiplier")
        }
      });
    });
    watch(() => isDisabled.value, (newVal, oldVal) => {
      document.removeEventListener("mouseup", handleResetDrag);
      document.removeEventListener("mouseleave", handleResetDrag);
      if (!newVal) {
        document.addEventListener("mouseup", handleResetDrag);
        document.addEventListener("mouseleave", handleResetDrag);
      }
    });
    async function handleNav(index) {
      if (navIndex.value === index) {
        return;
      }
      navIndex.value = index;
      await nextTick();
      if (navs.value[index].value === 1) {
        drawArc();
      } else if (navs.value[index].value === 4) {
        if (!resizeObserver) {
          resizeObserver = new ResizeObserver(() => {
            myChart?.resize();
          });
          resizeObserver.observe(chartResizeRef.value);
        }
        curData.value = lodashExports.cloneDeep(dpiDS.value);
        await nextTick();
        handleInitChart();
      }
      if (navs.value[index].value === 4 && !isDisabled.value) {
        document.addEventListener("mouseup", handleResetDrag);
        document.addEventListener("mouseleave", handleResetDrag);
      } else {
        document.removeEventListener("mouseup", handleResetDrag);
        document.removeEventListener("mouseleave", handleResetDrag);
      }
    }
    function handleChange(val, type) {
      if (propSetters[type]) {
        propSetters[type](val);
      }
    }
    function handleAngleStep(type, step) {
      let val = 0;
      if (type) {
        val = Math.min(sensorRotationAngle.value + step, angleMax);
      } else {
        val = Math.max(sensorRotationAngle.value - step, -angleMax);
      }
      withLoading(async () => {
        await serve.value?.setSensorAngleTune?.(val);
      });
    }
    function handleResetAngle() {
      withLoading(async () => {
        await serve.value?.setSensorAngleTune?.(0);
      });
    }
    function drawArc() {
      if (!progressCanvas.value) {
        return false;
      }
      const ctx = progressCanvas.value.getContext("2d");
      const cx = 83, cy = 83, r = 70, lineWidth = 26;
      ctx.clearRect(0, 0, 166, 166);
      const mappedDeg = deviceInfo.value?.mouseCfg?.angleTuneType ? sensorRotationAngle.value / 90 * 140 : sensorRotationAngle.value / 30 * 146;
      const startAngle = -90 * Math.PI / 180;
      let endAngle = (-90 + mappedDeg) * Math.PI / 180;
      ctx.beginPath();
      ctx.arc(cx, cy, r, startAngle, endAngle, mappedDeg < 0 ? true : false);
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = "rgba(192, 223, 22, 0.25)";
      ctx.lineCap = "butt";
      ctx.stroke();
      ctx.closePath();
      const x1 = cx + (r + lineWidth / 2) * Math.cos(endAngle);
      const y1 = cy + (r + lineWidth / 2) * Math.sin(endAngle);
      const x2 = x1 - Math.cos(endAngle) * lineWidth;
      const y2 = y1 - Math.sin(endAngle) * lineWidth;
      const x3 = cx + (r - lineWidth / 2) * Math.cos(endAngle);
      const y3 = cy + (r - lineWidth / 2) * Math.sin(endAngle);
      const x4 = x3 + Math.cos(endAngle) * lineWidth;
      const y4 = y3 + Math.sin(endAngle) * lineWidth;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      const gradTick = ctx.createLinearGradient(x3, y3, x4, y4);
      gradTick.addColorStop(0.031, "#F6FFC8");
      gradTick.addColorStop(1, "#C0DF16");
      ctx.lineWidth = 2;
      ctx.strokeStyle = gradTick;
      ctx.lineCap = "butt";
      ctx.stroke();
      ctx.closePath();
    }
    function handleChoose(type, val) {
      withLoading(async () => {
        const arr = [...ledLight.value];
        arr[type] = val;
        ledLight.value = arr;
        await serve.value?.SetDongleIndicatorLed?.(ledLight.value[0], ledLight.value[1], ledLight.value[2]);
      });
    }
    function handleColorsGroup(val) {
      customColor.value = val;
    }
    async function handleSelectMode(data) {
      isDisabled.value;
      if (modeVal.value === data.mode) {
        return false;
      }
      const params = {
        mode: data.mode,
        type: 1,
        list: lodashExports.cloneDeep(data.list)
      };
      await withLoading(async () => {
        const result = await serve.value?.setMsDpiDynSen?.(params);
        if (result) {
          await nextTick();
          curData.value = lodashExports.cloneDeep(dpiDS.value);
          handleInitChart();
        } else {
          msg(t("mouse.optFail"), "error");
        }
      });
    }
    async function handleInitChart() {
      if (!lineChart.value) {
        return false;
      }
      if (myChart) {
        myChart.dispose();
      }
      await nextTick();
      myChart = init(lineChart.value, null, { renderer: "svg" });
      const option = {
        tooltip: {
          show: true,
          trigger: "item",
          triggerOn: isDisabled.value ? "mousemove" : "none",
          displayTransition: false,
          position: function(point, params, dom, rect, size) {
            if (!params || params.componentType === "graphic") {
              return point;
            }
            const xValue = params.value[0], yValue = params.value[1];
            const position = myChart.convertToPixel({ seriesIndex: 0 }, [xValue, yValue]);
            const xCoord = size.contentSize[0] + position[0] + 20 >= size.viewSize[0] ? position[0] - size.contentSize[0] - 20 : position[0] + 20;
            const yCoord = size.contentSize[1] + position[1] + 50 >= size.viewSize[1] ? position[1] - size.contentSize[1] - 10 : position[1] + 10;
            return [xCoord, yCoord];
          },
          formatter: (params) => {
            if (Number(params.value[1].toFixed(1)) > lineY.value[lineY.value.length - 1] || Number(params.value[1].toFixed(1)) < lineY.value[0]) {
              return "";
            }
            return `<p class='echartsTooltip'>X: ${Number(params.value[0].toFixed(1))} <i></i> Y: ${Number(params.value[1].toFixed(1))}</p>`;
          },
          showDelay: 0,
          hideDelay: 0,
          transitionDuration: 0,
          padding: 0,
          backgroundColor: "transparent",
          borderWidth: 0,
          extraCssText: "box-shadow: none;",
          axisPointer: {
            type: "none"
          }
        },
        grid: {
          left: 24,
          right: 12,
          top: 7,
          bottom: 24
        },
        xAxis: {
          type: "value",
          name: ["ldMs"].includes(deviceInfo.value?.serveProvider) ? t("mouse.inputSpeed") : t("mouse.inputSpeed1"),
          nameLocation: "middle",
          nameGap: 30,
          nameTextStyle: {
            fontSize: 13,
            lineHeight: 14,
            fontFamily: "HarmonyOS_Sans_SC_Regular",
            color: "rgba(255, 255, 255, 0.6)"
          },
          min: lineX.value[0],
          max: lineX.value[lineX.value.length - 1],
          boundaryGap: false,
          axisLine: {
            show: true,
            onZero: false,
            lineStyle: {
              color: "rgba(255, 255, 255, 0.1)"
            }
          },
          axisTick: {
            show: true,
            lineStyle: {
              width: 0
            },
            customValues: lineX.value
          },
          axisLabel: {
            show: true,
            margin: 10,
            color: "rgba(255, 255, 255, 0.7)",
            fontSize: 12,
            lineHeight: 14,
            hideOverlap: false,
            fontFamily: "HarmonyOS_Sans_SC_Regular",
            customValues: lineX.value
          },
          splitLine: {
            show: true,
            showMinLine: false,
            lineStyle: {
              type: "dashed",
              color: "rgba(255, 255, 255, 0.1)"
            }
          }
        },
        yAxis: {
          type: "value",
          name: t("mouse.outputMultiplier"),
          nameLocation: "middle",
          nameGap: 30,
          nameTextStyle: {
            fontSize: 13,
            lineHeight: 14,
            fontFamily: "HarmonyOS_Sans_SC_Regular",
            color: "rgba(255, 255, 255, 0.6)"
          },
          min: lineY.value[0],
          max: lineY.value[lineY.value.length - 1],
          // interval: 3,
          position: "left",
          axisLine: {
            show: true,
            onZero: false,
            lineStyle: {
              color: "rgba(255, 255, 255, 0.1)"
            }
          },
          axisTick: {
            show: true,
            lineStyle: {
              width: 0
            },
            customValues: lineY.value
          },
          axisLabel: {
            inside: true,
            margin: -12,
            color: "rgba(255, 255, 255, 0.7)",
            fontSize: 12,
            lineHeight: 14,
            align: "right",
            fontFamily: "HarmonyOS_Sans_SC_Regular",
            customValues: lineY.value
          },
          splitLine: {
            show: true,
            showMinLine: false,
            lineStyle: {
              type: "solid",
              color: "rgba(255, 255, 255, 0.1)"
            }
          }
        },
        series: [
          {
            type: "line",
            name: "DS1",
            data: curData.value,
            smooth: true,
            symbol: "circle",
            symbolSize: 12,
            lineStyle: {
              width: 2,
              color: "#FFF"
            },
            itemStyle: {
              color: "#FFF",
              borderWidth: 2,
              borderColor: "rgba(255, 255, 255, 0.2)",
              shadowBlur: 4,
              shadowColor: "rgba(15, 15, 15, 0.25)"
            },
            emphasis: {
              disabled: true,
              scale: false
            },
            silent: false,
            clip: true
          }
        ]
      };
      myChart.setOption(option);
      if (isDisabled.value) {
        graphicElements = [];
        myChart.setOption({
          graphic: graphicElements
        });
      } else {
        handleInitGraphic();
        myChart.setOption({
          graphic: graphicElements
        });
      }
    }
    function handleInitGraphic() {
      graphicElements = [];
      if (!myChart || !lineChart.value) {
        return false;
      }
      let chartRect = lineChart.value.getBoundingClientRect();
      if (!curData.value) {
        return false;
      }
      curData.value.forEach((item, index) => {
        const sliderConfig = {
          type: "circle",
          id: `circle-${index}`,
          shape: {
            r: 6
          },
          style: {
            fill: "#FFF",
            stroke: "rgba(255, 255, 255, 0.2)",
            lineWidth: 2,
            shadowBlur: 4,
            shadowColor: "rgba(15, 15, 15, 0.25)"
          },
          // 用 transform 的方式对圆点进行定位。position: [x, y] 表示将圆点平移到 [x, y] 位置
          // 这里使用了 convertToPixel 这个 API 来得到每个圆点的位置
          position: myChart.convertToPixel({ seriesIndex: 0 }, [item[0], item[1]]),
          silent: false,
          preventDefault: true,
          stopPropagation: false,
          invisible: true,
          // 这个属性让圆点不可见（但是不影响他响应鼠标事件）
          // draggable: 'vertical', // 这个属性让圆点可以被拖拽(仅允许垂直拖拽)
          draggable: true,
          cursor: "grab",
          z: 100,
          ondragstart: function() {
            if (isDisabled.value || isDragging) {
              return false;
            }
            isDragging = true;
            dragIndex = index;
            handleRefreshView(index);
          },
          ondrag: function(e) {
            const nativeEvent = e.event || e.domEvent || e;
            if (isDisabled.value || !isDragging || !nativeEvent || dragIndex === -1 || !curData.value?.[dragIndex] || dragIndex > graphicElements.length - 1) {
              return false;
            }
            const dragX = nativeEvent.clientX - chartRect.left, dragY = nativeEvent.clientY - chartRect.top;
            const converted = myChart.convertFromPixel({ seriesIndex: 0 }, [dragX, dragY]) ?? [];
            const prevX = dragIndex > 0 ? curData.value[dragIndex - 1][0] + 2 : lineX.value[0], nextX = dragIndex < curData.value.length - 1 ? curData.value[dragIndex + 1][0] - 2 : lineX.value[lineX.value.length - 1];
            const xValue = Math.max(prevX, Math.min(nextX, Math.round(converted[0] ?? curData.value[dragIndex][0]) ?? lineX.value[0]));
            let yValue = Math.max(lineY.value[0], Math.min(lineY.value[lineY.value.length - 1], converted[1]?.toFixed(1) ?? curData.value[dragIndex][1] ?? lineY.value[0]));
            curData.value[dragIndex] = [xValue, yValue];
            handleRefreshView(dragIndex);
            setTimeout(() => {
              myChart.dispatchAction({
                type: "showTip",
                seriesIndex: 0,
                dataIndex: dragIndex >= 0 ? dragIndex : index
              });
            }, 0);
          },
          ondragend: function() {
            if (!isMove) {
              myChart.dispatchAction({ type: "hideTip" });
            }
            if (!isDisabled.value && isDragging) {
              handleRefreshView(dragIndex);
            }
          },
          onmousemove: function() {
            setTimeout(() => {
              isMove = true;
              myChart.dispatchAction({
                type: "showTip",
                seriesIndex: 0,
                dataIndex: dragIndex >= 0 ? dragIndex : index
              });
            }, 0);
          },
          onmouseout: function() {
            isMove = false;
            if (isDisabled.value || !isDragging || dragIndex === -1) {
              myChart.dispatchAction({ type: "hideTip" });
            }
          }
        };
        graphicElements.push(sliderConfig);
      });
    }
    function handleRefreshView(index = -1) {
      if (index !== -1) {
        const targetPos = myChart.convertToPixel({ seriesIndex: 0 }, [curData.value[index][0], curData.value[index][1]]);
        graphicElements[index].position = targetPos;
      }
      myChart?.setOption({
        series: [{ data: curData.value }],
        graphic: !isDisabled.value ? graphicElements : []
      });
    }
    function handleResetDrag() {
      if (isDragging) {
        isDragging = false;
        dragIndex = -1;
        const params = {
          mode: modeVal.value,
          type: 2,
          list: lodashExports.cloneDeep(curData.value)
        };
        withLoading(async () => {
          const result = await serve.value?.setMsDpiDynSen?.(params);
          if (!result) {
            msg(t("mouse.optFail"), "error");
          }
        });
      }
    }
    const debouncedEvent = lodashExports.debounce(handleColorSelect, 200);
    function handleColorSelect() {
      withLoading(async () => {
        await serve.value?.setDeviceDongleRGBBar?.(
          receiverMode.value,
          receiverSpeedOption[receiverSpeed.value].value,
          receiverBrightOption[receiverBright.value].value,
          customColor.value
        );
      });
    }
    onMounted(async () => {
      if (navs.value?.[navIndex.value]?.value === 1) {
        drawArc();
      } else if (navs.value?.[navIndex.value]?.value === 4) {
        resizeObserver = new ResizeObserver(() => {
          myChart?.resize();
        });
        resizeObserver.observe(chartResizeRef.value);
        curData.value = lodashExports.cloneDeep(dpiDS.value);
        await nextTick();
        if (curData.value.length > 0) handleInitChart();
      }
    });
    onUnmounted(() => {
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      debouncedEvent?.cancel?.();
      document.removeEventListener("mouseup", handleResetDrag);
      document.removeEventListener("mouseleave", handleResetDrag);
      if (myChart) {
        myChart.dispose();
        myChart = null;
      }
    });
    return (_ctx, _cache) => {
      const _component_el_switch = ElSwitch;
      const _component_el_slider = ElSlider;
      const _component_el_tooltip = ElTooltip;
      return openBlock(), createElementBlock("div", {
        ref_key: "containerRef",
        ref: containerRef,
        class: "setContainer flex column oh"
      }, [
        createBaseVNode("div", _hoisted_1, [
          navs.value?.[unref(navIndex)]?.value === 2 ? (openBlock(), createElementBlock("img", _hoisted_2)) : navs.value?.[unref(navIndex)]?.value === 3 ? (openBlock(), createElementBlock("img", {
            key: 1,
            class: "cover",
            src: unref(KeyboardAssets)["receiver-8KBLACK"]
          }, null, 8, _hoisted_3)) : (openBlock(), createElementBlock("img", {
            key: 2,
            class: "cover",
            src: unref(KeyboardAssets)[unref(deviceBasicData).cover]
          }, null, 8, _hoisted_4))
        ]),
        createBaseVNode("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(navs.value, (item, index) => {
                return openBlock(), createElementBlock("div", {
                  class: normalizeClass(["nitem", { "act": unref(navIndex) === index }]),
                  onClick: ($event) => handleNav(index)
                }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_8);
              }), 256))
            ]),
            navs.value?.[unref(navIndex)]?.value === 0 ? (openBlock(), createBlock(_component_el_switch, {
              key: 0,
              class: "switchs",
              modelValue: isDpi.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isDpi.value = $event),
              style: { "--el-switch-on-color": "#fff", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
              onChange: _cache[1] || (_cache[1] = ($event) => handleChange($event, "isDpi"))
            }, null, 8, ["modelValue"])) : createCommentVNode("", true),
            navs.value?.[unref(navIndex)]?.value === 3 ? (openBlock(), createBlock(_component_el_switch, {
              key: 1,
              class: "switchs",
              modelValue: isReceiver.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isReceiver.value = $event),
              style: { "--el-switch-on-color": "#fff", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
              onChange: _cache[3] || (_cache[3] = ($event) => handleChange($event, "isReceiver"))
            }, null, 8, ["modelValue"])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_9, [
            navs.value?.[unref(navIndex)]?.value === 0 ? (openBlock(), createElementBlock("div", _hoisted_10, [
              createBaseVNode("div", _hoisted_11, [
                createBaseVNode("p", _hoisted_12, toDisplayString(_ctx.$t("mouse.lightingMode")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["bottoms flex-1 oh", { "disabled": !isDpi.value }])
                }, [
                  createBaseVNode("div", _hoisted_13, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(dpiLightMode, (item, index) => {
                      return createBaseVNode("div", {
                        key: index,
                        class: normalizeClass(["citem flex center align-center oh", { "act": item.value === dpiMode.value }]),
                        onClick: ($event) => handleChange(item.value, "dpiMode")
                      }, toDisplayString(_ctx.$t(item?.name ?? "")), 11, _hoisted_14);
                    }), 64))
                  ])
                ], 2)
              ]),
              _cache[21] || (_cache[21] = createBaseVNode("div", { class: "divider" }, null, -1)),
              createBaseVNode("div", _hoisted_15, [
                createBaseVNode("p", _hoisted_16, toDisplayString(_ctx.$t("mouse.lightingSettings")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["bottoms p8 flex-1 oh", { "disabled": !isDpi.value }])
                }, [
                  createBaseVNode("div", _hoisted_17, [
                    createBaseVNode("div", _hoisted_18, [
                      createBaseVNode("p", _hoisted_19, toDisplayString(_ctx.$t("mouse.speed")), 1),
                      createBaseVNode("div", _hoisted_20, [
                        createVNode(_component_el_slider, {
                          class: "sliders flex-1",
                          modelValue: dpiSpeed.value,
                          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => dpiSpeed.value = $event),
                          min: 0,
                          step: 1,
                          max: speedlen,
                          marks: speedMark,
                          "show-stops": true,
                          "show-tooltip": false,
                          onChange: _cache[5] || (_cache[5] = ($event) => handleChange($event, "dpiSpeed"))
                        }, null, 8, ["modelValue"]),
                        createBaseVNode("p", _hoisted_21, toDisplayString(_ctx.$t(dpiSpeedOption[dpiSpeed.value]?.option ?? "")), 1)
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_22, [
                      createBaseVNode("p", _hoisted_23, toDisplayString(_ctx.$t("mouse.brightness")), 1),
                      createBaseVNode("div", _hoisted_24, [
                        createVNode(_component_el_slider, {
                          class: "sliders flex-1",
                          modelValue: dpiBright.value,
                          "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => dpiBright.value = $event),
                          min: 0,
                          step: 1,
                          max: luminanceLen,
                          marks: luminanceMark,
                          "show-stops": true,
                          "show-tooltip": false,
                          onChange: _cache[7] || (_cache[7] = ($event) => handleChange($event, "dpiBright"))
                        }, null, 8, ["modelValue"]),
                        createBaseVNode("p", _hoisted_25, toDisplayString(_ctx.$t(dpiBrightOption[dpiBright.value]?.option ?? "")), 1)
                      ])
                    ])
                  ])
                ], 2)
              ])
            ])) : createCommentVNode("", true),
            navs.value?.[unref(navIndex)]?.value === 1 ? (openBlock(), createElementBlock("div", _hoisted_26, [
              createBaseVNode("div", _hoisted_27, [
                createBaseVNode("div", _hoisted_28, [
                  createBaseVNode("div", _hoisted_29, [
                    createBaseVNode("div", _hoisted_30, toDisplayString(_ctx.$t("mouse.sensorRotation")), 1),
                    createVNode(_component_el_tooltip, {
                      class: "name",
                      "popper-class": "sliderTooltipFrame",
                      content: _ctx.$t("mouse.sensorRotationTip"),
                      placement: "bottom-start",
                      offset: 15,
                      "show-arrow": false,
                      "show-after": 300,
                      enterable: false,
                      "hide-after": 0
                    }, {
                      default: withCtx(() => [..._cache[22] || (_cache[22] = [
                        createBaseVNode("img", {
                          class: "icons",
                          src: _imports_1
                        }, null, -1)
                      ])]),
                      _: 1
                    }, 8, ["content"])
                  ]),
                  unref(deviceInfo)?.mouseCfg?.angleTuneState !== -1 ? (openBlock(), createBlock(_component_el_switch, {
                    key: 0,
                    class: "switchs",
                    modelValue: isSensorRotation.value,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => isSensorRotation.value = $event),
                    style: { "--el-switch-on-color": "#fff", "--el-switch-off-color": "rgba(255, 255, 255, 0.2)" },
                    onChange: _cache[9] || (_cache[9] = ($event) => handleChange($event, "isSensorRotation"))
                  }, null, 8, ["modelValue"])) : createCommentVNode("", true)
                ]),
                createBaseVNode("div", {
                  class: normalizeClass(["sensorRotation flex align-center space-between", { "disabled": !isSensorRotation.value }])
                }, [
                  createBaseVNode("div", _hoisted_31, [
                    createBaseVNode("a", {
                      class: normalizeClass(["btn fontBold", { "disabled": sensorRotationAngle.value <= -unref(angleMax) }]),
                      onClick: _cache[10] || (_cache[10] = ($event) => sensorRotationAngle.value > -unref(angleMax) ? handleAngleStep(0, 1) : "")
                    }, "-1°", 2),
                    createBaseVNode("a", {
                      class: normalizeClass(["btn fontBold", { "disabled": sensorRotationAngle.value <= -unref(angleMax) }]),
                      onClick: _cache[11] || (_cache[11] = ($event) => sensorRotationAngle.value > -unref(angleMax) ? handleAngleStep(0, 5) : "")
                    }, "-5°", 2),
                    createBaseVNode("a", {
                      class: normalizeClass(["btn fontBold", { "disabled": sensorRotationAngle.value <= -unref(angleMax) }]),
                      onClick: _cache[12] || (_cache[12] = ($event) => sensorRotationAngle.value > -unref(angleMax) ? handleAngleStep(0, 10) : "")
                    }, "-10°", 2)
                  ]),
                  createBaseVNode("div", {
                    class: normalizeClass(["centerBox", { "a90": unref(deviceInfo)?.mouseCfg?.angleTuneType }])
                  }, [
                    unref(deviceInfo)?.mouseCfg?.angleTuneType ? (openBlock(), createElementBlock("img", _hoisted_32)) : (openBlock(), createElementBlock("img", _hoisted_33)),
                    createBaseVNode("canvas", {
                      ref_key: "progressCanvas",
                      ref: progressCanvas,
                      class: "progress",
                      width: "166",
                      height: "166"
                    }, null, 512),
                    createBaseVNode("div", _hoisted_34, toDisplayString(sensorRotationAngle.value ?? 0) + "°", 1)
                  ], 2),
                  createBaseVNode("div", _hoisted_35, [
                    createBaseVNode("a", {
                      class: normalizeClass(["btn fontBold", { "disabled": sensorRotationAngle.value >= unref(angleMax) }]),
                      onClick: _cache[13] || (_cache[13] = ($event) => sensorRotationAngle.value < unref(angleMax) ? handleAngleStep(1, 1) : "")
                    }, "+1°", 2),
                    createBaseVNode("a", {
                      class: normalizeClass(["btn fontBold", { "disabled": sensorRotationAngle.value >= unref(angleMax) }]),
                      onClick: _cache[14] || (_cache[14] = ($event) => sensorRotationAngle.value < unref(angleMax) ? handleAngleStep(1, 5) : "")
                    }, "+5°", 2),
                    createBaseVNode("a", {
                      class: normalizeClass(["btn fontBold", { "disabled": sensorRotationAngle.value >= unref(angleMax) }]),
                      onClick: _cache[15] || (_cache[15] = ($event) => sensorRotationAngle.value < unref(angleMax) ? handleAngleStep(1, 10) : "")
                    }, "+10°", 2)
                  ])
                ], 2),
                createBaseVNode("div", {
                  class: normalizeClass(["btns", { "disabled": !isSensorRotation.value }]),
                  onClick: handleResetAngle
                }, toDisplayString(_ctx.$t("mouse.sensorReset")), 3)
              ]),
              _cache[23] || (_cache[23] = createBaseVNode("div", { class: "divider" }, null, -1)),
              createBaseVNode("div", _hoisted_36, [
                createBaseVNode("img", {
                  class: normalizeClass(["img", { "disabled": !isSensorRotation.value }]),
                  style: normalizeStyle({ "transform": `rotate(${sensorRotationAngle.value}deg)` }),
                  src: _imports_4
                }, null, 6)
              ])
            ])) : createCommentVNode("", true),
            navs.value?.[unref(navIndex)]?.value === 2 ? (openBlock(), createElementBlock("div", _hoisted_37, [
              createBaseVNode("div", _hoisted_38, [
                createBaseVNode("p", _hoisted_39, toDisplayString(_ctx.$t("mouse.indicatorLightMode")), 1),
                createBaseVNode("div", _hoisted_40, [
                  createBaseVNode("p", _hoisted_41, toDisplayString(_ctx.$t("mouse.indicatorLight")) + "A", 1),
                  createBaseVNode("div", _hoisted_42, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(indicatorLight, (item, index) => {
                      return createBaseVNode("a", {
                        key: index,
                        class: normalizeClass(["item flex-1 flex align-center center oh", { "act fontBold": item.value === ledLight.value[0] }]),
                        onClick: ($event) => handleChoose(0, item.value)
                      }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_43);
                    }), 64))
                  ])
                ]),
                createBaseVNode("div", _hoisted_44, [
                  createBaseVNode("p", _hoisted_45, toDisplayString(_ctx.$t("mouse.indicatorLight")) + "B", 1),
                  createBaseVNode("div", _hoisted_46, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(indicatorLight, (item, index) => {
                      return createBaseVNode("a", {
                        key: index,
                        class: normalizeClass(["item flex-1 flex align-center center oh", { "act fontBold": item.value === ledLight.value[1] }]),
                        onClick: ($event) => handleChoose(1, item.value)
                      }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_47);
                    }), 64))
                  ])
                ]),
                createBaseVNode("div", _hoisted_48, [
                  createBaseVNode("p", _hoisted_49, toDisplayString(_ctx.$t("mouse.indicatorLight")) + "C", 1),
                  createBaseVNode("div", _hoisted_50, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(indicatorLight, (item, index) => {
                      return createBaseVNode("a", {
                        key: index,
                        class: normalizeClass(["item flex-1 flex align-center center oh", { "act fontBold": item.value === ledLight.value[2] }]),
                        onClick: ($event) => handleChoose(2, item.value)
                      }, toDisplayString(_ctx.$t(item.name)), 11, _hoisted_51);
                    }), 64))
                  ])
                ])
              ]),
              _cache[24] || (_cache[24] = createBaseVNode("div", { class: "divider" }, null, -1)),
              createBaseVNode("div", _hoisted_52, [
                createBaseVNode("p", _hoisted_53, toDisplayString(_ctx.$t("mouse.indicatorLightPreview")), 1),
                createBaseVNode("div", _hoisted_54, [
                  createBaseVNode("p", _hoisted_55, toDisplayString(_ctx.$t("mouse.indicatorLightVal2")), 1),
                  createBaseVNode("div", _hoisted_56, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(connectionQuality, (item, index) => {
                      return createBaseVNode("div", {
                        key: index,
                        class: "item flex align-center center oh"
                      }, [
                        createBaseVNode("span", {
                          class: "c1",
                          style: normalizeStyle({ "background": item.color })
                        }, null, 4),
                        createTextVNode(toDisplayString(_ctx.$t(item.name)), 1)
                      ]);
                    }), 64))
                  ])
                ]),
                createBaseVNode("div", _hoisted_57, [
                  createBaseVNode("p", _hoisted_58, toDisplayString(_ctx.$t("mouse.indicatorLightVal3")), 1),
                  createBaseVNode("div", _hoisted_59, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(batteryLevel, (item, index) => {
                      return createBaseVNode("div", {
                        key: index,
                        class: "item flex align-center center oh"
                      }, [
                        createBaseVNode("span", {
                          class: "c1",
                          style: normalizeStyle({ "background": item.color })
                        }, null, 4),
                        createTextVNode(toDisplayString(_ctx.$t(item.name)), 1)
                      ]);
                    }), 64))
                  ])
                ]),
                createBaseVNode("div", _hoisted_60, [
                  createBaseVNode("p", _hoisted_61, toDisplayString(_ctx.$t("mouse.indicatorLightVal4")), 1),
                  createBaseVNode("div", _hoisted_62, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(pollingRate, (item, index) => {
                      return createBaseVNode("div", {
                        key: index,
                        class: "item flex oh"
                      }, [
                        createBaseVNode("span", {
                          class: "c1",
                          style: normalizeStyle({ "background": item.color })
                        }, null, 4),
                        createTextVNode(toDisplayString(_ctx.$t(item.name) + (item.isDefault ? _ctx.$t("mouse.default") : "")), 1)
                      ]);
                    }), 64))
                  ])
                ])
              ])
            ])) : createCommentVNode("", true),
            navs.value?.[unref(navIndex)]?.value === 3 ? (openBlock(), createElementBlock("div", _hoisted_63, [
              createBaseVNode("div", _hoisted_64, [
                createBaseVNode("p", _hoisted_65, toDisplayString(_ctx.$t("mouse.lightingMode")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["bottoms flex-1 oh", { "disabled": !isReceiver.value }])
                }, [
                  createBaseVNode("div", _hoisted_66, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(receiverLightMode, (item, index) => {
                      return createBaseVNode("div", {
                        key: index,
                        class: normalizeClass(["citem flex center align-center oh", { "act": item.value === receiverMode.value }]),
                        onClick: ($event) => handleChange(item.value, "receiverMode")
                      }, toDisplayString(_ctx.$t(item?.name ?? "")), 11, _hoisted_67);
                    }), 64))
                  ])
                ], 2)
              ]),
              _cache[25] || (_cache[25] = createBaseVNode("div", { class: "divider" }, null, -1)),
              createBaseVNode("div", _hoisted_68, [
                createBaseVNode("p", _hoisted_69, toDisplayString(_ctx.$t("mouse.lightingSettings")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["bottoms flex-1 oh", { "disabled": !isReceiver.value }])
                }, [
                  createBaseVNode("div", _hoisted_70, [
                    createBaseVNode("div", _hoisted_71, [
                      createBaseVNode("p", _hoisted_72, toDisplayString(_ctx.$t("mouse.speed")), 1),
                      createBaseVNode("div", _hoisted_73, [
                        createVNode(_component_el_slider, {
                          class: "sliders flex-1",
                          modelValue: receiverSpeed.value,
                          "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => receiverSpeed.value = $event),
                          min: 0,
                          step: 1,
                          max: speedlen,
                          marks: speedMark,
                          "show-stops": true,
                          "show-tooltip": false,
                          onChange: _cache[17] || (_cache[17] = ($event) => handleChange($event, "receiverSpeed"))
                        }, null, 8, ["modelValue"]),
                        createBaseVNode("p", _hoisted_74, toDisplayString(_ctx.$t(receiverSpeedOption[receiverSpeed.value]?.option ?? "")), 1)
                      ])
                    ]),
                    createBaseVNode("div", _hoisted_75, [
                      createBaseVNode("p", _hoisted_76, toDisplayString(_ctx.$t("mouse.brightness")), 1),
                      createBaseVNode("div", _hoisted_77, [
                        createVNode(_component_el_slider, {
                          class: "sliders flex-1",
                          modelValue: receiverBright.value,
                          "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => receiverBright.value = $event),
                          min: 0,
                          step: 1,
                          max: luminanceLen,
                          marks: luminanceMark,
                          "show-stops": true,
                          "show-tooltip": false,
                          onChange: _cache[19] || (_cache[19] = ($event) => handleChange($event, "receiverBright"))
                        }, null, 8, ["modelValue"]),
                        createBaseVNode("p", _hoisted_78, toDisplayString(_ctx.$t(receiverBrightOption[receiverBright.value]?.option ?? "")), 1)
                      ])
                    ])
                  ])
                ], 2)
              ]),
              _cache[26] || (_cache[26] = createBaseVNode("div", { class: "divider" }, null, -1)),
              createBaseVNode("div", _hoisted_79, [
                createBaseVNode("p", _hoisted_80, toDisplayString(_ctx.$t("mouse.lightingColor")), 1),
                createBaseVNode("div", {
                  class: normalizeClass(["bottoms flex-1 oh", { "disabled": !isReceiver.value }])
                }, [
                  createBaseVNode("div", _hoisted_81, [
                    createBaseVNode("div", _hoisted_82, [
                      createBaseVNode("div", _hoisted_83, [
                        createVNode(unref(ColorPicker), {
                          value: unref(customColor),
                          "onUpdate:value": _cache[20] || (_cache[20] = ($event) => isRef(customColor) ? customColor.value = $event : customColor = $event)
                        }, null, 8, ["value"])
                      ]),
                      createBaseVNode("div", _hoisted_84, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(colorGroups, (item, index) => {
                          return createBaseVNode("div", {
                            key: index,
                            class: "colorItem",
                            style: normalizeStyle({ backgroundColor: item }),
                            onClick: ($event) => handleColorsGroup(item)
                          }, null, 12, _hoisted_85);
                        }), 64))
                      ])
                    ])
                  ])
                ], 2)
              ])
            ])) : createCommentVNode("", true),
            navs.value?.[unref(navIndex)]?.value === 4 ? (openBlock(), createElementBlock("div", _hoisted_86, [
              createBaseVNode("div", _hoisted_87, [
                createBaseVNode("div", _hoisted_88, toDisplayString(_ctx.$t("mouse.selectMode")), 1),
                createBaseVNode("div", _hoisted_89, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(modelist.value, (item, index) => {
                    return openBlock(), createElementBlock("div", {
                      key: index,
                      class: normalizeClass(["items flex", { "act": item.mode === modeVal.value }]),
                      onClick: ($event) => handleSelectMode(item)
                    }, [
                      item.mode === modeVal.value ? (openBlock(), createElementBlock("img", _hoisted_91)) : (openBlock(), createElementBlock("img", _hoisted_92)),
                      createBaseVNode("p", _hoisted_93, toDisplayString(item[curLocalName.value] ?? ""), 1)
                    ], 10, _hoisted_90);
                  }), 128))
                ])
              ]),
              _cache[27] || (_cache[27] = createBaseVNode("div", { class: "divider" }, null, -1)),
              createBaseVNode("div", _hoisted_94, [
                createBaseVNode("div", _hoisted_95, toDisplayString(_ctx.$t("mouse.dynamicSensitivityEffect")), 1),
                createBaseVNode("div", {
                  ref_key: "chartResizeRef",
                  ref: chartResizeRef,
                  class: "echartBox flex-1 oh"
                }, [
                  createBaseVNode("div", {
                    ref_key: "lineChart",
                    ref: lineChart,
                    class: "chartBox wh"
                  }, null, 512)
                ], 512)
              ])
            ])) : createCommentVNode("", true)
          ])
        ])
      ], 512);
    };
  }
});

/* unplugin-vue-components disabled */

const AdvancedSettings = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-7c988020"]]);

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { t } = useI18n(), router = useRouter(), hidStore = useHIDStore(), indexInfoStore = useIndexInfoStore(), { deviceInfo } = storeToRefs(hidStore), { deviceBasicData, isTheme, isSetting, isSwitchCfg, showLoading, isRefresh, isMacroPlay, isShowUpgrade } = storeToRefs(indexInfoStore);
    const leftType = ref(1), showUpdateIcon = ref(false);
    watch(
      () => deviceBasicData.value,
      (newVal) => {
        if (!newVal) {
          router.push("/");
        }
      },
      { immediate: true }
    );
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
    const isLatest = (curVer, newVer) => {
      const localParts = curVer.split(".").map(Number);
      const remoteParts = newVer.split(".").map(Number);
      for (let i = 0; i < Math.max(localParts.length, remoteParts.length); i++) {
        const local = localParts[i] || 0;
        const remote = remoteParts[i] || 0;
        if (remote > local) {
          return false;
        } else if (remote < local) {
          return true;
        }
      }
      return true;
    };
    function keySetChange(obj) {
      if (obj?.leftType) leftType.value = obj.leftType;
    }
    async function handleHasUpdata() {
      let params = {
        pid: deviceInfo.value?.info?.pid,
        vid: deviceInfo.value?.info?.vid,
        mid: deviceInfo.value?.info?.mid,
        cid: deviceInfo.value?.info?.cid,
        product: deviceBasicData.value.title.replace(/\s/g, "")
      };
      try {
        let status = true, usbVersion = void 0, statusUsb = true;
        const res = await firmware(params);
        if (deviceInfo.value?.version?.dongle && res) {
          if (deviceInfo.value?.info?.type === 3 || deviceInfo.value?.info?.type === 5) {
            if (deviceInfo.value?.info?.pid === 64330 || deviceInfo.value?.info?.pid === 64331) {
              usbVersion = res["8kUFO"] ?? void 0;
            } else {
              usbVersion = res["8k"] ?? void 0;
            }
          } else if (deviceInfo.value?.info?.type === 1) {
            usbVersion = res["4k"] ?? void 0;
          } else {
            usbVersion = res["1k"] ?? void 0;
          }
        }
        if (deviceInfo.value?.version?.device && res?.version) {
          status = isLatest(deviceInfo.value?.version?.device, res?.version);
        }
        if (deviceInfo.value?.version?.dongle && usbVersion?.version) {
          statusUsb = isLatest(deviceInfo.value?.version?.dongle, usbVersion?.version);
        }
        if (deviceInfo.value?.version?.device && !status && res?.url || deviceInfo.value?.version?.dongle && !statusUsb && usbVersion?.url) {
          showUpdateIcon.value = true;
        } else {
          showUpdateIcon.value = false;
        }
      } catch (err) {
        showUpdateIcon.value = false;
      }
    }
    function handleSleep() {
      msg(t("sleepTip"));
    }
    onMounted(async () => {
      await handleHasUpdata();
      showLoading.value = false;
    });
    onUnmounted(() => {
      hidStore.disconnectDevice();
      deviceBasicData.value = void 0;
      isTheme.value = false;
      if (!isShowUpgrade.value) {
        isSetting.value = false;
        isSwitchCfg.value = false;
      }
      leftType.value = 1;
    });
    return (_ctx, _cache) => {
      const _component_Header = resolveComponent("Header");
      const _component_LeftFixed = resolveComponent("LeftFixed");
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["wrapper userSelect", { "prohibition": unref(isMacroPlay) }])
      }, [
        _cache[3] || (_cache[3] = createBaseVNode("img", {
          class: "bg1",
          src: _imports_0$2
        }, null, -1)),
        _cache[4] || (_cache[4] = createBaseVNode("img", {
          class: "bg2",
          src: _imports_1$2
        }, null, -1)),
        createVNode(_component_Header, { type: 1 }),
        !unref(isSetting) && !unref(isSwitchCfg) ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "container wh flex column center",
          onClick: _cache[2] || (_cache[2] = withModifiers(($event) => unref(deviceInfo)?.isSleep ? handleSleep() : "", ["stop"]))
        }, [
          createVNode(_component_LeftFixed, {
            leftType: leftType.value,
            "onUpdate:leftType": _cache[0] || (_cache[0] = ($event) => leftType.value = $event),
            showUpdateIcon: showUpdateIcon.value,
            "onUpdate:showUpdateIcon": _cache[1] || (_cache[1] = ($event) => showUpdateIcon.value = $event)
          }, null, 8, ["leftType", "showUpdateIcon"]),
          leftType.value == 1 ? (openBlock(), createBlock(KeyChange, {
            key: 0,
            style: normalizeStyle(unref(deviceInfo)?.isSleep ? "pointer-events: none;" : ""),
            onChange: keySetChange
          }, null, 8, ["style"])) : leftType.value == 2 ? (openBlock(), createBlock(DPISetting, {
            key: 1,
            style: normalizeStyle(unref(deviceInfo)?.isSleep ? "pointer-events: none;" : "")
          }, null, 8, ["style"])) : leftType.value == 3 ? (openBlock(), createBlock(MacroSetting, {
            key: 2,
            style: normalizeStyle(unref(deviceInfo)?.isSleep ? "pointer-events: none;" : "")
          }, null, 8, ["style"])) : leftType.value == 4 ? (openBlock(), createBlock(ParamsSetting, {
            key: 3,
            style: normalizeStyle(unref(deviceInfo)?.isSleep ? "pointer-events: none;" : "")
          }, null, 8, ["style"])) : leftType.value == 6 ? (openBlock(), createBlock(AdvancedSettings, {
            key: 4,
            style: normalizeStyle(unref(deviceInfo)?.isSleep ? "pointer-events: none;" : "")
          }, null, 8, ["style"])) : leftType.value == 5 ? (openBlock(), createBlock(OthersSetting, {
            key: 5,
            style: normalizeStyle(unref(deviceInfo)?.isSleep ? "pointer-events: none;" : "")
          }, null, 8, ["style"])) : createCommentVNode("", true)
        ])) : createCommentVNode("", true)
      ], 2);
    };
  }
});

/* unplugin-vue-components disabled */

const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f97e9cba"]]);

export { index as default };
