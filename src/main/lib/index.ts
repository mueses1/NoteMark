import { fileEncoding, welcomeNoteFilename } from '@shared/constants'
import { NoteInfo } from '@shared/models'
import { CreateNote, DeleteNote, GetNotes, ReadNote, WriteNote } from '@shared/types'
import { dialog } from 'electron'
import { ensureDir, readFile, readdir, remove, stat, writeFile } from 'fs-extra'
import { isEmpty } from 'lodash'
import path from 'path'
import welcomeNoteFile from '../../../resources/simpleWelcome.md?asset'

export const getRootDir = () => {
  return path.resolve('notes')
}

export const getNotes: GetNotes = async () => {
  const rootDir = getRootDir()

  await ensureDir(rootDir)

  const notesFileNames = await readdir(rootDir, {
    encoding: fileEncoding,
    withFileTypes: false
  })

  const notes = notesFileNames.filter((fileName) => fileName.endsWith('.md'))

  if (isEmpty(notes)) {
    console.info('No se encontraron notas, creando una nota de bienvenida')

    const content = await readFile(welcomeNoteFile, { encoding: fileEncoding })

    // create the welcome note
    await writeFile(`${rootDir}/${welcomeNoteFilename}`, content, { encoding: fileEncoding })

    notes.push(welcomeNoteFilename)
  }

  return Promise.all(notes.map(getNoteInfoFromFilename))
}

export const getNoteInfoFromFilename = async (filename: string): Promise<NoteInfo> => {
  const fileStats = await stat(`${getRootDir()}/${filename}`)

  return {
    title: filename.replace(/\.md$/, ''),
    lastEditTime: fileStats.mtimeMs
  }
}

export const readNote: ReadNote = async (filename) => {
  const rootDir = getRootDir()

  return readFile(`${rootDir}/${filename}.md`, { encoding: fileEncoding })
}

export const writeNote: WriteNote = async (filename, content) => {
  const rootDir = getRootDir()

  console.info(`Nota de escritura ${filename}`)
  return writeFile(`${rootDir}/${filename}.md`, content, { encoding: fileEncoding })
}

export const createNote: CreateNote = async () => {
  const rootDir = getRootDir()

  await ensureDir(rootDir)

  const { filePath, canceled } = await dialog.showSaveDialog({
    title: 'Nuava nota',
    defaultPath: `${rootDir}/Nota.md`,
    buttonLabel: 'Crear',
    properties: ['showOverwriteConfirmation'],
    showsTagField: false,
    filters: [{ name: 'Markdown', extensions: ['md'] }]
  })

  if (canceled || !filePath) {
    console.info('Creación de notas cancelada')
    return false
  }

  const { name: filename, dir: parentDir } = path.parse(filePath)

  if (parentDir !== rootDir) {
    await dialog.showMessageBox({
      type: 'error',
      title: 'La creación falló',
      message: `Todas las notas deben guardarse en ${rootDir}.
      ¡Evite utilizar otros directorios!`
    })

    return false
  }

  console.info(`Creando nota: ${filePath}`)
  await writeFile(filePath, '')

  return filename
}

export const deleteNote: DeleteNote = async (filename) => {
  const rootDir = getRootDir()

  const { response } = await dialog.showMessageBox({
    type: 'warning',
    title: 'Eliminar nota',
    message: `¿Estás seguro de que quieres eliminar? ${filename}?`,
    buttons: ['Delete', 'Cancel'], // 0 is Delete, 1 is Cancel
    defaultId: 1,
    cancelId: 1
  })

  if (response === 1) {
    console.info('Eliminación de nota cancelada por el usuario')
    return false
  }

  console.info(`Eliminar nota: ${filename}`)
  await remove(`${rootDir}/${filename}.md`)
  return true
}

export const deleteNoteWithoutDialog = async (filename: string): Promise<boolean> => {
  const rootDir = getRootDir()

  try {
    console.info(`Eliminar nota: ${filename}`)
    await remove(`${rootDir}/${filename}.md`)
    return true
  } catch (error) {
    console.error('Error al eliminar la nota:', error)
    return false
  }
}

export const createWelcomeNote = async (): Promise<string | false> => {
  const rootDir = getRootDir()

  await ensureDir(rootDir)

  try {
    const content = await readFile(welcomeNoteFile, { encoding: fileEncoding })

    // create the welcome note
    await writeFile(`${rootDir}/${welcomeNoteFilename}`, content, { encoding: fileEncoding })

    console.info('Nota de bienvenida creada con éxito')
    return welcomeNoteFilename.replace(/\.md$/, '') // return title without .md extension
  } catch (error) {
    console.error('Error al crear la nota de bienvenida:', error)
    return false
  }
}
