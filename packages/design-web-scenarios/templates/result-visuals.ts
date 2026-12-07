interface ResultPanel {
    tone: string;
    icon: string;
    title: string;
    details: string;
    actions: string;
}

export function resultPanel({ tone, icon, title, details, actions }: ResultPanel): string {
    return `<section class="result-panel" aria-labelledby="result-title" data-tone={${tone}}>
            <span class="result-mark" aria-hidden="true"><SueIcon icon={${icon}} size={40} /></span>
            <div class="result-copy" role="status">
                <h2 id="result-title">{${title}}</h2>
                ${details}
            </div>
            <div class="result-actions">${actions}</div>
        </section>`;
}

export const wizardSteps = `<ol class="wizard-steps" aria-label="流程进度 Progress">
            {['填写 Enter', '确认 Review', '完成 Done'].map((label, index) => {
                const complete = s.stage === 2 || index < s.stage;
                const current = !complete && index === s.stage;
                return <li key={label} data-step={complete ? 'complete' : current ? 'current' : 'upcoming'}
                    aria-current={current ? 'step' : undefined}>
                    <span class="wizard-step-mark" aria-hidden="true">
                        {complete ? <SueIcon icon={Check} size={16} /> : index + 1}
                    </span>
                    <span>{label}{complete && <span class="result-sr-only">（已完成 Completed）</span>}</span>
                </li>;
            })}
        </ol>`;

export const resultStyles = `
.sue-result-page {
    box-sizing: border-box;
    max-inline-size: 58rem;
    margin-inline: auto;
    padding: clamp(16px, 4vw, 48px);
    color: var(--sue-color-text, #222);
    font: var(--sue-font-size, 14px) / var(--sue-line-height, 1.5714) var(--sue-seed-font-family, system-ui);
}

.sue-result-page .result-page-header {
    margin-block-end: var(--sue-padding-lg, 24px);
}

.sue-result-page :where(h1, h2, p, dl, dd) {
    margin: 0;
}

.sue-result-page h1 {
    font-size: var(--sue-font-size-heading-2, 30px);
    line-height: var(--sue-line-height-heading-2, 1.2667);
}

.sue-result-page h2 {
    font-size: var(--sue-font-size-heading-3, 24px);
    line-height: var(--sue-line-height-heading-3, 1.3333);
}

.sue-result-page .result-panel {
    --result-mark-bg: var(--sue-color-info-bg, #e6f4ff);
    --result-mark-color: var(--sue-color-info-active, #0958d9);
    display: grid;
    justify-items: center;
    gap: var(--sue-padding, 16px);
    padding-block: clamp(24px, 4vw, 48px);
    text-align: center;
}

.sue-result-page .result-panel[data-tone="success"] {
    --result-mark-bg: var(--sue-color-success-bg, #f6ffed);
    --result-mark-color: var(--sue-color-success-active, #389e0d);
}

.sue-result-page .result-panel[data-tone="warning"] {
    --result-mark-bg: var(--sue-color-warning-bg, #fffbe6);
    --result-mark-color: var(--sue-color-warning-active, #d48806);
}

.sue-result-page .result-panel[data-tone="error"] {
    --result-mark-bg: var(--sue-color-error-bg, #fff2f0);
    --result-mark-color: var(--sue-color-error-active, #d9363e);
}

.sue-result-page .result-mark {
    display: grid;
    place-items: center;
    inline-size: 64px;
    block-size: 64px;
    border-radius: var(--sue-radius-full, 9999px);
    background: var(--result-mark-bg);
    color: var(--result-mark-color);
}

.sue-result-page .result-copy {
    max-inline-size: min(100%, 42ch);
    overflow-wrap: anywhere;
}

.sue-result-page .result-details {
    margin-block-start: var(--sue-padding-xs, 8px);
    color: var(--sue-color-text-secondary, #525252);
}

.sue-result-page :is(.result-actions, .actions) {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sue-padding-xs, 8px);
    margin-block-start: var(--sue-padding-xs, 8px);
}

.sue-result-page .result-actions {
    justify-content: center;
}

.sue-result-page .result-live:not(:empty) {
    margin-block-start: var(--sue-padding, 16px);
}

.sue-result-page .wizard-steps {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sue-padding-sm, 12px) var(--sue-padding-lg, 24px);
    padding: 0 0 var(--sue-padding, 16px);
    margin: 0 0 var(--sue-padding-lg, 24px);
    list-style: none;
    border-block-end: 1px solid var(--sue-color-border-secondary, #eee);
}

.sue-result-page .wizard-steps li {
    display: flex;
    align-items: center;
    gap: var(--sue-padding-xs, 8px);
    color: var(--sue-color-text-secondary, #525252);
}

.sue-result-page .wizard-step-mark {
    display: grid;
    place-items: center;
    inline-size: 28px;
    block-size: 28px;
    flex: none;
    border-radius: var(--sue-radius-full, 9999px);
    background: var(--sue-color-fill-tertiary, #f3f3f3);
    font-variant-numeric: tabular-nums;
}

.sue-result-page .wizard-steps li[data-step="current"] {
    color: inherit;
    font-weight: 600;
}

.sue-result-page .wizard-steps li[data-step="current"] .wizard-step-mark {
    color: var(--sue-color-text-light-solid, #fff);
    background: var(--sue-color-primary-active, #0958d9);
}

.sue-result-page .wizard-steps li[data-step="complete"] .wizard-step-mark {
    color: var(--sue-color-success-active, #389e0d);
    background: var(--sue-color-success-bg, #f6ffed);
}

.sue-result-page .wizard-content {
    max-inline-size: 34rem;
    min-inline-size: 0;
}

.sue-result-page :is(.wizard-content label, .result-sample-picker) {
    display: flex;
    flex-direction: column;
    gap: var(--sue-padding-xxs, 4px);
    margin-block: var(--sue-padding, 16px);
}

.sue-result-page .result-sample-picker {
    max-inline-size: 12rem;
    color: var(--sue-color-text-secondary, #525252);
}

.sue-result-page :is(input, select) {
    min-inline-size: 0;
    padding: var(--sue-padding-xs, 8px);
    border: 1px solid var(--sue-color-border, #d9d9d9);
    border-radius: var(--sue-border-radius-sm, 6px);
    background: var(--sue-color-bg-container, #fff);
    color: var(--sue-color-text, #222);
    font: inherit;
}

.sue-result-page [aria-invalid="true"] {
    border-color: var(--sue-color-error, #ff4d4f);
}

.sue-result-page .wizard-summary {
    display: grid;
    grid-template-columns: minmax(0, max-content) minmax(0, 1fr);
    gap: var(--sue-padding-xs, 8px) var(--sue-padding, 16px);
    padding: var(--sue-padding, 16px);
    margin-block: var(--sue-padding, 16px);
    border-radius: var(--sue-border-radius, 8px);
    background: var(--sue-color-fill-quaternary, #f7f7f7);
    overflow-wrap: anywhere;
}

.sue-result-page .wizard-summary dt {
    color: var(--sue-color-text-secondary, #525252);
}

.sue-result-page .wizard-summary dd {
    font-weight: 500;
}

.sue-result-page .result-sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}
`;
