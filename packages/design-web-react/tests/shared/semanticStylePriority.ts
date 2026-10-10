/**
 * Library style priority for semantic root nodes:
 * context `styles.root` < context `style` < prop `styles.root` < prop `style`.
 * `useMergeSemantic` resolves both object and function forms before this order is applied.
 */
export const semanticRootStylePriority = {
  contextStyles: { root: { backgroundColor: 'rgb(1, 2, 3)' } },
  contextStyle: { backgroundColor: 'rgb(4, 5, 6)' },
  styles: { root: { backgroundColor: 'rgb(7, 8, 9)' } },
  style: { backgroundColor: 'rgb(10, 11, 12)' },
};

export function expectSemanticRootStylePriority(element: Element | null) {
  expect(element).toHaveStyle({ backgroundColor: semanticRootStylePriority.style.backgroundColor });
}
