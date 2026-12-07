import { resultPanel, resultStyles, wizardSteps } from './result-visuals';

export const templates = [
    { name: 'layout-flex', title: '筛选工作区 Filter workspace', description: '固定筛选、填充表格、分页与空状态' },
    { name: 'form-basic', title: '基础表单 Basic form', description: '校验、依赖字段、重置和提交反馈' },
    { name: 'form-step', title: '分步表单 Form wizard', description: '填写、确认、完成与返回保留输入' },
    { name: 'form-advanced', title: '高级表单 Advanced form', description: '分区字段、成员明细编辑和错误定位' },
    { name: 'step', title: '任务流程 Task flow', description: '准备、执行、完成、模拟失败和重试' },
    { name: 'result', title: '结果状态 Result states', description: '成功、失败、提示、403、404、500和回调动作' },
];
export function pageFiles(name: string, framework: 'react' | 'vue'): Record<string, string> {
    if (!templates.some(t => t.name === name))
        throw new Error(`Unknown template ${name}`);
    const react = framework === 'react';
    const model = `export interface Member { id: number; name: string; editing: boolean }
export interface PageActions { onSubmit?: (values: { title: string; scope: string; audience: string; members: Member[] }) => Promise<void>; onRetry?: () => void; onNavigate?: () => void }
export const sampleRows = Array.from({length: 37}, (_,i) => ({ id:i+1, name: '项目 Project '+(i+1) }));
export function createModel(actions: PageActions, changed: () => void) {
 const state = {title:'',scope:'all',audience:'',busy:false,feedback:'',stage:0,failed:false,simulateFailure:false,status:'success',members:[] as Member[],errors:[] as string[],query:'',page:1,loading:false};
 let nextId=1;
 const update = () => changed();
 return { state, update,
  reset() { Object.assign(state,{title:'',scope:'all',audience:'',feedback:'',stage:0,errors:[],members:[]});update(); },
  validate() { state.errors=[]; if(!state.title.trim())state.errors.push('title');if(state.scope==='partial'&&!state.audience.trim())state.errors.push('audience'); for(const m of state.members)if(!m.name.trim()||m.editing)state.errors.push('member-'+m.id);update();return !state.errors.length; },
  add() {state.members.push({id:nextId++,name:'',editing:true});update();},
  async submit() {if(state.busy||!this.validate())return;state.busy=true;state.feedback='';update();try{await actions.onSubmit?.({title:state.title,scope:state.scope,audience:state.scope==='partial'?state.audience:'',members:state.members.map(m=>({...m}))});state.feedback='提交成功 Submitted';state.stage=2;}catch(e){state.feedback='提交失败 Failed';}finally{state.busy=false;update();}},
  async run() {if(state.busy)return;state.busy=true;state.stage=1;state.failed=false;update();try{await new Promise(r=>setTimeout(r,300));if(state.simulateFailure)throw Error('demo');state.stage=2;}catch{state.failed=true;actions.onRetry?.();}finally{state.busy=false;update();}},
  navigate(){actions.onNavigate?.();}, retry(){actions.onRetry?.();},
 };
}
`;
    const hasResult = name === 'form-step' || name === 'result';
    const ui = hasResult ? 'Button, Card, SueIcon' : 'Button, Card';
    const iconNames = name === 'result' ? 'Check, CircleAlert, Info, Search, ShieldAlert, X' : 'Check';
    const icons = hasResult ? `import {${iconNames}} from '${react ? 'lucide-react' : '@lucide/vue'}';\n` : '';
    const start = react ? `import React, {useState} from 'react';\nimport {${ui}} from '@w-sue/design-web-react';\n${icons}import {createModel, sampleRows, type PageActions} from './model';\nimport './page.css';\nexport default function Page(props: PageActions) { const [,refresh]=useState(0); const [m]=useState(()=>createModel(props,()=>refresh(v=>v+1))); const s=m.state;`
        : `import {defineComponent, ref} from 'vue';\nimport {${ui}} from '@w-sue/design-web-vue';\n${icons}import {createModel, sampleRows, type PageActions} from './model';\nimport './page.css';\nexport default defineComponent({props: {onSubmit:Function,onRetry:Function,onNavigate:Function}, setup(props) {const revision=ref(0);const m=createModel(props as PageActions,()=>{revision.value++});const s=m.state;return ()=>{void revision.value;`;
    const inputEvent = react ? 'onChange' : 'onInput';
    const value = react ? '(e.target as HTMLInputElement).value' : '(e.target as HTMLInputElement).value';
    const change = (key: string) => `${inputEvent}={(e)=>{s.${key}=${value};m.update()}}`;
    const button = (text: string, call: string, extra = '') => `<Button ${extra} onClick={()=>{${call}}}>${text}</Button>`;
    const field = (key: string, label: string) => `<label>${label}<input id="${key}" value={s.${key}} ${change(key)} aria-invalid={s.errors.includes('${key}')} /></label>`;
    const fields = `${field('title', '标题 Title')}<label>范围 Scope<select value={s.scope} ${inputEvent}={(e)=>{s.scope=(e.target as HTMLSelectElement).value;if(s.scope==='all')s.audience='';m.update()}}><option value="all">全部 All</option><option value="partial">部分 Partial</option></select></label>{s.scope==='partial'&&${field('audience', '成员 Audience')}}`;
    const errors = `{s.errors.length>0&&<div role="alert"><p>请修正以下字段 Fix fields</p>{s.errors.map(id=><a key={id} href={'#'+id} onClick={()=>document.getElementById(id)?.focus()}>{id} </a>)}</div>}`;
    const submit = button('提交 Submit', 'void m.submit()', 'disabled={s.busy}');
    let body = '';
    if (name === 'layout-flex')
        body = `<section class="workspace"><header>${field('query', '搜索 Search')}${button('筛选 Filter', 's.page=1;s.loading=true;m.update();setTimeout(()=>{s.loading=false;m.update()},200)')}</header><div class="fill">{s.loading?<p role="status">加载中 Loading</p>:<table><thead><tr><th>ID</th><th>名称 Name</th></tr></thead><tbody>{sampleRows.filter(r=>r.name.toLowerCase().includes(s.query.toLowerCase())).slice((s.page-1)*10,s.page*10).map(r=><tr key={r.id}><td>{r.id}</td><td>{r.name}</td></tr>)}</tbody></table>}{!sampleRows.some(r=>r.name.toLowerCase().includes(s.query.toLowerCase()))&&<p role="status">暂无数据 Empty</p>}</div><footer>${button('上一页 Previous', 's.page--;m.update()', 'disabled={s.page<=1}')}<span>{s.page}</span>${button('下一页 Next', 's.page++;m.update()', 'disabled={s.page*10>=sampleRows.filter(r=>r.name.toLowerCase().includes(s.query.toLowerCase())).length}')}</footer></section>`;
    if (name === 'form-basic' || name === 'form-advanced')
        body = `${errors}<form onSubmit={(e)=>{e.preventDefault();void m.submit()}}>${fields}${name === 'form-advanced' ? `<section><h2>成员明细 Members</h2>${button('添加成员 Add member', 'm.add()')}<table><tbody>{s.members.map(member=><tr key={member.id}><td><input id={'member-'+member.id} aria-label="成员名称 Member name" disabled={!member.editing} value={member.name} ${inputEvent}={(e)=>{member.name=(e.target as HTMLInputElement).value;m.update()}} /></td><td>${button('保存 Save', "if(member.name.trim()){member.editing=false;m.update()}else{m.validate()}")}${button('编辑 Edit', 'member.editing=true;m.update()')}${button('删除 Delete', 's.members=s.members.filter(v=>v.id!==member.id);m.update()')}</td></tr>)}</tbody></table></section>` : ''}<div class="actions">${submit}${button('重置 Reset', 'm.reset()', 'disabled={s.busy}')}</div></form>`;
    if (name === 'form-step') {
        const completed = resultPanel({
            tone: '"success"',
            icon: 'Check',
            title: '"流程完成 Done"',
            details: '<p class="result-details">已提交 Submitted · <strong>{s.title}</strong></p>',
            actions: button('查看结果 View result', 'm.navigate()', 'type="primary"'),
        });
        body = `${wizardSteps}
        ${errors}
        {s.stage === 0 ? (
            <section class="wizard-content" aria-labelledby="wizard-stage">
                <h2 id="wizard-stage">填写信息 Enter details</h2>
                ${fields}
                <div class="actions">${button('下一步 Next', 'if(m.validate()){s.stage=1;m.update()}', 'type="primary"')}</div>
            </section>
        ) : s.stage === 1 ? (
            <section class="wizard-content" aria-labelledby="wizard-stage">
                <h2 id="wizard-stage">核对信息 Review details</h2>
                <dl class="wizard-summary">
                    <dt>标题 Title</dt><dd>{s.title}</dd>
                    <dt>范围 Scope</dt><dd>{s.scope === 'all' ? '全部 All' : '部分 Partial'}</dd>
                    {s.scope === 'partial' && <dt>成员 Audience</dt>}
                    {s.scope === 'partial' && <dd>{s.audience}</dd>}
                </dl>
                <div class="actions">
                    ${button('返回 Back', 's.stage=0;m.update()', 'disabled={s.busy}')}
                    ${button('提交 Submit', 'void m.submit()', 'type="primary" disabled={s.busy}')}
                </div>
            </section>
        ) : (
            ${completed}
        )}`;
    }
    if (name === 'step')
        body = `<ol><li>准备 Prepare</li><li aria-current={s.stage===1?'step':undefined}>执行 Execute</li><li>完成 Complete</li></ol><label><input type="checkbox" checked={s.simulateFailure} ${inputEvent}={(e)=>{s.simulateFailure=(e.target as HTMLInputElement).checked;m.update()}} />模拟失败 Simulate failure</label>${button('开始 Start', 'void m.run()', 'disabled={s.busy}')}<p role="status">{s.busy?'执行中 Running':s.failed?'执行失败 Failed':s.stage===2?'执行完成 Done':'等待开始 Ready'}</p>{s.failed&&${button('重试 Retry', 'void m.run()')}}`;
    const resultData = name === 'result' ? `
    const resultOptions = [
        { key: 'success', tone: 'success', icon: Check, title: '操作已完成 Completed', details: '结果已就绪，可以返回工作区。 The result is ready.' },
        { key: 'error', tone: 'error', icon: X, title: '操作失败 Action failed', details: '当前操作未完成，可以重试。 You can try again.' },
        { key: 'info', tone: 'info', icon: Info, title: '等待后续处理 Pending', details: '可以返回工作区查看其他事项。 You can return to the workspace.' },
        { key: '403', tone: 'warning', icon: ShieldAlert, title: '无访问权限 Access denied', details: '当前账号无法访问此内容。 This content is unavailable to your account.' },
        { key: '404', tone: 'info', icon: Search, title: '找不到页面 Page not found', details: '此内容可能已移动或删除。 This item may have moved or been deleted.' },
        { key: '500', tone: 'error', icon: CircleAlert, title: '服务暂时不可用 Service unavailable', details: '可以稍后重试。 Try again in a moment.' },
    ];
    const result = resultOptions.find(option => option.key === s.status) ?? resultOptions[0];
` : '';
    if (name === 'result') {
        const panel = resultPanel({
            tone: 'result.tone',
            icon: 'result.icon',
            title: 'result.title',
            details: '<p class="result-details">{result.details}</p>',
            actions: `
                ${button('返回 Return', 'm.navigate()', "type={result.tone === 'error' ? 'default' : 'primary'}")}
                {result.tone === 'error' && ${button('重试 Retry', 'm.retry()', 'type="primary"')}}`,
        });
        body = `<label class="result-sample-picker">状态样例 Status example
            <select value={s.status} ${inputEvent}={(e) => { s.status = (e.target as HTMLSelectElement).value; m.update(); }}>
                {resultOptions.map(option => <option key={option.key} value={option.key}>{option.key}</option>)}
            </select>
        </label>
        ${panel}`;
    }
    const pageTitle = templates.find(t => t.name === name)!.title;
    let page = start + resultData + (hasResult
        ? `
    return <main class="sue-result-page">
        <header class="result-page-header"><h1>${pageTitle}</h1></header>
        <Card>
            ${body}
            <p class="result-live" role="status">{s.busy ? '处理中 Working' : s.stage === 2 ? '' : s.feedback}</p>
        </Card>
    </main>`
        : `return <main class="sue-page"><Card><h1>${pageTitle}</h1>${body}<p role="status">{s.busy?'处理中 Working':s.feedback}</p></Card></main>`)
        + (react ? ';}\n' : ';};}});\n');
    if (react)
        page = page.replaceAll('class="', 'className="');
    return { 'Page.tsx': page, 'model.ts': model, 'page.css': hasResult ? resultStyles : `.sue-page{padding:24px;color:var(--sue-colorText,#1f2329);font:14px/1.6 sans-serif}.sue-page label{display:flex;flex-direction:column;gap:6px;margin:12px 0;max-width:520px}.sue-page input,.sue-page select{padding:8px;border:1px solid #bbb;border-radius:6px}.actions,footer{display:flex;gap:12px;margin-top:16px}.workspace{height:75vh;display:flex;flex-direction:column}.workspace header,.workspace footer{flex:none}.fill{min-height:0;flex:1;overflow:auto}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:12px;border-bottom:1px solid #ddd}[aria-invalid=true]{outline:2px solid #c33}a{margin-right:12px}` };
}
