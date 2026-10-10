import type { App } from 'vue'
import Card from './Card'
import CardGrid from './CardGrid'
import CardMeta from './CardMeta'

export type { CardEmits, CardProps, CardSize, CardSlots, CardTabListType } from './Card'

export type { CardGridProps } from './CardGrid'
export type { CardMetaProps } from './CardMeta'

type CompoundedCard = typeof Card & {
  Grid: typeof CardGrid
  Meta: typeof CardMeta
  install: (app: App) => void
}

const ExportCard = Card as CompoundedCard

ExportCard.Grid = CardGrid
ExportCard.Meta = CardMeta
ExportCard.install = (app: App) => {
  app.component(Card.name, Card)
  app.component(CardGrid.name, CardGrid)
  app.component(CardMeta.name, CardMeta)
}

export {
  CardGrid,
  CardMeta,
}
export default ExportCard
