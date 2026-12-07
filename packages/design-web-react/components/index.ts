import getReactMajorVersion from './_util/getReactMajorVersion';
import warning from './_util/warning';

export type { Breakpoint } from './_util/responsiveObserver';
export type { GetProp, GetProps, GetRef } from './_util/type';

export { default as Affix } from './affix';
export type { AffixProps, AffixRef } from './affix';
export { SueIcon } from './_util/icon';
export type { SueIconProps } from './_util/icon';
export { default as Alert } from './alert';
export type { AlertProps, ErrorBoundaryProps } from './alert';
export { default as Anchor } from './anchor';
export type { AnchorLinkProps, AnchorProps } from './anchor';
export { default as App } from './app';
export type { AppProps } from './app';

import AutoComplete from './auto-complete';
export { AutoComplete };
export const AutoCompleteOption = AutoComplete.Option;
export type { AutoCompleteProps } from './auto-complete';

import Avatar from './avatar';
export { Avatar };
export const AvatarGroup = Avatar.Group;
export type { AvatarProps } from './avatar';

import Badge from './badge';
export { Badge };
export const BadgeRibbon = Badge.Ribbon;
export type { BadgeProps } from './badge';

export { default as BorderBeam } from './border-beam';
export type { BorderBeamColor, BorderBeamGradient, BorderBeamProps } from './border-beam';

import Breadcrumb from './breadcrumb';
export { Breadcrumb };
export type { BreadcrumbItemProps, BreadcrumbProps } from './breadcrumb';

export { default as Button, ButtonGroup, ButtonLoading } from './button';
export type {
  ButtonGroupConfirmButtonProps,
  ButtonGroupConfirmProps,
  ButtonGroupConfirmSize,
  ButtonLoadingProps,
  ButtonProps,
  ButtonSize,
} from './button';

export { default as Calendar } from './calendar';
export type { CalendarMode, CalendarProps } from './calendar';

import Card from './card';
export { Card };
export const CardGrid = Card.Grid;
export const CardMeta = Card.Meta;
export type { CardProps } from './card';
export type { CardMetaProps } from './card/CardMeta';

export { default as Carousel } from './carousel';
export type { CarouselProps } from './carousel';

import Cascader from './cascader';
export { Cascader };
export const CascaderPanel = Cascader.Panel;
export type { CascaderAutoProps, CascaderProps } from './cascader';
export type { CascaderPanelAutoProps, CascaderPanelProps } from './cascader/Panel';

import Checkbox from './checkbox';
export { Checkbox };
export const CheckboxGroup = Checkbox.Group;
export type {
  CheckboxChangeEvent,
  CheckboxOptionType,
  CheckboxProps,
  CheckboxRef,
} from './checkbox';

import Collapse from './collapse';
export { Collapse };
export const CollapsePanel = Collapse.Panel;
export type { CollapsePanelProps, CollapseProps } from './collapse';

export { default as ColorPicker } from './color-picker';
export type { ColorPickerProps } from './color-picker';

import ConfigProvider from './config-provider';
export { ConfigProvider };
export const useConfig = ConfigProvider.useConfig;
export type { ConfigProviderProps, ThemeConfig } from './config-provider';

import DatePicker from './date-picker';
export { DatePicker };
export const DateMonthPicker = DatePicker.MonthPicker;
export const DateQuarterPicker = DatePicker.QuarterPicker;
export const DateRangePicker = DatePicker.RangePicker;
export const DateWeekPicker = DatePicker.WeekPicker;
export const DateYearPicker = DatePicker.YearPicker;
export type { DatePickerProps } from './date-picker';

import Descriptions from './descriptions';
export { Descriptions };
export const DescriptionsItem = Descriptions.Item;
export type { DescriptionsProps } from './descriptions';

export { default as Divider } from './divider';
export type { DividerProps } from './divider';

export { default as Drawer, useDrawer } from './drawer';
export type { DrawerProps } from './drawer';

export { default as ContextMenu } from './context-menu';
export type { ContextMenuProps } from './context-menu';

export { default as Dropdown } from './dropdown';
export type {
  DropdownProps as DropDownProps,
  DropdownProps,
} from './dropdown';

export { default as Empty } from './empty';
export type { EmptyProps } from './empty';
export { default as Flex } from './flex';
export type { FlexProps, FlexContainer } from './flex/interface';

export { BackTop, default as FloatButton, FloatButtonGroup } from './float-button';
export type { FloatButtonGroupProps, FloatButtonProps, FloatButtonRef } from './float-button';

import Form from './form';
export { Form };
export const FormItem = Form.Item;
export type {
  FormInstance,
  FormItemProps,
  FormListFieldData,
  FormListOperation,
  FormProps,
  Rule as FormRule,
} from './form';

export { default as Col } from './col';
export type { ColProps } from './col';
export { default as Row } from './row';
export type { RowProps } from './row';
export { default as useBreakpoint } from './grid/hooks/useBreakpoint';

import Image from './image';
export { Image };
export const ImagePreviewGroup = Image.PreviewGroup;
export type { ImageProgressConfig, ImageProps, PlaceholderType } from './image';

import Input from './input';
export { Input };
export const InputOTP = Input.OTP;
export const InputPassword = Input.Password;
export const InputSearch = Input.Search;
export const TextArea = Input.TextArea;
export type { InputProps, InputRef } from './input';

export { default as InputNumber } from './input-number';
export type { InputNumberProps } from './input-number';

export {
  default as Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
  useLayoutSider,
} from './layout';
export type { LayoutProps, SiderProps } from './layout';

export { default as Masonry } from './masonry';
export type { MasonryProps } from './masonry';

import Mentions from './mentions';
export { Mentions };
export type { MentionProps, MentionsProps } from './mentions';

import Menu from './menu';
export { Menu };
export const MenuDivider = Menu.Divider;
export const MenuItem = Menu.Item;
export const MenuItemGroup = Menu.ItemGroup;
export const SubMenu = Menu.SubMenu;
export type { MenuItemProps, MenuProps, MenuRef, MenuTheme, SubMenuProps } from './menu';

import message from './message';
export { message };
export const useMessage = message.useMessage;
export type { ArgsProps as MessageArgsProps } from './message';

import Modal from './modal';
export { Modal };
export const useModal = Modal.useModal;
export type { ModalFuncProps, ModalLocale, ModalProps } from './modal';

import notification from './notification';
export { notification };
export const useNotification = notification.useNotification;
export type { ArgsProps as NotificationArgsProps } from './notification';

export { default as Pagination } from './pagination';
export type { PaginationProps } from './pagination';
export { default as Popconfirm } from './popconfirm';
export type { PopconfirmProps } from './popconfirm';
export { default as Popover } from './popover';
export type { PopoverProps } from './popover';
export { default as Progress } from './progress';
export type { ProgressProps } from './progress';
export { default as QRCode } from './qrcode';
export type { QRCodeProps, QRPropsCanvas, QRPropsSvg } from './qrcode/interface';

import Radio from './radio';
export { Radio };
export const RadioButton = Radio.Button;
export const RadioGroup = Radio.Group;
export type { RadioChangeEvent, RadioGroupProps, RadioProps } from './radio';

export { default as Rate } from './rate';
export type { RateProps } from './rate';
export { default as Segmented } from './segmented';
export type { SegmentedProps } from './segmented';

import Select from './select';
export { Select };
export const SelectOptGroup = Select.OptGroup;
export const SelectOption = Select.Option;
export type { RefSelectProps, SelectProps } from './select';

import Skeleton from './skeleton';
export { Skeleton };
export const SkeletonAvatar = Skeleton.Avatar;
export const SkeletonButton = Skeleton.Button;
export const SkeletonImage = Skeleton.Image;
export const SkeletonInput = Skeleton.Input;
export const SkeletonNode = Skeleton.Node;
export type { SkeletonProps } from './skeleton';

export { default as Slider } from './slider';
export type { SliderSingleProps } from './slider';

import Space from './space';
export { Space };
export const SpaceAddon = Space.Addon;
export const SpaceCompact = Space.Compact;
export type { SpaceProps } from './space';

export { default as Spin } from './spin';
export type { SpinProps } from './spin';

import Splitter from './splitter';
export { Splitter };
export const SplitterPanel = Splitter.Panel;
export type { SplitterProps, SplitterDraggerAccessibility, SplitterDraggerInfo } from './splitter';

import Statistic from './statistic';
export { Statistic };
export const StatisticTimer = Statistic.Timer;
export type { CountdownProps, StatisticProps, StatisticTimerProps } from './statistic';

export { default as Switch } from './switch';
export type { SwitchProps } from './switch';

import Table from './table';
export { Table };
export const TableColumn = Table.Column;
export const TableColumnGroup = Table.ColumnGroup;
export const TableSummary = Table.Summary;
export const TableSummaryCell = Table.Summary.Cell;
export const TableSummaryRow = Table.Summary.Row;
export type {
  ColumnGroupType as TableColumnGroupType,
  ColumnProps as TableColumnProps,
  ColumnsType as TableColumnsType,
  ColumnType as TableColumnType,
  TablePaginationConfig,
  TableProps,
} from './table';

import Tabs from './tabs';
export { Tabs };
export type { TabsProps } from './tabs';

import Tag from './tag';
export { Tag };
export const CheckableTag = Tag.CheckableTag;
export const CheckableTagGroup = Tag.CheckableTagGroup;
export type { TagProps, TagType } from './tag';

export { default as theme } from './theme';
export type { GlobalToken, MappingAlgorithm } from './theme';

import TimePicker from './time-picker';
export { TimePicker };
export const TimeRangePicker = TimePicker.RangePicker;
export type { TimePickerProps, TimeRangePickerProps } from './time-picker';

import Timeline from './timeline';
export { Timeline };
export type { TimelineItemProps, TimelineProps } from './timeline';

import Tooltip from './tooltip';
export { Tooltip };
export const UniqueProvider = Tooltip.UniqueProvider;
export type { TooltipProps } from './tooltip';

export { default as Tour } from './tour';
export type { TourProps, TourStepProps } from './tour/interface';
export { default as Transfer } from './transfer';
export type { TransferProps } from './transfer';

import Tree from './tree';
export { Tree };
export const DirectoryTree = Tree.DirectoryTree;
export type {
  DataNode as TreeDataNode,
  AntTreeNodeProps as TreeNodeProps,
  TreeProps,
} from './tree';

export { default as TreeSelect } from './tree-select';
export type { TreeSelectProps } from './tree-select';

export { EditableParagraph, default as EditableText } from './editable-text';
export type {
  EditableParagraphProps,
  EditableTextBaseProps,
  EditableTextProps,
} from './editable-text';

import Upload from './upload';
export { Upload };
export const UploadDragger = Upload.Dragger;
export type { DraggerProps, UploadFile, UploadProps } from './upload';

export { StyleProvider } from '@ant-design/cssinjs';

export { default as version } from './version';
export { default as Watermark } from './watermark';
export type { WatermarkContent, WatermarkFont, WatermarkProps, WatermarkText } from './watermark';

export const unstableSetRender: any = () => {
  warning(
    false,
    'compatible',
    `@w-sue/design-web-react supports React 18+ already; unstableSetRender is a no-op compatibility stub.`,
  );
};

if (process.env.NODE_ENV !== 'production') {
  const majorVersion = getReactMajorVersion();
  warning(
    majorVersion >= 18,
    'version',
    `@w-sue/design-web-react no longer supports React versions below 18. Please upgrade to React 18 or higher.`,
  );
}
