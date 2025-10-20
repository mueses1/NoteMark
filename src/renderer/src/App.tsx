import {
  ActionButtonsRow,
  Content,
  DeleteConfirmDialog,
  DraggableTopBar,
  FloatingNoteTitle,
  LinkHandler,
  MarkdownEditor,
  NotePreviewList,
  RootLayout,
  Sidebar
} from '@/components'
import { useAtomValue, useSetAtom } from 'jotai'
import { useRef } from 'react'

import { closeDeleteDialogAtom, confirmDeleteNoteAtom, deleteDialogAtom } from './store'

const App = () => {
  const contentContainerRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const deleteDialogState = useAtomValue(deleteDialogAtom)
  const closeDeleteDialog = useSetAtom(closeDeleteDialogAtom)
  const confirmDeleteNote = useSetAtom(confirmDeleteNoteAtom)

  const handleConfirmDelete = async () => {
    await confirmDeleteNote()
  }

  return (
    <>
      <LinkHandler />
      <DraggableTopBar />
      <RootLayout>
        <Sidebar className="p-0">
          <ActionButtonsRow />
          <NotePreviewList />
        </Sidebar>

        <Content ref={contentContainerRef} className="relative flex flex-col">
          <div className="pt-4 pb-2 flex-shrink-0">
            <FloatingNoteTitle scrollContainerRef={scrollContainerRef} />
          </div>
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-12 pb-8">
            <MarkdownEditor />
          </div>
        </Content>
      </RootLayout>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        isOpen={deleteDialogState.isOpen}
        noteTitle={deleteDialogState.noteToDelete || ''}
        onConfirm={handleConfirmDelete}
        onCancel={closeDeleteDialog}
      />
    </>
  )
}

export default App
