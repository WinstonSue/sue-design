import {it,expect} from 'vitest';
import ts from 'typescript';
import {pageFiles} from '../../design-web-scenarios/templates/catalog.ts';
it('prevents concurrent submissions and clears hidden dependent values',async()=>{
 const source=pageFiles('form-basic','react')['model.ts'];
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 const exports:any={};new Function('exports',js)(exports);
 let calls=0,release:()=>void=()=>{};let submitted:any;
 const m=exports.createModel({onSubmit:async(v:any)=>{calls++;submitted=v;await new Promise<void>(r=>release=r)}},()=>{});
 await m.submit();expect(calls).toBe(0);expect(m.state.errors).toContain('title');
 m.state.title='valid';m.state.scope='all';m.state.audience='stale hidden field';
 const first=m.submit();const second=m.submit();expect(calls).toBe(1);expect(m.state.busy).toBe(true);expect(submitted.audience).toBe('');release();await Promise.all([first,second]);expect(m.state.busy).toBe(false);expect(m.state.feedback).toContain('Submitted');
 m.reset();expect(m.state.title).toBe('');expect(m.state.stage).toBe(0);
});
