import type { CSSProperties } from 'vue'
import MoonOutlinedSvg from '@ant-design/icons-svg/es/asn/MoonOutlined'
import SunOutlinedSvg from '@ant-design/icons-svg/es/asn/SunOutlined'
import AntdIcon from '@ant-design/icons-vue/es/components/AntdIcon'
import { computed, defineComponent, h } from 'vue'

/**
 * Icon layer for design-web.
 * Named icons re-export `@ant-design/icons-vue` (same public names as design-web-react).
 * DesignIcon provides a lightweight `sueicon` class wrapper for custom components.
 */

/** icons-vue@7 尚未打包 Moon/Sun，用 icons-svg + AntdIcon 补齐以对齐 React `@ant-design/icons`。 */
function createAntdIconFromSvg(displayName: string, icon: any) {
  const Comp = (props: any, context: any) => {
    const p = { ...props, ...context.attrs }
    return h(AntdIcon, { ...p, icon })
  }
  Comp.displayName = displayName
  Comp.inheritAttrs = false
  return Comp as any
}

export const MoonOutlined = createAntdIconFromSvg('MoonOutlined', MoonOutlinedSvg)
export const SunOutlined = createAntdIconFromSvg('SunOutlined', SunOutlinedSvg)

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
      const base = ['sueicon']
      if (props.legacyName) {
        base.push(`sueicon-${props.legacyName}`)
      }
      if (props.spin) {
        base.push('sueicon-spin')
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

      return h('span', {
        ...restAttrs,
        class: classes.value,
        style: styles.value,
        'aria-hidden': restAttrs['aria-hidden'] ?? 'true',
      })
    }
  },
}) as any

export const Icon = DesignIcon
export default Icon

export {
  createFromIconfontCN,
  setTwoToneColor,
  getTwoToneColor,
} from '@ant-design/icons-vue'

export { default as AppstoreOutlined } from '@ant-design/icons-vue/AppstoreOutlined'
export { default as AlertOutlined } from '@ant-design/icons-vue/AlertOutlined'
export { default as AlertFilled } from '@ant-design/icons-vue/AlertOutlined'
export { default as AlipayCircleOutlined } from '@ant-design/icons-vue/AlipayCircleOutlined'
export { default as AndroidOutlined } from '@ant-design/icons-vue/AndroidOutlined'
export { default as AntDesignOutlined } from '@ant-design/icons-vue/AntDesignOutlined'
export { default as AppleOutlined } from '@ant-design/icons-vue/AppleOutlined'
export { default as ArrowDownOutlined } from '@ant-design/icons-vue/ArrowDownOutlined'
export { default as ArrowUpOutlined } from '@ant-design/icons-vue/ArrowUpOutlined'
export { default as AudioOutlined } from '@ant-design/icons-vue/AudioOutlined'
export { default as BarChartOutlined } from '@ant-design/icons-vue/BarChartOutlined'
export { default as BarsOutlined } from '@ant-design/icons-vue/BarsOutlined'
export { default as BgColorsOutlined } from '@ant-design/icons-vue/BgColorsOutlined'
export { default as BorderBottomOutlined } from '@ant-design/icons-vue/BorderBottomOutlined'
export { default as BorderTopOutlined } from '@ant-design/icons-vue/BorderTopOutlined'
export { default as BugOutlined } from '@ant-design/icons-vue/BugOutlined'
export { default as BulbOutlined } from '@ant-design/icons-vue/BulbOutlined'
export { default as CalendarOutlined } from '@ant-design/icons-vue/CalendarOutlined'
export { default as CaretDownFilled } from '@ant-design/icons-vue/CaretDownFilled'
export { default as CaretDownOutlined } from '@ant-design/icons-vue/CaretDownOutlined'
export { default as CaretRightOutlined } from '@ant-design/icons-vue/CaretRightOutlined'
export { default as CaretUpOutlined } from '@ant-design/icons-vue/CaretUpOutlined'
export { default as CarryOutOutlined } from '@ant-design/icons-vue/CarryOutOutlined'
export { default as CheckCircleFilled } from '@ant-design/icons-vue/CheckCircleFilled'
export { default as CheckCircleOutlined } from '@ant-design/icons-vue/CheckCircleFilled'
export { default as CheckCircleTwoTone } from '@ant-design/icons-vue/CheckCircleTwoTone'
export { default as CheckOutlined } from '@ant-design/icons-vue/CheckOutlined'
export { default as ClockCircleFilled } from '@ant-design/icons-vue/ClockCircleFilled'
export { default as ClockCircleOutlined } from '@ant-design/icons-vue/ClockCircleOutlined'
export { default as CloseCircleFilled } from '@ant-design/icons-vue/CloseCircleFilled'
export { default as CloseCircleOutlined } from '@ant-design/icons-vue/CloseCircleFilled'
export { default as CloseOutlined } from '@ant-design/icons-vue/CloseOutlined'
export { default as CloseSquareFilled } from '@ant-design/icons-vue/CloseSquareFilled'
export { default as CloudOutlined } from '@ant-design/icons-vue/CloudOutlined'
export { default as CommentOutlined } from '@ant-design/icons-vue/CommentOutlined'
export { default as CompressOutlined } from '@ant-design/icons-vue/CompressOutlined'
export { default as ContainerOutlined } from '@ant-design/icons-vue/ContainerOutlined'
export { default as CopyOutlined } from '@ant-design/icons-vue/CopyOutlined'
export { default as CustomerServiceOutlined } from '@ant-design/icons-vue/CustomerServiceOutlined'
export { default as DeleteOutlined } from '@ant-design/icons-vue/DeleteOutlined'
export { default as DesktopOutlined } from '@ant-design/icons-vue/DesktopOutlined'
export { default as DotChartOutlined } from '@ant-design/icons-vue/DotChartOutlined'
export { default as DoubleLeftOutlined } from '@ant-design/icons-vue/DoubleLeftOutlined'
export { default as DoubleRightOutlined } from '@ant-design/icons-vue/DoubleRightOutlined'
export { default as DownOutlined } from '@ant-design/icons-vue/DownOutlined'
export { default as DownloadOutlined } from '@ant-design/icons-vue/DownloadOutlined'
export { default as EditOutlined } from '@ant-design/icons-vue/EditOutlined'
export { default as EllipsisOutlined } from '@ant-design/icons-vue/EllipsisOutlined'
export { default as EnterOutlined } from '@ant-design/icons-vue/EnterOutlined'
export { default as ExclamationCircleFilled } from '@ant-design/icons-vue/ExclamationCircleFilled'
export { default as ExclamationCircleOutlined } from '@ant-design/icons-vue/ExclamationCircleFilled'
export { default as EyeInvisibleOutlined } from '@ant-design/icons-vue/EyeInvisibleOutlined'
export { default as EyeOutlined } from '@ant-design/icons-vue/EyeOutlined'
export { default as EyeTwoTone } from '@ant-design/icons-vue/EyeOutlined'
export { default as FacebookOutlined } from '@ant-design/icons-vue/FacebookOutlined'
export { default as FileExcelTwoTone } from '@ant-design/icons-vue/FileExcelTwoTone'
export { default as FileOutlined } from '@ant-design/icons-vue/FileOutlined'
export { default as FilePdfTwoTone } from '@ant-design/icons-vue/FilePdfTwoTone'
export { default as FileTextOutlined } from '@ant-design/icons-vue/FileTextOutlined'
export { default as FileTwoTone } from '@ant-design/icons-vue/FileTwoTone'
export { default as FileWordTwoTone } from '@ant-design/icons-vue/FileWordTwoTone'
export { default as FilterFilled } from '@ant-design/icons-vue/FilterFilled'
export { default as FormOutlined } from '@ant-design/icons-vue/FormOutlined'
export { default as FolderOpenOutlined } from '@ant-design/icons-vue/FolderOpenOutlined'
export { default as FolderOutlined } from '@ant-design/icons-vue/FolderOutlined'
export { default as FrownFilled } from '@ant-design/icons-vue/FrownFilled'
export { default as FrownOutlined } from '@ant-design/icons-vue/FrownFilled'
export { default as HeartOutlined } from '@ant-design/icons-vue/HeartOutlined'
export { default as HeartTwoTone } from '@ant-design/icons-vue/HeartOutlined'
export { default as HighlightOutlined } from '@ant-design/icons-vue/HighlightOutlined'
export { default as HolderOutlined } from '@ant-design/icons-vue/HolderOutlined'
export { default as HomeOutlined } from '@ant-design/icons-vue/HomeOutlined'
export { default as InfoCircleFilled } from '@ant-design/icons-vue/InfoCircleFilled'
export { default as InboxOutlined } from '@ant-design/icons-vue/InboxOutlined'
export { default as InfoCircleOutlined } from '@ant-design/icons-vue/InfoCircleFilled'
export { default as LaptopOutlined } from '@ant-design/icons-vue/LaptopOutlined'
export { default as LeftOutlined } from '@ant-design/icons-vue/LeftOutlined'
export { default as LikeOutlined } from '@ant-design/icons-vue/LikeOutlined'
export { default as LineChartOutlined } from '@ant-design/icons-vue/LineChartOutlined'
export { default as LinkOutlined } from '@ant-design/icons-vue/LinkOutlined'
export { default as LinkedinOutlined } from '@ant-design/icons-vue/LinkedinOutlined'
export { default as LoadingOutlined } from '@ant-design/icons-vue/LoadingOutlined'
export { default as LockOutlined } from '@ant-design/icons-vue/LockOutlined'
export { default as LogoutOutlined } from '@ant-design/icons-vue/LogoutOutlined'
export { default as MailOutlined } from '@ant-design/icons-vue/MailOutlined'
export { default as MehOutlined } from '@ant-design/icons-vue/MehOutlined'
export { default as MenuFoldOutlined } from '@ant-design/icons-vue/MenuFoldOutlined'
export { default as MenuUnfoldOutlined } from '@ant-design/icons-vue/MenuUnfoldOutlined'
export { default as MessageOutlined } from '@ant-design/icons-vue/MessageOutlined'
export { default as MinusCircleOutlined } from '@ant-design/icons-vue/MinusCircleOutlined'
export { default as MinusOutlined } from '@ant-design/icons-vue/MinusOutlined'
export { default as MinusSquareOutlined } from '@ant-design/icons-vue/MinusSquareOutlined'
export { default as MobileOutlined } from '@ant-design/icons-vue/MobileOutlined'
export { default as NotificationOutlined } from '@ant-design/icons-vue/NotificationOutlined'
export { default as PaperClipOutlined } from '@ant-design/icons-vue/PaperClipOutlined'
export { default as PictureTwoTone } from '@ant-design/icons-vue/PictureTwoTone'
export { default as PieChartOutlined } from '@ant-design/icons-vue/PieChartOutlined'
export { default as PlusOutlined } from '@ant-design/icons-vue/PlusOutlined'
export { default as PlusSquareOutlined } from '@ant-design/icons-vue/PlusSquareOutlined'
export { default as PoweroffOutlined } from '@ant-design/icons-vue/PoweroffOutlined'
export { default as ProfileOutlined } from '@ant-design/icons-vue/ProfileOutlined'
export { default as PushpinOutlined } from '@ant-design/icons-vue/PushpinOutlined'
export { default as QuestionCircleOutlined } from '@ant-design/icons-vue/QuestionCircleOutlined'
export { default as QuestionOutlined } from '@ant-design/icons-vue/QuestionOutlined'
export { default as RadiusBottomleftOutlined } from '@ant-design/icons-vue/RadiusBottomleftOutlined'
export { default as RadiusBottomrightOutlined } from '@ant-design/icons-vue/RadiusBottomrightOutlined'
export { default as RadiusUpleftOutlined } from '@ant-design/icons-vue/RadiusUpleftOutlined'
export { default as RadiusUprightOutlined } from '@ant-design/icons-vue/RadiusUprightOutlined'
export { default as ReloadOutlined } from '@ant-design/icons-vue/ReloadOutlined'
export { default as RightOutlined } from '@ant-design/icons-vue/RightOutlined'
export { default as RocketOutlined } from '@ant-design/icons-vue/RocketOutlined'
export { default as RotateLeftOutlined } from '@ant-design/icons-vue/RotateLeftOutlined'
export { default as RotateRightOutlined } from '@ant-design/icons-vue/RotateRightOutlined'
export { default as SaveOutlined } from '@ant-design/icons-vue/SaveOutlined'
export { default as SearchOutlined } from '@ant-design/icons-vue/SearchOutlined'
export { default as SettingFilled } from '@ant-design/icons-vue/SettingFilled'
export { default as SettingOutlined } from '@ant-design/icons-vue/SettingOutlined'
export { default as ShareAltOutlined } from '@ant-design/icons-vue/ShareAltOutlined'
export { default as ShopOutlined } from '@ant-design/icons-vue/ShopOutlined'
export { default as SmileFilled } from '@ant-design/icons-vue/SmileFilled'
export { default as SmileOutlined } from '@ant-design/icons-vue/SmileOutlined'
export { default as SmileTwoTone } from '@ant-design/icons-vue/SmileOutlined'
export { default as SolutionOutlined } from '@ant-design/icons-vue/SolutionOutlined'
export { default as StarFilled } from '@ant-design/icons-vue/StarFilled'
export { default as StarOutlined } from '@ant-design/icons-vue/StarFilled'
export { default as StarTwoTone } from '@ant-design/icons-vue/StarFilled'
export { default as SwapOutlined } from '@ant-design/icons-vue/SwapOutlined'
export { default as SwapRightOutlined } from '@ant-design/icons-vue/SwapRightOutlined'
export { default as SyncOutlined } from '@ant-design/icons-vue/SyncOutlined'
export { default as TeamOutlined } from '@ant-design/icons-vue/TeamOutlined'
export { default as ThunderboltOutlined } from '@ant-design/icons-vue/ThunderboltOutlined'
export { default as TwitterOutlined } from '@ant-design/icons-vue/TwitterOutlined'
export { default as UndoOutlined } from '@ant-design/icons-vue/UndoOutlined'
export { default as UpOutlined } from '@ant-design/icons-vue/UpOutlined'
export { default as UploadOutlined } from '@ant-design/icons-vue/UploadOutlined'
export { default as UserOutlined } from '@ant-design/icons-vue/UserOutlined'
export { default as VideoCameraOutlined } from '@ant-design/icons-vue/VideoCameraOutlined'
export { default as VerticalAlignTopOutlined } from '@ant-design/icons-vue/VerticalAlignTopOutlined'
export { default as WarningFilled } from '@ant-design/icons-vue/WarningFilled'
export { default as WarningOutlined } from '@ant-design/icons-vue/WarningFilled'
export { default as WechatOutlined } from '@ant-design/icons-vue/WechatOutlined'
export { default as YoutubeOutlined } from '@ant-design/icons-vue/YoutubeOutlined'
export { default as ZoomInOutlined } from '@ant-design/icons-vue/ZoomInOutlined'
export { default as ZoomOutOutlined } from '@ant-design/icons-vue/ZoomOutOutlined'
