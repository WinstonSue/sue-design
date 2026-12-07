import type { CSSObject } from "@w-sue/cssinjs";

import type {
  FullToken,
  GenerateStyle,
  GetDefaultToken,
} from "../../theme/internal";
import { operationUnit } from "../../style";
import { genStyleHooks } from "../../theme/internal";
import {
  getCopyableStyles,
  getEditableStyles,
  getEllipsisStyles,
  getResetStyles,
  getTitleStyles,
} from "./mixins";

/** Component only token. Which will handle additional calculation of alias token */
export interface ComponentToken {
  /**
   * @desc 标题上间距
   * @descEN Margin top of title
   */
  titleMarginTop: number | string;
  /**
   * @desc 标题下间距
   * @descEN Margin bottom of title
   */
  titleMarginBottom: number | string;
}

export type EditableTextToken = FullToken<"EditableText">;

const genEditableTextStyle: GenerateStyle<EditableTextToken, CSSObject> = (
  token,
) => {
  const { componentCls, titleMarginTop } = token;

  return {
    [componentCls]: {
      color: token.colorText,
      wordBreak: "break-word",
      lineHeight: token.lineHeight,
      [`&${componentCls}-secondary`]: {
        color: token.colorTextDescription,
      },

      [`&${componentCls}-success`]: {
        color: token.colorSuccessText,
      },

      [`&${componentCls}-warning`]: {
        color: token.colorWarningText,
      },

      [`&${componentCls}-danger`]: {
        color: token.colorErrorText,
      },

      [`&${componentCls}-disabled`]: {
        color: token.colorTextDisabled,
        cursor: "not-allowed",
        userSelect: "none",
      },

      [`
        p
      `]: {
        marginBottom: "1em",
      },

      ...getTitleStyles(token),

      [`
      & + h1${componentCls},
      & + h2${componentCls},
      & + h3${componentCls},
      & + h4${componentCls},
      & + h5${componentCls},
      & + h6${componentCls}
      `]: {
        marginTop: titleMarginTop,
      },

      [`
      div,
      ul,
      li,
      p,
      h1,
      h2,
      h3,
      h4,
      h5,
      h6`]: {
        [`
        + h1,
        + h2,
        + h3,
        + h4,
        + h5,
        + h6
        `]: {
          marginTop: titleMarginTop,
        },
      },

      ...getResetStyles(token),

      // Operation
      [`${componentCls}-actions`]: {
        display: "inline",
      },

      [`
        ${componentCls}-expand,
        ${componentCls}-collapse,
        ${componentCls}-edit,
        ${componentCls}-copy
      `]: {
        ...operationUnit(token),
        marginInlineStart: token.marginXXS,
      },

      ...getEditableStyles(token),

      ...getCopyableStyles(token),

      ...getEllipsisStyles(),

      "&-rtl": {
        direction: "rtl",
      },
    },
  };
};

export const prepareComponentToken: GetDefaultToken<"EditableText"> = () => ({
  titleMarginTop: "1.2em",
  titleMarginBottom: "0.5em",
});

// ============================== Export ==============================
export default genStyleHooks(
  "EditableText",
  genEditableTextStyle,
  prepareComponentToken,
);
