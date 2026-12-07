import { Button, SueIcon, Tag } from '@w-sue/design-web-react';
import { ArrowUpRight, Check, CircleAlert, CircleHelp, Clock3, ClockArrowUp, Ellipsis, LoaderCircle, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

export function Heading({ title, detail, meta, action }: { title: string; detail?: string; meta?: ReactNode; action?: ReactNode }) {
  return <header className="page-heading">{meta && <div className="heading-meta">{meta}</div>}<div className="page-heading-row">
    <div><h1>{title}</h1>{detail && <p>{detail}</p>}</div>{action && <div className="heading-action">{action}</div>}
  </div></header>;
}

export function Panel({ title, detail, action, className = '', children }: { title?: string; detail?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return <section className={'panel ' + className}>
    {(title || action) && <header className="panel-head"><div>{title && <h2>{title}</h2>}{detail && <p>{detail}</p>}</div>{action}</header>}
    {children}
  </section>;
}

export const statusStyle = {
  done: ['success', Check], running: ['processing', LoaderCircle], waiting: ['warning', Clock3], failed: ['error', CircleAlert],
  queued: ['default', ClockArrowUp], expired: ['default', CircleHelp], draft: ['default', Ellipsis], risk: ['warning', TriangleAlert],
} as const;
export type StatusType = keyof typeof statusStyle;

export function Status({ kind, children }: { kind: StatusType; children: ReactNode }) {
  const [color, icon] = statusStyle[kind];
  return <Tag className={'status-tag status-' + kind} color={color} icon={<SueIcon icon={icon} spin={kind === 'running'} />}>{children}</Tag>;
}

export function VisualLink({ children }: { children: ReactNode }) {
  return <span className="visual-link">{children} <SueIcon icon={ArrowUpRight} /></span>;
}

export function Actions({ primary, secondary, risk }: { primary: string; secondary?: string; risk?: boolean }) {
  return <div className="actions">{secondary && <Button>{secondary}</Button>}<Button className={risk ? 'risk-action' : undefined} type="primary">{primary}</Button></div>;
}

export function EmptyDisplay({ title, detail, icon = CircleHelp }: { title: string; detail: string; icon?: typeof CircleHelp }) {
  return <div className="empty-display"><span className="muted-symbol"><SueIcon icon={icon} /></span><h2>{title}</h2><p>{detail}</p></div>;
}
