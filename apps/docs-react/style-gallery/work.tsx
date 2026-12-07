import { ArrowRight, BadgeCheck, Bell, CalendarDays, Check, CircleAlert, Filter, FolderKanban, Mail, Plus, Search, ShieldCheck, Sun, TrendingUp } from 'lucide-react';
import { Avatar, Button, Flex, Input, Pagination, SueIcon, Switch } from '@w-sue/design-web-react';
import { useState } from 'react';
import { CountException } from './agent';
import { sampleUrl } from './links';
import { Actions, EmptyDisplay, Heading, Panel, Status, type StatusType } from './ui';

const projects: Array<{ name: string; id: string; owner: string; kind: StatusType; status: string; date: string; group: string }> = [
  { name: '供应商入驻流程', id: 'PRJ-026', owner: '林若宁', kind: 'waiting', status: '待确认', date: '06 月 19 日', group: '采购运营' },
  { name: '华东履约复盘', id: 'PRJ-024', owner: '周子涵', kind: 'running', status: '进行中', date: '06 月 18 日', group: '交付运营' },
  { name: '合同归档升级', id: 'PRJ-021', owner: '陈小青', kind: 'running', status: '进行中', date: '06 月 17 日', group: '合规' },
  { name: '半年度交付报告', id: 'PRJ-017', owner: '方笙', kind: 'done', status: '已完成', date: '06 月 16 日', group: '交付运营' },
  { name: '采购账期对照表', id: 'PRJ-013', owner: '徐宁', kind: 'done', status: '已完成', date: '06 月 13 日', group: '采购运营' },
  { name: '新员工采购指南', id: 'PRJ-009', owner: '林若宁', kind: 'draft', status: '草稿', date: '06 月 12 日', group: '知识库' },
];

// Older projects complete the 18-record collection used by the list's full view.
const archiveNames = ['运输服务复核', '电子发票接入', '合同版本整理', '华南库位复盘', '检验报告归档', '项目权限核查', '仓储费用对账', '交付清单更新', '运输保险复核', '到货验收登记', '供应商目录整理', '采购流程回顾'];
const allProjects = [...projects, ...archiveNames.map((name, i) => ({
  name, id: 'PRJ-' + String(30 + i).padStart(3, '0'), owner: ['周子涵', '方笙', '陈小青'][i % 3],
  kind: 'done' as const, status: '已完成', date: '05 月 ' + (31 - i) + ' 日', group: '交付运营',
}))];

export function Overview({ state }: { state: string }) {
  const recent = state === 'busy' ? allProjects : projects;
  return <div className="page">
    <Heading title="交付概览" detail="掌握需要处理的项目与本周交付变化。" action={<Button type="primary" href={sampleUrl('wizard')} icon={<SueIcon icon={Plus} />}>新建项目</Button>} />
    <div className="overview-grid">
      <section className="overview-focus">
        <div className="focus-top"><span><SueIcon icon={CalendarDays} /> 本周 · 06 月 15–21 日</span></div>
        <div className="focus-core"><h2><b>2</b> 项今天到期</h2><p>共 4 项待确认</p></div>
        <div className="focus-bottom"><a className="focus-action" href={sampleUrl('run', 'confirmation')}>核对供应商入驻资料 <SueIcon icon={ArrowRight} /></a></div>
      </section>
      <Panel title="过去四周交付量" detail="按周统计已完成项目" className="overview-chart">
        <div className="trend-value"><strong>18</strong><span>项 · 本周</span><span className="trend-change"><SueIcon icon={TrendingUp} /> 较上周 +3</span></div>
        <div className="bar-chart" role="img" aria-label="过去四周交付量依次为 9、12、15、18 项">
          {[['05/31', 9], ['06/07', 12], ['06/14', 15], ['06/21', 18]].map(([date, count]) =>
            <div key={date} className="bar-col"><span className="bar-value">{count}</span><div className="chart-bar" style={{ blockSize: Number(count) * 5 }} /><span className="bar-label">{date}</span></div>
          )}
        </div>
      </Panel>
    </div>
    <Panel title="最近更新" detail={`按更新时间排序 · ${recent.length} 个项目`} action={<a className="visual-link" href={sampleUrl('list', state === 'busy' ? 'all' : 'default')}>全部项目 <SueIcon icon={ArrowRight} /></a>}>
      <div className="compact-list">{recent.slice(0, 3).map(project => <div className="compact-row" key={project.id}>
        <span className="muted-symbol"><SueIcon icon={FolderKanban} /></span><div><strong>{project.name}</strong><small>{project.id} · {project.group}</small></div>
        <span className="compact-owner">{project.owner}</span><Status kind={project.kind}>{project.status}</Status><time>{project.date}</time>
      </div>)}</div>
    </Panel>
    <details className="history-disclosure"><summary>项目活动记录</summary>
      <ol>{messages.map(message => <li key={message.title}><time>{message.time}</time><span>{message.title}</span></li>)}</ol>
    </details>
  </div>;
}

export function Login() {
  return <div className="login">
    <section className="login-brand" aria-label="序场品牌">
      <div className="login-brand-mark"><span className="brand-mark"><i /><i /><i /></span> 序场</div>
      <div className="login-illustration" aria-hidden="true"><div className="orbit orbit-outer" /><div className="orbit orbit-middle" /><div className="orbit orbit-inner" /><div className="orbit-card orbit-back" /><div className="orbit-card orbit-front"><i /><i /><i /><b><SueIcon icon={Check} /></b></div><div className="orbit-dot" /></div>
      <div className="login-brand-copy"><p>团队交付工作台</p><strong>从项目立项到交付</strong><span>查看任务、协作审阅并跟踪交付进展。</span></div>
    </section>
    <section className="login-side">
      <div className="login-form">
        <h1>登录序场</h1><p>使用你的工作账号访问交付工作台。</p>
        <div className="form-fields">
          <label htmlFor="email">工作邮箱<Input id="email" readOnly placeholder="you@company.com" size="large" prefix={<SueIcon icon={Mail} />} /></label>
          <label htmlFor="password">密码<Input id="password" readOnly placeholder="输入工作账号密码" size="large" type="password" /></label>
          <Button type="primary" size="large" block>登录</Button>
        </div>
        <p className="login-note"><SueIcon icon={ShieldCheck} /> 使用组织发放的账号</p>
      </div>
    </section>
  </div>;
}

export function List({ state }: { state: string }) {
  const filtered = state === 'short';
  const pageSize = 6;
  const requested = new URLSearchParams(window.location.search).get('listPage');
  const current = state === 'default' && (requested === '2' || requested === '3') ? Number(requested) : 1;
  const offset = (current - 1) * pageSize;
  const rows = state === 'all' ? allProjects
    : filtered ? projects.slice(0, 3) : allProjects.slice(offset, offset + pageSize);

  function goToPage(next: number) {
    const query = new URLSearchParams(sampleUrl('list').slice(1));
    if (next === 1) query.delete('listPage');
    else query.set('listPage', String(next));
    window.location.assign('?' + query);
  }
  return <div className="page list-page">
    <Heading title="项目列表" action={<Button type="primary" href={sampleUrl('wizard')} icon={<SueIcon icon={Plus} />}>新建项目</Button>} />
    <Panel className="list-panel">
      <Flex vertical container="full" gap="small">
        <Flex container="fixed" className="table-tools"><Input aria-label="查找项目" readOnly placeholder="搜索项目名称或编号" prefix={<SueIcon icon={Search} />} /><Button icon={<SueIcon icon={Filter} />}>状态 · 全部</Button></Flex>
        <Flex vertical container="fill" className="collection-body">
          {state === 'empty' ? <EmptyDisplay title="没有匹配的项目" detail="可以调整名称、编号或状态条件。" icon={FolderKanban} />
          : state === 'error' ? <div className="inline-alert error" role="alert"><SueIcon icon={CircleAlert} /><div><strong>项目列表暂不可用</strong><p>筛选条件已保留。</p></div><Button href={sampleUrl('list')}>重试</Button></div>
          : <div className="table-scroll" role="region" aria-label="项目记录" tabIndex={0}>
            <table className="data-table"><thead><tr><th>项目</th><th>状态</th><th>负责人</th><th>归属</th><th>更新时间</th></tr></thead><tbody>
              {rows.map(p => <tr key={p.id}><td><strong className="visual-link">{p.name}</strong><small>{p.id}</small></td><td><Status kind={p.kind}>{p.status}</Status></td><td>{p.owner}</td><td>{p.group}</td><td>{p.date}</td></tr>)}
            </tbody></table>
          </div>}
        </Flex>
        {state !== 'empty' && state !== 'error' && <Flex container="fixed" wrap align="center" gap="small" className="table-foot">
          <span>{filtered ? '共 3 个匹配项目' : state === 'all' ? '共 18 个项目' : <>第 {offset + 1}–{offset + rows.length} 条，共 {allProjects.length} 个项目 · <a className="visual-link" href={sampleUrl('list', 'all')}>查看完整列表</a></>}</span>
          {state === 'default' && <nav aria-label="项目分页"><Pagination current={current} pageSize={pageSize} total={allProjects.length} showSizeChanger={false} onChange={goToPage} size="small" /></nav>}
        </Flex>}
      </Flex>
    </Panel>
  </div>;
}

export function Wizard({ state }: { state: string }) {
  const stage = state === 'success' ? 3 : state === 'review' ? 2 : 1;
  return <div className={stage === 3 ? 'page wizard-complete' : 'page'}>
    {stage === 3 ? <p className="completion-context">新建项目</p> : <Heading title="新建项目" detail={stage === 1 ? '填写项目基本信息，便于团队协作。' : undefined} />}
    <Panel className="wizard-panel narrow">
      <ol className="steps" aria-label="创建项目进度">
        {['填写信息', '确认信息', '创建完成'].map((label, index) => {
          const done = stage === 3 || index < stage - 1;
          return <li key={label} className={done ? 'step-done' : ''} aria-current={stage !== 3 && index === stage - 1 ? 'step' : undefined}><span>{done ? <SueIcon icon={Check} /> : index + 1}</span>{label}</li>;
        })}
      </ol>
      {stage === 3 ? <div className="result-content">
        <span className="result-symbol"><SueIcon icon={Check} size={40} strokeWidth={2.5} /></span>
        <h1>项目已创建</h1><p>供应商入驻流程 <span aria-hidden="true">·</span> PRJ-026</p>
        <div className="actions"><Button href={sampleUrl('list')}>返回项目列表</Button><Button type="primary" href={sampleUrl('list', 'short')}>查看新项目</Button></div>
      </div> : <div className="wizard-body">
        <h2>{stage === 2 ? '核对项目信息' : '项目信息'}</h2>
        {stage === 2 ? <dl className="facts"><div><dt>项目名称</dt><dd>供应商入驻流程</dd></div><div><dt>负责人</dt><dd>林若宁</dd></div><div><dt>初始状态</dt><dd><Status kind="draft">草稿</Status></dd></div></dl>
        : <div className="form-fields"><label htmlFor="project">项目名称<Input id="project" readOnly value="供应商入驻流程" /></label><label htmlFor="owner">负责人<Input id="owner" readOnly value="林若宁" /></label></div>}
        <div className="actions">
          <Button href={stage === 2 ? sampleUrl('wizard') : sampleUrl('list')}>{stage === 2 ? '返回修改' : '取消'}</Button>
          <Button type="primary" href={sampleUrl('wizard', stage === 2 ? 'success' : 'review')}>{stage === 2 ? '确认创建' : '下一步'}</Button>
        </div>
      </div>}
    </Panel>
  </div>;
}

export function Preferences() {
  return <div className="page">
    <Heading title="工作台设置" detail="管理个人资料和站内消息偏好。" />
    <Panel className="narrow settings-panel">
      <section className="settings-section">
        <h2>个人资料</h2>
        <div className="settings-row"><div><h3><label htmlFor="display-name">显示名称</label></h3><p>团队成员在项目和消息中看到的名称。</p></div><Input id="display-name" readOnly value="林若宁" /></div>
        <div className="settings-row"><div><h3>显示主题</h3><p>应用到当前工作台的所有页面。</p></div><span className="visual-segment"><span className="selected"><SueIcon icon={Sun} /> 浅色</span><span>深色</span></span></div>
      </section>
      <section className="settings-section">
        <h2>消息提醒</h2>
        <div className="settings-row"><div><h3>项目待我确认</h3><p>项目进入待确认状态时接收站内消息。</p></div><Switch checked disabled aria-label="项目待我确认" /></div>
        <div className="settings-row"><div><h3>项目状态更新</h3><p>接收我负责的项目的状态更新。</p></div><Switch checked={false} disabled aria-label="项目状态更新" /></div>
      </section>
      <Actions primary="保存设置" />
    </Panel>
  </div>;
}

const messages = [
  { title: '供应商入驻流程等待你确认', detail: '周子涵提交了项目资料，计划于周五前完成核对。', time: '今天 10:42', unread: true, icon: Bell },
  { title: '华东履约复盘增加了交付节点', detail: '交付节点由「准备资料」更新为「核对结果」。', time: '昨天 16:18', unread: true, icon: CalendarDays },
  { title: '半年度交付报告已完成', detail: '最终版本已归档到交付运营项目。', time: '6 月 16 日', unread: false, icon: BadgeCheck },
];

export function Inbox({ state }: { state: string }) {
  if (state === 'queue') return <CountException />;
  return <MessageCenter initiallyRead={state === 'empty'} />;
}

function MessageCenter({ initiallyRead }: { initiallyRead: boolean }) {
  const [unreadOnly, setUnreadOnly] = useState(initiallyRead);
  const [readAll, setReadAll] = useState(initiallyRead);
  const unread = readAll ? [] : messages.filter(message => message.unread);
  const visible = unreadOnly ? unread : messages;

  return <div className="page inbox-page">
    <Heading title="消息中心" />
    <Panel className="narrow inbox-panel">
      <Flex vertical container="full">
        <Flex container="fixed" className="inbox-controls">
          <div className="visual-segment" role="group" aria-label="消息范围">
            <button type="button" aria-pressed={!unreadOnly} className={unreadOnly ? '' : 'selected'} onClick={() => setUnreadOnly(false)}>全部</button>
            <button type="button" aria-pressed={unreadOnly} className={unreadOnly ? 'selected' : ''} onClick={() => setUnreadOnly(true)}>未读 <b className="local-count">{unread.length}</b></button>
          </div>
          <Button type="text" disabled={!unread.length} onClick={() => setReadAll(true)}>全部标为已读</Button>
        </Flex>
        <Flex vertical container="fill" className="inbox-scroll" role="region" aria-label="消息列表" tabIndex={0}>
          {visible.length === 0 ? <EmptyDisplay title="没有未读消息" detail="需要处理的新消息会显示在这里。" icon={Bell} /> :
          <ul className="messages">{visible.map(message => <li key={message.title}>
            <Avatar className="notice-avatar" icon={<SueIcon icon={message.icon} />} />
            <div><h2>{!readAll && message.unread && <span className="unread-point" aria-label="未读" role="img" />}{message === messages[0] ? <a href={sampleUrl('run', 'confirmation')}>{message.title}</a> : <span>{message.title}</span>}</h2><p>{message.detail}</p></div>
            <time>{message.time}</time>
          </li>)}</ul>}
        </Flex>
      </Flex>
    </Panel>
  </div>;
}
