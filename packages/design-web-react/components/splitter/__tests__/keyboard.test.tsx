import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import SplitBar from '../SplitBar';
import { fireEvent, render } from '../../../tests/utils';

describe('Splitter keyboard resize', () => {
  it('focuses the bar and resizes with arrow keys inside the existing constraints', () => {
    const onOffsetUpdate = vi.fn();
    const onOffsetEnd = vi.fn();
    const { container } = render(
      <SplitBar
        index={0}
        active={false}
        prefixCls="sue-splitter"
        rootPrefixCls="sue"
        resizable
        startCollapsible={false}
        endCollapsible={false}
        showStartCollapsibleIcon={false}
        showEndCollapsibleIcon={false}
        onOffsetStart={vi.fn()}
        onOffsetUpdate={onOffsetUpdate}
        onOffsetEnd={onOffsetEnd}
        onCollapse={vi.fn()}
        vertical={false}
        ariaNow={40}
        ariaMin={20}
        ariaMax={80}
        containerSize={400}
      />,
    );
    const bar = container.querySelector('[role="separator"]') as HTMLElement;
    expect(bar.tabIndex).toBe(0);
    bar.focus();
    expect(document.activeElement).toBe(bar);

    fireEvent.keyDown(bar, { key: 'ArrowRight' });
    expect(onOffsetUpdate).toHaveBeenCalledWith(0, 4, 0);
    expect(onOffsetEnd).toHaveBeenCalled();

    onOffsetUpdate.mockClear();
    fireEvent.keyDown(bar, { key: 'ArrowRight', shiftKey: true });
    expect(onOffsetUpdate).toHaveBeenCalledWith(0, 40, 0);

    onOffsetUpdate.mockClear();
    fireEvent.keyDown(bar, { key: 'ArrowLeft' });
    expect(onOffsetUpdate).toHaveBeenCalledWith(0, -4, 0);
  });
});
