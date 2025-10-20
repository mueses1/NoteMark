import { NoteContent, NoteInfo } from '@shared/models'
import { atom } from 'jotai'
import { unwrap } from 'jotai/utils'

const loadNotes = async () => {
  try {
    if (!window.context) {
      console.warn('Window context not available yet')
      return []
    }

    const notes = await window.context.getNotes()
    console.log(
      'Notes loaded:',
      notes.length,
      notes.map((n) => n.title)
    )

    // sort them by most recently edited
    return notes.sort((a, b) => b.lastEditTime - a.lastEditTime)
  } catch (error) {
    console.error('Error loading notes:', error)
    return []
  }
}

const notesAtomAsync = atom<NoteInfo[] | Promise<NoteInfo[]>>(loadNotes())

export const notesAtom = unwrap(notesAtomAsync, (prev) => prev ?? [])

export const selectedNoteIndexAtom = atom<number | null>(null)

const selectedNoteAtomAsync = atom(async (get) => {
  const notes = get(notesAtom)
  const selectedNoteIndex = get(selectedNoteIndexAtom)

  if (selectedNoteIndex == null || !notes) return null

  const selectedNote = notes[selectedNoteIndex]

  const noteContent = await window.context.readNote(selectedNote.title)

  return {
    ...selectedNote,
    content: noteContent
  }
})

export const selectedNoteAtom = unwrap(
  selectedNoteAtomAsync,
  (prev) =>
    prev ?? {
      title: '',
      content: '',
      lastEditTime: Date.now()
    }
)

export const saveNoteAtom = atom(null, async (get, set, newContent: NoteContent) => {
  const notes = get(notesAtom)
  const selectedNote = get(selectedNoteAtom)

  if (!selectedNote || !notes) return

  // save on disk
  await window.context.writeNote(selectedNote.title, newContent)

  // update the saved note's last edit time
  set(
    notesAtom,
    notes.map((note) => {
      // this is the note that we want to update
      if (note.title === selectedNote.title) {
        return {
          ...note,
          lastEditTime: Date.now()
        }
      }

      return note
    })
  )
})

export const createEmptyNoteAtom = atom(null, async (get, set) => {
  const notes = get(notesAtom)

  if (!notes) return

  const title = await window.context.createNote()

  if (!title) return

  const newNote: NoteInfo = {
    title,
    lastEditTime: Date.now()
  }

  set(notesAtom, [newNote, ...notes.filter((note) => note.title !== newNote.title)])

  set(selectedNoteIndexAtom, 0)
})

// Atom for managing delete dialog state
export const deleteDialogAtom = atom({
  isOpen: false,
  noteToDelete: null as string | null
})

// Action to open delete dialog
export const openDeleteDialogAtom = atom(null, (_, set, noteTitle: string) => {
  console.log('Opening delete dialog for:', noteTitle)
  set(deleteDialogAtom, {
    isOpen: true,
    noteToDelete: noteTitle
  })
})

// Action to close delete dialog
export const closeDeleteDialogAtom = atom(null, (_, set) => {
  set(deleteDialogAtom, {
    isOpen: false,
    noteToDelete: null
  })
})

// Action to confirm delete (without native dialog)
export const confirmDeleteNoteAtom = atom(null, async (get, set) => {
  const notes = get(notesAtom)
  const dialogState = get(deleteDialogAtom)

  console.log('Confirming delete for:', dialogState.noteToDelete)

  if (!dialogState.noteToDelete || !notes) {
    console.log('No note to delete or no notes available')
    return
  }

  console.log('Calling deleteNoteWithoutDialog...')
  const isDeleted = await window.context.deleteNoteWithoutDialog(dialogState.noteToDelete)

  console.log('Delete result:', isDeleted)

  if (!isDeleted) return

  // filter out the deleted note
  set(
    notesAtom,
    notes.filter((note) => note.title !== dialogState.noteToDelete)
  )

  // de select any note
  set(selectedNoteIndexAtom, null)

  // close dialog
  set(closeDeleteDialogAtom)

  console.log('Note deleted successfully')
})

// Legacy delete atom (with native dialog) - keeping for backward compatibility
export const deleteNoteAtom = atom(null, async (get, set) => {
  const notes = get(notesAtom)
  const selectedNote = get(selectedNoteAtom)

  if (!selectedNote || !notes) return

  const isDeleted = await window.context.deleteNote(selectedNote.title)

  if (!isDeleted) return

  // filter out the deleted note
  set(
    notesAtom,
    notes.filter((note) => note.title !== selectedNote.title)
  )

  // de select any note
  set(selectedNoteIndexAtom, null)
})
