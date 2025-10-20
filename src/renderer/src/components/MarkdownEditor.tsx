import {
  MDXEditor,
  headingsPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin
} from '@mdxeditor/editor'
import { useMarkdownEditor } from '@renderer/hooks/useMarkdownEditor'
import { EmptyState } from './EmptyState'

export const MarkdownEditor = () => {
  const { editorRef, selectedNote, handleAutoSaving, handleBlur } = useMarkdownEditor()

  if (!selectedNote) return <EmptyState />

  console.log('MarkdownEditor - selectedNote content length:', selectedNote.content?.length)
  console.log(
    'MarkdownEditor - selectedNote content preview:',
    selectedNote.content?.substring(0, 200)
  )

  return (
    <div className="h-full">
      <MDXEditor
        ref={editorRef}
        key={selectedNote.title}
        markdown={selectedNote.content || ''}
        onChange={handleAutoSaving}
        onBlur={handleBlur}
        plugins={[
          headingsPlugin(),
          listsPlugin(),
          quotePlugin(),
          markdownShortcutPlugin(),
          linkPlugin()
        ]}
        contentEditableClassName="outline-none min-h-96 max-w-none text-lg px-0 py-4 caret-indigo-400 prose prose-invert prose-p:my-4 prose-p:leading-relaxed prose-p:text-gray-300 prose-headings:my-6 prose-headings:font-semibold prose-headings:text-white prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-blockquote:my-6 prose-blockquote:border-l-indigo-400 prose-blockquote:bg-white/5 prose-blockquote:backdrop-blur-sm prose-blockquote:rounded-r-2xl prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:text-gray-300 prose-ul:my-4 prose-li:my-2 prose-li:text-gray-300 prose-code:px-3 prose-code:py-1 prose-code:bg-white/10 prose-code:backdrop-blur-sm prose-code:rounded-lg prose-code:text-indigo-300 prose-code:before:content-[''] prose-code:after:content-[''] prose-strong:text-white prose-em:text-gray-200"
      />
    </div>
  )
}
