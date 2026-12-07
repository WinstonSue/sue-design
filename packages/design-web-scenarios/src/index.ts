export type DesignWebScenarioComponentStatus = "available" | "recipe" | "planned";

export interface DesignWebScenarioComponent {
  name: string;
  status: DesignWebScenarioComponentStatus;
  source: "@w-sue/design-web-scenarios" | "recipe";
  description?: string;
  category?: string;
  patterns?: readonly string[];
  skillReference?: string;
  codeReferences?: readonly string[];
}

export const designWebScenarioComponents = [
  {
    name: "layout-flex",
    status: "recipe",
    source: "recipe",
    description: "Flex 固定区 + 填充区布局场景，用 Flex 的 full、fixed、fill 语义稳定表达上下结构工作区。",
    category: "布局",
    skillReference: "references/layout-flex/SCENARIO.md",
    codeReferences: ["references/layout-flex/code/toolbar-fill.react.tsx"],
    patterns: ["layout", "flex", "fixed-region", "fill-content"],
  },
  {
    name: "list-filter",
    status: "recipe",
    source: "recipe",
    description: "筛选 + 表格场景，覆盖固定筛选区、填充表格以及空/错/加载态。",
    category: "列表",
    skillReference: "references/list-filter/SCENARIO.md",
    codeReferences: [
      "references/list-filter/code/list-filter.vue.tsx",
      "references/list-filter/code/list-filter.react.tsx",
      "references/list-filter/code/workspace.css",
    ],
    patterns: ["filter", "table", "empty", "error", "loading"],
  },
  {
    name: "form-basic",
    status: "recipe",
    source: "recipe",
    description: "基础表单场景，面向少量结构化字段的校验、依赖字段和一次性提交反馈。",
    category: "表单",
    skillReference: "references/form-basic/SCENARIO.md",
    codeReferences: ["references/form-basic/code/basic-form.react.tsx"],
    patterns: ["form", "dependency", "submit"],
  },
  {
    name: "form-step",
    status: "recipe",
    source: "recipe",
    description: "分步表单场景，把陌生或有风险的流程拆成录入、确认、完成三个阶段。",
    category: "表单",
    skillReference: "references/form-step/SCENARIO.md",
    codeReferences: [
      "references/form-step/code/use-step-flow.vue.ts",
      "references/form-step/code/use-step-flow.react.ts",
    ],
    patterns: ["form", "wizard", "confirmation"],
  },
  {
    name: "step",
    status: "recipe",
    source: "recipe",
    description: "步骤流程场景，用基础组件和本地语义结构表达向导、审批、物流、任务、行内进度和受控跳转。",
    category: "流程",
    skillReference: "references/step/SCENARIO.md",
    patterns: ["step", "wizard", "approval", "logistics", "task-progress", "inline-progress", "status"],
  },
  {
    name: "form-advanced",
    status: "recipe",
    source: "recipe",
    description: "高级表单场景，服务跨域大 payload 提交，包含分区信息、明细表和全局错误摘要。",
    category: "表单",
    skillReference: "references/form-advanced/SCENARIO.md",
    codeReferences: [
      "references/form-advanced/code/error-summary.vue.tsx",
      "references/form-advanced/code/error-summary.react.tsx",
    ],
    patterns: ["form", "grid", "editable-table", "error-summary"],
  },
  {
    name: "result",
    status: "recipe",
    source: "recipe",
    description: "结果状态场景，覆盖成功、失败、警告、信息以及 403、404、500 等异常状态的展示、说明和恢复动作。",
    category: "状态反馈",
    skillReference: "references/result/SCENARIO.md",
    patterns: ["result", "success", "error", "warning", "info", "exception-403", "exception-404", "exception-500", "recovery"],
  },
] as const satisfies readonly DesignWebScenarioComponent[];
