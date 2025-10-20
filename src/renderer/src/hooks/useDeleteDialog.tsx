import { useState } from 'react'

export const useDeleteDialog = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState<string | null>(null)

  const openDialog = (noteTitle: string) => {
    setNoteToDelete(noteTitle)
    setIsOpen(true)
  }

  const closeDialog = () => {
    setIsOpen(false)
    setNoteToDelete(null)
  }

  const confirmDelete = () => {
    closeDialog()
    return noteToDelete
  }

  return {
    isOpen,
    noteToDelete,
    openDialog,
    closeDialog,
    confirmDelete
  }
}
