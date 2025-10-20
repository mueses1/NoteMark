import {
  createNote,
  createWelcomeNote,
  deleteNote,
  deleteNoteWithoutDialog,
  getNotes,
  readNote,
  writeNote
} from '@/lib'
import { electronApp, is, optimizer } from '@electron-toolkit/utils'
import { CreateNote, DeleteNote, GetNotes, ReadNote, WriteNote } from '@shared/types'
import { BrowserWindow, app, ipcMain, shell } from 'electron'
import { join } from 'path'
import icon from '../../resources/icon.png?asset'

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    icon,
    center: true,
    title: 'NoteMark',
    frame: false,
    vibrancy: 'under-window',
    visualEffectState: 'active',
    titleBarStyle: 'hidden',
    trafficLightPosition: { x: 15, y: 10 },
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })

  // Debug: verificar cuando el preload se carga
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Main: Page finished loading')
  })

  mainWindow.webContents.on('preload-error', (preloadPath, error) => {
    console.error('Main: Preload error:', preloadPath, error)
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

// HMR para renderizador basado en la CLI de electron-vite.
// Carga la URL remota para desarrollo o el archivo HTML local para producción.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// Este método se llamará cuando Electron haya finalizado la inicialización y esté listo para crear ventanas del navegador.
// Algunas API solo se pueden usar después de que ocurra este evento.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

// Abre o cierra DevTools por defecto con F12 en desarrollo.
// Ignora CommandOrControl + R en producción.
// Consulta https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('getNotes', (_, ...args: Parameters<GetNotes>) => getNotes(...args))
  ipcMain.handle('readNote', (_, ...args: Parameters<ReadNote>) => readNote(...args))
  ipcMain.handle('writeNote', (_, ...args: Parameters<WriteNote>) => writeNote(...args))
  ipcMain.handle('createNote', (_, ...args: Parameters<CreateNote>) => createNote(...args))
  ipcMain.handle('deleteNote', (_, ...args: Parameters<DeleteNote>) => deleteNote(...args))
  ipcMain.handle('deleteNoteWithoutDialog', (_, filename: string) =>
    deleteNoteWithoutDialog(filename)
  )
  ipcMain.handle('createWelcomeNote', () => createWelcomeNote())

  // Window controls
  ipcMain.handle('window-minimize', () => {
    console.log('Minimize handler called')
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.minimize()
    }
  })

  ipcMain.handle('window-maximize', () => {
    console.log('Maximize handler called')
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMaximized()) {
        mainWindow.unmaximize()
      } else {
        mainWindow.maximize()
      }
    }
  })

  ipcMain.handle('window-close', () => {
    console.log('Close handler called')
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.close()
    }
  })

  ipcMain.handle('open-external', (_, url: string) => {
    console.log('Opening external URL:', url)
    shell.openExternal(url)
  })

  createWindow()

  app.on('activate', function () {
    //En macOS, es habitual recrear una ventana en la aplicación 
    //cuando se hace clic en el ícono del dock y no hay otras ventanas abiertas.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

//Salir cuando se cierran todas las ventanas, excepto en macOS.
// En ese caso, es habitual que las aplicaciones y su barra de menú permanezcan activas 
//hasta que el usuario las cierre explícitamente con Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
