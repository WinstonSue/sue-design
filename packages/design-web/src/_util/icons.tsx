import type { CSSProperties } from 'vue'
import { computed, defineComponent, h } from 'vue'

type IconComponent = ReturnType<typeof defineComponent>

let twoToneColor = '#1677ff'

export interface DesignIconProps {
  name?: string
  legacyName?: string
  component?: any
  type?: string
  twoToneColor?: string
  spin?: boolean
  rotate?: number
  class?: any
  style?: CSSProperties | string
}

function mergeClass(input: any, baseClass: string[]) {
  return [baseClass, input]
}

function normalizeIconName(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase()
}

let yuceIconSpriteLoaded = false

function ensureYuceIconSprite() {
  if (
    yuceIconSpriteLoaded
    || typeof document === 'undefined'
    || typeof DOMParser === 'undefined'
  ) {
    return
  }

  yuceIconSpriteLoaded = true
  void import('@ylib/yucekj-icons').catch(() => {
    yuceIconSpriteLoaded = false
  })
}

export const DesignIcon = defineComponent({
  name: 'DesignIcon',
  inheritAttrs: false,
  props: {
    name: String,
    legacyName: String,
    component: null,
    type: String,
    twoToneColor: String,
    spin: Boolean,
    rotate: Number,
    class: null,
    style: [String, Object],
  },
  setup(props, { attrs, slots }) {
    const classes = computed(() => {
      const base = ['ycicon', 'yuce-icon']
      if (props.legacyName) {
        base.push(`ycicon-${props.legacyName}`)
      }
      if (props.spin) {
        base.push('ycicon-spin')
      }
      return mergeClass((attrs as any).class ?? props.class, base)
    })

    const styles = computed(() => {
      const attrStyle = (attrs as any).style
      const rotateStyle = props.rotate === undefined ? undefined : { transform: `rotate(${props.rotate}deg)` }
      return [props.style, attrStyle, rotateStyle]
    })

    return () => {
      const restAttrs = { ...(attrs as Record<string, any>) }
      delete restAttrs.class
      delete restAttrs.style

      const component = props.component ?? slots.component?.()?.[0]
      if (component) {
        return h(component as any, {
          ...restAttrs,
          class: classes.value,
          style: styles.value,
        })
      }

      ensureYuceIconSprite()
      const iconName = `#yuce-${props.type || props.name || ''}`

      return h('svg', {
        ...restAttrs,
        class: classes.value,
        style: styles.value,
        'aria-hidden': restAttrs['aria-hidden'] ?? 'true',
        focusable: restAttrs.focusable ?? 'false',
        width: '1em',
        height: '1em',
        fill: props.twoToneColor || 'currentColor',
      }, [
        h('use', {
          href: iconName,
          'xlink:href': iconName,
        }),
      ])
    }
  },
}) as any

export const Icon = DesignIcon
export default Icon

function createDesignIcon(name: string, legacyName: string): IconComponent {
  return defineComponent({
    name: legacyName.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join('') + 'Icon',
    inheritAttrs: false,
    props: {
      twoToneColor: String,
      spin: Boolean,
      rotate: Number,
      class: null,
      style: [String, Object],
    },
    setup(props, { attrs }) {
      return () => h(DesignIcon, {
        ...attrs,
        ...props,
        name,
        legacyName,
      })
    },
  }) as any
}

export function createFromIconfontCN() {
  return defineComponent({
    name: 'YcIconFont',
    inheritAttrs: false,
    props: {
      type: String,
      class: null,
      style: [String, Object],
    },
    setup(props, { attrs }) {
      return () => h(DesignIcon, {
        ...attrs,
        class: (attrs as any).class ?? props.class,
        style: (attrs as any).style ?? props.style,
        name: props.type ? normalizeIconName(props.type) : '',
        legacyName: props.type ? normalizeIconName(props.type).replace(/^icon-/, '') : undefined,
      })
    },
  }) as any
}

export function setTwoToneColor(color: string) {
  twoToneColor = color
}

export function getTwoToneColor() {
  return twoToneColor
}

export const AppstoreOutlined = createDesignIcon('basic_menu_grid', 'appstore')
export const AlertOutlined = createDesignIcon('basic_alert_circle', 'alert')
export const AlertFilled = AlertOutlined
export const AlipayCircleOutlined = createDesignIcon('basic_wallet', 'alipay-circle')
export const AndroidOutlined = createDesignIcon('basic_robot', 'android')
export const AntDesignOutlined = createDesignIcon('basic_a', 'ant-design')
export const AppleOutlined = createDesignIcon('basic_apple', 'apple')
export const ArrowDownOutlined = createDesignIcon('basic_arrow_long_down', 'arrow-down')
export const ArrowUpOutlined = createDesignIcon('basic_arrow_long_up', 'arrow-up')
export const AudioOutlined = createDesignIcon('basic_microphone', 'audio')
export const BarChartOutlined = createDesignIcon('basic_graph', 'bar-chart')
export const BarsOutlined = createDesignIcon('basic_list', 'bars')
export const BgColorsOutlined = createDesignIcon('basic_color_palette', 'bg-colors')
export const BorderBottomOutlined = createDesignIcon('basic_arrow_down_r', 'border-bottom')
export const BorderTopOutlined = createDesignIcon('basic_arrow_up_r', 'border-top')
export const BugOutlined = createDesignIcon('basic_diagnose', 'bug')
export const BulbOutlined = createDesignIcon('basic_flash', 'bulb')
export const CalendarOutlined = createDesignIcon('basic_calendar', 'calendar')
export const CaretDownFilled = createDesignIcon('basic_triangle_down', 'caret-down')
export const CaretDownOutlined = createDesignIcon('basic_triangle_down', 'caret-down')
export const CaretRightOutlined = createDesignIcon('basic_triangle_right', 'caret-right')
export const CaretUpOutlined = createDesignIcon('basic_triangle_up', 'caret-up')
export const CarryOutOutlined = createDesignIcon('basic_calendar', 'carry-out')
export const CheckCircleFilled = createDesignIcon('basic_check_circle', 'check-circle')
export const CheckCircleOutlined = CheckCircleFilled
export const CheckCircleTwoTone = createDesignIcon('basic_check_circle', 'check-circle')
export const CheckOutlined = createDesignIcon('basic_check', 'check')
export const ClockCircleFilled = createDesignIcon('basic_time', 'clock-circle')
export const ClockCircleOutlined = createDesignIcon('basic_time', 'clock-circle')
export const CloseCircleFilled = createDesignIcon('basic_clear', 'close-circle')
export const CloseCircleOutlined = CloseCircleFilled
export const CloseOutlined = createDesignIcon('basic_close', 'close')
export const CloseSquareFilled = createDesignIcon('basic_clear', 'close-square')
export const CloudOutlined = createDesignIcon('basic_cloud', 'cloud')
export const CommentOutlined = createDesignIcon('basic_chat_smile_filled', 'comment')
export const CompressOutlined = createDesignIcon('basic_collapse', 'compress')
export const ContainerOutlined = createDesignIcon('basic_box', 'container')
export const CopyOutlined = createDesignIcon('basic_duplicate', 'copy')
export const CustomerServiceOutlined = createDesignIcon('basic_headset', 'customer-service')
export const DeleteOutlined = createDesignIcon('basic_delete', 'delete')
export const DesktopOutlined = createDesignIcon('basic_data_screen', 'desktop')
export const DotChartOutlined = createDesignIcon('basic_graph', 'dot-chart')
export const DoubleLeftOutlined = createDesignIcon('basic_chevron_double_left', 'double-left')
export const DoubleRightOutlined = createDesignIcon('basic_chevron_double_right', 'double-right')
export const DownOutlined = createDesignIcon('basic_arrow_down', 'down')
export const DownloadOutlined = createDesignIcon('basic_download_record', 'download')
export const EditOutlined = createDesignIcon('basic_edit', 'edit')
export const EllipsisOutlined = createDesignIcon('basic_more', 'ellipsis')
export const EnterOutlined = createDesignIcon('basic_signin', 'enter')
export const ExclamationCircleFilled = createDesignIcon('basic_alert_circle', 'exclamation-circle')
export const ExclamationCircleOutlined = ExclamationCircleFilled
export const EyeInvisibleOutlined = createDesignIcon('basic_eye_off', 'eye-invisible')
export const EyeOutlined = createDesignIcon('basic_eye', 'eye')
export const EyeTwoTone = EyeOutlined
export const FacebookOutlined = createDesignIcon('basic_share', 'facebook')
export const FileExcelTwoTone = createDesignIcon('colored_xlsx', 'file-excel')
export const FileOutlined = createDesignIcon('basic_file', 'file')
export const FilePdfTwoTone = createDesignIcon('colored_pdf', 'file-pdf')
export const FileTextOutlined = createDesignIcon('basic_file_edit', 'file-text')
export const FileTwoTone = createDesignIcon('basic_file', 'file')
export const FileWordTwoTone = createDesignIcon('basic_file_edit', 'file-word')
export const FilterFilled = createDesignIcon('basic_filter', 'filter')
export const FormOutlined = createDesignIcon('basic_file_edit', 'form')
export const FolderOpenOutlined = createDesignIcon('basic_folder_new', 'folder-open')
export const FolderOutlined = createDesignIcon('basic_folder', 'folder')
export const FrownFilled = createDesignIcon('basic_info', 'frown')
export const FrownOutlined = FrownFilled
export const HeartOutlined = createDesignIcon('basic_star', 'heart')
export const HeartTwoTone = HeartOutlined
export const HighlightOutlined = createDesignIcon('basic_edit', 'highlight')
export const HolderOutlined = createDesignIcon('basic_handle', 'holder')
export const HomeOutlined = createDesignIcon('basic_home_filled', 'home')
export const InfoCircleFilled = createDesignIcon('basic_info', 'info-circle')
export const InboxOutlined = createDesignIcon('basic_box', 'inbox')
export const InfoCircleOutlined = InfoCircleFilled
export const LaptopOutlined = createDesignIcon('basic_dashboard', 'laptop')
export const LeftOutlined = createDesignIcon('basic_arrow_left', 'left')
export const LikeOutlined = createDesignIcon('basic_thumb_up', 'like')
export const LineChartOutlined = createDesignIcon('basic_timeline', 'line-chart')
export const LinkOutlined = createDesignIcon('basic_link', 'link')
export const LinkedinOutlined = createDesignIcon('basic_share', 'linkedin')
export const LoadingOutlined = createDesignIcon('colored_loader', 'loading')
export const LockOutlined = createDesignIcon('basic_lock', 'lock')
export const LogoutOutlined = createDesignIcon('basic_exit', 'logout')
export const MailOutlined = createDesignIcon('basic_mail', 'mail')
export const MehOutlined = createDesignIcon('basic_info', 'meh')
export const MenuFoldOutlined = createDesignIcon('basic_format_indent_decrease', 'menu-fold')
export const MenuUnfoldOutlined = createDesignIcon('basic_format_indent_increase', 'menu-unfold')
export const MessageOutlined = createDesignIcon('basic_chat_smile_filled', 'message')
export const MinusCircleOutlined = createDesignIcon('basic_minus_c', 'minus-circle')
export const MinusOutlined = createDesignIcon('basic_minus', 'minus')
export const MinusSquareOutlined = createDesignIcon('basic_minus_r', 'minus-square')
export const MobileOutlined = createDesignIcon('basic_phone', 'mobile')
export const MoonOutlined = createDesignIcon('basic_moon', 'moon')
export const NotificationOutlined = createDesignIcon('basic_bell', 'notification')
export const PaperClipOutlined = createDesignIcon('basic_link', 'paper-clip')
export const PictureTwoTone = createDesignIcon('basic_pic', 'picture')
export const PieChartOutlined = createDesignIcon('basic_graph', 'pie-chart')
export const PlusOutlined = createDesignIcon('basic_plus', 'plus')
export const PlusSquareOutlined = createDesignIcon('basic_plus_r', 'plus-square')
export const PoweroffOutlined = createDesignIcon('basic_exit', 'poweroff')
export const ProfileOutlined = createDesignIcon('basic_file_text', 'profile')
export const PushpinOutlined = createDesignIcon('basic_pin', 'pushpin')
export const QuestionCircleOutlined = createDesignIcon('basic_question', 'question-circle')
export const QuestionOutlined = createDesignIcon('basic_question', 'question')
export const RadiusBottomleftOutlined = createDesignIcon('basic_corner_down_left', 'radius-bottomleft')
export const RadiusBottomrightOutlined = createDesignIcon('basic_corner_down_right', 'radius-bottomright')
export const RadiusUpleftOutlined = createDesignIcon('basic_corner_left_up', 'radius-upleft')
export const RadiusUprightOutlined = createDesignIcon('basic_corner_right_up', 'radius-upright')
export const ReloadOutlined = createDesignIcon('basic_refresh', 'reload')
export const RightOutlined = createDesignIcon('basic_arrow_right', 'right')
export const RocketOutlined = createDesignIcon('basic_begin', 'rocket')
export const RotateLeftOutlined = createDesignIcon('basic_undo', 'rotate-left')
export const RotateRightOutlined = createDesignIcon('basic_redo', 'rotate-right')
export const SaveOutlined = createDesignIcon('basic_save', 'save')
export const SearchOutlined = createDesignIcon('basic_search', 'search')
export const SettingFilled = createDesignIcon('basic_setting', 'setting')
export const SettingOutlined = createDesignIcon('basic_setting', 'setting')
export const ShareAltOutlined = createDesignIcon('basic_share', 'share-alt')
export const ShopOutlined = createDesignIcon('basic_store', 'shop')
export const SmileFilled = createDesignIcon('basic_chat_smile_filled', 'smile')
export const SmileOutlined = createDesignIcon('basic_chat_smile_filled', 'smile')
export const SmileTwoTone = SmileOutlined
export const SolutionOutlined = createDesignIcon('basic_approval', 'solution')
export const StarFilled = createDesignIcon('basic_star', 'star')
export const StarOutlined = StarFilled
export const StarTwoTone = StarFilled
export const SunOutlined = createDesignIcon('basic_sun', 'sun')
export const SwapOutlined = createDesignIcon('basic_exchange', 'swap')
export const SwapRightOutlined = createDesignIcon('basic_arrow_long_right', 'swap-right')
export const SyncOutlined = createDesignIcon('basic_sync', 'sync')
export const TeamOutlined = createDesignIcon('basic_users_filled', 'team')
export const ThunderboltOutlined = createDesignIcon('basic_flash', 'thunderbolt')
export const TwitterOutlined = createDesignIcon('basic_share', 'twitter')
export const UndoOutlined = createDesignIcon('basic_undo', 'undo')
export const UpOutlined = createDesignIcon('basic_arrow_up', 'up')
export const UploadOutlined = createDesignIcon('basic_upload', 'upload')
export const UserOutlined = createDesignIcon('basic_user', 'user')
export const VideoCameraOutlined = createDesignIcon('basic_video', 'video-camera')
export const VerticalAlignTopOutlined = createDesignIcon('basic_arrow_to_top', 'vertical-align-top')
export const WarningFilled = createDesignIcon('basic_caution', 'warning')
export const WarningOutlined = WarningFilled
export const WechatOutlined = createDesignIcon('basic_chat_smile_filled', 'wechat')
export const YoutubeOutlined = createDesignIcon('basic_video', 'youtube')
export const ZoomInOutlined = createDesignIcon('basic_focus', 'zoom-in')
export const ZoomOutOutlined = createDesignIcon('basic_zoomout', 'zoom-out')
