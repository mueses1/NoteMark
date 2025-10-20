import { ActionButton, ActionButtonProps } from '@/components/Button'
import { openDeleteDialogAtom, selectedNoteAtom } from '@/store'
import { useAtomValue, useSetAtom } from 'jotai'
import { FaRegTrashCan } from 'react-icons/fa6'

export const DeleteNoteButton = ({ ...props }: ActionButtonProps) => {
  const selectedNote = useAtomValue(selectedNoteAtom)
  const openDeleteDialog = useSetAtom(openDeleteDialogAtom)

  const handleDelete = () => {
    console.log('Delete button clicked')
    console.log('Selected note:', selectedNote)
    if (selectedNote) {
      console.log('Opening delete dialog for:', selectedNote.title)
      openDeleteDialog(selectedNote.title)
    } else {
      console.log('No note selected')
    }
  }

  return (
    <ActionButton onClick={handleDelete} {...props}>
      <FaRegTrashCan className="w-5 h-5 text-red-400 group-hover:text-red-300 transition-colors" />
    </ActionButton>
  )
}
