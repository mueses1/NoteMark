import {
  CreateNote,
  CreateWelcomeNote,
  DeleteNote,
  GetNotes,
  ReadNote,
  WriteNote
} from '@shared/types'
import { contextBridge, ipcRenderer } from 'electron'

console.log('Preload: contextIsolated =', process.contextIsolated)

if (!process.contextIsolated) {
  console.warn('contextIsolation is not enabled, but continuing anyway')
}

try {
  console.log('Preload script starting...')
  console.log('contextBridge available:', !!contextBridge)
  console.log('ipcRenderer available:', !!ipcRenderer)

  // Exponer context
  contextBridge.exposeInMainWorld('context', {
    locale: navigator.language,
    getNotes: (...args: Parameters<GetNotes>) => ipcRenderer.invoke('getNotes', ...args),
    readNote: (...args: Parameters<ReadNote>) => ipcRenderer.invoke('readNote', ...args),
    writeNote: (...args: Parameters<WriteNote>) => ipcRenderer.invoke('writeNote', ...args),
    createNote: (...args: Parameters<CreateNote>) => ipcRenderer.invoke('createNote', ...args),
    deleteNote: (...args: Parameters<DeleteNote>) => ipcRenderer.invoke('deleteNote', ...args),
    deleteNoteWithoutDialog: (filename: string) =>
      ipcRenderer.invoke('deleteNoteWithoutDialog', filename),
    createWelcomeNote: (...args: Parameters<CreateWelcomeNote>) =>
      ipcRenderer.invoke('createWelcomeNote', ...args)
  })

  console.log('Context bridge exposed successfully')

  // Exponer electronAPI
  const electronAPI = {
    minimize: () => {
      console.log('Preload: minimize called')
      return ipcRenderer.invoke('window-minimize')
    },
    maximize: () => {
      console.log('Preload: maximize called')
      return ipcRenderer.invoke('window-maximize')
    },
    close: () => {
      console.log('Preload: close called')
      return ipcRenderer.invoke('window-close')
    },
    openExternal: (url: string) => {
      console.log('Preload: opening external URL:', url)
      return ipcRenderer.invoke('open-external', url)
    }
  }

  contextBridge.exposeInMainWorld('electronAPI', electronAPI)

  console.log('ElectronAPI bridge exposed successfully')
  console.log('ElectronAPI methods:', Object.keys(electronAPI))
} catch (error) {
  console.error('Preload script error:', error)
  console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace available')
}
