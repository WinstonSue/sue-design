import { createHash } from 'node:crypto';
import { CliError, detectFramework, readProject } from './project.mjs';

export const ruleLayers = ['global', 'page', 'pattern', 'component'] as const;
export type RuleLayer = typeof ruleLayers[number];
export type RuleLevel = 'requirement' | 'default' | 'reference';

export interface RuleLink {
    id: string;
    when?: string;
    use?: string;
}

export interface RuleEntry {
    id: string;
    layer: RuleLayer;
    topic: string;
    level: RuleLevel;
    title: string;
    when: string;
    scope: 'shared' | 'web' | 'design';
    resourceId: string;
    section?: string;
    related: RuleLink[];
}

export interface RuleResource {
    id: string;
    type: string;
    name: string;
    target: 'web' | 'design';
    framework: 'react' | 'vue' | null;
    locale: string;
    content: unknown;
    source: string;
    sourceVersion: string;
    sourceHash: string;
    sourceFiles?: { path: string; hash: string }[];
    title?: string;
    description?: string;
    when?: string;
    specGuide?: boolean;
    specSection?: string;
}

interface Section {
    anchor?: string;
    title: string;
    path: string;
    level: number;
    start: number;
}

export function markdownSections(content: string): Section[] {
    const sections: Section[] = [];
    const parents: Section[] = [];
    let fence: string | undefined;
    for (const [start, line] of content.split('\n').entries()) {
        const delimiter = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
        if (delimiter) {
            if (!fence) fence = delimiter[1];
            else if (delimiter[1][0] === fence[0] && delimiter[1].length >= fence.length && !delimiter[2].trim())
                fence = undefined;
            continue;
        }
        if (fence) continue;
        const heading = /^(#{1,6})[ \t]+(.+?)\s*(?:\{#([^}]+)\})?\s*$/.exec(line);
        if (!heading) continue;
        const [, markers, title, anchor] = heading;
        const level = markers.length;
        while (parents.length && parents.at(-1)!.level >= level) parents.pop();
        const section = { title, level, anchor, start, path: [...parents.map(parent => parent.title), title].join(' / ') };
        parents.push(section);
        sections.push(section);
    }
    return sections;
}

export function readRuleSection(content: unknown, key: string): string {
    if (typeof content !== 'string')
        throw new CliError('SECTION_NOT_FOUND', 'This rule has structured content. Read it without --section.');
    const headings = markdownSections(content);
    const anchored = headings.filter(heading => heading.anchor === key);
    const matches = anchored.length ? anchored : headings.filter(heading =>
        heading.path.toLowerCase() === key.toLowerCase() || heading.title.toLowerCase() === key.toLowerCase());
    if (!matches.length) throw new CliError('SECTION_NOT_FOUND', 'Section not found: ' + key);
    if (matches.length > 1)
        throw new CliError('AMBIGUOUS_SECTION', 'Use the full section path.', { candidates: matches.map(heading => heading.path) });
    const section = matches[0];
    const end = headings.find(heading => heading.start > section.start && heading.level <= section.level)?.start;
    return content.split('\n').slice(section.start, end).join('\n').trimEnd();
}

type RuleVariant = RuleEntry & { resource: RuleResource };
type RuleOptions = {
    target: string;
    framework?: string;
    cwd?: string;
    locale: string;
    limit: number;
    layer?: string;
    topic?: string;
    section?: string;
};

function selectLocale(variants: RuleVariant[], locale: string): RuleVariant {
    return variants.find(rule => rule.resource.locale === locale)
        ?? variants.find(rule => rule.resource.locale === 'en-US')
        ?? variants[0];
}

function ruleSummary(rule: RuleVariant) {
    const { id, layer, topic, title, when, level, scope, resource } = rule;
    return { id, layer, topic, title, when, level, scope, framework: resource.framework, locale: resource.locale };
}

export async function queryRules(
    catalog: { rules: RuleEntry[]; resources: RuleResource[] },
    id: string | undefined,
    options: RuleOptions,
) {
    const { target, layer, topic, locale, limit, section } = options;
    if (layer && !ruleLayers.some(value => value === layer))
        throw new CliError('INVALID_ARGUMENT', 'layer must be global, page, pattern or component');
    if (id && (layer || topic)) throw new CliError('INVALID_ARGUMENT', 'Use --layer and --topic with rule list.');
    if (!id && section) throw new CliError('INVALID_ARGUMENT', 'Use --section with rule show.');
    const resources = new Map(catalog.resources.map(resource => [resource.id, resource]));
    const inScope = (rule: RuleEntry) => target === 'all' || rule.scope === 'shared' || rule.scope === target;
    const candidates = catalog.rules.flatMap(rule => {
        if (id && rule.id !== id || !inScope(rule)) return [];
        if (layer && rule.layer !== layer || topic && rule.topic !== topic) return [];
        const resource = resources.get(rule.resourceId)!;
        if (options.framework && resource.framework && resource.framework !== options.framework) return [];
        return [{ ...rule, resource }];
    });
    if (!id) {
        const groups = new Map<string, RuleVariant[]>();
        for (const rule of candidates) {
            const key = [rule.id, rule.scope, rule.resource.framework].join(':');
            const variants = groups.get(key) ?? [];
            variants.push(rule);
            groups.set(key, variants);
        }
        const items = [...groups.values()].slice(0, limit).map(variants => ruleSummary(selectLocale(variants, locale)));
        return { data: { total: groups.size, items }, framework: options.framework };
    }
    if (!candidates.length) throw new CliError('RESOURCE_NOT_FOUND', 'Rule not found in the selected scope: ' + id);
    const scopes = [...new Set(candidates.map(rule => rule.scope))];
    if (scopes.length > 1) throw new CliError('AMBIGUOUS_TARGET', 'Select --target web or --target design.', { candidates: scopes });
    let framework = options.framework;
    if (!framework && candidates.some(rule => rule.resource.framework))
        framework = detectFramework(await readProject(options.cwd ?? process.cwd()), undefined).framework;
    const matching = candidates.filter(rule => rule.resource.framework === (framework ?? null));
    const variants = matching.length ? matching : candidates.filter(rule => !rule.resource.framework);
    if (!variants.length) throw new CliError('RESOURCE_NOT_FOUND', 'Rule not found for ' + framework + ': ' + id);
    const rule = selectLocale(variants, locale);
    const { resource } = rule;
    const related = rule.related.filter(link => catalog.rules.some(candidate => {
        if (candidate.id !== link.id || !inScope(candidate)) return false;
        const candidateFramework = resources.get(candidate.resourceId)!.framework;
        return !framework || !candidateFramework || candidateFramework === framework;
    }));
    let content = rule.section ? readRuleSection(resource.content, rule.section) : resource.content;
    if (section) content = readRuleSection(content, section);
    const hash = createHash('sha256').update(typeof content === 'string' ? content : JSON.stringify(content)).digest('hex');
    const sections = typeof content === 'string'
        ? markdownSections(content).map(({ anchor, title, path }) => ({ anchor, title, path }))
        : [];
    return {
        framework,
        warning: resource.locale === locale ? undefined
            : { code: 'LOCALE_FALLBACK', resourceId: resource.id, requested: locale, actual: resource.locale },
        data: {
            ...ruleSummary(rule), related, content, sections, hash,
            source: resource.source, sourceVersion: resource.sourceVersion, sourceHash: resource.sourceHash,
            sourceFiles: resource.sourceFiles ?? [{ path: resource.source, hash: resource.sourceHash }],
            resourceId: resource.id,
        },
    };
}
