const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  updateLuminaria: (data) => ipcRenderer.send('update-luminaria', data),
  onLuminariaData: (callback) => ipcRenderer.on('luminaria-data', (_event, value) => callback(value)),
  closeApp: () => ipcRenderer.send('close-app'),
  minimizeApp: () => ipcRenderer.send('minimize-app'),
});
