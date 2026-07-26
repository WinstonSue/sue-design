import * as React from 'react';
import { clsx } from 'clsx';

/**
 * Icon layer for Vue `_util/icons` parity.
 * Named icons re-export `@ant-design/icons` (same public names as design-web).
 * DesignIcon provides a lightweight `ycicon` class wrapper.
 */

export interface DesignIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name?: string;
  legacyName?: string;
  component?: React.ComponentType<any>;
  type?: string;
  twoToneColor?: string;
  spin?: boolean;
  rotate?: number;
}

let twoToneColor = '#1677ff';
let yuceIconSpriteLoaded = false;

function ensureYuceIconSprite() {
  if (yuceIconSpriteLoaded || typeof document === 'undefined') {
    return;
  }
  yuceIconSpriteLoaded = true;
  void import('@ylib/yucekj-icons').catch(() => {
    yuceIconSpriteLoaded = false;
  });
}

export function setTwoToneColor(color: string) {
  twoToneColor = color;
}

export function getTwoToneColor() {
  return twoToneColor;
}

export const DesignIcon: React.FC<DesignIconProps> = (props) => {
  const { name, legacyName, component: Comp, type, spin, rotate, className, style, twoToneColor: propColor, ...rest } = props;
  const classes = clsx(
    'ycicon',
    'yuce-icon',
    legacyName && `ycicon-${legacyName}`,
    spin && 'ycicon-spin',
    className,
  );
  const mergedStyle: React.CSSProperties = {
    ...style,
    ...(rotate === undefined ? undefined : { transform: `rotate(${rotate}deg)` }),
  };
  if (Comp) {
    return <Comp className={classes} style={mergedStyle} {...rest} />;
  }

  const iconKey = type || name;
  if (iconKey) {
    ensureYuceIconSprite();
    const href = `#yuce-${iconKey}`;
    return (
      <svg
        className={classes}
        style={mergedStyle}
        aria-hidden={(rest['aria-hidden'] as boolean | undefined) ?? true}
        focusable="false"
        width="1em"
        height="1em"
        fill={propColor || twoToneColor || 'currentColor'}
        {...(rest as any)}
      >
        <use href={href} xlinkHref={href} />
      </svg>
    );
  }

  return (
    <span
      className={classes}
      style={mergedStyle}
      aria-hidden={rest['aria-hidden'] ?? true}
      {...rest}
    />
  );
};

DesignIcon.displayName = 'DesignIcon';
export const Icon = DesignIcon;
export default Icon;

export function createFromIconfontCN() {
  const IconFont: React.FC<{ type?: string; className?: string; style?: React.CSSProperties }> = (props) => (
    <DesignIcon {...props} name={props.type} legacyName={props.type?.replace(/^icon-/, '')} />
  );
  IconFont.displayName = 'YcIconFont';
  return IconFont;
}

export { default as AppstoreOutlined } from '@ant-design/icons/AppstoreOutlined';
export { default as AlertOutlined } from '@ant-design/icons/AlertOutlined';
export { default as AlertFilled } from '@ant-design/icons/AlertOutlined';
export { default as AlipayCircleOutlined } from '@ant-design/icons/AlipayCircleOutlined';
export { default as AndroidOutlined } from '@ant-design/icons/AndroidOutlined';
export { default as AntDesignOutlined } from '@ant-design/icons/AntDesignOutlined';
export { default as AppleOutlined } from '@ant-design/icons/AppleOutlined';
export { default as ArrowDownOutlined } from '@ant-design/icons/ArrowDownOutlined';
export { default as ArrowUpOutlined } from '@ant-design/icons/ArrowUpOutlined';
export { default as AudioOutlined } from '@ant-design/icons/AudioOutlined';
export { default as BarChartOutlined } from '@ant-design/icons/BarChartOutlined';
export { default as BarsOutlined } from '@ant-design/icons/BarsOutlined';
export { default as BgColorsOutlined } from '@ant-design/icons/BgColorsOutlined';
export { default as BorderBottomOutlined } from '@ant-design/icons/BorderBottomOutlined';
export { default as BorderTopOutlined } from '@ant-design/icons/BorderTopOutlined';
export { default as BugOutlined } from '@ant-design/icons/BugOutlined';
export { default as BulbOutlined } from '@ant-design/icons/BulbOutlined';
export { default as CalendarOutlined } from '@ant-design/icons/CalendarOutlined';
export { default as CaretDownFilled } from '@ant-design/icons/CaretDownFilled';
export { default as CaretDownOutlined } from '@ant-design/icons/CaretDownOutlined';
export { default as CaretRightOutlined } from '@ant-design/icons/CaretRightOutlined';
export { default as CaretUpOutlined } from '@ant-design/icons/CaretUpOutlined';
export { default as CarryOutOutlined } from '@ant-design/icons/CarryOutOutlined';
export { default as CheckCircleFilled } from '@ant-design/icons/CheckCircleFilled';
export { default as CheckCircleOutlined } from '@ant-design/icons/CheckCircleFilled';
export { default as CheckCircleTwoTone } from '@ant-design/icons/CheckCircleTwoTone';
export { default as CheckOutlined } from '@ant-design/icons/CheckOutlined';
export { default as ClockCircleFilled } from '@ant-design/icons/ClockCircleFilled';
export { default as ClockCircleOutlined } from '@ant-design/icons/ClockCircleOutlined';
export { default as CloseCircleFilled } from '@ant-design/icons/CloseCircleFilled';
export { default as CloseCircleOutlined } from '@ant-design/icons/CloseCircleFilled';
export { default as CloseOutlined } from '@ant-design/icons/CloseOutlined';
export { default as CloseSquareFilled } from '@ant-design/icons/CloseSquareFilled';
export { default as CloudOutlined } from '@ant-design/icons/CloudOutlined';
export { default as CommentOutlined } from '@ant-design/icons/CommentOutlined';
export { default as CompressOutlined } from '@ant-design/icons/CompressOutlined';
export { default as ContainerOutlined } from '@ant-design/icons/ContainerOutlined';
export { default as CopyOutlined } from '@ant-design/icons/CopyOutlined';
export { default as CustomerServiceOutlined } from '@ant-design/icons/CustomerServiceOutlined';
export { default as DeleteOutlined } from '@ant-design/icons/DeleteOutlined';
export { default as DesktopOutlined } from '@ant-design/icons/DesktopOutlined';
export { default as DotChartOutlined } from '@ant-design/icons/DotChartOutlined';
export { default as DoubleLeftOutlined } from '@ant-design/icons/DoubleLeftOutlined';
export { default as DoubleRightOutlined } from '@ant-design/icons/DoubleRightOutlined';
export { default as DownOutlined } from '@ant-design/icons/DownOutlined';
export { default as DownloadOutlined } from '@ant-design/icons/DownloadOutlined';
export { default as EditOutlined } from '@ant-design/icons/EditOutlined';
export { default as EllipsisOutlined } from '@ant-design/icons/EllipsisOutlined';
export { default as EnterOutlined } from '@ant-design/icons/EnterOutlined';
export { default as ExclamationCircleFilled } from '@ant-design/icons/ExclamationCircleFilled';
export { default as ExclamationCircleOutlined } from '@ant-design/icons/ExclamationCircleFilled';
export { default as EyeInvisibleOutlined } from '@ant-design/icons/EyeInvisibleOutlined';
export { default as EyeOutlined } from '@ant-design/icons/EyeOutlined';
export { default as EyeTwoTone } from '@ant-design/icons/EyeOutlined';
export { default as FacebookOutlined } from '@ant-design/icons/FacebookOutlined';
export { default as FileExcelTwoTone } from '@ant-design/icons/FileExcelTwoTone';
export { default as FileOutlined } from '@ant-design/icons/FileOutlined';
export { default as FilePdfTwoTone } from '@ant-design/icons/FilePdfTwoTone';
export { default as FileTextOutlined } from '@ant-design/icons/FileTextOutlined';
export { default as FileTwoTone } from '@ant-design/icons/FileTwoTone';
export { default as FileWordTwoTone } from '@ant-design/icons/FileWordTwoTone';
export { default as FilterFilled } from '@ant-design/icons/FilterFilled';
export { default as FormOutlined } from '@ant-design/icons/FormOutlined';
export { default as FolderOpenOutlined } from '@ant-design/icons/FolderOpenOutlined';
export { default as FolderOutlined } from '@ant-design/icons/FolderOutlined';
export { default as FrownFilled } from '@ant-design/icons/FrownFilled';
export { default as FrownOutlined } from '@ant-design/icons/FrownFilled';
export { default as HeartOutlined } from '@ant-design/icons/HeartOutlined';
export { default as HeartTwoTone } from '@ant-design/icons/HeartOutlined';
export { default as HighlightOutlined } from '@ant-design/icons/HighlightOutlined';
export { default as HolderOutlined } from '@ant-design/icons/HolderOutlined';
export { default as HomeOutlined } from '@ant-design/icons/HomeOutlined';
export { default as InfoCircleFilled } from '@ant-design/icons/InfoCircleFilled';
export { default as InboxOutlined } from '@ant-design/icons/InboxOutlined';
export { default as InfoCircleOutlined } from '@ant-design/icons/InfoCircleFilled';
export { default as LaptopOutlined } from '@ant-design/icons/LaptopOutlined';
export { default as LeftOutlined } from '@ant-design/icons/LeftOutlined';
export { default as LikeOutlined } from '@ant-design/icons/LikeOutlined';
export { default as LineChartOutlined } from '@ant-design/icons/LineChartOutlined';
export { default as LinkOutlined } from '@ant-design/icons/LinkOutlined';
export { default as LinkedinOutlined } from '@ant-design/icons/LinkedinOutlined';
export { default as LoadingOutlined } from '@ant-design/icons/LoadingOutlined';
export { default as LockOutlined } from '@ant-design/icons/LockOutlined';
export { default as LogoutOutlined } from '@ant-design/icons/LogoutOutlined';
export { default as MailOutlined } from '@ant-design/icons/MailOutlined';
export { default as MehOutlined } from '@ant-design/icons/MehOutlined';
export { default as MenuFoldOutlined } from '@ant-design/icons/MenuFoldOutlined';
export { default as MenuUnfoldOutlined } from '@ant-design/icons/MenuUnfoldOutlined';
export { default as MessageOutlined } from '@ant-design/icons/MessageOutlined';
export { default as MinusCircleOutlined } from '@ant-design/icons/MinusCircleOutlined';
export { default as MinusOutlined } from '@ant-design/icons/MinusOutlined';
export { default as MinusSquareOutlined } from '@ant-design/icons/MinusSquareOutlined';
export { default as MobileOutlined } from '@ant-design/icons/MobileOutlined';
export { default as MoonOutlined } from '@ant-design/icons/MoonOutlined';
export { default as NotificationOutlined } from '@ant-design/icons/NotificationOutlined';
export { default as PaperClipOutlined } from '@ant-design/icons/PaperClipOutlined';
export { default as PictureTwoTone } from '@ant-design/icons/PictureTwoTone';
export { default as PieChartOutlined } from '@ant-design/icons/PieChartOutlined';
export { default as PlusOutlined } from '@ant-design/icons/PlusOutlined';
export { default as PlusSquareOutlined } from '@ant-design/icons/PlusSquareOutlined';
export { default as PoweroffOutlined } from '@ant-design/icons/PoweroffOutlined';
export { default as ProfileOutlined } from '@ant-design/icons/ProfileOutlined';
export { default as PushpinOutlined } from '@ant-design/icons/PushpinOutlined';
export { default as QuestionCircleOutlined } from '@ant-design/icons/QuestionCircleOutlined';
export { default as QuestionOutlined } from '@ant-design/icons/QuestionOutlined';
export { default as RadiusBottomleftOutlined } from '@ant-design/icons/RadiusBottomleftOutlined';
export { default as RadiusBottomrightOutlined } from '@ant-design/icons/RadiusBottomrightOutlined';
export { default as RadiusUpleftOutlined } from '@ant-design/icons/RadiusUpleftOutlined';
export { default as RadiusUprightOutlined } from '@ant-design/icons/RadiusUprightOutlined';
export { default as ReloadOutlined } from '@ant-design/icons/ReloadOutlined';
export { default as RightOutlined } from '@ant-design/icons/RightOutlined';
export { default as RocketOutlined } from '@ant-design/icons/RocketOutlined';
export { default as RotateLeftOutlined } from '@ant-design/icons/RotateLeftOutlined';
export { default as RotateRightOutlined } from '@ant-design/icons/RotateRightOutlined';
export { default as SaveOutlined } from '@ant-design/icons/SaveOutlined';
export { default as SearchOutlined } from '@ant-design/icons/SearchOutlined';
export { default as SettingFilled } from '@ant-design/icons/SettingFilled';
export { default as SettingOutlined } from '@ant-design/icons/SettingOutlined';
export { default as ShareAltOutlined } from '@ant-design/icons/ShareAltOutlined';
export { default as ShopOutlined } from '@ant-design/icons/ShopOutlined';
export { default as SmileFilled } from '@ant-design/icons/SmileFilled';
export { default as SmileOutlined } from '@ant-design/icons/SmileOutlined';
export { default as SmileTwoTone } from '@ant-design/icons/SmileOutlined';
export { default as SolutionOutlined } from '@ant-design/icons/SolutionOutlined';
export { default as StarFilled } from '@ant-design/icons/StarFilled';
export { default as StarOutlined } from '@ant-design/icons/StarFilled';
export { default as StarTwoTone } from '@ant-design/icons/StarFilled';
export { default as SunOutlined } from '@ant-design/icons/SunOutlined';
export { default as SwapOutlined } from '@ant-design/icons/SwapOutlined';
export { default as SwapRightOutlined } from '@ant-design/icons/SwapRightOutlined';
export { default as SyncOutlined } from '@ant-design/icons/SyncOutlined';
export { default as TeamOutlined } from '@ant-design/icons/TeamOutlined';
export { default as ThunderboltOutlined } from '@ant-design/icons/ThunderboltOutlined';
export { default as TwitterOutlined } from '@ant-design/icons/TwitterOutlined';
export { default as UndoOutlined } from '@ant-design/icons/UndoOutlined';
export { default as UpOutlined } from '@ant-design/icons/UpOutlined';
export { default as UploadOutlined } from '@ant-design/icons/UploadOutlined';
export { default as UserOutlined } from '@ant-design/icons/UserOutlined';
export { default as VideoCameraOutlined } from '@ant-design/icons/VideoCameraOutlined';
export { default as VerticalAlignTopOutlined } from '@ant-design/icons/VerticalAlignTopOutlined';
export { default as WarningFilled } from '@ant-design/icons/WarningFilled';
export { default as WarningOutlined } from '@ant-design/icons/WarningFilled';
export { default as WechatOutlined } from '@ant-design/icons/WechatOutlined';
export { default as YoutubeOutlined } from '@ant-design/icons/YoutubeOutlined';
export { default as ZoomInOutlined } from '@ant-design/icons/ZoomInOutlined';
export { default as ZoomOutOutlined } from '@ant-design/icons/ZoomOutOutlined';
