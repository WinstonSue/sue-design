import type { App } from 'vue'
import EditableParagraph from './EditableParagraph'
import EditableText from './EditableText'

export type {
  BlockProps as EditableTextBaseProps,
  CopyConfig,
  EditableTextClassNamesType,
  EditableTextStylesType,
  EditConfig,
  EllipsisConfig,
} from './interface'
export type { EditableParagraphProps } from './EditableParagraph'
export type { EditableTextProps } from './EditableText'

export { EditableParagraph, EditableText }

;(EditableText as any).install = (app: App) => {
  app.component((EditableText as any).name, EditableText)
  app.component((EditableParagraph as any).name, EditableParagraph)
}

export default EditableText
