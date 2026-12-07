import React from 'react';
import { spyElementPrototypes } from '@rc-component/util';

import Watermark from '..';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { render, waitFakeTimer } from '../../../tests/utils';
import Drawer from '../../drawer';
import Modal from '../../modal';

const getCanvasContext = vi.mocked(HTMLCanvasElement.prototype.getContext);

function getCanvasContexts() {
  return getCanvasContext.mock.results.flatMap(({ type, value }) =>
    type === 'return' && value && 'fillText' in value ? [value] : [],
  );
}

describe('Watermark', () => {
  mountTest(Watermark);
  rtlTest(Watermark);

  const mockSrcSet = jest.spyOn(Image.prototype, 'src', 'set');

  beforeEach(() => {
    vi.useFakeTimers({
      toFake: ['Date', 'setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame'],
    });
    getCanvasContext.mockClear();
    mockSrcSet.mockImplementation(function (this: HTMLImageElement) {
      this.onload?.(new Event('load'));
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  afterAll(() => {
    mockSrcSet.mockRestore();
  });

  it('The watermark should render successfully', () => {
    const { container } = render(<Watermark className="watermark" content="Sue Design" />);
    expect(container.querySelector('.watermark div')).toBeTruthy();
    expect(container).toMatchSnapshot();
  });

  it('The offset should be correct', () => {
    const { container } = render(
      <Watermark
        className="watermark"
        offset={[200, 200]}
        content={['Sue Design', 'Sue Design Pro']}
      />,
    );
    const target = container.querySelector<HTMLDivElement>('.watermark div');
    expect(target).toHaveStyle({
      left: '150px',
      top: '150px',
      width: 'calc(100% - 150px)',
      height: 'calc(100% - 150px)',
    });
    expect(container).toMatchSnapshot();
  });

  it('supports custom font for each content line', async () => {
    const fonts: string[] = [];
    const createContext = getCanvasContext.getMockImplementation()!;
    getCanvasContext.mockImplementation((...args) => {
      const context = createContext(...args);
      if (context && 'measureText' in context) {
        vi.mocked(context.measureText).mockImplementation(function (this: CanvasRenderingContext2D) {
          fonts.push(this.font);
          return {
            width: 80,
            fontBoundingBoxAscent: 12,
            fontBoundingBoxDescent: 4,
          } as TextMetrics;
        });
      }
      return context;
    });

    try {
      render(
        <Watermark
          content={[
            { text: 'Sue Design', font: { fontSize: 20, fontWeight: 'bold' } },
            {
              text: 'Happy Working',
              font: { fontFamily: 'serif', fontSize: 12, fontStyle: 'italic' },
            },
            {
              text: 'Fallback',
              font: { fontFamily: 'monospace', fontSize: undefined },
            },
          ]}
        />,
      );
      await waitFakeTimer();

      expect(fonts).toEqual(
        expect.arrayContaining([
          'normal normal bold 20px sans-serif',
          'italic normal normal 12px serif',
          'normal normal normal 16px monospace',
        ]),
      );
      const textCalls = getCanvasContexts().flatMap(({ fillText }) => vi.mocked(fillText).mock.calls);
      expect(textCalls.map(([text]) => text)).toEqual(['Sue Design', 'Happy Working', 'Fallback']);
      textCalls.forEach(([, x, y]) => {
        expect(Number.isFinite(x)).toBeTruthy();
        expect(Number.isFinite(y)).toBeTruthy();
      });
    } finally {
      getCanvasContext.mockImplementation(createContext);
    }
  });

  it('Interleaved watermark backgroundSize is correct', () => {
    const { container } = render(
      <Watermark
        className="watermark"
        width={200}
        height={200}
        content="Sue Design"
        gap={[100, 100]}
      />,
    );
    const target = container.querySelector<HTMLDivElement>('.watermark div');
    expect(target).toHaveStyle({ backgroundSize: '720px' });
    expect(container).toMatchSnapshot();
  });

  it('Image watermark snapshot', () => {
    const { container } = render(
      <Watermark image="https://gw.alipayobjects.com/zos/bmw-prod/59a18171-ae17-4fc5-93a0-2645f64a3aca.svg" />,
    );
    expect(container).toMatchSnapshot();
  });

  it('Invalid image watermark', () => {
    mockSrcSet.mockImplementation(function (this: HTMLImageElement) {
      this.onerror?.(new Event('error'));
    });
    const { container } = render(
      <Watermark className="watermark" content="Sue Design" image="https://test.svg" />,
    );
    expect(container.querySelector('.watermark div')).toBeTruthy();
    expect(container).toMatchSnapshot();
  });

  it('MutationObserver should work properly', async () => {
    let counter = 0;
    const spyCanvas = spyElementPrototypes(HTMLCanvasElement, {
      toDataURL(originDescriptor: any) {
        counter += 1;
        return originDescriptor.value.call(this);
      },
    });
    const { container } = render(<Watermark className="watermark" content="MutationObserver" />);
    const target = container.querySelector<HTMLDivElement>('.watermark div');
    expect(target).toBeInTheDocument();
    await waitFakeTimer(20, 2);
    expect(counter).toBe(1);

    target!.remove();
    await waitFakeTimer(20, 2);
    expect(target).toBeInTheDocument();
    expect(counter).toBe(1);

    expect(container).toMatchSnapshot();

    spyCanvas.mockRestore();
  });

  describe('Observe the modification of style', () => {
    it('watermark', async () => {
      const { container } = render(
        <Watermark offset={[-200, -200]} className="watermark" content="MutationObserver" />,
      );
      const target = container.querySelector<HTMLDivElement>('.watermark div');
      expect(target).toHaveStyle({ zIndex: '999' });
      await waitFakeTimer(20, 2);
      target!.setAttribute('style', '');
      await waitFakeTimer(20, 2);
      expect(target).toHaveStyle({ zIndex: '999' });
      expect(container).toMatchSnapshot();
    });

    it('container', async () => {
      const { container } = render(
        <Watermark offset={[-200, -200]} className="watermark" content="MutationObserver" />,
      );

      const target = container.querySelector<HTMLDivElement>('.watermark');
      await waitFakeTimer();
      target?.setAttribute('style', '');
      await waitFakeTimer();

      expect(target).toHaveStyle({
        overflow: 'hidden',
      });
    });
  });

  describe('nest component', () => {
    function test(name: string, children: React.ReactNode, getWatermarkElement: () => Node) {
      it(name, async () => {
        const { rerender } = render(<Watermark className="test">{children}</Watermark>);
        await waitFakeTimer();

        const watermark = getWatermarkElement();

        expect(watermark).toHaveStyle({ zIndex: '999' });

        // Not crash when children removed
        rerender(<Watermark className="test" />);
      });
    }

    test(
      'Modal',
      <Modal open />,
      () => document.body.querySelector('.sue-modal-container')!.lastChild!,
    );

    test(
      'Drawer',
      <Drawer open />,
      () => document.body.querySelector('.sue-drawer-section')!.lastChild!,
    );

    it('inherit = false', async () => {
      render(
        <Watermark inherit={false}>
          <Drawer open />
        </Watermark>,
      );
      await waitFakeTimer();

      expect(document.body.querySelector('.sue-drawer-section')!.lastChild).toHaveClass(
        'sue-drawer-body',
      );
    });
  });

  it('should not crash if content is empty string', async () => {
    render(<Watermark content="" className="watermark" />);
    await waitFakeTimer();
    const drawCalls = getCanvasContexts().flatMap(({ drawImage }) => vi.mocked(drawImage).mock.calls);
    expect(drawCalls).toHaveLength(3);
    expect(drawCalls.every((args) => args.length === 9)).toBe(true);
  });

  it('should call onRemove when watermark is hard removed', async () => {
    const onRemove = jest.fn();
    const { container } = render(<Watermark content="Ant" onRemove={onRemove} />);
    const watermarkEle = container.querySelector<HTMLDivElement>('[style*="background-image"]');
    expect(watermarkEle).toBeInTheDocument();
    await waitFakeTimer(20, 2);
    watermarkEle!.remove();

    await waitFakeTimer(20, 2);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(watermarkEle).toBeInTheDocument();
  });

  it('should not call onRemove when unmount', async () => {
    const onRemove = jest.fn();
    const { unmount } = render(<Watermark content="Ant" onRemove={onRemove} />);
    await waitFakeTimer();
    unmount();
    await waitFakeTimer();
    expect(onRemove).not.toHaveBeenCalled();
  });
});
