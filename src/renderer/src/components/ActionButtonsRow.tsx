import { DeleteNoteButton, NewNoteButton } from '@/components'
import { ComponentProps } from 'react'

export const ActionButtonsRow = ({ ...props }: ComponentProps<'div'>) => {
  return (
    <div
      className="pt-12 px-6 pb-6 flex justify-between items-center border-b border-white/5 action-buttons-fixed"
      {...props}
    >
      <div className="flex gap-3">
        <NewNoteButton />
        <DeleteNoteButton />
      </div>
      <div className="neo-subtitle">Notas</div>
    </div>
  )
}
