import React from 'react'
import { LuMinus, LuSquare, LuX } from 'react-icons/lu'

export const DraggableTopBar = () => {
  // Debug: verificar APIs disponibles cuando el componente se monta
  React.useEffect(() => {
    console.log('DraggableTopBar mounted')
    console.log('window.electronAPI:', window.electronAPI)
    console.log('window.context:', window.context)
    console.log(
      'Available window properties:',
      Object.keys(window).filter((key) => key.includes('electron') || key.includes('context'))
    )
  }, [])
  const handleMinimize = () => {
    console.log('Minimize clicked', window.electronAPI)
    console.log('Available APIs:', Object.keys(window))

    // Fallback usando ipcRenderer directamente si está disponible
    if (window.electronAPI) {
      window.electronAPI.minimize()
    } else if ((window as any).require) {
      try {
        const { ipcRenderer } = (window as any).require('electron')
        ipcRenderer.invoke('window-minimize')
      } catch (e) {
        console.error('Direct ipcRenderer failed:', e)
      }
    } else {
      console.error('electronAPI not available and no fallback')
    }
  }

  const handleMaximize = () => {
    console.log('Maximize clicked', window.electronAPI)

    if (window.electronAPI) {
      window.electronAPI.maximize()
    } else if ((window as any).require) {
      try {
        const { ipcRenderer } = (window as any).require('electron')
        ipcRenderer.invoke('window-maximize')
      } catch (e) {
        console.error('Direct ipcRenderer failed:', e)
      }
    } else {
      console.error('electronAPI not available and no fallback')
    }
  }

  const handleClose = () => {
    console.log('Close clicked', window.electronAPI)

    if (window.electronAPI) {
      window.electronAPI.close()
    } else if ((window as any).require) {
      try {
        const { ipcRenderer } = (window as any).require('electron')
        ipcRenderer.invoke('window-close')
      } catch (e) {
        console.error('Direct ipcRenderer failed:', e)
      }
    } else {
      console.error('electronAPI not available and no fallback')
    }
  }

  return (
    <header className="absolute top-0 left-0 right-0 h-8 glass-dark flex items-center justify-between px-4 z-50">
      {/* Left side - App title */}
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-2 text-xs font-semibold text-white/80 tracking-wider select-none">
          <span>NoteMark</span>
        </div>
      </div>

      {/* Center - Draggable area */}
      <div className="flex-grow h-full" style={{ WebkitAppRegion: 'drag' } as any} />

      {/* Right side - Windows style controls */}
      <div className="window-controls">
        <button
          onClick={handleMinimize}
          className="window-control-btn"
          style={{ WebkitAppRegion: 'no-drag' } as any}
          title="Minimizar"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <LuMinus />
        </button>

        <button
          onClick={handleMaximize}
          className="window-control-btn"
          style={{ WebkitAppRegion: 'no-drag' } as any}
          title="Maximizar"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <LuSquare />
        </button>

        <button
          onClick={handleClose}
          className="window-control-btn close"
          style={{ WebkitAppRegion: 'no-drag' } as any}
          title="Cerrar"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <LuX />
        </button>
      </div>
    </header>
  )
}
