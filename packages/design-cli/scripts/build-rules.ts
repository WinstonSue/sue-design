import { markdownSections, readRuleSection, ruleLayers, type RuleEntry, type RuleLayer, type RuleLink, type RuleResource } from '../src/rules.ts';

const pageGuides = new Set([
    'detail-page', 'visualization-page', 'research-empty', 'research-exception', 'research-form',
    'research-list', 'research-overview', 'research-result', 'research-workbench',
]);
const patternGuides = new Set(['data-entry', 'data-display', 'data-list', 'feedback', 'research-message-and-feedback', 'visual', 'agent-interfaces']);
const referenceGuides = new Set(['cases', 'agent-interfaces']);

const slug = (value: string) => value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase();

type Bilingual = readonly [zh: string, en: string];
type Link = readonly [id: string, use: Bilingual, when?: Bilingual];
type SpecSection = {
    id: `${RuleLayer}.${string}`;
    guide: string;
    section: string;
    topic: string;
    title: Bilingual;
    when: Bilingual;
    links: Link[];
};

const specSections: SpecSection[] = [
    {
        id: 'global.navigation.counts', guide: 'navigation', section: 'navigation-counts', topic: 'navigation',
        title: ['导航计数', 'Navigation counts'],
        when: ['选择常驻导航项的计数位置与附件样式。', 'Choose whether to show counts in persistent navigation and style the accessory.'],
        links: [['component.menu', ['为标题和计数分配独立位置。', 'Give the title and count separate space.']]],
    },
    {
        id: 'page.visualization.overview', guide: 'visualization-page', section: 'overview', topic: 'visualization',
        title: ['概览', 'Overview'], when: ['快速掌握主要指标和总体异常。', 'Scan key metrics and identify overall anomalies.'],
        links: [
            ['global.page-composition', ['按业务判断的优先级分配面积、字阶和间距。', 'Allocate area, type size, and spacing by business priority.']],
            ['component.statistic', ['在首屏呈现关键指标的数值、单位或变化。', 'Show the value, unit, or change of a key metric up front.']],
            ['component.card', ['把同一主题的指标或趋势放在一组。', 'Group metrics or trends about one topic.'],
                ['相关内容需要独立成区时。', 'When related content needs a distinct region.']],
            ['component.date-picker', ['把时间筛选放在受其影响的指标之前。', 'Put the time filter before the metrics it affects.'],
                ['页面支持改时间范围时。', 'When the page allows changing the time range.']],
            ['pattern.visual', ['在指标后面解释变化或比较结果。', 'Explain changes or comparisons after the key metrics.'],
                ['图表有助于解读时。', 'When a chart helps explain the metrics.']],
        ],
    },
    {
        id: 'page.visualization.analysis', guide: 'visualization-page', section: 'analysis', topic: 'visualization',
        title: ['分析', 'Analysis'], when: ['围绕一个主题比较多个维度，找出变化。', 'Compare dimensions and identify changes within one topic.'],
        links: [
            ['component.statistic', ['在分析区前面交代相关指标和参照基线。', 'Identify relevant metrics and the baseline before the analysis.']],
            ['component.select', ['在分析图区前面选择对比维度。', 'Select a comparison dimension before the charts.'],
                ['页面支持按维度筛选时。', 'When the view supports filtering by dimension.']],
            ['pattern.visual', ['先展示回答主要问题的比较，其余视图按维度排列。', 'Lead with the comparison that answers the main question, then group supporting views by dimension.']],
            ['pattern.drill-down', ['把当前指标和筛选范围传给明细。', 'Pass the current metric and filter scope to the detail view.'],
                ['图表支持下钻时。', 'When a visualization supports drill-down.']],
        ],
    },
    {
        id: 'page.visualization.detail', guide: 'visualization-page', section: 'detail', topic: 'visualization',
        title: ['明细', 'Detail'], when: ['追查单个指标的构成、来源或对应记录。', 'Inspect the composition, sources, or records behind one metric.'],
        links: [
            ['component.table', ['在指标及筛选范围之后呈现记录，单位与汇总一致。', 'Present records after the metric and scope, using the same units as the summary.'],
                ['对照多条记录时。', 'When comparing multiple records.']],
            ['pattern.list-filter', ['让筛选结果、分页和空态留在明细区。', 'Keep filtered results, pagination, and empty states in the details area.'],
                ['需要筛选或分页时。', 'When filters or pagination are needed.']],
            ['pattern.drill-down', ['在页首保留来源指标和范围，返回时恢复原视图。', 'Keep the source metric and scope visible, and restore the prior view on return.'],
                ['从汇总视图进入时。', 'When entered from an overview.']],
            ['page.detail', ['以记录本身作为下一页的主体。', 'Make the record the subject of the next view.'],
                ['用户进一步打开某一条记录时。', 'When the user opens a single record.']],
        ],
    },
    {
        id: 'page.detail', guide: 'detail-page', section: 'implementation', topic: 'detail',
        title: ['详情页', 'Detail page'], when: ['查看、核对或处理单个业务对象。', 'Read, verify, or act on one business object.'],
        links: [
            ['component.descriptions', ['按使用顺序把相关字段放在一组。', 'Group related fields in their order of use.'],
                ['展示结构化字段时。', 'When presenting structured fields.']],
            ['component.tabs', ['把主要结论留在首屏，默认打开最接近用户任务的一组。', 'Keep the main outcome up front and open the view closest to the user task by default.'],
                ['独立的辅助内容需要切换时。', 'When distinct secondary views need switching.']],
            ['component.alert', ['在受影响的事实或操作旁说明原因。', 'Explain the cause next to the affected fact or action.'],
                ['有影响判断的限制、风险或失败时。', 'For limits, risks, or failures that affect the decision.']],
            ['global.accessibility', ['让焦点和阅读顺序跟随详情页布局。', 'Match focus and reading order to the detail page layout.']],
            ['pattern.agent.inline-suggestion', ['把 AI 标识放在实际受影响的内容旁。', 'Place the AI marker next to the affected content.'],
                ['宿主提供局部 AI 摘要或建议时。', 'When the host supplies a local AI summary or suggestion.']],
        ],
    },
    {
        id: 'page.login', guide: 'page-composition', section: 'login', topic: 'workbench',
        title: ['登录与单一任务', 'Login and single tasks'],
        when: ['以登录、授权或少量输入完成一项任务。', 'Complete sign-in, authorization, or another task with a few inputs.'],
        links: [
            ['global.page-composition', ['确定任务和品牌区域的视觉优先级。', 'Set the visual priority of the task and brand area.']],
            ['component.form', ['保持标签、输入和反馈相邻。', 'Keep labels, inputs, and feedback together.']],
        ],
    },
    {
        id: 'page.list', guide: 'page-composition', section: 'list', topic: 'list',
        title: ['集合与队列', 'Collections and queues'],
        when: ['扫描、比较或处理一组业务记录，例如表格、搜索结果、审批队列，或以筛选、分页和处理记录为主的「消息中心」。', 'Scan, compare, or act on work records in a table, search result, approval queue, or a “Message Center” primarily used to filter, page through, and act on records.'],
        links: [
            ['page.inbox', ['采用标题、摘要、时间和未读状态构成的限宽收件箱。', 'Use a width-limited inbox organized by titles, summaries, dates, and unread states.'],
                ['主要任务是阅读消息时。', 'When the primary task is reading messages.']],
            ['pattern.list-filter', ['查看窄屏工作区、更多筛选、分组命中与局部表格滚动的 React、Vue 示例。', 'See narrow workspaces, progressive filters, grouped matches, and local table scrolling in React and Vue.'],
                ['持续筛选和分页且父区有明确高度时。', 'When repeated filtering and paging need a workspace with a defined height.']],
            ['pattern.layout-flex', ['沿工作区高度分配固定区和填充滚动区。', 'Divide the workspace height into persistent and flexible scrolling regions.']],
            ['pattern.data-list', ['对同一对象的多处命中分组，并保留片段直达。', 'Group matches by object and preserve links to exact passages.']],
            ['component.pagination', ['将分页放在稳定底栏的行内末端。', 'Align pagination to the inline end of the persistent footer.']],
            ['component.table', ['对齐需要逐列比较的值。', 'Align values for column-by-column comparison.'],
                ['数据列需要结构化比较时。', 'When records require structured comparison across columns.']],
            ['pattern.feedback', ['将加载、空和失败反馈放进集合区域。', 'Keep loading, empty, and failure feedback in the collection region.']],
        ],
    },
    {
        id: 'page.form-step', guide: 'page-composition', section: 'form-step', topic: 'form-step',
        title: ['分步表单', 'Form wizard'],
        when: ['用不同的视觉层级呈现填写、核对和已完成阶段。', 'Present input, review, and completion as visually distinct stages.'],
        links: [
            ['page.result', ['完成时采用结果标识、标题、对象和下一步的阅读顺序。', 'On completion, order the indicator, heading, object, and next step.']],
            ['pattern.step', ['呈现当前阶段和总体位置。', 'Show the current stage and its place in the sequence.']],
            ['pattern.form-step', ['查看现有分步构图示例。', 'See the existing form-wizard composition example.']],
        ],
    },
    {
        id: 'page.settings', guide: 'page-composition', section: 'settings', topic: 'workbench',
        title: ['设置和编辑', 'Settings and editing'],
        when: ['查看、编辑或配置按任务组织的属性与偏好。', 'Read, edit, or configure task-based properties and preferences.'],
        links: [
            ['global.page-composition', ['用共享网格对齐标题，单独收窄设置栏。', 'Align the heading to the shared grid and constrain the settings column separately.']],
            ['global.navigation', ['用当前位置、焦点和标题表达设置结构。', 'Express the settings structure with current location, focus, and headings.']],
            ['component.config-provider', ['查看分组设置导航和原生对话框集成。', 'See grouped settings navigation and native-dialog integration.']],
            ['pattern.data-entry', ['安排标签、输入、说明与校验反馈。', 'Arrange labels, controls, help, and validation.']],
        ],
    },
    {
        id: 'page.inbox', guide: 'page-composition', section: 'inbox', topic: 'workbench',
        title: ['消息中心', 'Inbox'],
        when: ['以阅读消息标题、摘要、时间和未读状态为主，例如用于阅读通知的「消息中心」。', 'Primarily read message titles, summaries, dates, and unread states, as in a “Message Center” used to read notifications.'],
        links: [
            ['page.list', ['使用沿宿主网格铺满可用宽度的业务集合。', 'Use a collection that fills the available width along the host grid.'],
                ['主要任务是筛选、分页和处理业务记录时。', 'When the primary task is filtering, paging through, and acting on work records.']],
            ['global.page-composition', ['让独立消息中心的标题和限宽表面在主区共用起线。', 'Align the heading and centered, width-limited inbox surface.']],
            ['pattern.layout-flex', ['让消息表面撑满余高，并在内容溢出时滚动消息区。', 'Fill the remaining workspace and scroll the message area on overflow.']],
            ['global.navigation.counts', ['让常驻消息入口低干扰，按业务语义放置计数。', 'Keep global messaging low-noise and place counts according to their purpose.']],
            ['pattern.feedback', ['为未读和空消息提供对应视觉线索。', 'Give unread and empty states distinct visual cues.']],
        ],
    },
    {
        id: 'page.result', guide: 'page-composition', section: 'result', topic: 'result',
        title: ['结果反馈', 'Results'],
        when: ['呈现需要独立理解的任务完成、错误或中断结果。', 'Present a completion, error, or interruption that needs attention as a distinct outcome.'],
        links: [
            ['pattern.feedback', ['按行内、区域和整页反馈选择视觉尺度。', 'Choose a scale for inline, regional, or full-page feedback.']],
            ['pattern.result', ['查看已有状态与组合示例。', 'Review existing cases and composition examples.']],
        ],
    },
    {
        id: 'page.workspace', guide: 'page-composition', section: 'workspace', topic: 'workbench',
        title: ['多区域工作区', 'Multi-region workspace'],
        when: ['主要对象与资料、历史、属性或预览同时出现。', 'Show a main object together with supporting material, history, properties, or a preview.'],
        links: [
            ['global.page-composition', ['沿同一网格安排各区域。', 'Align regions to one workspace grid.']],
            ['pattern.layout-flex', ['传递工作区高度并为各区域分配独立滚动。', 'Pass the workspace height through to panes with independent scrolling.']],
            ['pattern.list-filter', ['检查收起侧栏后筛选与列表仍可操作。', 'Verify filters and records remain usable with the sidebar collapsed.']],
            ['component.splitter', ['为并排区域提供清晰边界与合理最小宽度。', 'Give adjacent panes a clear boundary and sensible minimum widths.'],
                ['宿主已有可调整的分栏时。', 'When the host already supplies resizable panes.']],
        ],
    },
    {
        id: 'page.agent.conversation', guide: 'agent-interfaces', section: 'conversation', topic: 'agent',
        title: ['Agent 会话工作区', 'Agent conversation workspace'],
        when: ['以阅读消息、长回答和输入为主要任务。', 'Read messages and long answers, with input as a primary task.'],
        links: [
            ['global.page-composition', ['让消息历史和输入沿连续工作区的同一阅读列排布。', 'Align message history and input to one reading lane on the continuous workspace surface.']],
            ['pattern.layout-flex', ['给会话分配工作区高度，固定标题和输入区并让消息历史独立滚动。', 'Allocate workspace height to the conversation, keep the header and composer in place, and scroll message history independently.'],
                ['宿主提供明确的工作区或面板高度时。', 'When the host provides a defined workspace or pane height.']],
            ['pattern.agent.embedded-assistant', ['继承宿主的视觉语言并收窄内容。', 'Inherit the host visual language and constrain content.'],
                ['会话放在普通页面侧栏时。', 'When the conversation lives in a business page sidebar.']],
            ['pattern.agent.citations', ['让引用跟随实际内容。', 'Place references near the supported content.'],
                ['已有来源时。', 'When sources are already available.']],
            ['pattern.agent.tool-record', ['以紧凑摘要呈现会话中的工具调用。', 'Summarize tool calls in the conversation.'],
                ['消息中已有工具记录时。', 'When the conversation contains tool records.']],
        ],
    },
    {
        id: 'page.agent.run', guide: 'agent-interfaces', section: 'run', topic: 'agent',
        title: ['Agent 运行详情', 'Agent run details'],
        when: ['以一项 Agent 任务的进展、步骤和记录为主。', 'Show one agent task with its progress, steps, and history.'],
        links: [
            ['pattern.agent.tool-record', ['把动作、对象和状态放进摘要。', 'Place the action, target, and state in the summary.']],
            ['pattern.agent.confirmation', ['短历史后紧接确认区；历史把动作挤出首屏时，前置当前决策。', 'Follow short history with its confirmation; lead with the decision when history pushes the action below the fold.'],
                ['宿主提供待确认状态时。', 'When the host supplies a pending confirmation.']],
            ['pattern.agent.queue', ['用稳定的任务行和身份分组呈现其他运行。', 'Present other runs with stable rows and identity groups.'],
                ['还有多个任务或 Agent 时。', 'When other tasks or agents are present.']],
            ['global.motion', ['保留可静态辨认的运行状态。', 'Keep execution status recognizable without motion.']],
        ],
    },
    {
        id: 'page.agent.artifact', guide: 'agent-interfaces', section: 'artifact', topic: 'agent',
        title: ['Agent 产物工作区', 'Agent artifact workspace'],
        when: ['审阅 Agent 生成的文档、代码、表格或图像。', 'Review an agent-produced document, code, table, or image.'],
        links: [
            ['page.workspace', ['让主产物先读并对齐标题与正文；窄屏已有当前对象时，把其任务与版本语境排在辅助区之前。', 'Lead with the artifact and align its title and content. On narrow screens with a selected object, put its task and version context before supporting regions.']],
            ['pattern.agent.citations', ['把已有来源组织在支持的内容旁。', 'Organize available sources next to the supported content.'],
                ['产物提供来源时。', 'When the artifact supplies sources.']],
        ],
    },
    {
        id: 'pattern.agent.embedded-assistant', guide: 'agent-interfaces', section: 'embedded-assistant', topic: 'agent',
        title: ['嵌入式助手', 'Embedded assistant'],
        when: ['在已有业务页呈现侧栏助手或局部对话。', 'Present a sidebar assistant or conversation within an existing business page.'],
        links: [['page.agent.conversation', ['沿用会话的身份和阅读顺序。', 'Reuse the conversation identity and reading order.']]],
    },
    {
        id: 'pattern.agent.tool-record', guide: 'agent-interfaces', section: 'tool-record', topic: 'agent',
        title: ['工具记录', 'Tool record'],
        when: ['展示工具调用摘要、参数、输出或日志。', 'Display a tool-call summary, parameters, output, or logs.'],
        links: [['component.collapse', ['区分一行摘要与详细记录。', 'Distinguish a one-line summary from detailed records.'],
            ['宿主已有可展开详情时。', 'When the host already supplies expandable details.']]],
    },
    {
        id: 'pattern.agent.confirmation', guide: 'agent-interfaces', section: 'confirmation', topic: 'agent',
        title: ['待确认摘要', 'Pending confirmation'],
        when: ['呈现宿主提供的确认动作、影响对象及可用操作。', 'Present a host-provided pending action, target, and available controls.'],
        links: [['pattern.feedback', ['按已有状态表达风险和已失效信息。', 'Give risk and expired states their appropriate visual treatment.']]],
    },
    {
        id: 'pattern.agent.citations', guide: 'agent-interfaces', section: 'citations', topic: 'agent',
        title: ['来源引用', 'Citations'],
        when: ['标明回答、摘要或产物中内容的已有来源。', 'Show available sources for claims in an answer, summary, or artifact.'],
        links: [['global.accessibility', ['为编号和来源名称提供可辨认的阅读顺序。', 'Give reference numbers and source names a recognizable reading order.']]],
    },
    {
        id: 'pattern.agent.inline-suggestion', guide: 'agent-interfaces', section: 'inline-suggestion', topic: 'agent',
        title: ['内嵌 AI 建议', 'Inline AI suggestion'],
        when: ['业务页有局部生成字段、摘要或内容来源标识。', 'A business page contains a generated field, summary, or source marker.'],
        links: [['pattern.agent.citations', ['让已有来源跟随实际受影响内容。', 'Keep available sources with the affected content.'],
            ['宿主提供来源时。', 'When the host supplies sources.']]],
    },
    {
        id: 'pattern.agent.queue', guide: 'agent-interfaces', section: 'queue', topic: 'agent',
        title: ['任务队列与多 Agent', 'Task queue and multiple agents'],
        when: ['在管理端呈现多个任务、并行 Agent 与各自状态。', 'Show multiple tasks, parallel agents, and their statuses in a management view.'],
        links: [
            ['page.list', ['独立队列填充主区，嵌入式短队列继承宿主面板边界。', 'Fill the main region for a standalone queue and inherit the host pane for a short embedded queue.']],
            ['pattern.layout-flex', ['让工具栏留在顶部，剩余高度供任务行所在区域滚动。', 'Keep the toolbar at the top and assign the remaining height to scrolling task rows.']],
        ],
    },
    {
        id: 'pattern.agent.canvas', guide: 'agent-interfaces', section: 'canvas', topic: 'agent',
        title: ['编排画布', 'Workflow canvas'],
        when: ['呈现已有节点、连接、选中和异常状态。', 'Present existing nodes, connections, selection, and error states.'],
        links: [
            ['page.workspace', ['宽屏让画布和属性共用边界，窄屏提供属性切换。', 'Share pane boundaries on wide screens and offer a properties switch on narrow screens.']],
            ['pattern.layout-flex', ['将余高传给实际画布和网格。', 'Pass the remaining height through to the actual canvas and grid.']],
        ],
    },
];

const scenarioComponents: Record<string, string[]> = {
    'layout-flex': ['flex'],
    'list-filter': ['form', 'table', 'pagination', 'empty', 'alert'],
    'form-basic': ['form', 'input', 'button'],
    'form-step': ['form', 'button'],
    'form-advanced': ['form', 'table', 'alert'],
    step: ['progress', 'button'],
    result: ['alert', 'button'],
};
const scenarioPages: Record<string, { key: string; title: string }> = {
    'form-basic': { key: 'form', title: '基础表单' },
    'form-advanced': { key: 'form-advanced', title: '高级表单' },
};

function localizedLinks(links: Link[], locale: string): RuleLink[] {
    const index = locale === 'zh-CN' ? 0 : 1;
    return links.map(([id, use, when]) => ({ id, use: use[index], ...(when && { when: when[index] }) }));
}

export function buildRuleIndex(resources: RuleResource[]): RuleEntry[] {
    const entries: RuleEntry[] = [];
    const resourceMap = new Map(resources.map(resource => [resource.id, resource]));
    if (resourceMap.size !== resources.length) throw Error('Duplicate catalog resource IDs');
    const mappingKey = (resource: RuleResource) => [resource.target, resource.framework, slug(resource.name)].join(':');
    const mappings = new Set(resources.filter(resource => resource.type === 'mapping').map(mappingKey));
    const add = (resource: RuleResource, layer: RuleLayer, key: string, overrides: Partial<RuleEntry> = {}) => {
        entries.push({
            id: layer + '.' + key,
            layer,
            topic: key.split('.')[0],
            level: 'default',
            title: resource.title ?? resource.name,
            when: resource.when ?? resource.description ?? '',
            scope: resource.target,
            resourceId: resource.id,
            related: [],
            ...overrides,
        });
    };

    for (const resource of resources) {
        const { name, type, framework, specGuide, specSection } = resource;
        const key = slug(name);
        if (specGuide) {
            if (name === 'buttons') {
                add(resource, 'component', 'button.guidance', { scope: 'shared', related: [{ id: 'component.button' }] });
                continue;
            }
            const layer = pageGuides.has(name) ? 'page' : patternGuides.has(name) ? 'pattern' : 'global';
            const reference = referenceGuides.has(name) || name.startsWith('research-');
            const localeIndex = resource.locale === 'zh-CN' ? 0 : 1;
            add(resource, layer, key, {
                scope: 'shared',
                level: reference ? 'reference' : 'default',
                ...(name === 'page-composition' && {
                    section: 'foundation',
                    when: ['提案或实现前确定任务、信息取舍、默认风格、局部密度与工作区边界。', 'Before proposing or implementing a style, choose task priorities, disclosure, default style, local density, and workspace boundaries.'][localeIndex],
                    related: [{ id: 'global.layout' }, { id: 'pattern.drill-down' }, { id: 'global.accessibility' }, { id: 'global.dark' }],
                }),
                ...(name === 'agent-interfaces' && {
                    when: ['综合阅读 Agent 使用端与管理端的全部构图。', 'Read the full set of agent end-user and management compositions.'][localeIndex],
                }),
            });
            for (const section of specSections.filter(section => section.guide === name)) {
                const sectionLayer = ruleLayers.find(layer => section.id.startsWith(layer + '.'))!;
                add(resource, sectionLayer, key, {
                    id: section.id, topic: section.topic, title: section.title[localeIndex], when: section.when[localeIndex],
                    scope: 'shared', section: section.section, related: localizedLinks(section.links, resource.locale),
                });
            }
        } else if (specSection) {
            const keyParts = specSection.split('.');
            const layer = keyParts.shift() as RuleLayer;
            add(resource, layer, keyParts.join('.'), {
                scope: 'shared',
                level: specSection === 'global.accessibility' ? 'requirement' : 'default',
                related: specSection === 'component.tabs.panel-spacing' ? [{ id: 'component.tabs.implementation' }] : [],
            });
        } else if (type === 'component') {
            const related = [];
            if (mappings.has(mappingKey(resource))) {
                related.push({ id: 'component.' + key + '.implementation' });
            }
            if (key === 'tabs') related.push({ id: 'component.tabs.panel-spacing' });
            add(resource, 'component', key, { related });
        } else if (type === 'mapping') {
            add(resource, 'component', key + '.implementation', { level: 'requirement' });
        } else if (type === 'token') {
            if (framework && name !== 'global') add(resource, 'component', key + '.tokens');
            else if (name.startsWith('componentTokens.')) add(resource, 'component', slug(name.split('.')[1]) + '.tokens');
            else add(resource, 'global', 'token.' + key);
        } else if (type === 'scenario' && !name.includes('/')) {
            const related = (scenarioComponents[name] ?? []).map(id => ({ id: 'component.' + id }));
            if (name === 'list-filter') related.unshift({ id: 'page.list' }, { id: 'pattern.layout-flex' });
            add(resource, 'pattern', key, { related });
            const page = scenarioPages[name];
            if (page) add(resource, 'page', page.key, {
                title: page.title,
                section: '场景结构',
                related: [{ id: 'pattern.' + key }, ...related],
            });
        } else if (type === 'guide' && name.startsWith('components/')) {
            add(resource, 'component', slug(name.slice('components/'.length, -'-selection'.length)) + '.selection');
        } else if (type === 'guide') {
            add(resource, 'global', 'integration.' + key);
        } else if (type === 'example' || type === 'template' || type === 'scenario') {
            // Illustrations are still covered by their native list/show commands.
            continue;
        } else {
            throw Error('Missing rule classification for ' + resource.id);
        }
    }

    const byId = new Map<string, RuleEntry[]>();
    const variants = new Set<string>();
    for (const rule of entries) {
        const resource = resourceMap.get(rule.resourceId)!;
        const variant = [rule.id, rule.scope, resource.framework, resource.locale].join(':');
        if (variants.has(variant)) throw Error('Duplicate rule variant: ' + variant);
        variants.add(variant);
        if (rule.section) readRuleSection(resource.content, rule.section);
        if (typeof resource.content === 'string') {
            const anchors = markdownSections(resource.content).flatMap(section => section.anchor ? [section.anchor] : []);
            if (new Set(anchors).size !== anchors.length)
                throw Error('Duplicate rule section anchor in ' + resource.source);
        }
        const group = byId.get(rule.id) ?? [];
        group.push(rule);
        byId.set(rule.id, group);
    }
    for (const rule of entries) {
        for (const link of rule.related) {
            if (!byId.get(link.id)?.some(related =>
                rule.scope === 'shared' || related.scope === 'shared' || related.scope === rule.scope))
                throw Error('Unresolved rule reference ' + link.id + ' in ' + rule.id);
        }
    }
    return entries.sort((a, b) => a.id.localeCompare(b.id));
}
