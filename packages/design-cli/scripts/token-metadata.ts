import ts from 'typescript';
import path from 'node:path';
import { existsSync } from 'node:fs';
export function tokenMetadata(root: string, framework: string, names: string[]) {
    const base = path.join(root, 'packages/design-web-'+framework, framework === 'react'?'components':'src');
    const sources = new Map<string,string>([['global',path.join(base,'theme/interface/index.ts')]]);
    for (const name of [...new Set(names)]) {
        const directory = name === 'qr-code' ? 'qrcode' : name;
        const file = path.join(base,directory,'style/index.ts');
        if (existsSync(file)) sources.set(name,file);
    }
    const program = ts.createProgram([...sources.values()], {target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,moduleResolution:ts.ModuleResolutionKind.Bundler,skipLibCheck:true,jsx:ts.JsxEmit.Preserve});
    const checker = program.getTypeChecker();
    const result = [];
    for (const [name,file] of sources) {
        const source = program.getSourceFile(file)!;
        const module = checker.getSymbolAtLocation(source);
        const symbol = module && checker.getExportsOfModule(module).find(s=>s.name === (name==='global'?'AliasToken':'ComponentToken'));
        if (!symbol) { if(name==='global') throw Error('Global AliasToken export is missing: '+file); continue; }
        const resolved = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
        const type = checker.getDeclaredTypeOfSymbol(resolved);
        const entries = checker.getPropertiesOfType(type).map(property=>{
            const declaration=property.valueDeclaration??property.declarations?.[0]??source;
            return {name:property.name,type:checker.typeToString(checker.getTypeOfSymbolAtLocation(property,declaration)),description:ts.displayPartsToString(property.getDocumentationComment(checker)),tags:property.getJsDocTags(checker).map(tag=>({name:tag.name,text:ts.displayPartsToString(tag.text)})),source:path.relative(root,declaration.getSourceFile().fileName)};
        });
        if (entries.length) result.push({name,source:path.relative(root,file),entries});
    }
    return result;
}
