import { components } from '../spec-assets/components.ts';
import { tokens } from '../spec-assets/tokens.ts';
export type Json = null | string | number | boolean | Json[] | {
    [key: string]: Json;
};
export interface DesignNode {
    id: string;
    kind: 'layout' | 'text' | 'component';
    children?: string[];
    layout?: { direction: 'horizontal' | 'vertical'; gap: number; padding: number; width?: number; height?: number };
    text?: string;
    componentType?: string;
    specRef?: string;
    variant?: string;
    size?: string;
    state?: string;
    props?: Record<string, Json>;
    slots?: Record<string, Json>;
    tokens?: string[];
}
export interface DesignDocument {
    meta: {
        schemaVersion: 1;
        title: string;
        specVersion: string;
        theme: 'light' | 'dark';
    };
    tokens: Record<string, Json>;
    layout: {
        root: string;
        width: number;
    };
    nodes: DesignNode[];
    bindings: [
    ];
}
export const designDocumentSchema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema', $id: 'https://sue.design/schema/design-document/v1',
    type: 'object', additionalProperties: false, required: ['meta', 'tokens', 'layout', 'nodes', 'bindings'],
    properties: {
        meta: { type: 'object', additionalProperties: false, required: ['schemaVersion', 'title', 'specVersion', 'theme'], properties: { schemaVersion: { const: 1 }, title: { type: 'string', minLength: 1 }, specVersion: { type: 'string' }, theme: { enum: ['light', 'dark'] } } },
        tokens: { type: 'object' }, layout: { type: 'object', additionalProperties: false, required: ['root', 'width'], properties: { root: { type: 'string' }, width: { type: 'number', exclusiveMinimum: 0 } } },
        bindings: { type: 'array', maxItems: 0 },
        nodes: { type: 'array', minItems: 1, items: { type: 'object', additionalProperties: false, required: ['id', 'kind'], properties: {
                    layout: { type: 'object', additionalProperties: false, required: ['direction','gap','padding'], properties: { direction: { enum: ['horizontal','vertical'] }, gap: { type: 'number', exclusiveMinimum: -1 }, padding: { type: 'number', exclusiveMinimum: -1 }, width: { type: 'number', exclusiveMinimum: 0 }, height: { type: 'number', exclusiveMinimum: 0 } } },
                        id: { type: 'string', minLength: 1 }, kind: { enum: ['layout', 'text', 'component'] }, children: { type: 'array', uniqueItems: true, items: { type: 'string' } }, text: { type: 'string' },
                    componentType: { enum: Object.keys(components) }, specRef: { type: 'string' }, variant: { type: 'string' }, size: { type: 'string' }, state: { type: 'string' }, props: { type: 'object' }, slots: { type: 'object' }, tokens: { type: 'array', items: { type: 'string' } },
                }, allOf: [{ if: { properties: { kind: { const: 'component' } } }, then: { required: ['componentType', 'specRef'] } }, { if: { properties: { kind: { const: 'text' } } }, then: { required: ['text'] } }] } },
    },
} as const;
export function resolveDesignToken(ref: string, dark = false): unknown {
    const t = tokens as unknown as Record<string, any>;
    if (ref.startsWith('foundation.'))
        return ref.split('.').slice(1).reduce((v: any, k) => v?.[k], t.foundation);
    if (ref.includes('.')) {
        const [c, k] = ref.split('.');
        return t.componentTokens[c]?.[k];
    }
    return (dark ? t.darkAliasTokens[ref] : undefined) ?? t.aliasTokens[ref] ?? t.seedTokens[ref];
}
// Structural schema is also checked by the CLI's compiled JSON Schema validator.
// This function is the public dependency-free validator, including semantic references.
export function validateDesignDocument(input: unknown): {
    valid: boolean;
    errors: {
        path: string;
        code: string;
        message: string;
    }[];
} {
    const errors: {
        path: string;
        code: string;
        message: string;
    }[] = [];
    const error = (path: string, message: string, code = 'INVALID_DESIGN') => errors.push({ path, code, message });
    const object = (x: unknown): x is Record<string, any> => !!x && typeof x === 'object' && !Array.isArray(x);
    const escape = (s: string) => s.replaceAll('~', '~0').replaceAll('/', '~1');
    const check = (value: any, schema: any, at: string): void => {
        if (schema.const !== undefined && value !== schema.const)
            error(at, 'Unexpected constant');
        if (schema.enum && !schema.enum.includes(value))
            error(at, 'Unknown enum value');
        if (schema.type === 'object') {
            if (!object(value)) {
                error(at, 'Expected object');
                return;
            }
            for (const key of schema.required ?? [])
                if (!Object.prototype.hasOwnProperty.call(value, key))
                    error(`${at}/${key}`, 'Required field');
            for (const [key, v] of Object.entries(value)) {
                const child = schema.properties?.[key];
                if (child)
                    check(v, child, `${at}/${escape(key)}`);
                else if (schema.additionalProperties === false)
                    error(`${at}/${escape(key)}`, 'Unknown field');
            }
            for (const branch of schema.allOf ?? []) {
                const condition = branch.if.properties;
                if (Object.keys(condition).every(k => value[k] === condition[k].const))
                    for (const k of branch.then.required)
                        if (!Object.prototype.hasOwnProperty.call(value, k))
                            error(`${at}/${k}`, 'Required field');
            }
        }
        if (schema.type === 'array') {
            if (!Array.isArray(value)) {
                error(at, 'Expected array');
                return;
            }
            if (value.length < (schema.minItems ?? 0) || value.length > (schema.maxItems ?? Infinity))
                error(at, 'Invalid array length');
            if (schema.uniqueItems && new Set(value).size !== value.length)
                error(at, 'Duplicate array item');
            if (schema.items)
                value.forEach((v, i) => check(v, schema.items, `${at}/${i}`));
        }
        if (schema.type === 'string' && (typeof value !== 'string' || value.length < (schema.minLength ?? 0)))
            error(at, 'Expected nonempty string');
        if (schema.type === 'number' && (typeof value !== 'number' || !Number.isFinite(value) || value <= (schema.exclusiveMinimum ?? -Infinity)))
            error(at, 'Invalid number');
    };
    const seen = new Set<object>();
    function json(v: unknown, at: string): void { if (v === null || typeof v === 'string' || typeof v === 'boolean')
        return; if (typeof v === 'number' && Number.isFinite(v))
        return; if (typeof v !== 'object' || !v) {
        error(at, 'Expected static JSON');
        return;
    } if (seen.has(v)) {
        error(at, 'Cyclic JSON');
        return;
    } seen.add(v); for (const [k, x] of Object.entries(v))
        json(x, at + '/' + escape(k)); seen.delete(v); }
    json(input, '');
    if (errors.length)
        return { valid: false, errors };
    check(input, designDocumentSchema, '');
    if (errors.length || !object(input))
        return { valid: false, errors };
    const d = input as unknown as DesignDocument;
    const nodes = new Map<string, DesignNode>();
    d.nodes.forEach((n, i) => { if (nodes.has(n.id))
        error(`/nodes/${i}/id`, 'Duplicate node ID'); nodes.set(n.id, n); });
    if (!nodes.has(d.layout.root))
        error('/layout/root', 'Unknown root node');
    for (const [ref, value] of Object.entries(d.tokens)) {
        const resolved = resolveDesignToken(ref, d.meta.theme === 'dark');
        if (resolved === undefined)
            error(`/tokens/${escape(ref)}`, 'Unknown token');
        else if (JSON.stringify(resolved) !== JSON.stringify(value))
            error(`/tokens/${escape(ref)}`, 'Token differs from specification');
    }
    const parents = new Map<string, string>();
    const childIds = (node: DesignNode): string[] => [...new Set([...(node.children??[]),...Object.entries(node.slots??{}).filter(([key])=>components[node.componentType as keyof typeof components]?.slotSchema[key]?.kind==='node').flatMap(([,value])=>Array.isArray(value)?value.filter((v): v is string=>typeof v==='string'):[])])];
    d.nodes.forEach((n, i) => {
        const at = `/nodes/${i}`;
        for (const [j, child] of childIds(n).entries()) {
            if (!nodes.has(child))
                error(`${at}/children/${j}`, 'Unknown child');
            if (parents.has(child))
                error(`${at}/children/${j}`, 'Node has multiple parents');
            parents.set(child, n.id);
        }
        for (const [j, ref] of (n.tokens ?? []).entries())
            if (!(ref in d.tokens) || resolveDesignToken(ref) === undefined)
                error(`${at}/tokens/${j}`, 'Unresolved token');
        if(n.kind==='component' && (n.tokens??[]).some(ref=>ref.startsWith('foundation.'))) error(at+'/tokens','Component nodes require semantic/component tokens');
        if (n.kind === 'component') {
            const spec = components[n.componentType as keyof typeof components];
            if (!spec)
                return;
            if (n.specRef !== `components.${n.componentType}`)
                error(`${at}/specRef`, 'Reference does not match component');
            for (const field of ['variant', 'size', 'state'] as const)
                if (n[field] && !(spec[`${field}s` as 'variants' | 'sizes' | 'states'] as string[]).includes(n[field]!))
                    error(`${at}/${field}`, 'Unsupported component option');
            for (const key of Object.keys(n.props ?? {}))
                if (!spec.props.includes(key))
                    error(`${at}/props/${escape(key)}`, 'Unknown static prop');
            for (const [key, value] of Object.entries(n.slots ?? {})) {
                const slot = spec.slotSchema[key];
                if (!slot)
                    error(`${at}/slots/${escape(key)}`, 'Unknown slot');
                else if ((slot.kind === 'text' || slot.kind === 'icon') && typeof value !== 'string')
                    error(`${at}/slots/${escape(key)}`, 'Expected static text/resource ID');
                else if (slot.kind === 'node' && (!Array.isArray(value) || value.some(v => typeof v !== 'string' || !nodes.has(v))))
                    error(`${at}/slots/${escape(key)}`, 'Expected node IDs');
            }
        }
        else if (n.componentType || n.specRef || n.props || n.slots)
            error(at, 'Component fields require component node');
    });
    const active = new Set<string>(), visited = new Set<string>();
    function visit(id: string) { if (active.has(id)) {
        error('/nodes', 'Cycle in node tree');
        return;
    } if (visited.has(id))
        return; active.add(id); visited.add(id); for (const c of nodes.has(id) ? childIds(nodes.get(id)!) : [])
        visit(c); active.delete(id); }
    visit(d.layout.root);
    if (parents.has(d.layout.root))
        error('/layout/root', 'Root cannot have a parent');
    if (visited.size !== nodes.size)
        error('/nodes', 'Unreachable nodes');
    return { valid: errors.length === 0, errors };
}
