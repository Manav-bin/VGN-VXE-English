"use strict";
const electron = require("electron");
const os = require("os");
const preload = require("@electron-toolkit/preload");
const api = {};
const apiList = {
  send: (channel, args) => electron.ipcRenderer.send(channel, args),
  sendSync: (channel, args) => electron.ipcRenderer.sendSync(channel, args),
  on: (channel, listener) => electron.ipcRenderer.on(channel, listener),
  once: (channel, listener) => electron.ipcRenderer.once(channel, listener),
  invoke: (channel, args) => electron.ipcRenderer.invoke(channel, args),
  removeAllListeners: (channel) => electron.ipcRenderer.removeAllListeners(channel),
  removeListener: (channel, args) => electron.ipcRenderer.removeListener(channel, args)
};
const electronHID = {
  // 暴露WebHID方法
  requestDevice: (filters) => navigator.hid.requestDevice(filters),
  getDevices: () => navigator.hid.getDevices(),
  // 暴露主进程发送的设备事件
  onDeviceAdded: (callback) => electron.ipcRenderer.on("hid-device-added", (event, device) => callback(device)),
  onDeviceRemoved: (callback) => electron.ipcRenderer.on("hid-device-removed", (event, device) => callback(device))
};
const systemInfo = {
  platform: os.platform(),
  release: os.release(),
  arch: os.arch()
};
const crash = {
  start: () => {
    process.crash();
  }
};
if (process.contextIsolated) {
  try {
    electron.contextBridge.exposeInMainWorld("electron", preload.electronAPI);
    electron.contextBridge.exposeInMainWorld("api", api);
    electron.contextBridge.exposeInMainWorld("ipcRenderer", apiList);
    electron.contextBridge.exposeInMainWorld("systemInfo", systemInfo);
    electron.contextBridge.exposeInMainWorld("shell", electron.shell);
    electron.contextBridge.exposeInMainWorld("crash", crash);
    electron.contextBridge.exposeInMainWorld("electronHID", electronHID);
  } catch (error) {
    console.error(error);
  }
} else {
  window.electron = preload.electronAPI;
  window.api = api;
  window.ipcRenderer = apiList;
  window.systemInfo = systemInfo;
  window.shell = electron.shell;
  window.crash = crash;
  window.electronHID = electronHID;
}
