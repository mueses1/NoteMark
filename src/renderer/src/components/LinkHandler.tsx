import { useEffect } from 'react'

export const LinkHandler = () => {
  useEffect(() => {
    const handleLinkClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement

      // Verificar si el elemento clickeado es un enlace
      if (target.tagName === 'A' || target.closest('a')) {
        const link =
          target.tagName === 'A'
            ? (target as HTMLAnchorElement)
            : (target.closest('a') as HTMLAnchorElement)

        if (link && link.href) {
          // Prevenir el comportamiento por defecto
          event.preventDefault()

          // Verificar si es un enlace externo (http/https)
          if (link.href.startsWith('http://') || link.href.startsWith('https://')) {
            console.log('Opening external link:', link.href)

            // Abrir en navegador externo
            if (window.electronAPI) {
              window.electronAPI.openExternal(link.href)
            } else {
              // Fallback para desarrollo
              window.open(link.href, '_blank')
            }
          }
        }
      }
    }

    // Agregar el listener al documento
    document.addEventListener('click', handleLinkClick, true)

    // Cleanup
    return () => {
      document.removeEventListener('click', handleLinkClick, true)
    }
  }, [])

  return null // Este componente no renderiza nada
}
