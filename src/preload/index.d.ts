import {
  CreateNote,
  CreateWelcomeNote,
  DeleteNote,
  GetNotes,
  ReadNote,
  WriteNote
} from '@shared/types'

declare global {
  interface Window {
    // electron: ElectronAPI
    context: {
      locale: string
      getNotes: GetNotes
      readNote: ReadNote
      writeNote: WriteNote
      createNote: CreateNote
      deleteNote: DeleteNote
      deleteNoteWithoutDialog: (filename: string) => Promise<boolean>
      createWelcomeNote: CreateWelcomeNote
    }
    electronAPI: {
      minimize: () => Promise<void>
      maximize: () => Promise<void>
      close: () => Promise<void>
      openExternal: (url: string) => Promise<void>
    }
  }
}
