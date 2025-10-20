import { EmptyState, NotePreview } from '@/components'
import { useNotesList } from '@/hooks/useNotesList'
import { isEmpty } from 'lodash'
import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export type NotePreviewListProps = ComponentProps<'ul'> & {
  onSelect?: () => void
}

export const NotePreviewList = ({ onSelect, className, ...props }: NotePreviewListProps) => {
  const { notes, selectedNoteIndex, handleNoteSelect } = useNotesList({ onSelect })

  if (!notes) return null

  if (isEmpty(notes)) {
    return <EmptyState className="flex-1" />
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="px-6 pb-4 pt-2 flex-shrink-0">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Recientes</h3>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 notes-list-container">
        <ul className={twMerge('space-y-2', className)} {...props}>
          {notes.map((note, index) => (
            <NotePreview
              key={note.title + note.lastEditTime}
              isActive={selectedNoteIndex === index}
              onClick={handleNoteSelect(index)}
              {...note}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}
