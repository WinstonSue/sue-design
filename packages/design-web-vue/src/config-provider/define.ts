import type { CSSProperties } from 'vue'
import type { Locale } from '../locale'
import type { ColumnType } from '../table'
import type {
  AlertConfig,
  AnchorStyleConfig,
  BadgeConfig,
  BreadcrumbConfig,
  ButtonConfig,
  CalendarConfig,
  CardConfig,
  CascaderConfig,
  CheckboxConfig,
  CollapseConfig,
  ColorPickerConfig,
  ComponentStyleConfig,
  CSPConfig,
  DatePickerConfig,
  DescriptionsConfig,
  DirectionType,
  DividerConfig,
  DrawerConfig,
  DropdownConfig,
  EmptyConfig,
  FlexConfig,
  FloatButtonConfig,
  FloatButtonGroupConfig,
  ImageConfig,
  InputConfig,
  InputNumberConfig,
  InputSearchConfig,
  MasonryConfig,
  MentionsConfig,
  MenuConfig,
  ModalConfig,
  NotificationConfig,
  OTPConfig,
  PaginationConfig,
  PopconfirmConfig,
  PopoverConfig,
  PopupOverflow,
  ProgressConfig,
  RadioConfig,
  RangePickerConfig,
  SegmentedConfig,
  SelectConfig,
  SkeletonConfig,
  SliderConfig,
  SpaceConfig,
  SpinConfig,
  SplitterConfig,
  StatisticConfig,
  SwitchStyleConfig,
  TableConfig,
  TabsConfig,
  TagConfig,
  TextAreaConfig,
  ThemeConfig,
  TimelineConfig,
  TimePickerConfig,
  TooltipConfig,
  TourConfig,
  TransferConfig,
  TreeConfig,
  TreeSelectConfig,
  EditableTextConfig,
  UploadConfig,
  Variant,
  WaveConfig,
} from './context.ts'
import type { RenderEmptyHandler } from './defaultRenderEmpty'
import type { SizeType } from './SizeContext'

export interface ConfigProviderProps {
  getTargetContainer?: () => HTMLElement | Window
  getPopupContainer?: (triggerNode?: HTMLElement) => HTMLElement
  prefixCls?: string
  iconPrefixCls?: string
  renderEmpty?: RenderEmptyHandler
  transformCellText?: (ctx: { text: any, column: ColumnType<any>, record: Record<string, any>, index: number }) => any
  csp?: CSPConfig
  variant?: Variant
  input?: InputConfig
  inputNumber?: InputNumberConfig
  textArea?: TextAreaConfig
  mentions?: MentionsConfig
  inputSearch?: InputSearchConfig
  otp?: OTPConfig
  select?: SelectConfig
  pagination?: PaginationConfig
  /**
   * @descCN 语言包配置，语言包可到 `Sue Design/locale` 目录下寻找。
   * @descEN Language package setting, you can find the packages in `Sue Design/locale`.
   */
  locale?: Locale
  componentSize?: SizeType
  componentDisabled?: boolean
  /**
   * @descCN 设置布局展示方向。
   * @descEN Set direction of layout.
   * @default ltr
   */
  direction?: DirectionType
  space?: SpaceConfig
  splitter?: SplitterConfig
  /**
   * @descCN 设置 `false` 时关闭虚拟滚动。
   * @descEN Close the virtual scrolling when setting `false`.
   * @default true
   */
  virtual?: boolean
  popupMatchSelectWidth?: boolean
  popupOverflow?: PopupOverflow
  theme?: ThemeConfig
  alert?: AlertConfig
  anchor?: AnchorStyleConfig
  button?: ButtonConfig
  calendar?: CalendarConfig
  carousel?: ComponentStyleConfig
  cascader?: CascaderConfig
  treeSelect?: TreeSelectConfig
  collapse?: CollapseConfig
  divider?: DividerConfig
  drawer?: DrawerConfig
  editableText?: EditableTextConfig
  skeleton?: SkeletonConfig
  spin?: SpinConfig
  segmented?: SegmentedConfig
  statistic?: StatisticConfig
  image?: ImageConfig
  layout?: ComponentStyleConfig
  modal?: ModalConfig
  progress?: ProgressConfig
  slider?: SliderConfig
  breadcrumb?: BreadcrumbConfig
  menu?: MenuConfig
  floatButton?: FloatButtonConfig
  floatButtonGroup?: FloatButtonGroupConfig
  checkbox?: CheckboxConfig
  descriptions?: DescriptionsConfig
  empty?: EmptyConfig
  badge?: BadgeConfig
  radio?: RadioConfig
  rate?: ComponentStyleConfig
  switch?: SwitchStyleConfig
  transfer?: TransferConfig
  avatar?: ComponentStyleConfig
  message?: ComponentStyleConfig & {
    classes?: Record<string, string | undefined>
    styles?: Record<string, CSSProperties | undefined>
  }
  tag?: TagConfig
  table?: TableConfig
  card?: CardConfig
  tabs?: TabsConfig
  timeline?: TimelineConfig
  timePicker?: TimePickerConfig
  upload?: UploadConfig
  notification?: NotificationConfig
  tree?: TreeConfig
  colorPicker?: ColorPickerConfig
  datePicker?: DatePickerConfig
  rangePicker?: RangePickerConfig
  dropdown?: DropdownConfig
  flex?: FlexConfig
  masonry?: MasonryConfig
  // /**
  //  * Wave is special component which only patch on the effect of component interaction.
  //  */
  wave?: WaveConfig
  tour?: TourConfig
  tooltip?: TooltipConfig
  popover?: PopoverConfig
  popconfirm?: PopconfirmConfig
}

export interface ConfigProviderSlots {
  renderEmpty?: (componentName?: string) => any
  transformCellText?: (ctx: { text: any, column: ColumnType<any>, record: Record<string, any>, index: number }) => any
  [key: string]: any
}

export type ConfigProviderEmits = {
  [key: string]: any
}
