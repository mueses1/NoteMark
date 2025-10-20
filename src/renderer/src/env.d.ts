/// <reference types="vite/client" />

import {
  CreateNote,
  DeleteNote,
  DeleteNoteWithoutDialog,
  GetNotes,
  ReadNote,
  WriteNote
} from '@shared/types'

declare global {
  interface Window {
    context: {
      locale: string
      getNotes: GetNotes
      readNote: ReadNote
      writeNote: WriteNote
      createNote: CreateNote
      deleteNote: DeleteNote
      deleteNoteWithoutDialog: DeleteNoteWithoutDialog
    }
    electronAPI: {
      minimize: () => void
      maximize: () => void
      close: () => void
      openExternal: (url: string) => void
    }
  }
}
