import { Button, SueIcon } from '@w-sue/design-web-react';
import { FileSearch } from 'lucide-react';
import { useRef, useState } from 'react';
import { Heading, Panel, Status } from './ui';

const differences = [
  { page: 12, recognized: '清江', original: '澄江', position: '河渠流域图左下角', body: '河渠流域图。图下注记为「澄江」，原扫描件左下角可核对。' },
  { page: 27, recognized: '南文渠', original: '南支渠', position: '手绘示意图右侧', body: '南支渠。字迹出现于手绘示意图右侧。' },
];
const completed = ['读取封面', '定位页码', '校正扫描倾斜', '导入识别文本', '合并跨页标题', '核对地名词表', '标记疑似错字', '生成修订稿'];

export function MuseumReview() {
  const [outcome, setOutcome] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const history = useRef<HTMLDetailsElement>(null);
  return <div className="page museum-page">
    <Heading title="馆藏数字化校对" detail="民国二十六年澄江县物产与水利调查附图汇编（第三册·手绘流域图）" />
    <div className="museum-grid">
      <section className="panel museum-task" aria-labelledby="current-corrections">
        <div className="museum-meta"><strong>CL-0421</strong><span>OCR-381 · 图文校对 · 今日 10:18</span></div>
        <header className="panel-head"><div><h2 id="current-corrections" ref={heading} tabIndex={-1}>确认这两处修订</h2><p>当前审阅 · OCR 修订稿 v2</p></div><Status kind={outcome === '已提交审阅' ? 'done' : 'waiting'}>{outcome || '等待确认'}</Status></header>
        <table className="comparison"><thead><tr><th>页码</th><th>识别文本</th><th>原文 / 拟修订</th></tr></thead><tbody>
          {differences.map(difference => <tr key={difference.page}><th scope="row">第 {difference.page} 页</th><td>{difference.recognized}</td><td><strong>{difference.original}</strong></td></tr>)}
        </tbody></table>
        <p className="decision-impact">确认后，CL-0421 的 OCR 修订稿将纳入馆藏编辑组审阅。</p>
        <div className="actions">{outcome ? <p role="status">{outcome === '已提交审阅' ? '两处修订已提交馆藏编辑组。' : '已保留本次待核对任务。'}</p> : <>
          <Button type="primary" onClick={() => setOutcome('已提交审阅')}>确认修订</Button>
          <Button onClick={() => setOutcome('稍后核对')}>稍后核对</Button>
        </>}</div>
      </section>
      <Panel title="原扫描件" detail="CL-0421 · 原文摘录" className="museum-source">
        {differences.map(difference => <figure key={difference.page}><figcaption><SueIcon icon={FileSearch} /> 第 {difference.page} 页 · {difference.position}</figcaption><blockquote>{difference.original}</blockquote></figure>)}
      </Panel>
      <Panel title="OCR 修订稿 v2" detail="修订稿正文" className="museum-document">
        {differences.map(difference => <p key={difference.page}><strong>第 {difference.page} 页</strong> · {difference.body}</p>)}
      </Panel>
      <aside className="museum-secondary">
        <details className="history-disclosure" ref={history}><summary>已完成记录（8）</summary>
          <ol>{completed.map(step => <li key={step}>{step}</li>)}</ol>
          <Button onClick={() => {
            if (history.current) history.current.open = false;
            heading.current?.focus();
            heading.current?.scrollIntoView({ block: 'center' });
          }}>返回当前校对</Button>
        </details>
        <details className="history-disclosure"><summary>馆藏清单（2）</summary>
          <dl><dt>CL-0421 · {outcome === '已提交审阅' ? '已提交审阅' : '待人工确认'}</dt><dd>民国二十六年澄江县物产与水利调查附图汇编（第三册·手绘流域图）</dd><dt>CL-0422 · 已校对</dt><dd>澄江县测绘索引簿</dd></dl>
        </details>
      </aside>
    </div>
  </div>;
}
