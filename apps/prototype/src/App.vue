<script setup lang="ts">
import { ExternalLink, Settings, X } from '@lucide/vue'
import { computed, reactive, ref } from 'vue'

type PageKey = 'workbench' | 'cockpit' | 'employees' | 'market' | 'settings'
type SettingKey =
  | 'todoAuth'
  | 'shopAuth'
  | 'erpAuth'
  | 'accountManage'
  | 'modulePermission'
  | 'shopPermission'
  | 'configuration'
  | 'billing'
type MarketTab = 'square' | 'hired'
type BillingTab = 'business' | 'finance'
type FieldType = 'text' | 'select' | 'multi-select' | 'datetime' | 'users' | 'webhook'

interface SkillField {
  key: string
  label: string
  type: FieldType
  required?: boolean
  placeholder?: string
  options?: string[]
}

interface Skill {
  id: string
  name: string
  description: string
  category: string
  icon: string
  tags: string[]
  enabled: boolean
  disabledReason?: string
  used: boolean
  configured: boolean
  fields: SkillField[]
}

interface AiEmployee {
  id: string
  name: string
  alias: string
  role: string
  avatar: string
  description: string
  expectedEffects: string[]
  hired: boolean
  pendingConfig?: boolean
  training: string[]
  resume: string[]
  cases: Array<{ title: string; description: string; image: string }>
  skills: Skill[]
  metrics: {
    revenue: string
    cost: string
    completed: number
    savedHours: number
  }
}

interface ConversationReport {
  id: string
  employeeId: string
  skillId: string
  name: string
  createdAt: string
  finishedAt: string
  owner: string[]
  params: Record<string, string>
  status: '已完成' | '进行中' | '失败'
  cards: Array<{ title: string; content: string; level: 'info' | 'success' | 'warning' | 'danger' }>
}

interface ScheduledTask {
  id: string
  employeeId: string
  skillId: string
  frequency: string
  nextRun: string
  owners: string[]
}

interface WorkbenchNotice {
  id: string
  title: string
  summary: string
  actionName: string
  url?: string
  read: boolean
}

interface BillingPackage {
  id: string
  shop: string
  plan: string
  used: number
  total: number
  start: string
  end: string
  expired?: boolean
}

interface UserProfile {
  nickname: string
  account: string
  avatar: string
  isMainAccount: boolean
  phone: string
}

interface ToastState {
  visible: boolean
  type: 'success' | 'error' | 'info'
  text: string
}

const timeOptions = ['今天', '昨天', '前天', '本周', '本月', '今年', '自定义']
const cockpitTimeOptions = ['昨天', '前天', '本周', '本月', '今年', '自定义']
const weekdays = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const categories = ['经营分析', '风险巡检', '商品运营', '客户运营', '财务对账']
const users = ['陈老板', '林运营', '吴店长', '赵客服', '钱财务']

const userProfile: UserProfile = {
  nickname: '陈老板',
  account: 'boss@shengyi.ai',
  avatar: '陈',
  isMainAccount: true,
  phone: '138****9021',
}

const skillSchema: SkillField[] = [
  { key: 'shop', label: '检查店铺', type: 'select', required: true, options: ['旗舰店', '华东店', '直播店'] },
  { key: 'range', label: '数据范围', type: 'select', required: true, options: ['昨日', '近 7 日', '近 30 日'] },
  { key: 'focus', label: '重点关注', type: 'multi-select', options: ['收入', '退款', '库存', '评价'] },
]

const employees = ref<AiEmployee[]>([
  {
    id: 'e-ana',
    name: '经营分析师',
    alias: '小算',
    role: '经营分析师',
    avatar: '算',
    description: '每天巡检收入、退款和费用结构，主动标记经营异常并生成老板可读报告。',
    expectedEffects: ['节省 12h/周', '异常发现提前 1 天', 'ROI 3.8x'],
    hired: true,
    pendingConfig: true,
    training: ['学习 2800+ 商家经营分析案例', '融合订单、退款、广告费用与库存指标', '以老板视角输出结论和行动建议'],
    resume: ['识别 36 次退款异常', '完成 128 份经营日报', '累计节省 420 小时人工分析'],
    cases: [
      {
        title: '退款突增定位',
        description: '自动定位直播渠道退款率异常，给出商品和客服话术修正建议。',
        image: '退款',
      },
      {
        title: '利润波动复盘',
        description: '结合收入、促销和运费成本解释毛利下滑原因。',
        image: '利润',
      },
    ],
    skills: [
      {
        id: 's-daily',
        name: '经营日报生成',
        description: '汇总昨日收入、退款、成本与关键波动，生成管理者日报。',
        category: '经营分析',
        icon: '日',
        tags: ['日报', '收入', '老板视角'],
        enabled: true,
        used: true,
        configured: true,
        fields: skillSchema,
      },
      {
        id: 's-risk',
        name: '经营异常巡检',
        description: '扫描订单、退款、广告消耗和库存异常，输出风险等级。',
        category: '风险巡检',
        icon: '险',
        tags: ['风险', '提醒', '巡检'],
        enabled: true,
        used: true,
        configured: false,
        fields: skillSchema,
      },
      {
        id: 's-profit',
        name: '利润波动分析',
        description: '拆解利润变化原因，标记价格、成本、退货对利润的影响。',
        category: '财务对账',
        icon: '利',
        tags: ['利润', '成本', '复盘'],
        enabled: false,
        disabledReason: '未开通算账高手利润模块',
        used: false,
        configured: false,
        fields: skillSchema,
      },
    ],
    metrics: { revenue: '¥86,400', cost: '1,280 积分', completed: 128, savedHours: 420 },
  },
  {
    id: 'e-goods',
    name: '商品运营专员',
    alias: '小货',
    role: '商品运营',
    avatar: '货',
    description: '关注库存、动销、滞销和爆品表现，自动给出补货与清仓动作。',
    expectedEffects: ['滞销识别 92%', '库存周转 +18%', '少开 6 个会'],
    hired: true,
    training: ['学习商品生命周期运营方法', '识别销量、库存和毛利组合信号', '沉淀补货、清仓、提价建议模板'],
    resume: ['完成 86 次库存巡检', '发现 19 个断货风险', '推动 8 个滞销品清理'],
    cases: [
      {
        title: '断货提醒',
        description: '提前发现爆品安全库存不足，提醒采购补货。',
        image: '补货',
      },
    ],
    skills: [
      {
        id: 's-stock',
        name: '库存健康诊断',
        description: '按商品维度扫描高库存、低动销、断货风险。',
        category: '商品运营',
        icon: '库',
        tags: ['库存', '补货', '滞销'],
        enabled: true,
        used: true,
        configured: true,
        fields: skillSchema,
      },
      {
        id: 's-item',
        name: '爆品机会发现',
        description: '识别转化提升和复购信号，推荐加投或加库存商品。',
        category: '商品运营',
        icon: '爆',
        tags: ['爆品', '机会', '增长'],
        enabled: true,
        used: false,
        configured: false,
        fields: skillSchema,
      },
    ],
    metrics: { revenue: '¥42,800', cost: '820 积分', completed: 86, savedHours: 210 },
  },
  {
    id: 'e-service',
    name: '客户提醒助理',
    alias: '小客',
    role: '客户运营',
    avatar: '客',
    description: '自动识别差评、退款和高价值客户，提醒团队及时跟进。',
    expectedEffects: ['响应提速 40%', '差评拦截 17 次', '复购提升 8%'],
    hired: false,
    training: ['学习客服场景处理流程', '理解客户分层和复购信号', '沉淀提醒与话术模板'],
    resume: ['试点期间拦截 17 次潜在差评', '发现 260 个复购机会'],
    cases: [
      {
        title: '差评预警',
        description: '结合物流延迟和咨询情绪，提前提醒客服介入。',
        image: '客服',
      },
    ],
    skills: [
      {
        id: 's-review',
        name: '差评风险提醒',
        description: '扫描售后、物流和客服记录，提前识别可能差评。',
        category: '客户运营',
        icon: '评',
        tags: ['差评', '提醒', '客服'],
        enabled: true,
        used: false,
        configured: false,
        fields: skillSchema,
      },
    ],
    metrics: { revenue: '¥18,600', cost: '360 积分', completed: 42, savedHours: 96 },
  },
  {
    id: 'e-finance',
    name: '对账审计员',
    alias: '小账',
    role: '财务对账',
    avatar: '账',
    description: '自动核对订单、退款、平台账单和 ERP 数据，发现差异后生成待办。',
    expectedEffects: ['对账准确率 99%', '避免损失 ¥21,000', '少导出 15 张表'],
    hired: false,
    training: ['学习平台账单与 ERP 对账规则', '识别跨系统字段映射异常', '生成财务可追溯审计记录'],
    resume: ['发现 13 次账实不一致', '减少 56 小时人工对账'],
    cases: [
      {
        title: '费用差异复核',
        description: '发现渠道服务费与订单金额不匹配，提醒财务复核。',
        image: '对账',
      },
    ],
    skills: [
      {
        id: 's-audit',
        name: '账单差异巡检',
        description: '核对平台账单、订单与 ERP，输出差异清单。',
        category: '财务对账',
        icon: '审',
        tags: ['对账', '审计', 'ERP'],
        enabled: false,
        disabledReason: '需要完成 ERP 授权',
        used: false,
        configured: false,
        fields: skillSchema,
      },
    ],
    metrics: { revenue: '¥21,000', cost: '510 积分', completed: 31, savedHours: 56 },
  },
])

const reports = ref<ConversationReport[]>([
  {
    id: 'r-001',
    employeeId: 'e-ana',
    skillId: 's-daily',
    name: '旗舰店昨日经营日报',
    createdAt: '2026-06-12 09:00',
    finishedAt: '2026-06-12 09:04',
    owner: ['陈老板', '林运营'],
    params: { 检查店铺: '旗舰店', 数据范围: '昨日', 重点关注: '收入、退款、库存' },
    status: '已完成',
    cards: [
      { title: '收入表现', content: '昨日销售收入 128.6 万，较前日增长 12.4%，直播渠道贡献主要增量。', level: 'success' },
      { title: '风险提醒', content: '退款率升至 6.8%，女装 A 款集中出现尺码不符反馈，建议客服补充尺码说明。', level: 'warning' },
      { title: '下一步建议', content: '维持直播投放强度，同时检查 A 款详情页尺码表和售后话术。', level: 'info' },
    ],
  },
  {
    id: 'r-002',
    employeeId: 'e-ana',
    skillId: 's-risk',
    name: '退款异常巡检',
    createdAt: '2026-06-11 18:30',
    finishedAt: '2026-06-11 18:34',
    owner: ['吴店长'],
    params: { 检查店铺: '直播店', 数据范围: '近 7 日', 重点关注: '退款、评价' },
    status: '已完成',
    cards: [
      { title: '异常等级', content: '直播店近 7 日退款率高于同周期均值 2.1 个百分点，建议今日完成复盘。', level: 'warning' },
      { title: '定位结果', content: '异常主要来自 3 个 SKU，集中在“面料偏薄”和“物流延迟”反馈。', level: 'info' },
    ],
  },
  {
    id: 'r-003',
    employeeId: 'e-goods',
    skillId: 's-stock',
    name: '库存健康诊断',
    createdAt: '2026-06-12 08:20',
    finishedAt: '2026-06-12 08:22',
    owner: ['林运营'],
    params: { 检查店铺: '华东店', 数据范围: '近 30 日', 重点关注: '库存、收入' },
    status: '已完成',
    cards: [
      { title: '断货风险', content: '爆款 B 安全库存仅剩 2.3 天，建议今日补货 800 件。', level: 'danger' },
      { title: '滞销提示', content: 'C 款库存周转天数超过 45 天，可进入清仓活动池。', level: 'warning' },
    ],
  },
])

const scheduledTasks = ref<ScheduledTask[]>([
  { id: 't-001', employeeId: 'e-ana', skillId: 's-daily', frequency: '每天一次 09:00', nextRun: '2026-06-13 09:00', owners: ['陈老板', '林运营'] },
  { id: 't-002', employeeId: 'e-goods', skillId: 's-stock', frequency: '每周一次 周一 08:30', nextRun: '2026-06-15 08:30', owners: ['吴店长'] },
])

const notices = ref<WorkbenchNotice[]>([
  {
    id: 'n-001',
    title: '退款异常待确认',
    summary: '直播店退款率连续两天高于阈值，建议检查商品 A 的详情页和客服话术。',
    actionName: '查看报告',
    read: false,
  },
  {
    id: 'n-002',
    title: 'ERP 授权即将过期',
    summary: '对账审计员需要 ERP 授权才能继续执行账单差异巡检。',
    actionName: '去授权',
    url: '/api/saasAuth?appVersion=FINANCE_MASTER&targetUrl=erp',
    read: false,
  },
  {
    id: 'n-003',
    title: '库存诊断已完成',
    summary: '小货完成库存健康诊断，识别 1 个断货风险和 3 个滞销商品。',
    actionName: '知道了',
    read: true,
  },
])

const billingPackages: BillingPackage[] = [
  { id: 'bp-1', shop: '旗舰店', plan: '专业版 10 万次', used: 82400, total: 100000, start: '2026-01-01', end: '2026-12-31' },
  { id: 'bp-2', shop: '直播店', plan: '增长版 3 万次', used: 33800, total: 30000, start: '2026-03-01', end: '2026-06-30' },
  { id: 'bp-3', shop: '华东店', plan: '基础版 1 万次', used: 6000, total: 10000, start: '2025-06-01', end: '2026-05-31', expired: true },
]

const activePage = ref<PageKey>('workbench')
const activeSetting = ref<SettingKey>('configuration')
const loggedIn = ref(false)
const loginTab = ref<'phone' | 'account'>('phone')
const loginError = ref('')
const loginForm = reactive({ phone: '13890219021', code: '123456', account: 'boss@shengyi.ai', password: 'demo1234' })
const showUserMenu = ref(false)
const toast = reactive<ToastState>({ visible: false, type: 'success', text: '' })

const selectedEmployeeId = ref('e-ana')
const selectedConversationId = ref<string | null>(null)
const showHistory = ref(false)
const skillSearch = ref('')
const selectedCategories = ref<string[]>([])
const marketTab = ref<MarketTab>('square')
const marketSearch = ref('')
const marketCategory = ref('全部')
const billingTab = ref<BillingTab>('business')
const timeFilter = ref('今天')
const cockpitTimeFilter = ref('本周')
const configFailed = ref(false)
const showEmptyDemo = ref(false)

const recruitDrawer = reactive({ open: false, employeeId: '' })
const myEmployeeDrawer = reactive({ open: false, employeeId: '', tab: 'config' as 'config' | 'overview' })
const immediateModal = reactive({ open: false, employeeId: '', skillId: '' })
const scheduleModal = reactive({
  open: false,
  employeeId: '',
  skillId: '',
  frequency: '每天一次',
  weekday: '周一',
  time: '09:00',
  datetime: '2026-06-13 09:00',
  notifyWorkbench: true,
  notifyDingTalk: false,
  webhook: '',
  owners: ['陈老板'],
  error: '',
})
const reportModal = reactive({ open: false, reportId: '' })
const renameModal = reactive({ open: false, reportId: '', value: '' })
const confirmModal = reactive({
  open: false,
  title: '',
  content: '',
  danger: false,
  confirmText: '确认',
  onConfirm: null as null | (() => void),
})
const editableAlias = ref('')
const ownerEditing = ref(false)
const ownerDraft = ref<string[]>([])

const navigation: Array<{ key: PageKey; label: string }> = [
  { key: 'workbench', label: '工作台' },
  { key: 'cockpit', label: '驾驶舱' },
  { key: 'employees', label: '硅基员工' },
  { key: 'market', label: '员工市场' },
  { key: 'settings', label: '设置中心' },
]

const settingGroups = [
  { title: '授权管理', items: [
    { key: 'todoAuth', label: '待办授权' },
    { key: 'shopAuth', label: '店铺授权' },
    { key: 'erpAuth', label: 'ERP 授权' },
  ] },
  { title: '账号权限', items: [
    { key: 'accountManage', label: '账号管理' },
    { key: 'modulePermission', label: '模块权限管理' },
    { key: 'shopPermission', label: '店铺权限管理' },
  ] },
  { title: '配置与计费', items: [
    { key: 'configuration', label: '配置管理' },
    { key: 'billing', label: '计费中心' },
  ] },
] as Array<{ title: string; items: Array<{ key: SettingKey; label: string }> }>

const hiredEmployees = computed(() => employees.value.filter(employee => employee.hired))
const squareEmployees = computed(() => employees.value)
const selectedEmployee = computed(() => employees.value.find(employee => employee.id === selectedEmployeeId.value) ?? hiredEmployees.value[0])
const recruitEmployee = computed(() => employees.value.find(employee => employee.id === recruitDrawer.employeeId))
const drawerEmployee = computed(() => employees.value.find(employee => employee.id === myEmployeeDrawer.employeeId) ?? selectedEmployee.value)
const immediateEmployee = computed(() => employees.value.find(employee => employee.id === immediateModal.employeeId))
const immediateSkill = computed(() => immediateEmployee.value?.skills.find(skill => skill.id === immediateModal.skillId))
const scheduleEmployee = computed(() => employees.value.find(employee => employee.id === scheduleModal.employeeId))
const scheduleSkill = computed(() => scheduleEmployee.value?.skills.find(skill => skill.id === scheduleModal.skillId))
const selectedReport = computed(() => reports.value.find(report => report.id === selectedConversationId.value) ?? null)
const modalReport = computed(() => reports.value.find(report => report.id === reportModal.reportId) ?? selectedReport.value)
const employeeReports = computed(() => reports.value.filter(report => report.employeeId === selectedEmployee.value?.id))
const unreadCount = computed(() => notices.value.filter(notice => !notice.read).length)
const reportCount = computed(() => reports.value.length)

const filteredSkills = computed(() => {
  const employee = selectedEmployee.value
  if (!employee) return []
  const keyword = skillSearch.value.trim()
  return employee.skills.filter((skill) => {
    const matchKeyword = !keyword || skill.name.includes(keyword) || skill.description.includes(keyword)
    const matchCategory = selectedCategories.value.length === 0 || selectedCategories.value.includes(skill.category)
    return matchKeyword && matchCategory
  })
})

const drawerSkills = computed(() => {
  const employee = drawerEmployee.value
  if (!employee) return []
  const keyword = skillSearch.value.trim()
  return employee.skills.filter((skill) => {
    const matchKeyword = !keyword || skill.name.includes(keyword) || skill.description.includes(keyword)
    const matchCategory = selectedCategories.value.length === 0 || selectedCategories.value.includes(skill.category)
    return matchKeyword && matchCategory
  })
})

const marketEmployees = computed(() => {
  const source = marketTab.value === 'hired' ? hiredEmployees.value : squareEmployees.value
  const keyword = marketSearch.value.trim()
  return source.filter((employee) => {
    const matchKeyword = !keyword || employee.name.includes(keyword) || employee.alias.includes(keyword) || employee.description.includes(keyword)
    const matchCategory = marketCategory.value === '全部' || employee.role === marketCategory.value
    return matchKeyword && matchCategory
  })
})

const taskRows = computed(() => {
  return scheduledTasks.value.map((task) => {
    const employee = employees.value.find(item => item.id === task.employeeId)
    const skill = employee?.skills.find(item => item.id === task.skillId)
    return { ...task, employee, skill }
  })
})

const workDynamics = computed(() => reports.value.map((report) => {
  const employee = employees.value.find(item => item.id === report.employeeId)
  const skill = employee?.skills.find(item => item.id === report.skillId)
  return { report, employee, skill }
}))

function notify(type: ToastState['type'], text: string) {
  toast.visible = true
  toast.type = type
  toast.text = text
  window.setTimeout(() => {
    toast.visible = false
  }, 2200)
}

function goPage(page: PageKey) {
  activePage.value = page
  showUserMenu.value = false
}

function goSetting(key: SettingKey) {
  activePage.value = 'settings'
  activeSetting.value = key
}

function login() {
  if (loginTab.value === 'phone' && (!loginForm.phone || !loginForm.code)) {
    loginError.value = '请输入手机号和验证码'
    return
  }
  if (loginTab.value === 'account' && loginForm.password !== 'demo1234') {
    loginError.value = '账号或密码错误，请使用 demo1234'
    return
  }
  loginError.value = ''
  loggedIn.value = true
  activePage.value = 'workbench'
  notify('success', '登录成功，已进入工作台')
}

function logout() {
  loggedIn.value = false
  showUserMenu.value = false
}

function selectEmployee(employeeId: string, openRecent = true) {
  selectedEmployeeId.value = employeeId
  const recent = reports.value.find(report => report.employeeId === employeeId)
  selectedConversationId.value = openRecent ? recent?.id ?? null : null
}

function startNewExecution(employeeId: string) {
  selectEmployee(employeeId, false)
  showHistory.value = false
  skillSearch.value = ''
}

function openRecruit(employeeId: string) {
  recruitDrawer.open = true
  recruitDrawer.employeeId = employeeId
  const employee = employees.value.find(item => item.id === employeeId)
  editableAlias.value = employee?.alias ?? ''
}

function recruitCurrentEmployee() {
  const employee = recruitEmployee.value
  if (!employee) return
  employee.hired = true
  if (editableAlias.value.trim()) employee.alias = editableAlias.value.trim().slice(0, 20)
  recruitDrawer.open = false
  marketTab.value = 'hired'
  notify('success', '招募成功')
}

function openMyEmployee(employeeId: string, tab: 'config' | 'overview' = 'config') {
  myEmployeeDrawer.open = true
  myEmployeeDrawer.employeeId = employeeId
  myEmployeeDrawer.tab = tab
  const employee = employees.value.find(item => item.id === employeeId)
  editableAlias.value = employee?.alias ?? ''
}

function saveAlias() {
  const employee = drawerEmployee.value
  if (!employee) return
  employee.alias = editableAlias.value.trim().slice(0, 20) || employee.alias
  notify('success', '员工别名已更新')
}

function openImmediate(employeeId: string, skillId: string) {
  immediateModal.open = true
  immediateModal.employeeId = employeeId
  immediateModal.skillId = skillId
}

function executeSkill() {
  const employee = immediateEmployee.value
  const skill = immediateSkill.value
  if (!employee || !skill) return
  const report: ConversationReport = {
    id: `r-${Date.now()}`,
    employeeId: employee.id,
    skillId: skill.id,
    name: `${skill.name}即时执行`,
    createdAt: '2026-06-12 15:30',
    finishedAt: '2026-06-12 15:33',
    owner: ['陈老板'],
    params: { 检查店铺: '旗舰店', 数据范围: '昨日', 重点关注: '收入、库存' },
    status: '已完成',
    cards: [
      { title: '执行完成', content: `${employee.alias} 已完成 ${skill.name}，发现 2 个可优化事项。`, level: 'success' },
      { title: '建议动作', content: '建议将本报告同步给店长，并在今日例会完成确认。', level: 'info' },
    ],
  }
  reports.value.unshift(report)
  selectedEmployeeId.value = employee.id
  selectedConversationId.value = report.id
  immediateModal.open = false
  notify('success', `已触发「${skill.name}」立即执行`)
}

function openSchedule(employeeId: string, skillId: string) {
  scheduleModal.open = true
  scheduleModal.employeeId = employeeId
  scheduleModal.skillId = skillId
  scheduleModal.error = ''
}

function saveSchedule() {
  const employee = scheduleEmployee.value
  const skill = scheduleSkill.value
  if (!employee || !skill) return
  if (scheduleModal.frequency === '每周一次' && !scheduleModal.weekday) {
    scheduleModal.error = '每周一次必须选择星期'
    return
  }
  if (scheduleModal.frequency === '仅一次' && scheduleModal.datetime < '2026-06-12 00:00') {
    scheduleModal.error = '仅一次不能选择过去时间'
    return
  }
  if (scheduleModal.notifyDingTalk && !scheduleModal.webhook.trim()) {
    scheduleModal.error = '请选择钉钉通知时填写 Webhook 地址'
    return
  }
  skill.configured = true
  skill.used = true
  const frequency = scheduleModal.frequency === '每周一次'
    ? `${scheduleModal.frequency} ${scheduleModal.weekday} ${scheduleModal.time}`
    : scheduleModal.frequency === '仅一次'
      ? `仅一次 ${scheduleModal.datetime}`
      : `${scheduleModal.frequency} ${scheduleModal.time}`
  const existing = scheduledTasks.value.find(task => task.employeeId === employee.id && task.skillId === skill.id)
  if (existing) {
    existing.frequency = frequency
    existing.owners = [...scheduleModal.owners]
  }
  else {
    scheduledTasks.value.push({
      id: `t-${Date.now()}`,
      employeeId: employee.id,
      skillId: skill.id,
      frequency,
      nextRun: scheduleModal.frequency === '仅一次' ? scheduleModal.datetime : '2026-06-13 09:00',
      owners: [...scheduleModal.owners],
    })
  }
  scheduleModal.open = false
  notify('success', '技能定时配置已保存')
}

function openReport(reportId: string) {
  reportModal.open = true
  reportModal.reportId = reportId
  const report = reports.value.find(item => item.id === reportId)
  ownerDraft.value = report ? [...report.owner] : []
  ownerEditing.value = false
}

function beginOwnerEdit(report: ConversationReport) {
  ownerEditing.value = true
  ownerDraft.value = [...report.owner]
}

function saveOwners(report: ConversationReport) {
  report.owner = [...ownerDraft.value]
  ownerEditing.value = false
  notify('success', '负责人已更新')
}

function openRename(reportId: string) {
  const report = reports.value.find(item => item.id === reportId)
  renameModal.open = true
  renameModal.reportId = reportId
  renameModal.value = report?.name ?? ''
}

function renameReport() {
  const report = reports.value.find(item => item.id === renameModal.reportId)
  if (report && renameModal.value.trim()) report.name = renameModal.value.trim()
  renameModal.open = false
  notify('success', '会话已重命名')
}

function askConfirm(title: string, content: string, confirmText: string, onConfirm: () => void, danger = false) {
  confirmModal.open = true
  confirmModal.title = title
  confirmModal.content = content
  confirmModal.confirmText = confirmText
  confirmModal.onConfirm = onConfirm
  confirmModal.danger = danger
}

function runConfirm() {
  confirmModal.onConfirm?.()
  confirmModal.open = false
}

function deleteReport(reportId: string) {
  askConfirm('删除历史对话', '删除后不可恢复，确定删除该历史对话吗？', '删除', () => {
    reports.value = reports.value.filter(report => report.id !== reportId)
    if (selectedConversationId.value === reportId) selectedConversationId.value = null
    notify('success', '历史对话已删除')
  }, true)
}

function fireEmployee(employeeId: string) {
  const employee = employees.value.find(item => item.id === employeeId)
  if (!employee) return
  askConfirm('解聘硅基员工', `确定解聘「${employee.alias}」吗？`, '解聘', () => {
    if (employee.pendingConfig) {
      notify('error', '存在已配置未开始执行的技能，请先前往配置管理处理')
      goSetting('configuration')
      return
    }
    employee.hired = false
    notify('success', '已解聘员工')
  }, true)
}

function cancelTask(taskId: string) {
  const task = taskRows.value.find(row => row.id === taskId)
  askConfirm('取消配置', `确定取消「${task?.skill?.name ?? '技能'}」的定时任务配置吗？`, '取消配置', () => {
    scheduledTasks.value = scheduledTasks.value.filter(item => item.id !== taskId)
    if (task?.skill) task.skill.configured = false
    notify('success', '定时任务配置已取消')
  }, true)
}

function handleNotice(notice: WorkbenchNotice) {
  if (notice.url) {
    notify('info', `模拟打开 ${notice.url}`)
    activePage.value = 'settings'
    activeSetting.value = 'erpAuth'
    return
  }
  notice.read = true
  const report = reports.value[0]
  if (report) openReport(report.id)
  notify('success', '通知已处理')
}

function simulateAuth(type: string) {
  notify('info', `模拟新窗口打开 /api/saasAuth?appVersion=FINANCE_MASTER&targetUrl=${type}`)
  activePage.value = 'settings'
  activeSetting.value = 'configuration'
}

function clearFilters() {
  marketSearch.value = ''
  marketCategory.value = '全部'
  skillSearch.value = ''
  selectedCategories.value = []
}

function categoryToggle(category: string) {
  if (selectedCategories.value.includes(category)) {
    selectedCategories.value = selectedCategories.value.filter(item => item !== category)
    return
  }
  selectedCategories.value = [...selectedCategories.value, category]
}
</script>

<template>
  <div v-if="!loggedIn" class="login-page">
    <div class="brand-mark login-brand" @click="loginError = ''">
      <span class="brand-icon">AI</span>
      <span>生意高手</span>
    </div>

    <section class="login-visual">
      <div class="visual-grid">
        <div class="visual-card visual-main">
          <p>硅基员工今日战报</p>
          <strong>已完成 214 项经营检查</strong>
          <span>节省人力 68.5 小时，拦截潜在损失 ¥32,600</span>
        </div>
        <div class="visual-card"><b>经营分析师</b><span>收入波动已解释</span></div>
        <div class="visual-card"><b>商品运营专员</b><span>发现断货风险</span></div>
        <div class="visual-card"><b>对账审计员</b><span>ERP 授权待续期</span></div>
      </div>
    </section>

    <section class="login-card" aria-labelledby="login-title">
      <h1 id="login-title">欢迎使用</h1>
      <p class="muted">招募、配置并追踪您的硅基员工团队。</p>
      <div class="tab-pill">
        <button :class="{ active: loginTab === 'phone' }" @click="loginTab = 'phone'">手机号登录</button>
        <button :class="{ active: loginTab === 'account' }" @click="loginTab = 'account'">账号登录</button>
      </div>

      <div v-if="loginTab === 'phone'" class="form-stack">
        <label>手机号<a-input v-model:value="loginForm.phone" placeholder="请输入手机号" /></label>
        <label class="code-row">验证码<span><a-input v-model:value="loginForm.code" placeholder="请输入验证码" /><a-button @click="notify('success', '验证码已发送')">获取验证码</a-button></span></label>
      </div>
      <div v-else class="form-stack">
        <label>账号<a-input v-model:value="loginForm.account" placeholder="请输入账号" /></label>
        <label>密码<a-input-password v-model:value="loginForm.password" placeholder="请输入密码" /></label>
      </div>
      <p v-if="loginError" class="error-text">{{ loginError }}</p>
      <a-button type="primary" block :auto-insert-space="false" @click="login">登录</a-button>

      <div class="support-pop">
        <button class="link-button">遇到问题？联系我们</button>
        <div class="qr-popover">
          <div class="qr-code">微信</div>
          <b>微信扫一扫联系客服</b>
          <span>在线实时沟通</span>
          <span>快速响应您的问题</span>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="app-shell">
    <header class="topbar">
      <button class="brand-mark topbar-brand" @click="goPage('workbench')">
        <span class="brand-icon">AI</span>
        <span>生意高手</span>
      </button>
      <nav class="main-nav" aria-label="一级导航">
        <button
          v-for="item in navigation"
          :key="item.key"
          :class="{ active: activePage === item.key }"
          @click="goPage(item.key)"
        >
          {{ item.label }}
        </button>
      </nav>
      <div class="topbar-actions">
        <button class="icon-button" title="外部产品入口" @click="notify('info', '模拟打开外部产品入口')"><ExternalLink :size="16" /></button>
        <div class="avatar-menu-wrap">
          <button class="avatar-button" @click="showUserMenu = !showUserMenu">{{ userProfile.avatar }}</button>
          <div v-if="showUserMenu" class="user-menu">
            <div class="user-head">
              <span class="avatar large">{{ userProfile.avatar }}</span>
              <div>
                <b>{{ userProfile.nickname }}</b>
                <p>{{ userProfile.account }}</p>
                <em>{{ userProfile.isMainAccount ? '主账号' : '子账号' }}</em>
              </div>
            </div>
            <button>绑定/修改手机号：{{ userProfile.phone }}</button>
            <button @click="notify('success', '昵称修改入口已打开')">修改昵称</button>
            <button @click="notify('success', '登录密码设置入口已打开')">设置/修改登录密码</button>
            <button @click="goSetting('accountManage')">设置中心</button>
            <button class="danger-text" @click="logout">退出登录</button>
          </div>
        </div>
      </div>
    </header>

    <main class="page-body">
      <section v-if="activePage === 'workbench'" class="page-stack">
        <div class="page-heading">
          <div>
            <h1>工作台</h1>
            <p>处理 AI 任务、查看通知报告和团队状态。</p>
          </div>
          <div class="segmented">
            <button v-for="item in timeOptions" :key="item" :class="{ active: timeFilter === item }" @click="timeFilter = item">{{ item }}</button>
          </div>
        </div>

        <section class="notice-panel">
          <div class="notice-summary">
            <div>
              <span>我的通知</span>
              <strong>{{ unreadCount }} 个</strong>
            </div>
            <div>
              <span>我的报告</span>
              <strong>{{ reportCount }} 个</strong>
            </div>
            <button @click="goSetting('configuration')">所有配置</button>
          </div>
          <div class="todo-list">
            <article v-for="notice in notices" :key="notice.id" :class="{ read: notice.read }">
              <div>
                <h3>{{ notice.title }}</h3>
                <p>{{ notice.summary }}</p>
              </div>
              <button class="primary ghost" @click="handleNotice(notice)">{{ notice.actionName }}</button>
            </article>
          </div>
        </section>

        <div class="two-column">
          <section class="surface-card">
            <div class="section-head">
              <div>
                <h2>硅基员工工作动态</h2>
                <p>已完成 {{ reports.filter(r => r.status === '已完成').length }} 项，进行中 1 项</p>
              </div>
              <button @click="notify('info', '模拟滚动加载更多动态')">加载更多</button>
            </div>
            <table class="data-table">
              <thead><tr><th>执行时间</th><th>场景/技能</th><th>状态</th><th>操作</th></tr></thead>
              <tbody>
                <tr v-for="item in workDynamics" :key="item.report.id">
                  <td>{{ item.report.createdAt }}</td>
                  <td>{{ item.skill?.name }}</td>
                  <td><span class="status success">{{ item.report.status }}</span></td>
                  <td><button class="link-button" @click="openReport(item.report.id)">详情</button></td>
                </tr>
              </tbody>
            </table>
          </section>

          <section class="surface-card">
            <div class="section-head">
              <div>
                <h2>硅基员工团队（{{ hiredEmployees.length }}名）</h2>
                <p>收益、消耗和执行情况概览</p>
              </div>
              <button @click="goPage('market')">一键招募</button>
            </div>
            <div class="team-list">
              <article v-for="employee in hiredEmployees" :key="employee.id" class="team-card">
                <span class="avatar">{{ employee.avatar }}</span>
                <div>
                  <h3>{{ employee.alias }}</h3>
                  <p>#{{ employee.role }}</p>
                  <div class="mini-metrics">
                    <span>收益 {{ employee.metrics.revenue }}</span>
                    <span>消耗 {{ employee.metrics.cost }}</span>
                    <span>执行 {{ employee.metrics.completed }}</span>
                  </div>
                </div>
                <button @click="marketTab = 'hired'; goPage('market'); openMyEmployee(employee.id)">技能配置</button>
              </article>
            </div>
          </section>
        </div>
      </section>

      <section v-else-if="activePage === 'cockpit'" class="page-stack">
        <div class="page-heading">
          <div>
            <h1>驾驶舱</h1>
            <p>管理您的硅基员工团队，实时掌握经营全局。</p>
          </div>
          <div class="segmented">
            <button v-for="item in cockpitTimeOptions" :key="item" :class="{ active: cockpitTimeFilter === item }" @click="cockpitTimeFilter = item">{{ item }}</button>
          </div>
        </div>

        <section class="revenue-panel">
          <div class="hero-metric">
            <span>硅基员工收益</span>
            <strong>¥168,800</strong>
            <p>硅基员工数 {{ hiredEmployees.length }} 名</p>
          </div>
          <div class="metric-grid">
            <div><span>人力节省</span><b>¥74,200</b><p>累计节省人力成本</p></div>
            <div><span>风险拦截</span><b>¥52,600</b><p>累计已避免损失</p></div>
            <div><span>工作量</span><b>686h</b><p>折算 4.1 名全职员工</p></div>
          </div>
        </section>

        <div class="dashboard-grid">
          <section class="surface-card">
            <div class="section-head">
              <div><h2>经营速报</h2><p>销售收入 ¥1,286,000，去退 ¥1,198,000</p></div>
              <button @click="notify('info', '模拟跳转算账高手经营看板')">经营看板</button>
            </div>
            <div class="line-chart">
              <span v-for="height in [38, 44, 35, 52, 48, 66, 58, 72, 64, 82]" :key="height" :style="{ height: `${height}%` }"></span>
            </div>
          </section>
          <section class="surface-card">
            <h2>碳基员工执行效能</h2>
            <ol class="rank-list">
              <li><span>1</span><b>林运营</b><em>已完成 42</em></li>
              <li><span>2</span><b>吴店长</b><em>已完成 31</em></li>
              <li><span>3</span><b>赵客服</b><em>已完成 18</em></li>
            </ol>
          </section>
          <section class="surface-card health-card">
            <div class="section-head">
              <div><h2>碳基员工健康诊断</h2><p>发现 2 位员工尚未使用硅基员工</p></div>
              <button @click="goPage('market')">更多硅基员工</button>
            </div>
            <div class="health-columns">
              <div>
                <h3>已使用用户 3 人</h3>
                <table class="data-table compact"><tbody>
                  <tr><td>林运营</td><td>运营</td><td>2 名/4 技能</td><td><button class="link-button">推荐更多使用</button></td></tr>
                  <tr><td>吴店长</td><td>店长</td><td>1 名/2 技能</td><td><button class="link-button">推荐更多使用</button></td></tr>
                </tbody></table>
              </div>
              <div>
                <h3>未使用用户 2 人</h3>
                <table class="data-table compact"><tbody>
                  <tr><td>钱财务</td><td>财务</td><td><button class="link-button" @click="notify('success', '已发送提醒')">通知使用</button></td></tr>
                  <tr><td>赵客服</td><td>客服</td><td><button class="link-button" @click="notify('success', '已发送提醒')">通知使用</button></td></tr>
                </tbody></table>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section v-else-if="activePage === 'employees'" class="employee-layout">
        <aside class="employee-sider">
          <div class="section-head">
            <h2>硅基员工</h2>
            <button @click="goPage('market')">去招募</button>
          </div>
          <div v-if="hiredEmployees.length === 0" class="empty-state">
            <b>暂无硅基员工</b>
            <p>前往员工市场招募第一位硅基员工。</p>
            <button class="primary" @click="goPage('market')">去招募</button>
          </div>
          <article
            v-for="employee in hiredEmployees"
            :key="employee.id"
            class="employee-card"
            :class="{ active: selectedEmployee?.id === employee.id }"
            @click="selectEmployee(employee.id)"
          >
            <span class="avatar">{{ employee.avatar }}</span>
            <div>
              <h3>{{ employee.alias }}</h3>
              <p>#{{ employee.role }}</p>
            </div>
            <button class="tiny" @click.stop="startNewExecution(employee.id)">新执行</button>
            <button class="icon-button small" @click.stop="openMyEmployee(employee.id)"><Settings :size="14" /></button>
          </article>
        </aside>

        <section class="employee-main">
          <div v-if="selectedEmployee" class="employee-profile">
            <div class="profile-left">
              <span class="avatar xl">{{ selectedEmployee.avatar }}</span>
              <div>
                <h1>{{ selectedEmployee.alias }}</h1>
                <p>#{{ selectedEmployee.role }}</p>
                <span>{{ selectedEmployee.description }}</span>
              </div>
            </div>
            <button @click="showHistory = !showHistory">历史对话</button>
          </div>

          <div v-if="selectedReport" class="report-inline">
            <div class="section-head">
              <div><h2>{{ selectedReport.name }}</h2><p>{{ selectedReport.createdAt }} 完成于 {{ selectedReport.finishedAt }}</p></div>
              <button @click="selectedConversationId = null">返回技能列表</button>
            </div>
            <div class="owner-row">
              <span>负责人：{{ selectedReport.owner.join('、') }}</span>
              <button class="link-button" @click="openReport(selectedReport.id)">编辑/查看详情</button>
            </div>
            <div class="result-cards">
              <article v-for="card in selectedReport.cards" :key="card.title" :class="card.level">
                <h3>{{ card.title }}</h3>
                <p>{{ card.content }}</p>
              </article>
            </div>
          </div>

          <template v-else>
            <div class="filter-bar">
              <input v-model="skillSearch" placeholder="搜索技能名称或描述">
              <div class="check-tags">
                <button
                  v-for="category in categories"
                  :key="category"
                  :class="{ active: selectedCategories.includes(category) }"
                  @click="categoryToggle(category)"
                >
                  {{ category }}
                </button>
              </div>
            </div>
            <div v-if="filteredSkills.length === 0" class="empty-state">
              <b>暂无符合条件的技能</b>
              <p>请调整搜索词或分类筛选。</p>
              <button @click="clearFilters">清空筛选</button>
            </div>
            <div class="skill-grid">
              <article v-for="skill in filteredSkills" :key="skill.id" class="skill-card">
                <div class="skill-head">
                  <span class="skill-icon">{{ skill.icon }}</span>
                  <div><h3>{{ skill.name }}</h3><p>{{ skill.description }}</p></div>
                </div>
                <div class="tag-row"><span v-for="tag in skill.tags" :key="tag">#{{ tag }}</span></div>
                <button
                  class="primary"
                  :disabled="!skill.enabled"
                  :title="skill.disabledReason"
                  @click="openImmediate(selectedEmployee!.id, skill.id)"
                >
                  {{ skill.enabled ? '执行' : '不可执行' }}
                </button>
              </article>
            </div>
          </template>
        </section>

        <aside v-if="showHistory" class="history-panel">
          <div class="section-head">
            <h2>历史对话</h2>
            <button class="icon-button small" @click="showHistory = false"><X :size="16" /></button>
          </div>
          <div v-if="employeeReports.length === 0" class="empty-state compact">暂无历史对话</div>
          <article
            v-for="report in employeeReports"
            :key="report.id"
            class="history-item"
            :class="{ active: selectedConversationId === report.id }"
            @click="selectedConversationId = report.id"
          >
            <div><b>{{ report.name }}</b><span>{{ report.createdAt }}</span></div>
            <button class="link-button" @click.stop="openRename(report.id)">重命名</button>
            <button class="link-button danger-text" @click.stop="deleteReport(report.id)">删除</button>
          </article>
        </aside>
      </section>

      <section v-else-if="activePage === 'market'" class="page-stack">
        <div class="page-heading">
          <div class="tab-pill large">
            <button :class="{ active: marketTab === 'square' }" @click="marketTab = 'square'">员工广场</button>
            <button :class="{ active: marketTab === 'hired' }" @click="marketTab = 'hired'">已招募 {{ hiredEmployees.length }}</button>
          </div>
          <input v-model="marketSearch" class="search-input" placeholder="搜索员工">
        </div>
        <div v-if="marketTab === 'square'" class="category-tabs">
          <button :class="{ active: marketCategory === '全部' }" @click="marketCategory = '全部'">全部</button>
          <button v-for="category in ['经营分析师', '商品运营', '客户运营', '财务对账']" :key="category" :class="{ active: marketCategory === category }" @click="marketCategory = category">{{ category }}</button>
        </div>
        <div v-if="marketEmployees.length === 0" class="empty-state">
          <b>{{ marketSearch || marketCategory !== '全部' ? '暂无符合条件的员工' : marketTab === 'hired' ? '暂无已招募员工' : '暂无数据' }}</b>
          <p>可以清空筛选或切换员工广场继续浏览。</p>
          <button class="primary" @click="clearFilters">{{ marketTab === 'hired' ? '去招募' : '清空筛选' }}</button>
        </div>
        <div class="market-grid">
          <article v-for="employee in marketEmployees" :key="employee.id" class="market-card" @click="marketTab === 'hired' ? openMyEmployee(employee.id) : openRecruit(employee.id)">
            <div class="market-head">
              <span class="avatar xl">{{ employee.avatar }}</span>
              <div><h3>{{ employee.name }}</h3><p>#{{ employee.role }}</p></div>
            </div>
            <p class="two-line">{{ employee.description }}</p>
            <div class="tag-row"><span v-for="tag in employee.expectedEffects" :key="tag">{{ tag }}</span></div>
            <button v-if="marketTab === 'square'" class="primary" @click.stop="openRecruit(employee.id)">{{ employee.hired ? '已招募' : '招募' }}</button>
            <button v-else class="danger-button" @click.stop="fireEmployee(employee.id)">解聘</button>
          </article>
        </div>
      </section>

      <section v-else-if="activePage === 'settings'" class="settings-layout">
        <aside class="settings-sider">
          <div v-for="group in settingGroups" :key="group.title" class="settings-group">
            <h3>{{ group.title }}</h3>
            <button
              v-for="item in group.items"
              :key="item.key"
              :class="{ active: activeSetting === item.key }"
              @click="activeSetting = item.key"
            >
              {{ item.label }}
            </button>
          </div>
        </aside>

        <section class="settings-content">
          <template v-if="['todoAuth', 'shopAuth', 'erpAuth'].includes(activeSetting)">
            <div class="page-heading">
              <div><h1>{{ activeSetting === 'todoAuth' ? '待办授权' : activeSetting === 'shopAuth' ? '店铺授权' : 'ERP 授权' }}</h1><p>授权管理为外部产品跳转型页面。</p></div>
            </div>
            <section class="surface-card auth-card">
              <p>将打开 `/api/saasAuth?appVersion=FINANCE_MASTER&targetUrl={{ activeSetting }}` 并在新窗口完成算账高手授权。</p>
              <button class="primary" @click="simulateAuth(activeSetting)">打开授权页面</button>
            </section>
          </template>

          <template v-else-if="['accountManage', 'modulePermission', 'shopPermission'].includes(activeSetting)">
            <div class="page-heading">
              <div><h1>{{ activeSetting === 'accountManage' ? '账号管理' : activeSetting === 'modulePermission' ? '模块权限管理' : '店铺权限管理' }}</h1><p>账号权限原型视图。</p></div>
            </div>
            <section class="surface-card">
              <table class="data-table">
                <thead><tr><th>账号</th><th>角色</th><th>权限范围</th><th>状态</th></tr></thead>
                <tbody>
                  <tr><td>陈老板</td><td>主账号</td><td>全部模块 / 全部店铺</td><td><span class="status success">启用</span></td></tr>
                  <tr><td>林运营</td><td>运营负责人</td><td>工作台 / 员工市场</td><td><span class="status success">启用</span></td></tr>
                  <tr><td>钱财务</td><td>财务</td><td>计费中心 / 配置管理</td><td><span class="status">待确认</span></td></tr>
                </tbody>
              </table>
            </section>
          </template>

          <template v-else-if="activeSetting === 'configuration'">
            <div class="page-heading">
              <div><h1>配置管理</h1><p>集中管理已配置的定时技能任务。</p></div>
              <div class="inline-actions">
                <button @click="showEmptyDemo = !showEmptyDemo">{{ showEmptyDemo ? '显示数据' : '空状态' }}</button>
                <button @click="configFailed = !configFailed">{{ configFailed ? '恢复加载' : '失败态' }}</button>
              </div>
            </div>
            <div class="tip-bar">来自任务动态 #session-20260612，以下为当前全部技能配置</div>
            <section class="surface-card">
              <div v-if="configFailed" class="empty-state">
                <b>资源加载失败</b>
                <p>请刷新页面重试。</p>
                <button class="primary" @click="configFailed = false">重试</button>
              </div>
              <div v-else-if="showEmptyDemo || scheduledTasks.length === 0" class="empty-state">
                <b>暂无技能配置</b>
                <p>员工技能配置后会展示在这里。</p>
              </div>
              <table v-else class="data-table">
                <thead><tr><th>员工</th><th>技能</th><th>执行频率</th><th>负责人</th><th>操作</th></tr></thead>
                <tbody>
                  <tr v-for="row in taskRows" :key="row.id">
                    <td><span class="table-user"><i class="avatar small-avatar">{{ row.employee?.avatar }}</i>{{ row.employee?.alias }}</span></td>
                    <td>{{ row.skill?.name }}</td>
                    <td>{{ row.frequency }}</td>
                    <td>{{ row.owners.join('、') }}</td>
                    <td>
                      <button class="link-button" @click="openSchedule(row.employeeId, row.skillId)">修改</button>
                      <button class="link-button danger-text" @click="cancelTask(row.id)">取消配置</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>
          </template>

          <template v-else>
            <div class="page-heading">
              <div><h1>计费中心</h1><p>订阅套餐管理与消耗统计。</p></div>
              <div class="tab-pill large">
                <button :class="{ active: billingTab === 'business' }" @click="billingTab = 'business'">生意高手</button>
                <button :class="{ active: billingTab === 'finance' }" @click="billingTab = 'finance'">算账高手</button>
              </div>
            </div>
            <section v-if="billingTab === 'business'" class="surface-card">
              <div class="metric-grid billing">
                <div><span>总消耗积分/费用</span><b>18,420 / ¥9,210</b><p>本月较上月 +12%</p></div>
                <div><span>员工消耗排行</span><b>小算 8,600</b><p>小货 5,400 / 小客 2,100</p></div>
                <div><span>消耗占比</span><div class="pie-chart"></div><p>分析 46% / 商品 29%</p></div>
              </div>
              <div class="line-chart slim">
                <span v-for="height in [22, 34, 28, 44, 38, 52, 58, 64, 70, 76]" :key="height" :style="{ height: `${height}%` }"></span>
              </div>
            </section>
            <section v-else class="surface-card">
              <table class="data-table">
                <thead><tr><th>店铺</th><th>套餐</th><th>用量</th><th>有效期</th></tr></thead>
                <tbody>
                  <tr v-for="pack in billingPackages" :key="pack.id">
                    <td>{{ pack.shop }}</td>
                    <td>{{ pack.plan }}</td>
                    <td>
                      <div class="usage-cell">
                        <span>{{ pack.used }} / {{ pack.total }}（{{ Math.round(pack.used / pack.total * 100) }}%）</span>
                        <i :class="{ warn: pack.used / pack.total > 0.8, danger: pack.used / pack.total > 1 }"><em :style="{ width: `${Math.min(pack.used / pack.total * 100, 100)}%` }"></em></i>
                      </div>
                    </td>
                    <td>{{ pack.start }}～{{ pack.end }} <span v-if="pack.expired" class="status danger">已过期</span></td>
                  </tr>
                </tbody>
              </table>
            </section>
          </template>
        </section>
      </section>
    </main>

    <div v-if="recruitDrawer.open && recruitEmployee" class="drawer-mask" @click.self="recruitDrawer.open = false">
      <aside class="drawer recruit-drawer">
        <header><h2>招募</h2><button class="icon-button" @click="recruitDrawer.open = false"><X :size="16" /></button></header>
        <div class="drawer-body">
          <section class="employee-summary">
            <span class="avatar xl">{{ recruitEmployee.avatar }}</span>
            <div>
              <label>展示名称<input v-model="editableAlias" maxlength="20"></label>
              <p>#{{ recruitEmployee.role }}</p>
              <span>{{ recruitEmployee.description }}</span>
              <div class="tag-row"><span v-for="tag in recruitEmployee.expectedEffects" :key="tag">{{ tag }}</span></div>
            </div>
          </section>
          <section><h3>训练背景</h3><ul><li v-for="item in recruitEmployee.training" :key="item">{{ item }}</li></ul></section>
          <section><h3>执行履历 - {{ recruitEmployee.role }}</h3><ul><li v-for="item in recruitEmployee.resume" :key="item">{{ item }}</li></ul></section>
          <section><h3>案例</h3><div class="case-row"><article v-for="item in recruitEmployee.cases" :key="item.title"><div>{{ item.image }}</div><b>{{ item.title }}</b><p>{{ item.description }}</p></article></div></section>
          <section><h3>我的技能</h3><p class="muted">以下技能来源于后台配置，招募后即可在「配置」中设置执行要素</p><div class="simple-list"><div v-for="skill in recruitEmployee.skills" :key="skill.id"><b>{{ skill.name }}</b><span>{{ skill.description }}</span></div></div></section>
        </div>
        <footer><button @click="recruitDrawer.open = false">取消</button><button class="primary" @click="recruitCurrentEmployee">招募</button></footer>
      </aside>
    </div>

    <div v-if="myEmployeeDrawer.open && drawerEmployee" class="drawer-mask" @click.self="myEmployeeDrawer.open = false">
      <aside class="drawer my-employee-drawer">
        <header><h2>我的员工</h2><button class="icon-button" @click="myEmployeeDrawer.open = false"><X :size="16" /></button></header>
        <div class="drawer-body">
          <section class="employee-summary">
            <span class="avatar xl">{{ drawerEmployee.avatar }}</span>
            <div>
              <label>员工别名<input v-model="editableAlias" maxlength="20" @blur="saveAlias"></label>
              <p>#{{ drawerEmployee.role }}</p>
              <span>{{ drawerEmployee.description }}</span>
            </div>
          </section>
          <div class="tab-pill large">
            <button :class="{ active: myEmployeeDrawer.tab === 'config' }" @click="myEmployeeDrawer.tab = 'config'">配置</button>
            <button :class="{ active: myEmployeeDrawer.tab === 'overview' }" @click="myEmployeeDrawer.tab = 'overview'">总览</button>
          </div>
          <template v-if="myEmployeeDrawer.tab === 'config'">
            <div class="filter-bar">
              <input v-model="skillSearch" placeholder="搜索技能名称">
              <label class="checkbox-line"><input type="checkbox"> 已使用</label>
              <div class="check-tags">
                <button v-for="category in categories" :key="category" :class="{ active: selectedCategories.includes(category) }" @click="categoryToggle(category)">{{ category }}</button>
              </div>
            </div>
            <div class="skill-grid">
              <article v-for="skill in drawerSkills" :key="skill.id" class="skill-card">
                <div class="skill-head"><span class="skill-icon">{{ skill.icon }}</span><div><h3>{{ skill.name }} <em v-if="skill.used">已使用</em></h3><p>{{ skill.description }}</p></div></div>
                <div class="tag-row"><span v-for="tag in skill.tags" :key="tag">#{{ tag }}</span></div>
                <button class="primary" :disabled="!skill.enabled" :title="skill.disabledReason" @click="openSchedule(drawerEmployee.id, skill.id)">{{ skill.enabled ? '配置' : '不可配置' }}</button>
              </article>
            </div>
          </template>
          <template v-else>
            <section class="overview-block">
              <h3>历史执行汇总</h3>
              <div class="metric-grid"><div><span>累计执行任务数</span><b>{{ drawerEmployee.metrics.completed }}</b><p>节省 {{ drawerEmployee.metrics.savedHours }} 小时</p></div></div>
              <table class="data-table"><thead><tr><th>记录</th><th>执行时间</th><th>状态</th><th>操作</th></tr></thead><tbody>
                <tr v-for="report in reports.filter(item => item.employeeId === drawerEmployee.id)" :key="report.id"><td>{{ report.name }}</td><td>{{ report.createdAt }}</td><td>{{ report.status }}</td><td><button class="link-button" @click="openReport(report.id)">报告详情</button></td></tr>
              </tbody></table>
            </section>
          </template>
        </div>
      </aside>
    </div>

    <div v-if="immediateModal.open && immediateSkill" class="modal-mask">
      <section class="modal modal-520">
        <header><h2>立即执行技能</h2><button class="icon-button" @click="immediateModal.open = false"><X :size="16" /></button></header>
        <div class="form-stack">
          <label v-for="field in immediateSkill.fields" :key="field.key">{{ field.label }}<input :placeholder="field.placeholder || `请选择${field.label}`"></label>
        </div>
        <footer><button @click="immediateModal.open = false">取消</button><button class="primary" @click="executeSkill">执行</button></footer>
      </section>
    </div>

    <div v-if="scheduleModal.open && scheduleSkill" class="modal-mask">
      <section class="modal modal-560">
        <header><h2>{{ scheduleSkill.name }}</h2><button class="icon-button" @click="scheduleModal.open = false"><X :size="16" /></button></header>
        <div class="form-stack">
          <label>执行频率<select v-model="scheduleModal.frequency"><option>每天一次</option><option>每周一次</option><option>仅一次</option></select></label>
          <label v-if="scheduleModal.frequency === '每周一次'">星期选择<select v-model="scheduleModal.weekday"><option v-for="day in weekdays" :key="day">{{ day }}</option></select></label>
          <label v-if="scheduleModal.frequency !== '仅一次'">执行时间<input v-model="scheduleModal.time" placeholder="09:00"></label>
          <label v-else>执行日期与时间<input v-model="scheduleModal.datetime" placeholder="2026-06-13 09:00"></label>
          <label>技能参数<input placeholder="动态 schema 参数：旗舰店 / 昨日 / 收入"></label>
          <div class="checkbox-grid">
            <label><input v-model="scheduleModal.notifyWorkbench" type="checkbox"> 工作台</label>
            <label><input v-model="scheduleModal.notifyDingTalk" type="checkbox"> 钉钉</label>
          </div>
          <label v-if="scheduleModal.notifyDingTalk">钉钉 Webhook 地址<input v-model="scheduleModal.webhook" placeholder="https://oapi.dingtalk.com/robot/send?..."></label>
          <label v-if="scheduleModal.notifyWorkbench">检查结果负责人<select v-model="scheduleModal.owners" multiple><option v-for="user in users" :key="user">{{ user }}</option></select></label>
          <p v-if="scheduleModal.error" class="error-text">{{ scheduleModal.error }}</p>
        </div>
        <footer><button @click="scheduleModal.open = false">取消</button><button class="primary" @click="saveSchedule">保存</button></footer>
      </section>
    </div>

    <div v-if="reportModal.open && modalReport" class="modal-mask">
      <section class="modal modal-report">
        <header><h2>执行结果详情</h2><button class="icon-button" @click="reportModal.open = false"><X :size="16" /></button></header>
        <div class="report-detail">
          <div class="owner-row">
            <template v-if="ownerEditing">
              <label>负责人<select v-model="ownerDraft" multiple><option v-for="user in users" :key="user">{{ user }}</option></select></label>
              <button class="primary" @click="saveOwners(modalReport)">确认</button>
              <button @click="ownerEditing = false">取消</button>
            </template>
            <template v-else>
              <span>负责人：{{ modalReport.owner.join('、') || '暂无' }}</span>
              <button class="link-button" @click="beginOwnerEdit(modalReport)">编辑</button>
            </template>
          </div>
          <h3>{{ modalReport.name }}</h3>
          <dl class="info-grid">
            <div><dt>执行时间</dt><dd>{{ modalReport.createdAt }}</dd></div>
            <div><dt>完成时间</dt><dd>{{ modalReport.finishedAt }}</dd></div>
            <div v-for="(value, key) in modalReport.params" :key="key"><dt>{{ key }}</dt><dd>{{ value }}</dd></div>
          </dl>
          <div v-if="modalReport.cards.length" class="result-cards">
            <article v-for="card in modalReport.cards" :key="card.title" :class="card.level"><h3>{{ card.title }}</h3><p>{{ card.content }}</p></article>
          </div>
          <div v-else class="empty-state compact">暂无会话结果</div>
        </div>
      </section>
    </div>

    <div v-if="renameModal.open" class="modal-mask">
      <section class="modal modal-520">
        <header><h2>重命名历史对话</h2><button class="icon-button" @click="renameModal.open = false"><X :size="16" /></button></header>
        <label class="form-stack">会话名称<input v-model="renameModal.value"></label>
        <footer><button @click="renameModal.open = false">取消</button><button class="primary" @click="renameReport">确认</button></footer>
      </section>
    </div>

    <div v-if="confirmModal.open" class="modal-mask">
      <section class="modal modal-520">
        <header><h2>{{ confirmModal.title }}</h2><button class="icon-button" @click="confirmModal.open = false"><X :size="16" /></button></header>
        <p>{{ confirmModal.content }}</p>
        <footer><button @click="confirmModal.open = false">返回</button><button :class="confirmModal.danger ? 'danger-button' : 'primary'" @click="runConfirm">{{ confirmModal.confirmText }}</button></footer>
      </section>
    </div>

    <div v-if="toast.visible" class="toast" :class="toast.type">{{ toast.text }}</div>
  </div>
</template>
