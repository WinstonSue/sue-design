import type { Foundation } from "./types.ts";

/** Sue foundation values. Runtime component styles use semantic tokens. */
export const foundation = {
  "gray": {
    "light": {
      "0": "#ffffff",
      "25": "#fcfcfc",
      "50": "#f9f9f9",
      "75": "#f3f3f3",
      "100": "#ededed",
      "150": "#dfdfdf",
      "200": "#cdcdcd",
      "250": "#b9b9b9",
      "300": "#afafaf",
      "350": "#9f9f9f",
      "400": "#8f8f8f",
      "450": "#767676",
      "500": "#5d5d5d",
      "550": "#4f4f4f",
      "600": "#414141",
      "650": "#393939",
      "700": "#303030",
      "750": "#282828",
      "800": "#212121",
      "850": "#1c1c1c",
      "900": "#181818",
      "925": "#161616",
      "950": "#131313",
      "975": "#101010",
      "1000": "#0d0d0d"
    },
    "dark": {
      "0": "#0d0d0d",
      "25": "#101010",
      "50": "#131313",
      "75": "#161616",
      "100": "#181818",
      "150": "#1c1c1c",
      "200": "#212121",
      "250": "#282828",
      "300": "#303030",
      "350": "#393939",
      "400": "#414141",
      "450": "#4f4f4f",
      "500": "#5d5d5d",
      "550": "#767676",
      "600": "#8f8f8f",
      "650": "#9f9f9f",
      "700": "#afafaf",
      "750": "#b9b9b9",
      "800": "#cdcdcd",
      "850": "#dcdcdc",
      "900": "#ededed",
      "925": "#f3f3f3",
      "950": "#f3f3f3",
      "975": "#f9f9f9",
      "1000": "#ffffff"
    }
  },
  "alpha": {
    "base": {
      "light": "#0d0d0d",
      "dark": "#ffffff"
    },
    "steps": {
      "00": 0.0,
      "02": 0.02,
      "04": 0.04,
      "05": 0.05,
      "06": 0.06,
      "08": 0.08,
      "10": 0.1,
      "12": 0.12,
      "15": 0.15,
      "16": 0.16,
      "20": 0.2,
      "25": 0.25,
      "30": 0.3,
      "35": 0.35,
      "40": 0.4,
      "50": 0.5,
      "60": 0.6,
      "70": 0.7
    }
  },
  "radiusScale": {
    "2xs": 2,
    "xs": 4,
    "sm": 6,
    "md": 8,
    "lg": 10,
    "xl": 12,
    "2xl": 16,
    "3xl": 20,
    "4xl": 24,
    "full": 9999
  },
  "neutralPalette": {
    "light": {
      "bgBase": "#fff",
      "textBase": "#0d0d0d",
      "shadowBase": "#000",
      "text": [
        0.88,
        0.65,
        0.45,
        0.25
      ],
      "fill": [
        0.15,
        0.08,
        0.05,
        0.02
      ],
      "solid": [
        1,
        0.75,
        0.95
      ],
      "layout": 2.4,
      "container": 0,
      "elevated": 0,
      "spotlight": 0.85,
      "border": 15,
      "borderSecondary": 6,
      "mask": 0.3
    },
    "dark": {
      "bgBase": "#0d0d0d",
      "textBase": "#fff",
      "shadowBase": "#000",
      "text": [
        0.85,
        0.65,
        0.45,
        0.25
      ],
      "fill": [
        0.18,
        0.12,
        0.08,
        0.04
      ],
      "solid": [
        0.95,
        1,
        0.9
      ],
      "layout": 0,
      "container": 4.3,
      "elevated": 7.8,
      "spotlight": 20.4,
      "border": 20.4,
      "borderSecondary": 13.7,
      "mask": 0.5
    }
  },
  "elevation": {
    "hairline": {
      "role": "hairline",
      "offset": "0 0 0 1px",
      "light": 0.08,
      "dark": 0.12
    },
    "100": {
      "role": "drop",
      "offset": "0 1px 2px -1px",
      "light": 0.08,
      "dark": 0.2
    },
    "200": {
      "role": "drop",
      "offset": "0 2px 4px -1px",
      "light": 0.08,
      "dark": 0.2
    },
    "300": {
      "role": "drop",
      "offset": "0 4px 8px -2px",
      "light": 0.1,
      "dark": 0.36
    },
    "400": {
      "role": "drop",
      "offset": "0 8px 16px -4px",
      "light": 0.12,
      "dark": 0.3
    },
    "overlay": {
      "role": "drop",
      "offset": "0 16px 32px -8px",
      "light": 0.12,
      "dark": 0.3
    },
    "2xl": {
      "role": "drop",
      "offset": "0 10px 15px -3px",
      "light": 0.1,
      "dark": 0.2
    },
    "2xlDetail": {
      "role": "drop",
      "offset": "0 4px 6px -4px",
      "light": 0.1,
      "dark": 0.2
    },
    "card": {
      "role": "drop",
      "offset": "0 4px 16px 0",
      "light": 0.08,
      "dark": 0.2
    },
    "drawerRight": {
      "role": "drop",
      "offset": "-16px 0 32px -8px",
      "light": 0.12,
      "dark": 0.3
    },
    "drawerLeft": {
      "role": "drop",
      "offset": "16px 0 32px -8px",
      "light": 0.12,
      "dark": 0.3
    },
    "drawerDown": {
      "role": "drop",
      "offset": "0 -16px 32px -8px",
      "light": 0.12,
      "dark": 0.3
    },
    "tabsLeft": {
      "role": "drop",
      "offset": "inset 10px 0 8px -8px",
      "light": 0.08,
      "dark": 0.2
    },
    "tabsRight": {
      "role": "drop",
      "offset": "inset -10px 0 8px -8px",
      "light": 0.08,
      "dark": 0.2
    },
    "tabsTop": {
      "role": "drop",
      "offset": "inset 0 10px 8px -8px",
      "light": 0.08,
      "dark": 0.2
    },
    "tabsBottom": {
      "role": "drop",
      "offset": "inset 0 -10px 8px -8px",
      "light": 0.08,
      "dark": 0.2
    },
    "arrow": {
      "role": "drop",
      "offset": "2px 2px 5px 0",
      "light": 0.05,
      "dark": 0.12
    }
  },
  "shadow": {
    "boxShadow": [
      "hairline",
      "overlay"
    ],
    "boxShadowSecondary": [
      "hairline",
      "2xl",
      "2xlDetail"
    ],
    "boxShadowTertiary": [
      "hairline",
      "100",
      "card"
    ],
    "boxShadowCard": [
      "hairline",
      "100",
      "card"
    ],
    "boxShadowPopoverArrow": [
      "arrow"
    ],
    "dropShadowPopover": [
      "2xl",
      "2xlDetail"
    ],
    "boxShadowDrawerRight": [
      "hairline",
      "drawerRight"
    ],
    "boxShadowDrawerLeft": [
      "hairline",
      "drawerLeft"
    ],
    "boxShadowDrawerUp": [
      "hairline",
      "overlay"
    ],
    "boxShadowDrawerDown": [
      "hairline",
      "drawerDown"
    ],
    "boxShadowTabsOverflowLeft": [
      "tabsLeft"
    ],
    "boxShadowTabsOverflowRight": [
      "tabsRight"
    ],
    "boxShadowTabsOverflowTop": [
      "tabsTop"
    ],
    "boxShadowTabsOverflowBottom": [
      "tabsBottom"
    ]
  },
  "motion": {
    "enter": "cubic-bezier(0.19, 1, 0.22, 1)",
    "exit": "cubic-bezier(0.8, 0, 0.4, 1)",
    "move": "cubic-bezier(0.65, 0, 0.35, 1)",
    "basic": 150,
    "relaxed": 300
  },
  "control": {
    "size": {
      "4xs": 20,
      "3xs": 22,
      "2xs": 24,
      "xs": 26,
      "sm": 28,
      "md": 32,
      "lg": 36,
      "xl": 40,
      "2xl": 44,
      "3xl": 48
    },
    "icon": {
      "xs": 14,
      "sm": 16,
      "md": 18,
      "lg": 20,
      "xl": 22,
      "2xl": 24
    }
  }
} as const satisfies Foundation;
