import type {ComponentSpec} from "./types.ts";
import {defineComponent, sizePresets, statePresets, variantSchemas} from "./presets.ts";

export const components = {
    Alert: defineComponent({
        componentType: "Alert",
        variants: [
            "success",
            "info",
            "warning",
            "error"
        ],
        states: [
            "default",
            "closable"
        ],
        slotSchema: {
            "message": {
                "kind": "text",
                "targetNodeName": "Message",
                "sourcePath": "props.message"
            },
            "description": {
                "kind": "text",
                "targetNodeName": "Description",
                "sourcePath": "props.description"
            }
        },
        tokenUsage: {
            "padding": "Alert.defaultPadding",
            "descriptionFontSize": "Alert.descriptionFontSize",
            "border": "colorBorderSecondary"
        },
        props: [
            "type",
            "message",
            "description",
            "showIcon",
            "closable",
            "banner"
        ],
    }),
    Anchor: defineComponent({
        componentType: "Anchor",
        variants: [
            "default",
            "horizontal"
        ],
        states: statePresets.activeOnly,
        tokenUsage: {
            "linkColor": "colorTextSecondary",
            "activeColor": "colorPrimary",
            "bg": "colorBgContainer"
        },
        props: [
            "items",
            "offsetTop",
            "bounds",
            "targetOffset",
            "showInkInFixed"
        ],
    }),
    AutoComplete: defineComponent({
        componentType: "AutoComplete",
        variants: [
            "outlined",
            "filled",
            "borderless"
        ],
        states: statePresets.formControl,
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "colorPrimary",
            "height": "controlHeight"
        },
        props: [
            "value",
            "options",
            "placeholder",
            "allowClear",
            "disabled",
            "status"
        ],
    }),
    Avatar: defineComponent({
        componentType: "Avatar",
        variants: [
            "circle",
            "square"
        ],
        tokenUsage: {
            "bg": "colorFill",
            "textColor": "colorText",
            "radius": "borderRadius"
        },
        props: [
            "src",
            "icon",
            "size",
            "shape",
            "alt"
        ],
    }),
    Badge: defineComponent({
        componentType: "Badge",
        variants: [
            "count",
            "dot",
            "status",
            "ribbon"
        ],
        tokenUsage: {
            "color": "colorError",
            "textColor": "colorWhite",
            "bg": "colorError"
        },
        props: [
            "count",
            "showZero",
            "dot",
            "status",
            "text",
            "offset"
        ],
    }),
    Breadcrumb: defineComponent({
        componentType: "Breadcrumb",
        variants: [
            "default",
            "separator"
        ],
        states: statePresets.disabledOnly,
        tokenUsage: {
            "textColor": "colorTextDescription",
            "lastItemColor": "colorText",
            "linkHover": "colorPrimaryHover"
        },
        props: [
            "items",
            "separator",
            "routes",
            "params"
        ],
    }),
    Button: defineComponent({
        componentType: "Button",
        variants: [
            "primary",
            "default",
            "dashed",
            "text",
            "link"
        ],
        states: [
            "default",
            "hover",
            "active",
            "disabled",
            "loading"
        ],
        slotSchema: {
            "default": {
                "kind": "text",
                "targetNodeName": "Label",
                "sourcePath": "props.label"
            },
            "icon": {
                "kind": "icon",
                "targetNodeName": "Icon",
                "sourcePath": "props.icon"
            }
        },
        tokenUsage: {
            "radius": "borderRadius",
            "height": "controlHeight",
            "background": "colorPrimary",
            "backgroundHover": "colorPrimaryHover"
        },
        props: [
            "label",
            "icon",
            "type",
            "size",
            "block",
            "danger",
            "loading",
            "disabled"
        ],
    }),
    Calendar: defineComponent({
        componentType: "Calendar",
        variantSchema: variantSchemas.mode,
        variants: [
            "month",
            "year"
        ],
        sizes: sizePresets.mediumLarge,
        tokenUsage: {
            "bg": "colorBgContainer",
            "border": "colorBorderSecondary",
            "activeBg": "controlItemBgActive"
        },
        props: [
            "value",
            "mode",
            "fullscreen",
            "validRange"
        ],
    }),
    Card: defineComponent({
        componentType: "Card",
        variants: [
            "default",
            "inner",
            "borderless"
        ],
        sizes: sizePresets.smallMedium,
        states: [
            "default",
            "hover"
        ],
        slotSchema: {
            "title": {
                "kind": "text",
                "targetNodeName": "Title",
                "sourcePath": "props.title"
            },
            "extra": {
                "kind": "node",
                "targetNodeName": "Extra",
                "sourcePath": "props.extra"
            }
        },
        tokenUsage: {
            "headerBg": "Card.headerBg",
            "bodyPadding": "Card.bodyPadding",
            "bg": "colorBgContainer"
        },
        props: [
            "title",
            "extra",
            "bordered",
            "hoverable",
            "size",
            "loading"
        ],
    }),
    Carousel: defineComponent({
        componentType: "Carousel",
        variants: [
            "default",
            "fade"
        ],
        sizes: sizePresets.mediumLarge,
        tokenUsage: {
            "dotColor": "colorFillSecondary",
            "dotActiveColor": "colorPrimary",
            "bg": "colorBgContainer"
        },
        props: [
            "autoplay",
            "effect",
            "dots",
            "draggable",
            "easing"
        ],
    }),
    Cascader: defineComponent({
        componentType: "Cascader",
        variants: [
            "outlined",
            "filled",
            "borderless"
        ],
        states: statePresets.formControl,
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "colorPrimary",
            "bg": "colorBgContainer"
        },
        props: [
            "value",
            "options",
            "multiple",
            "showSearch",
            "allowClear",
            "disabled",
            "status"
        ],
    }),
    Checkbox: defineComponent({
        componentType: "Checkbox",
        variants: [
            "default",
            "group",
            "card"
        ],
        states: [
            "default",
            "checked",
            "indeterminate",
            "disabled"
        ],
        slotSchema: {
            "default": {
                "kind": "text",
                "targetNodeName": "Label",
                "sourcePath": "props.label"
            }
        },
        tokenUsage: {
            "activeColor": "colorPrimary",
            "border": "colorBorder",
            "textColor": "colorText"
        },
        props: [
            "label",
            "checked",
            "indeterminate",
            "disabled",
            "value"
        ],
    }),
    Collapse: defineComponent({
        componentType: "Collapse",
        variants: [
            "default",
            "borderless",
            "ghost"
        ],
        states: statePresets.activeDisabled,
        tokenUsage: {
            "headerBg": "colorFillQuaternary",
            "contentBg": "colorBgContainer",
            "border": "colorBorderSecondary"
        },
        props: [
            "items",
            "accordion",
            "activeKey",
            "bordered",
            "ghost"
        ],
    }),
    ColorPicker: defineComponent({
        componentType: "ColorPicker",
        variants: [
            "default",
            "text"
        ],
        states: statePresets.disabledOnly,
        tokenUsage: {
            "bg": "colorBgContainer",
            "border": "colorBorder",
            "shadow": "boxShadowSecondary"
        },
        props: [
            "value",
            "defaultValue",
            "format",
            "showText",
            "disabled",
            "presets"
        ],
    }),
    DatePicker: defineComponent({
        componentType: "DatePicker",
        variantSchema: variantSchemas.picker,
        variants: [
            "date",
            "week",
            "month",
            "quarter",
            "year",
            "range"
        ],
        states: statePresets.formControl,
        tokenUsage: {
            "cellHoverBg": "DatePicker.cellHoverBg",
            "rangeBg": "DatePicker.cellActiveWithRangeBg",
            "border": "colorBorder"
        },
        props: [
            "value",
            "picker",
            "format",
            "showTime",
            "disabled",
            "status",
            "allowClear"
        ],
    }),
    Descriptions: defineComponent({
        componentType: "Descriptions",
        variantSchema: variantSchemas.layout,
        variants: [
            "horizontal",
            "vertical",
            "bordered"
        ],
        tokenUsage: {
            "titleColor": "colorText",
            "labelBg": "colorFillSecondary",
            "border": "colorSplit"
        },
        props: [
            "items",
            "title",
            "column",
            "layout",
            "bordered",
            "size"
        ],
    }),
    Divider: defineComponent({
        componentType: "Divider",
        variants: [
            "horizontal",
            "vertical",
            "plain"
        ],
        slotSchema: {
            "default": {
                "kind": "text",
                "targetNodeName": "Label",
                "sourcePath": "props.text"
            }
        },
        tokenUsage: {
            "lineColor": "colorSplit",
            "textColor": "colorTextSecondary",
            "margin": "marginSM"
        },
        props: [
            "type",
            "orientation",
            "orientationMargin",
            "dashed",
            "plain",
            "text"
        ],
    }),
    Drawer: defineComponent({
        componentType: "Drawer",
        variantSchema: variantSchemas.placement,
        variants: [
            "left",
            "right",
            "top",
            "bottom"
        ],
        states: statePresets.openOnly,
        tokenUsage: {
            "bg": "colorBgElevated",
            "maskBg": "colorBgMask",
            "shadow": "boxShadowSecondary"
        },
        props: [
            "open",
            "title",
            "placement",
            "width",
            "height",
            "closable",
            "maskClosable"
        ],
    }),
    Dropdown: defineComponent({
        componentType: "Dropdown",
        variantSchema: variantSchemas.trigger,
        variants: [
            "hover",
            "click",
            "contextMenu"
        ],
        states: [
            "default",
            "open",
            "disabled"
        ],
        slotSchema: {
            "default": {
                "kind": "node",
                "targetNodeName": "Trigger",
                "sourcePath": "props.triggerNode"
            },
            "overlay": {
                "kind": "node",
                "targetNodeName": "Overlay",
                "sourcePath": "props.overlay"
            }
        },
        tokenUsage: {
            "popupBg": "colorBgElevated",
            "padding": "Dropdown.paddingBlock",
            "zIndex": "Dropdown.zIndexPopup"
        },
        props: [
            "trigger",
            "menu",
            "placement",
            "arrow",
            "disabled",
            "open"
        ],
    }),
    Empty: defineComponent({
        componentType: "Empty",
        variants: [
            "default",
            "simple"
        ],
        slotSchema: {
            "description": {
                "kind": "text",
                "targetNodeName": "Description",
                "sourcePath": "props.description"
            }
        },
        tokenUsage: {
            "textColor": "colorTextDescription",
            "imageColor": "colorFill",
            "margin": "marginLG"
        },
        props: [
            "description",
            "image",
            "imageStyle"
        ],
    }),
    Flex: defineComponent({
        componentType: "Flex",
        variantSchema: variantSchemas.direction,
        variants: [
            "row",
            "column",
            "row-reverse",
            "column-reverse"
        ],
        tokenUsage: {
            "gap": "Flex.gap",
            "padding": "paddingSM"
        },
        props: [
            "vertical",
            "wrap",
            "justify",
            "align",
            "gap",
            "flex"
        ],
    }),
    FloatButton: defineComponent({
        componentType: "FloatButton",
        variants: [
            "default",
            "primary"
        ],
        sizes: sizePresets.mediumLarge,
        states: [
            "default",
            "hover",
            "active",
            "disabled"
        ],
        slotSchema: {
            "icon": {
                "kind": "icon",
                "targetNodeName": "Icon",
                "sourcePath": "props.icon"
            },
            "description": {
                "kind": "text",
                "targetNodeName": "Description",
                "sourcePath": "props.description"
            }
        },
        tokenUsage: {
            "bg": "colorBgElevated",
            "shadow": "boxShadow",
            "radius": "borderRadiusLG"
        },
        props: [
            "type",
            "shape",
            "icon",
            "description",
            "tooltip",
            "href",
            "badge"
        ],
    }),
    Form: defineComponent({
        componentType: "Form",
        variantSchema: variantSchemas.layout,
        variants: [
            "horizontal",
            "vertical",
            "inline"
        ],
        states: [
            "default",
            "error",
            "disabled"
        ],
        tokenUsage: {
            "labelColor": "Form.labelColor",
            "itemMarginBottom": "Form.itemMarginBottom",
            "requiredMark": "Form.labelRequiredMarkColor"
        },
        props: [
            "model",
            "layout",
            "labelCol",
            "wrapperCol",
            "colon",
            "requiredMark",
            "size",
            "disabled"
        ],
    }),
    Grid: defineComponent({
        componentType: "Grid",
        variants: [
            "row",
            "col"
        ],
        sizes: sizePresets.extended,
        tokenUsage: {
            "gutter": "margin",
            "padding": "padding"
        },
        props: [
            "span",
            "offset",
            "order",
            "pull",
            "push",
            "gutter",
            "justify",
            "align"
        ],
    }),
    Icon: defineComponent({
        componentType: "Icon",
        variantSchema: variantSchemas.theme,
        variants: [
            "outlined",
            "filled",
            "twoTone"
        ],
        states: statePresets.disabledOnly,
        tokenUsage: {
            "color": "colorText",
            "colorActive": "colorPrimary",
            "fontSize": "fontSize"
        },
        props: [
            "name",
            "theme",
            "rotate",
            "spin",
            "twoToneColor"
        ],
    }),
    Image: defineComponent({
        componentType: "Image",
        variants: [
            "default",
            "preview"
        ],
        states: [
            "default",
            "loading",
            "error"
        ],
        tokenUsage: {
            "bg": "colorFillTertiary",
            "border": "colorBorderSecondary",
            "radius": "borderRadius"
        },
        props: [
            "src",
            "alt",
            "width",
            "height",
            "preview",
            "fallback"
        ],
    }),
    Input: defineComponent({
        componentType: "Input",
        variants: [
            "outlined",
            "filled",
            "borderless",
            "textarea",
            "password",
            "search"
        ],
        states: statePresets.formControl,
        slotSchema: {
            "prefix": {
                "kind": "text",
                "targetNodeName": "Prefix",
                "sourcePath": "props.prefix"
            },
            "suffix": {
                "kind": "text",
                "targetNodeName": "Suffix",
                "sourcePath": "props.suffix"
            }
        },
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "Input.activeBorderColor",
            "height": "controlHeight"
        },
        props: [
            "value",
            "placeholder",
            "allowClear",
            "maxlength",
            "prefix",
            "suffix",
            "showCount",
            "status",
            "disabled"
        ],
    }),
    InputNumber: defineComponent({
        componentType: "InputNumber",
        variants: [
            "outlined",
            "filled",
            "borderless"
        ],
        states: statePresets.formControl,
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "colorPrimary",
            "height": "controlHeight"
        },
        props: [
            "value",
            "min",
            "max",
            "step",
            "precision",
            "formatter",
            "parser",
            "disabled",
            "status"
        ],
    }),
    Layout: defineComponent({
        componentType: "Layout",
        variants: [
            "default",
            "header-content",
            "sider-content",
            "header-sider-content-footer"
        ],
        sizes: sizePresets.mediumLarge,
        tokenUsage: {
            "headerBg": "Layout.headerBg",
            "siderBg": "Layout.siderBg",
            "bodyBg": "Layout.bodyBg",
            "footerBg": "Layout.footerBg"
        },
        props: [
            "hasSider",
            "width",
            "collapsed",
            "breakpoint",
            "theme"
        ],
    }),
    List: defineComponent({
        componentType: "List",
        variants: [
            "default",
            "bordered",
            "split"
        ],
        states: statePresets.loadingOnly,
        tokenUsage: {
            "itemPadding": "paddingSM",
            "border": "colorBorderSecondary",
            "headerBg": "colorBgContainer"
        },
        props: [
            "dataSource",
            "renderItem",
            "pagination",
            "bordered",
            "size",
            "loading"
        ],
    }),
    Masonry: defineComponent({
        componentType: "Masonry",
        variants: [
            "default"
        ],
        sizes: sizePresets.mediumLarge,
        tokenUsage: {
            "gap": "marginSM",
            "bg": "colorBgContainer"
        },
        props: [
            "columns",
            "gutter",
            "items"
        ],
    }),
    Mentions: defineComponent({
        componentType: "Mentions",
        variants: [
            "outlined",
            "filled",
            "borderless"
        ],
        states: [
            "default",
            "focus",
            "disabled"
        ],
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "colorPrimary",
            "bg": "colorBgContainer"
        },
        props: [
            "value",
            "options",
            "prefix",
            "split",
            "placeholder",
            "disabled",
            "status"
        ],
    }),
    Menu: defineComponent({
        componentType: "Menu",
        variantSchema: variantSchemas.mode,
        variants: [
            "horizontal",
            "vertical",
            "inline"
        ],
        states: statePresets.selectedDisabled,
        tokenUsage: {
            "itemBg": "Menu.itemBg",
            "itemColor": "Menu.itemColor",
            "itemSelectedBg": "Menu.itemSelectedBg"
        },
        props: [
            "items",
            "mode",
            "theme",
            "selectedKeys",
            "openKeys",
            "inlineCollapsed"
        ],
    }),
    Message: defineComponent({
        componentType: "Message",
        variants: [
            "success",
            "info",
            "warning",
            "error",
            "loading"
        ],
        sizes: sizePresets.mediumOnly,
        states: statePresets.openOnly,
        tokenUsage: {
            "bg": "colorBgElevated",
            "textColor": "colorText",
            "shadow": "boxShadowSecondary"
        },
        props: [
            "type",
            "content",
            "duration",
            "key",
            "icon"
        ],
    }),
    Modal: defineComponent({
        componentType: "Modal",
        variants: [
            "default",
            "confirm",
            "info",
            "success",
            "warning",
            "error"
        ],
        states: [
            "default",
            "open",
            "loading"
        ],
        tokenUsage: {
            "contentBg": "Modal.contentBg",
            "headerBg": "Modal.headerBg",
            "radius": "Modal.borderRadiusLG"
        },
        props: [
            "open",
            "title",
            "content",
            "okText",
            "cancelText",
            "confirmLoading",
            "width",
            "centered"
        ],
    }),
    Notification: defineComponent({
        componentType: "Notification",
        variants: [
            "success",
            "info",
            "warning",
            "error"
        ],
        sizes: sizePresets.mediumOnly,
        states: statePresets.openOnly,
        tokenUsage: {
            "bg": "colorBgElevated",
            "textColor": "colorText",
            "shadow": "boxShadowSecondary"
        },
        props: [
            "type",
            "message",
            "description",
            "duration",
            "placement",
            "key",
            "btn"
        ],
    }),
    Pagination: defineComponent({
        componentType: "Pagination",
        variants: [
            "default",
            "simple",
            "mini"
        ],
        sizes: sizePresets.smallMedium,
        states: statePresets.disabledOnly,
        tokenUsage: {
            "itemBg": "Pagination.itemBg",
            "itemActiveBg": "Pagination.itemActiveBg",
            "itemSize": "Pagination.itemSize"
        },
        props: [
            "current",
            "pageSize",
            "total",
            "showSizeChanger",
            "showQuickJumper",
            "disabled"
        ],
    }),
    Popconfirm: defineComponent({
        componentType: "Popconfirm",
        variantSchema: variantSchemas.placement,
        variants: [
            "top",
            "left",
            "right",
            "bottom"
        ],
        states: statePresets.openOnly,
        tokenUsage: {
            "bg": "colorBgElevated",
            "textColor": "colorText",
            "shadow": "boxShadowSecondary"
        },
        props: [
            "title",
            "description",
            "okText",
            "cancelText",
            "open",
            "placement",
            "okType"
        ],
    }),
    Popover: defineComponent({
        componentType: "Popover",
        variantSchema: variantSchemas.placement,
        variants: [
            "top",
            "left",
            "right",
            "bottom"
        ],
        states: statePresets.openOnly,
        slotSchema: {
            "content": {
                "kind": "node",
                "targetNodeName": "Content",
                "sourcePath": "props.content"
            }
        },
        tokenUsage: {
            "bg": "colorBgElevated",
            "textColor": "colorText",
            "shadow": "boxShadowSecondary"
        },
        props: [
            "content",
            "title",
            "trigger",
            "placement",
            "open"
        ],
    }),
    Progress: defineComponent({
        componentType: "Progress",
        variants: [
            "line",
            "circle",
            "dashboard"
        ],
        states: [
            "default",
            "success",
            "exception",
            "active"
        ],
        tokenUsage: {
            "successColor": "colorSuccess",
            "exceptionColor": "colorError",
            "trailColor": "colorFillSecondary"
        },
        props: [
            "percent",
            "status",
            "type",
            "showInfo",
            "strokeWidth",
            "steps"
        ],
    }),
    QRCode: defineComponent({
        componentType: "QRCode",
        variants: [
            "default",
            "canvas",
            "svg"
        ],
        states: [
            "default",
            "expired"
        ],
        tokenUsage: {
            "fgColor": "colorText",
            "bgColor": "colorBgContainer",
            "border": "colorBorderSecondary"
        },
        props: [
            "value",
            "size",
            "color",
            "bgColor",
            "icon",
            "errorLevel"
        ],
    }),
    Radio: defineComponent({
        componentType: "Radio",
        variants: [
            "default",
            "button"
        ],
        states: [
            "default",
            "checked",
            "disabled"
        ],
        slotSchema: {
            "default": {
                "kind": "text",
                "targetNodeName": "Label",
                "sourcePath": "props.label"
            }
        },
        tokenUsage: {
            "activeColor": "colorPrimary",
            "border": "colorBorder",
            "textColor": "colorText"
        },
        props: [
            "value",
            "checked",
            "disabled",
            "optionType",
            "buttonStyle",
            "name",
            "label"
        ],
    }),
    Rate: defineComponent({
        componentType: "Rate",
        variants: [
            "default",
            "allowHalf"
        ],
        states: statePresets.disabledOnly,
        tokenUsage: {
            "activeColor": "colorWarning",
            "inactiveColor": "colorFill",
            "fontSize": "fontSizeLG"
        },
        props: [
            "value",
            "count",
            "allowHalf",
            "allowClear",
            "disabled",
            "tooltips"
        ],
    }),
    Segmented: defineComponent({
        componentType: "Segmented",
        variants: [
            "default",
            "block"
        ],
        states: statePresets.activeDisabled,
        tokenUsage: {
            "bg": "colorFillQuaternary",
            "activeBg": "colorBgContainer",
            "activeColor": "colorText"
        },
        props: [
            "options",
            "value",
            "block",
            "size",
            "disabled"
        ],
    }),
    Select: defineComponent({
        componentType: "Select",
        variants: [
            "outlined",
            "filled",
            "borderless",
            "multiple",
            "tags"
        ],
        states: statePresets.formControl,
        slotSchema: {
            "prefix": {
                "kind": "node",
                "targetNodeName": "Prefix",
                "sourcePath": "props.prefix"
            },
            "suffixIcon": {
                "kind": "icon",
                "targetNodeName": "SuffixIcon",
                "sourcePath": "props.suffixIcon"
            }
        },
        tokenUsage: {
            "optionSelectedBg": "Select.optionSelectedBg",
            "optionActiveBg": "Select.optionActiveBg",
            "border": "colorBorder"
        },
        props: [
            "value",
            "options",
            "placeholder",
            "mode",
            "allowClear",
            "showSearch",
            "prefix",
            "suffixIcon",
            "size",
            "variant",
            "disabled",
            "status"
        ],
    }),
    Skeleton: defineComponent({
        componentType: "Skeleton",
        variants: [
            "default",
            "active",
            "avatar",
            "button",
            "input",
            "image"
        ],
        states: statePresets.activeOnly,
        tokenUsage: {
            "color": "colorFill",
            "gradientFrom": "colorFill",
            "gradientTo": "colorFillSecondary"
        },
        props: [
            "loading",
            "active",
            "avatar",
            "title",
            "paragraph",
            "round"
        ],
    }),
    Slider: defineComponent({
        componentType: "Slider",
        variants: [
            "horizontal",
            "vertical",
            "range"
        ],
        states: statePresets.disabledOnly,
        tokenUsage: {
            "trackColor": "colorPrimary",
            "railColor": "colorFillSecondary",
            "handleColor": "colorPrimaryBorderHover"
        },
        props: [
            "value",
            "min",
            "max",
            "step",
            "range",
            "tooltip",
            "disabled",
            "vertical"
        ],
    }),
    Space: defineComponent({
        componentType: "Space",
        variantSchema: variantSchemas.direction,
        variants: [
            "horizontal",
            "vertical"
        ],
        tokenUsage: {
            "gap": "marginSM",
            "splitColor": "colorSplit"
        },
        props: [
            "size",
            "direction",
            "align",
            "wrap",
            "split"
        ],
    }),
    Spin: defineComponent({
        componentType: "Spin",
        variants: [
            "default",
            "fullscreen",
            "full"
        ],
        states: [
            "default",
            "spinning"
        ],
        tokenUsage: {
            "dotColor": "colorPrimary",
            "textColor": "colorTextDescription",
            "maskBg": "colorBgMask"
        },
        props: [
            "spinning",
            "size",
            "tip",
            "delay",
            "fullscreen",
            "full"
        ],
    }),
    Splitter: defineComponent({
        componentType: "Splitter",
        variantSchema: variantSchemas.direction,
        variants: [
            "horizontal",
            "vertical"
        ],
        sizes: sizePresets.mediumOnly,
        states: [
            "default",
            "dragging",
            "disabled"
        ],
        tokenUsage: {
            "borderColor": "colorBorderSecondary",
            "hoverColor": "colorPrimaryBorder",
            "activeColor": "colorPrimary"
        },
        props: [
            "layout",
            "lazy",
            "keyboard",
            "disabled",
            "min",
            "max",
            "defaultSize"
        ],
    }),
    Statistic: defineComponent({
        componentType: "Statistic",
        variants: [
            "default",
            "countdown"
        ],
        tokenUsage: {
            "titleColor": "colorTextDescription",
            "valueColor": "colorTextHeading",
            "fontSize": "fontSizeHeading3"
        },
        props: [
            "title",
            "value",
            "precision",
            "prefix",
            "suffix",
            "valueStyle"
        ],
    }),
    Switch: defineComponent({
        componentType: "Switch",
        variants: [
            "default"
        ],
        sizes: sizePresets.smallMedium,
        states: [
            "default",
            "checked",
            "disabled",
            "loading"
        ],
        slotSchema: {
            "checkedChildren": {
                "kind": "text",
                "targetNodeName": "CheckedLabel",
                "sourcePath": "props.checkedChildren"
            },
            "unCheckedChildren": {
                "kind": "text",
                "targetNodeName": "UncheckedLabel",
                "sourcePath": "props.unCheckedChildren"
            }
        },
        tokenUsage: {
            "checkedBg": "colorPrimary",
            "uncheckedBg": "colorTextQuaternary",
            "handleBg": "colorWhite"
        },
        props: [
            "checked",
            "checkedChildren",
            "unCheckedChildren",
            "disabled",
            "loading",
            "size"
        ],
    }),
    Table: defineComponent({
        componentType: "Table",
        variants: [
            "default",
            "bordered",
            "striped"
        ],
        states: statePresets.loadingOnly,
        tokenUsage: {
            "headerBg": "Table.headerBg",
            "rowHoverBg": "Table.rowHoverBg",
            "border": "Table.borderColor"
        },
        props: [
            "columns",
            "dataSource",
            "rowKey",
            "pagination",
            "rowSelection",
            "loading",
            "size"
        ],
    }),
    Tabs: defineComponent({
        componentType: "Tabs",
        variants: [
            "line",
            "card",
            "editable-card"
        ],
        states: statePresets.activeDisabled,
        tokenUsage: {
            "itemColor": "Tabs.itemColor",
            "itemSelectedColor": "Tabs.itemSelectedColor",
            "inkBarColor": "Tabs.inkBarColor"
        },
        props: [
            "items",
            "activeKey",
            "type",
            "tabPosition",
            "size",
            "animated",
            "destroyInactiveTabPane"
        ],
    }),
    Tag: defineComponent({
        componentType: "Tag",
        variants: [
            "default",
            "success",
            "processing",
            "error",
            "warning"
        ],
        sizes: sizePresets.smallMedium,
        states: [
            "default",
            "checked"
        ],
        slotSchema: {
            "default": {
                "kind": "text",
                "targetNodeName": "Text",
                "sourcePath": "props.text"
            }
        },
        tokenUsage: {
            "bg": "Tag.defaultBg",
            "textColor": "Tag.defaultColor",
            "fontSize": "Tag.fontSize"
        },
        props: [
            "text",
            "color",
            "closable",
            "icon",
            "bordered"
        ],
    }),
    Timeline: defineComponent({
        componentType: "Timeline",
        variants: [
            "left",
            "right",
            "alternate"
        ],
        states: [
            "default",
            "pending"
        ],
        tokenUsage: {
            "lineColor": "colorSplit",
            "dotColor": "colorPrimary",
            "textColor": "colorText"
        },
        props: [
            "items",
            "mode",
            "pending",
            "reverse"
        ],
    }),
    TimePicker: defineComponent({
        componentType: "TimePicker",
        variants: [
            "default",
            "range"
        ],
        states: statePresets.formControl,
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "colorPrimary",
            "bg": "colorBgContainer"
        },
        props: [
            "value",
            "format",
            "use12Hours",
            "allowClear",
            "disabled",
            "status"
        ],
    }),
    Tooltip: defineComponent({
        componentType: "Tooltip",
        variantSchema: variantSchemas.placement,
        variants: [
            "top",
            "left",
            "right",
            "bottom"
        ],
        states: statePresets.openOnly,
        slotSchema: {
            "title": {
                "kind": "text",
                "targetNodeName": "Title",
                "sourcePath": "props.title"
            }
        },
        tokenUsage: {
            "bg": "Tooltip.colorBgDefault",
            "textColor": "Tooltip.colorTextLightSolid",
            "radius": "Tooltip.borderRadius"
        },
        props: [
            "title",
            "placement",
            "trigger",
            "open",
            "color"
        ],
    }),
    Tour: defineComponent({
        componentType: "Tour",
        variants: [
            "default",
            "mask"
        ],
        sizes: sizePresets.mediumLarge,
        states: statePresets.openOnly,
        tokenUsage: {
            "bg": "colorBgElevated",
            "textColor": "colorText",
            "maskBg": "colorBgMask"
        },
        props: [
            "open",
            "current",
            "steps",
            "mask",
            "placement"
        ],
    }),
    Transfer: defineComponent({
        componentType: "Transfer",
        variants: [
            "default",
            "oneWay",
            "table"
        ],
        sizes: sizePresets.mediumLarge,
        states: statePresets.disabledOnly,
        tokenUsage: {
            "border": "colorBorder",
            "headerBg": "colorFillTertiary",
            "itemHoverBg": "controlItemBgHover"
        },
        props: [
            "dataSource",
            "targetKeys",
            "selectedKeys",
            "titles",
            "showSearch",
            "oneWay",
            "disabled"
        ],
    }),
    Tree: defineComponent({
        componentType: "Tree",
        variants: [
            "default",
            "directory"
        ],
        states: statePresets.selectedDisabled,
        tokenUsage: {
            "nodeHoverBg": "controlItemBgHover",
            "nodeSelectedBg": "controlItemBgActive",
            "textColor": "colorText"
        },
        props: [
            "treeData",
            "expandedKeys",
            "selectedKeys",
            "checkable",
            "draggable",
            "disabled"
        ],
    }),
    TreeSelect: defineComponent({
        componentType: "TreeSelect",
        variants: [
            "outlined",
            "filled",
            "borderless",
            "multiple"
        ],
        states: statePresets.formControl,
        tokenUsage: {
            "border": "colorBorder",
            "activeBorder": "colorPrimary",
            "bg": "colorBgContainer"
        },
        props: [
            "value",
            "treeData",
            "multiple",
            "treeCheckable",
            "showSearch",
            "disabled",
            "status"
        ],
    }),
    EditableText: defineComponent({
        componentType: "EditableText",
        variants: [
            "text",
            "paragraph",
        ],
        sizes: sizePresets.extended,
        states: [
            "default",
            "secondary",
            "success",
            "warning",
            "danger",
            "disabled"
        ],
        slotSchema: {
            "default": {
                "kind": "text",
                "targetNodeName": "EditableText",
                "sourcePath": "props.content"
            }
        },
        tokenUsage: {
            "color": "colorText",
            "colorSecondary": "colorTextSecondary",
            "colorLink": "colorLink",
            "fontSize": "fontSize"
        },
        props: [
            "content",
            "type",
            "strong",
            "italic",
            "underline",
            "delete",
            "ellipsis",
            "copyable"
        ],
    }),
    Upload: defineComponent({
        componentType: "Upload",
        variants: [
            "button",
            "picture",
            "picture-card",
            "dragger"
        ],
        states: [
            "default",
            "uploading",
            "done",
            "error",
            "disabled"
        ],
        tokenUsage: {
            "border": "colorBorder",
            "textColor": "colorTextSecondary",
            "hoverBorder": "colorPrimaryBorderHover"
        },
        props: [
            "action",
            "fileList",
            "accept",
            "multiple",
            "maxCount",
            "listType",
            "disabled",
            "beforeUpload"
        ],
    }),
    Watermark: defineComponent({
        componentType: "Watermark",
        variants: [
            "text",
            "image"
        ],
        sizes: sizePresets.mediumLarge,
        tokenUsage: {
            "textColor": "colorTextQuaternary",
            "fontSize": "fontSizeLG",
            "bg": "colorBgContainer"
        },
        props: [
            "content",
            "image",
            "gap",
            "offset",
            "rotate",
            "font",
            "zIndex"
        ],
    }),
} satisfies Record<string, ComponentSpec>;

export type ComponentType = keyof typeof components;

export const componentTypes = Object.keys(components).sort() as ComponentType[];

export function getComponentSpec(componentType: string): ComponentSpec | undefined {
    return Object.prototype.hasOwnProperty.call(components, componentType)
        ? components[componentType as ComponentType]
        : undefined;
}
