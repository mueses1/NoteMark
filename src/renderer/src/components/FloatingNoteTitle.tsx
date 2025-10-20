import { selectedNoteAtom } from '@renderer/store'
import { useAtomValue } from 'jotai'
import { ComponentProps, useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'

interface FloatingNoteTitleProps extends ComponentProps<'div'> {
  scrollContainerRef?: React.RefObject<HTMLDivElement>
}

export const FloatingNoteTitle = ({
  className,
  scrollContainerRef,
  ...props
}: FloatingNoteTitleProps) => {
  const selectedNote = useAtomValue(selectedNoteAtom)
  const [isCompact, setIsCompact] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef?.current) {
        const scrollTop = scrollContainerRef.current.scrollTop
        const shouldBeCompact = scrollTop > 60
        setIsCompact(shouldBeCompact)
      }
    }

    const handleWindowScroll = () => {
      setIsCompact(window.scrollY > 60)
    }

    const scrollContainer = scrollContainerRef?.current

    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true })
      window.addEventListener('scroll', handleWindowScroll, { passive: true })

      return () => {
        scrollContainer.removeEventListener('scroll', handleScroll)
        window.removeEventListener('scroll', handleWindowScroll)
      }
    }

    window.addEventListener('scroll', handleWindowScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleWindowScroll)
  }, [scrollContainerRef])

  if (!selectedNote) return null

  return (
    <>
      {/* Título principal - diseño más discreto */}
      <div
        className={twMerge(
          'flex justify-center py-4 transition-all duration-500 ease-out',
          isCompact ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100 translate-y-0',
          className
        )}
        {...props}
      >
        <div className="text-center">
          <h1 className="text-lg font-medium text-gray-200 mb-2">{selectedNote.title}</h1>
          <div className="h-px w-16 mx-auto bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-60"></div>
        </div>
      </div>

      {/* Título compacto flotante - diseño minimalista */}
      <div
        className={twMerge(
          'fixed top-6 right-6 z-50 transition-all duration-500 ease-out',
          isCompact
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
        )}
      >
        <div className="backdrop-blur-xl bg-gray-900/70 border border-gray-700/50 rounded-xl px-4 py-2 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 opacity-80"></div>
            <span className="text-sm font-medium text-gray-300 truncate max-w-48">
              {selectedNote.title}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
