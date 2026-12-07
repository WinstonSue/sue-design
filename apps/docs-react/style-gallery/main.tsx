import { ConfigProvider, SueIcon, theme } from '@w-sue/design-web-react';
import '@w-sue/design-web-react/dist/sue.css';
import { Bell, BookOpen, FileCheck2, FileStack, FolderKanban, GitFork, LayoutDashboard, LogIn, MessageSquareText, Moon, PlayCircle, Plus, Settings, Sun, Workflow } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { createRoot } from 'react-dom/client';

import { Conversation, LibraryDetail, Run, Artifact, Queue, Canvas } from './agent';
import { Overview, Login, List, Wizard, Preferences, Inbox } from './work';
import { MuseumReview } from './museum';
import { sampleUrl } from './links';
import './style.css';

const pages = {
  overview: { title: '概览', icon: LayoutDashboard, component: Overview, rules: ['page.visualization.overview'], states: ['busy'] },
  list: { title: '项目列表', icon: FolderKanban, component: List, rules: ['page.list'], states: ['short', 'all', 'empty', 'error'] },
  wizard: { title: '新建项目', icon: Plus, component: Wizard, rules: ['page.form-step', 'page.result'], states: ['review', 'success'] },
  inbox: { title: '消息中心', icon: Bell, component: Inbox, rules: ['page.inbox', 'global.navigation.counts'], states: ['empty', 'queue'] },
  settings: { title: '工作台设置', icon: Settings, component: Preferences, rules: ['page.settings'] },
  detail: { title: '供应商资料', icon: FileCheck2, component: LibraryDetail, rules: ['page.detail', 'pattern.agent.inline-suggestion'] },
  login: { title: '登录', icon: LogIn, component: Login, rules: ['page.login'] },
  conversation: { title: '会话助手', icon: MessageSquareText, component: Conversation, rules: ['page.agent.conversation', 'pattern.agent.citations', 'pattern.agent.embedded-assistant'], states: ['long', 'embedded', 'embedded-long'] },
  run: { title: '运行详情', icon: PlayCircle, component: Run, rules: ['page.agent.run', 'pattern.agent.tool-record', 'pattern.agent.confirmation'], states: ['running', 'expanded', 'confirmation', 'risk', 'expired', 'failed', 'complete'] },
  artifact: { title: '产物审阅', icon: FileStack, component: Artifact, rules: ['page.agent.artifact', 'page.workspace'], states: ['document', 'code', 'table'] },
  queue: { title: '任务队列', icon: GitFork, component: Queue, rules: ['page.list', 'pattern.agent.queue'] },
  'museum-ocr': { title: '馆藏数字化校对', icon: BookOpen, component: MuseumReview, rules: ['page.workspace', 'page.agent.artifact', 'pattern.agent.confirmation'] },
  canvas: { title: '编排视图', icon: Workflow, component: Canvas, rules: ['page.workspace', 'pattern.agent.canvas'] },
};

type PageName = keyof typeof pages;
const stateLabels: Record<string, string> = {
  default: '默认', all: '完整列表', busy: '更多项目', queue: '行动计数', short: '短列表', empty: '空状态', error: '请求失败', review: '确认信息', success: '创建成功',
  long: '长回答', embedded: '业务嵌入', 'embedded-long': '嵌入长会话', running: '运行中', expanded: '工具详情', confirmation: '等待确认',
  risk: '风险确认', expired: '已失效', failed: '执行失败', complete: '已完成', document: '文档', code: '代码', table: '表格',
};
const groups: Array<{ label: string; names: PageName[] }> = [
  { label: '项目工作台', names: ['overview', 'list', 'wizard', 'inbox', 'settings', 'detail', 'login'] },
  { label: 'Agent 工作区', names: ['conversation', 'run', 'artifact', 'queue', 'canvas'] },
  { label: '业务案例', names: ['museum-ocr'] },
];
const params = new URLSearchParams(window.location.search);
const requestedPage = params.get('page') ?? '';
const page: PageName = Object.prototype.hasOwnProperty.call(pages, requestedPage) ? requestedPage as PageName : 'overview';
const item = pages[page];
const variants = 'states' in item ? item.states : [];
const requestedState = params.get('state') ?? '';
const state = variants.includes(requestedState) ? requestedState : 'default';
const dark = params.get('theme') === 'dark';
const clean = params.get('frame') === 'clean';
const requestedPanel = params.get('panel');
const mobile = page === 'canvas' && requestedPanel === 'properties' ? 'properties'
  : requestedPanel === 'activity' ? 'activity' : 'content';
const extendedHistory = params.get('history') === 'long';
const brandTokens = dark ? {
  colorPrimary: '#356957',
  colorPrimaryText: '#aad6bc',
  colorPrimaryBg: '#22382e',
  colorSuccessText: '#a5dc8b',
  colorWarningText: '#f5cd7d',
  colorErrorText: '#ffb4ad',
} : {
  colorPrimary: '#356957',
  colorPrimaryText: '#315f4e',
  colorPrimaryBg: '#e4efe7',
  colorSuccessText: '#356f29',
  colorWarningText: '#795211',
  colorErrorText: '#a6313b',
};

function url(target: PageName, variant = 'default', darkTheme = dark, panel = mobile) {
  return sampleUrl(target, variant, darkTheme, panel);
}

function Gallery() {
  const { token } = theme.useToken();
  const shellNav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const nav = shellNav.current;
    const active = nav?.querySelector('[aria-current="page"]');
    if (nav && active && nav.scrollWidth > nav.clientWidth) {
      const navRect = nav.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      nav.scrollLeft = activeRect.left + activeRect.width / 2 - navRect.left - nav.clientWidth / 2;
    }
  }, []);
  const variables = {
    '--canvas': token.colorBgLayout,
    '--surface': token.colorBgContainer,
    '--muted': token.colorFillAlter,
    '--line': token.colorBorderSecondary,
    '--border': token.colorBorder,
    '--ink': token.colorText,
    '--text': token.colorTextSecondary,
    '--hint': token.colorTextTertiary,
    '--primary': token.colorPrimaryText,
    '--accent': token.colorPrimaryBg,
    '--success': token.colorSuccessText,
    '--success-bg': token.colorSuccessBg,
    '--warning': token.colorWarningText,
    '--warning-bg': token.colorWarningBg,
    '--error': token.colorErrorText,
    '--error-bg': token.colorErrorBg,
    '--font': token.fontFamily,
    '--mono': token.fontFamilyCode,
    '--gap': token.padding + 'px',
    '--section': token.paddingLG + 'px',
    '--radius': token.borderRadiusLG + 'px',
    '--h1': token.fontSizeHeading2 + 'px',
    '--h2': token.fontSizeHeading3 + 'px',
  } as CSSProperties;
  const Page = item.component;
  const inApp = page !== 'login';
  const bounded = ['list', 'queue', 'canvas'].includes(page)
    || (page === 'inbox' && state !== 'queue')
    || (page === 'conversation' && !state.startsWith('embedded'));

  return (
    <div className="gallery" style={variables} data-bounded={bounded || undefined} data-gallery-page={page} data-gallery-state={state} data-theme={dark ? 'dark' : 'light'} data-frame={clean ? 'clean' : undefined}>
      {!clean && (
        <header className="sample-bar">
          <a className="sample-name" href={url('overview')}><SueIcon icon={BookOpen} /> 样式图鉴</a>
          <nav className="sample-variants" aria-label="静态样例状态">
            {variants.length > 0 && ['default', ...variants].map(variant => (
              <a key={variant} href={url(page, variant)} aria-current={state === variant ? 'page' : undefined}>{stateLabels[variant]}</a>
            ))}
            {page === 'artifact' && <a className="panel-shortcut" href={url(page, state, dark, mobile === 'activity' ? 'content' : 'activity')}>{mobile === 'activity' ? '看产物' : '看会话'}</a>}
          </nav>
          <a className="theme-toggle" href={url(page, state, !dark, mobile)}><SueIcon icon={dark ? Sun : Moon} />{dark ? '浅色' : '深色'}</a>
        </header>
      )}
      <div className={inApp ? 'app-frame' : 'app-frame unauthenticated'}>
        {inApp && (
          <aside className="shell-sidebar">
            <div className="shell-identity"><span className="brand-mark"><i /><i /><i /></span><div><strong>{page === 'museum-ocr' ? '拾存' : '序场'}</strong><span>{page === 'museum-ocr' ? '馆藏数字化' : '交付工作台'}</span></div></div>
            <div className="shell-nav" ref={shellNav}>
              {groups.map(group => (
                <nav className="nav-group" aria-label={group.label} key={group.label}>
                  <span className="nav-group-title">{group.label}</span>
                  {group.names.map(name => (
                    <a href={url(name)} key={name} aria-current={name === page ? 'page' : undefined}>
                      <SueIcon icon={pages[name].icon} /><span>{pages[name].title}</span>
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          </aside>
        )}
        <main className="app-content" data-preview-region>
          {inApp && <div className="app-bar"><span>{page === 'museum-ocr' ? '地方志档案组' : '交付团队'} <span className="app-bar-slash">/</span> {groups.find(group => group.names.includes(page))?.label}</span><span className="profile"><span className="profile-avatar">林</span> 林若宁</span></div>}
          <Page state={state} mobile={mobile} extendedHistory={extendedHistory} />
        </main>
      </div>
      {!clean && <footer className="sample-caption" data-gallery-rules>
        <span>样式规则</span>{['global.page-composition', ...item.rules].map(rule => <code key={rule}>{rule}</code>)}
        <a href={url(page, state, dark, mobile) + '&frame=clean'}>查看纯净画面</a>
      </footer>}
    </div>
  );
}

const userMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
createRoot(document.getElementById('root')!).render(
  <ConfigProvider theme={{
    algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: { ...brandTokens, borderRadius: 8, motion: userMotion },
  }}><Gallery /></ConfigProvider>,
);
