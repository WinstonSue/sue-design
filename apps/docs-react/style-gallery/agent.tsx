import { ArrowUp, ArrowUpRight, BookOpen, Check, ChevronsUpDown, CircleAlert, FileCode2, FileText, FolderOpen, GitBranch, Link2, Paperclip, ScanLine, Search, Sparkles, Table2 } from 'lucide-react';
import { Badge, Button, Flex, Input, Menu, SueIcon } from '@w-sue/design-web-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { sampleUrl } from './links';
import { Actions, Heading, Panel, Status, type StatusType, VisualLink } from './ui';

const sources = [
  { id: 1, title: '交付约定', path: '合同附件 A · 第 4 条' },
  { id: 2, title: '采购资料清单', path: '内部知识库 · 第 2 节' },
];

function Sources() {
  return <div className="sources" aria-label="引用来源">{sources.map(source => <div className="source" key={source.id}><span className="source-number">{source.id}</span><span><strong>{source.title}</strong><small>{source.path}</small></span><SueIcon icon={ArrowUpRight} /></div>)}</div>;
}

function Citation({ id }: { id: number }) {
  return <>{'\u2060'}<sup className="citation" aria-label={'来源 ' + id}>{id}</sup></>;
}

function Reply({ long = false }: { long?: boolean }) {
  return <article className="reply">
    <span className="agent-symbol"><SueIcon icon={Sparkles} /></span>
    <div className="reply-body"><div className="speaker">资料核对助手</div>
      <p>有两处差异需要核对。合同写明交付时间是 <strong>签约后 15 个工作日</strong>，资料清单中写的是 15 个自然日。<Citation id={1} /></p>
      <p>附件中的验收负责人也还没有填写。<Citation id={2} /></p>
      {long && <>
        <h2>建议优先核对的内容</h2>
        <ol><li>确认交付起算时间是否以双方盖章为准。</li><li>补充验收负责人，并在附件 A 和资料清单中使用同一个姓名。</li><li>最后比对旧版条款并保留修订来源。</li></ol>
        <pre><code>supplier_evidence/procurement/agreements/2026/region-east/checking/delivery_terms_v3_final_with_signatures.pdf<br />delivery.window = business_days(15)</code></pre>
      </>}
      <Sources />
    </div>
  </article>;
}

export function Conversation({ state }: { state: string }) {
  const embedded = state === 'embedded' || state === 'embedded-long';
  const long = state === 'long' || state === 'embedded-long';
  const [input, setInput] = useState('');
  const [attachment, setAttachment] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const history = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (messages.length && history.current) history.current.scrollTop = history.current.scrollHeight;
  }, [messages]);
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim() && !attachment) return;
    const message = [input.trim(), attachment && '附件 · ' + attachment].filter(Boolean).join('\n');
    setMessages(previous => [...previous, message]);
    setInput('');
    setAttachment('');
    event.currentTarget.reset();
  }
  const conversation = <Flex vertical container="full" className="chat-layout">
    <Flex vertical container="fill" className="message-history" role="region" aria-label="消息记录" tabIndex={0} ref={history}>
      <div className="thread-body">
        {long && <ol className="prior-exchanges" aria-label="前序会话">
          {[
            ['本次核对使用哪些资料？', '已读取采购合同第 3 版、合同附件 A 和供应商资料清单。'],
            ['两个交付期限的起算点一致吗？', '附件使用签约日期作为起算点。资料清单只标注天数，仍需与签署版本核对。'],
            ['我应该先查看哪一条？', '先核对合同附件 A 的第 4 条，再对照资料清单的第 2 节。'],
            ['负责人这一栏有签署记录吗？', '资料清单中的对应字段尚未填写，可以回到原始附件核实。'],
          ].map(([question, answer]) => <li key={question}>
            <p className="user-message">{question}</p>
            <p><strong className="speaker">资料核对助手</strong><br />{answer}</p>
          </li>)}
        </ol>}
        <article className="user-message"><div className="speaker">林若宁 <time>10:14</time></div><p>帮我核对采购资料里的交付日期和验收信息。</p></article>
        <Reply long={long} />
        {messages.map((message, index) => <p className="user-message sent-message" key={index}>{message}</p>)}
      </div>
    </Flex>
    <form className="composer" onSubmit={send}>
      <Input.TextArea aria-label="输入消息" placeholder="继续询问资料中的差异…" rows={2} value={input} onChange={event => setInput(event.target.value)} />
      <div className="composer-actions">
        <label className="attach-control"><SueIcon icon={Paperclip} /><span>{attachment}</span>
          <input type="file" aria-label="添加附件" onChange={event => setAttachment(event.target.files?.[0]?.name || '')} />
        </label>
        <Button type="primary" htmlType="submit" aria-label="发送" disabled={!input.trim() && !attachment} icon={<SueIcon icon={ArrowUp} />} />
      </div>
    </form>
  </Flex>;
  if (embedded) {
    return <div className="page">
      <Heading title="资料核对" detail="供应商入驻流程 · PRJ-026" />
      <div className="split-view embedded-view">
        <Panel title="待核对资料" detail="资料包 · 3 份文件"><FileRows /></Panel>
        <Panel title="资料核对助手" className="embedded-chat">{conversation}</Panel>
      </div>
    </div>;
  }
  return <div className="page conversation-page">
    <Heading title="会话助手" detail="供应商入驻资料核对" />
    <section className="thread" aria-label="会话工作区">{conversation}</section>
  </div>;
}

function FileRows() {
  return <ul className="file-list">{['采购合同_第 3 版.pdf', '交付约定_附件 A.pdf', '供应商资料清单.xlsx'].map((name, index) =>
    <li key={name}><span className="muted-symbol"><SueIcon icon={index === 2 ? Table2 : FileText} /></span><span>{name}</span><SueIcon icon={ArrowUpRight} /></li>
  )}</ul>;
}

export function LibraryDetail() {
  return <div className="page">
    <Heading title="北陆供应链" detail="供应商档案 · SUP-0192" action={<Button>编辑资料</Button>} />
    <div className="detail-grid">
      <Panel title="主体信息" action={<Status kind="done">已核验</Status>}>
        <dl className="facts detail-facts"><div><dt>主体名称</dt><dd>北陆供应链有限公司</dd></div><div><dt>业务负责人</dt><dd>周子涵</dd></div><div><dt>服务范围</dt><dd>华东区仓储与交付</dd></div><div><dt>交付期限</dt><dd>签约后 15 个工作日</dd></div></dl>
        <div className="inline-suggestion"><SueIcon icon={Sparkles} /><div><strong>AI 建议 · 核对交付期限</strong><p>档案写为工作日，资料清单中写为自然日。<Citation id={1} /></p><span className="suggestion-source">采购合同 · 附件 A</span></div></div>
      </Panel>
      <Panel title="相关文件"><FileRows /></Panel>
    </div>
  </div>;
}

const runStates: Record<string, { kind: StatusType; label: string; row: string; detail: string }> = {
  running: { kind: 'running', label: '运行中', row: '核对交付条款', detail: '正在读取附件中的交付约定。' },
  expanded: { kind: 'done', label: '已完成', row: '核对交付条款', detail: '从附件 A 提取 2 条交付约定。' },
  confirmation: { kind: 'waiting', label: '等待确认', row: '等待确认共享范围', detail: '拟将本次核对结果加入项目。' },
  risk: { kind: 'risk', label: '等待风险确认', row: '等待确认覆盖文件', detail: '该操作会覆盖团队可见的已有副本。' },
  expired: { kind: 'expired', label: '确认已失效', row: '确认已失效', detail: '这次请求在 10:44 过期。' },
  failed: { kind: 'failed', label: '执行失败', row: '读取资料失败', detail: '附件 A 暂时无法读取，已有结果仍可查看。' },
  complete: { kind: 'done', label: '已完成', row: '已整理交付差异', detail: '发现 2 处差异，结果已整理为核对记录。' },
};

const completedSteps = [
  { title: '读取供应商资料包', detail: '项目 PRJ-026 · 读取了 3 份文件', time: '10:14:08' },
  { title: '查找交付约定', detail: '采购合同 · 附件 A', time: '10:14:11' },
  { title: '识别合同版本', detail: '采购合同 · 第 3 版', time: '10:14:12' },
  { title: '读取资料清单', detail: '内部知识库 · 第 2 节', time: '10:14:13' },
  { title: '比对起算条件', detail: '合同附件 A · 签约日期', time: '10:14:14' },
  { title: '核查日历口径', detail: '工作日与自然日', time: '10:14:14' },
  { title: '核对验收负责人', detail: '采购清单未登记', time: '10:14:15' },
  { title: '整理差异出处', detail: '已汇总两处差异', time: '10:14:15' },
];

export function Run({ state, extendedHistory = false }: { state: string; extendedHistory?: boolean }) {
  const run = runStates[state] ?? runStates.running;
  const confirmed = ['confirmation', 'risk', 'expired'].includes(state);
  const decisionFirst = confirmed && extendedHistory && state !== 'expired';
  const currentStep = <li className={run.kind === 'done' ? undefined : 'active-entry active-' + run.kind}>
    <span className={run.kind === 'done' ? 'timeline-mark timeline-done' : 'timeline-mark'}><SueIcon icon={run.kind === 'done' ? Check : run.kind === 'failed' ? CircleAlert : ScanLine} /></span>
    <div><strong>{run.row}</strong><p>{run.detail}</p></div><time>10:14:16</time>
  </li>;
  const decision = confirmed && <section className={'confirmation confirmation-' + state} aria-labelledby="run-confirmation-title">
    <div className="confirmation-heading"><SueIcon icon={state === 'risk' ? CircleAlert : FileText} /><h3 id="run-confirmation-title">{state === 'expired' ? '确认已失效' : state === 'risk' ? '覆盖已有团队副本' : '确认添加核对结果'}</h3></div>
    <p>{state === 'risk' ? '用本次核对结果替换团队共享空间中的已有版本。' : state === 'expired' ? '此请求已超过确认时限。' : '核对记录将显示在供应商入驻流程的项目资料中。'}</p>
    <dl className="facts detail-facts"><div><dt>目标</dt><dd>供应商入驻流程 · PRJ-026</dd></div><div><dt>文件</dt><dd>交付资料核对记录.md</dd></div></dl>
    {decisionFirst && <p className="decision-context">{run.row} · {run.detail}</p>}
    {state !== 'expired' && <Actions primary={state === 'risk' ? '确认覆盖' : '添加结果'} secondary="跳过" risk={state === 'risk'} />}
  </section>;
  return <div className="page">
    <Heading title="核对供应商交付条款" detail="RUN-0248 · 资料核对助手 · 10:14 启动" action={<Status kind={run.kind}>{run.label}</Status>} />
    <div className="detail-grid run-grid">
      <Panel title="执行记录" detail="本次运行中的可见步骤" className="run-log">
        {decisionFirst && decision}
        <ol className="timeline" aria-label={decisionFirst ? '已完成步骤' : undefined}>
          {completedSteps.slice(0, extendedHistory ? undefined : 2).map(step =>
            <li key={step.title}><span className="timeline-mark timeline-done"><SueIcon icon={Check} /></span><div><strong>{step.title}</strong><p>{step.detail}</p></div><time>{step.time}</time></li>
          )}
          {!decisionFirst && currentStep}
        </ol>
        {!decisionFirst && decision}
        {state === 'expanded' && <div className="tool-detail"><div><strong>输入对象</strong><span>采购合同_第 3 版.pdf</span></div><div><strong>输出</strong><span>2 条交付约定</span></div><pre><code>files/suppliers/region-east/procurement/evidence/2026/delivery_agreement_signed_final_v3.pdf</code></pre></div>}
        {state === 'failed' && <div className="inline-alert error"><SueIcon icon={CircleAlert} /><div><strong>附件 A 无法读取</strong><p>已读取的项目结果仍可查看。</p></div><Button>重试此步</Button></div>}
      </Panel>
      <Panel title="运行信息"><dl className="facts stacked-facts"><div><dt>任务对象</dt><dd>供应商入驻流程</dd></div><div><dt>启动用户</dt><dd>林若宁</dd></div><div><dt>关联资料</dt><dd>3 份文件</dd></div></dl></Panel>
    </div>
  </div>;
}

export function Artifact({ state, mobile }: { state: string; mobile: string }) {
  const format = state === 'code' ? 'code' : state === 'table' ? 'table' : 'document';
  const title = format === 'code' ? '交付期限检查' : format === 'table' ? '条款差异明细' : '供应商交付核对记录';
  return <div className="page">
    <Heading title="产物审阅" detail="供应商入驻流程 · RUN-0248" action={<Button>导出记录</Button>} />
    <div className="split-view artifact-split" data-mobile-panel={mobile}>
      <Panel title={title} detail={format === 'document' ? '项目 PRJ-026 · 10:24' : undefined} className="artifact-content" action={<span className="muted-symbol"><SueIcon icon={format === 'code' ? FileCode2 : format === 'table' ? Table2 : FileText} /></span>}>
        {format === 'code' ? <pre className="artifact-code"><code>{'const deliveryTerms = {\n  expectedWindow: "15 business days",\n  source: "references/suppliers/region-east/procurement/2026/terms/contract_attachments/delivery_window_signed_final_v3.pdf",\n  compareWith: "15 calendar days",\n  requiresReview: true,\n};'}</code></pre>
        : format === 'table' ? <div className="table-scroll"><table className="data-table"><thead><tr><th>项目</th><th>合同约定</th><th>资料清单</th><th>状态</th></tr></thead><tbody><tr><td>交付期限</td><td>15 个工作日</td><td>15 个自然日</td><td>待核对</td></tr><tr><td>验收负责人</td><td>周子涵</td><td>缺失</td><td>待补充</td></tr></tbody></table></div>
        : <article className="artifact-doc"><h3>交付期限</h3><p>合同附件 A 约定签约后 15 个工作日完成交付。采购资料清单中写为 15 个自然日，建议在确认供应商排期前统一。<Citation id={1} /></p><h3>验收负责人</h3><p>采购资料清单未提供负责人。合同附件 A 指定周子涵负责收集验收材料。<Citation id={2} /></p></article>}
      </Panel>
      <Panel title="核对会话" className="artifact-activity">
        <p className="activity-summary">请整理合同和采购清单中的交付差异。</p>
        <div className="artifact-note"><span className="agent-symbol"><SueIcon icon={Sparkles} /></span><div><strong>资料核对助手</strong><p>已整理 2 处差异，并附上原始资料出处。</p></div></div>
        <Sources />
      </Panel>
    </div>
  </div>;
}

const queue: Array<{ id: string; title: string; agent: string; kind: StatusType; status: string; time: string }> = [
  { id: 'RUN-0251', title: '供应商资质复核', agent: '采购资料助手', kind: 'waiting', status: '等待确认', time: '10:42' },
  { id: 'RUN-0249', title: '核对履约资料', agent: '交付核对助手', kind: 'running', status: '运行中', time: '10:31' },
  { id: 'RUN-0248', title: '核对供应商交付条款', agent: '资料核对助手', kind: 'running', status: '运行中', time: '10:31' },
  { id: 'RUN-0248.1', title: '比对交付日期', agent: '采购资料助手', kind: 'running', status: '运行中', time: '10:31' },
  { id: 'RUN-0248.2', title: '检查验收责任人', agent: '合规核对助手', kind: 'queued', status: '排队', time: '10:29' },
  { id: 'RUN-0247', title: '读取历史合同附件', agent: '采购资料助手', kind: 'failed', status: '执行失败', time: '10:20' },
  { id: 'RUN-0246', title: '整理半年度履约记录', agent: '交付核对助手', kind: 'done', status: '已完成', time: '10:14' },
];

export function Queue() {
  return <div className="page">
    <Heading title="任务队列" detail="查看交付团队的 Agent 运行任务与等待事项。" />
    <Panel className="list-panel queue-panel">
      <Flex vertical container="full" gap="small">
        <Flex container="fixed" className="table-tools"><Input readOnly aria-label="查找任务" placeholder="查找任务、编号或 Agent" prefix={<SueIcon icon={Search} />} /><Button icon={<SueIcon icon={ChevronsUpDown} />}>全部状态</Button></Flex>
        <Flex vertical container="fill" className="table-scroll" role="region" aria-label="任务记录" tabIndex={0}>
          <table className="data-table queue-table"><thead><tr><th>任务</th><th>Agent</th><th>状态</th><th>最近更新</th></tr></thead><tbody>
            {queue.map(q => <tr key={q.id} data-queue-state={q.kind}><td><div className={q.id.includes('.') ? 'child-task' : ''}>{q.id.includes('.') && <SueIcon icon={GitBranch} />}<span><strong>{q.id === 'RUN-0248' ? <a className="visual-link" href={sampleUrl('run', 'running')}>{q.title}</a> : q.title}</strong><small>{q.id}{q.id.includes('.') ? ' · 核对供应商交付条款' : ''}</small></span></div></td><td>{q.agent}</td><td><Status kind={q.kind}>{q.status}</Status></td><td>{q.time}</td></tr>)}
          </tbody></table>
        </Flex>
      </Flex>
    </Panel>
  </div>;
}

export function Canvas({ mobile }: { mobile: string }) {
  const properties = mobile === 'properties';
  return <div className="page canvas-page">
    <Heading title="资料核对编排" detail="采购运营 · 工作流版本 3" action={<Status kind="draft">草稿</Status>} />
    <nav className="canvas-switch" aria-label="编排区域">
      <a href={sampleUrl('canvas')} aria-current={!properties ? 'page' : undefined}>工作流画布</a>
      <a href={sampleUrl('canvas', 'default', undefined, 'properties')} aria-current={properties ? 'page' : undefined}>节点属性</a>
    </nav>
    <div className="split-view canvas-split" data-mobile-panel={properties ? 'properties' : 'content'}>
      <Panel title="工作流" className="topology-panel" action={<VisualLink>查看历史版本</VisualLink>}>
        <Flex vertical container="fill" className="topology-scroll" role="region" aria-label="工作流画布" tabIndex={0}>
          <ol className="topology" aria-label="资料核对工作流">
            <li className="node"><span className="muted-symbol"><SueIcon icon={FolderOpen} /></span><div><strong>读取资料包</strong><small>交付项目与附件</small></div></li>
            <li className="node selected-node" aria-current="true"><span className="agent-symbol"><SueIcon icon={Sparkles} /></span><div><strong>核对交付条款</strong><small>已选中 · 采购资料助手</small></div></li>
            <li className="node error-node"><span className="muted-symbol"><SueIcon icon={CircleAlert} /></span><div><strong>归档核对记录</strong><small>缺失 · 目标文件夹</small></div></li>
          </ol>
        </Flex>
      </Panel>
      <Panel title="核对交付条款" detail="选中节点的属性" className="canvas-properties">
        <Flex vertical container="fill" className="properties-scroll" role="region" aria-label="节点属性" tabIndex={0}>
          <dl className="facts stacked-facts"><div><dt>类型</dt><dd>Agent 任务</dd></div><div><dt>执行者</dt><dd>采购资料助手</dd></div><div><dt>输入</dt><dd><SueIcon icon={Link2} /> 读取资料包</dd></div><div><dt>输出</dt><dd><SueIcon icon={BookOpen} /> 条款差异记录</dd></div></dl>
        </Flex>
      </Panel>
    </div>
  </div>;
}

const countExamples = [
  { count: 0, label: '待我核对的团队交付记录' },
  { count: 1, label: '待我确认的供应商材料' },
  { count: 10, label: '待处理的团队采购请求' },
  { count: 100, label: '等待我审阅的供应商合规与交付变更' },
];

export function CountException() {
  return <div className="page">
    <Heading title="导航行动计数" detail="数量帮助用户判断是否进入处理队列。" />
    <Panel title="需要处理的工作" className="narrow">
      <Menu
        aria-label="计数示例"
        className="count-menu"
        mode="inline"
        selectable={false}
        items={countExamples.map(({ count, label }) => ({
          key: label,
          icon: <SueIcon icon={FileText} />,
          label: <span className="count-label" title={label}>{label}</span>,
          extra: <Badge className="action-count" color="var(--accent)" styles={{ indicator: { color: 'var(--primary)' } }} overflowCount={99} count={count} />,
        }))}
      />
    </Panel>
  </div>;
}
