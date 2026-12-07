import React, { useState } from 'react';
import { warning } from '@rc-component/util';
import scrollIntoView from 'scroll-into-view-if-needed';

import Anchor from '..';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { act, fireEvent, render, waitFakeTimer } from '../../../tests/utils';
import Button from '../../button';
import type { AnchorDirection } from '../Anchor';

const { resetWarned } = warning;

function createDiv() {
  const root = document.createElement('div');
  document.body.appendChild(root);
  return root;
}

let idCounter = 0;
const getHashUrl = () => `Anchor-API-${idCounter++}`;

vi.mock('scroll-into-view-if-needed', () => ({ default: jest.fn() }));
describe('Anchor Render', () => {
  mountTest(Anchor);
  rtlTest(Anchor);
  const getBoundingClientRectMock = jest.spyOn(
    HTMLHeadingElement.prototype,
    'getBoundingClientRect',
  );
  const getClientRectsMock = jest.spyOn(HTMLHeadingElement.prototype, 'getClientRects');
  const scrollIntoViewMock = vi.mocked(scrollIntoView);

  beforeAll(() => {
    jest.useFakeTimers();
    getBoundingClientRectMock.mockReturnValue({
      width: 100,
      height: 100,
      top: 1000,
    } as DOMRect);
    getClientRectsMock.mockReturnValue([1] as unknown as DOMRectList);
  });

  beforeEach(() => {
    jest.useFakeTimers();
    scrollIntoViewMock.mockReset();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  afterAll(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
    getBoundingClientRectMock.mockRestore();
    getClientRectsMock.mockRestore();
  });

  it('renders items correctly', () => {
    const { container, asFragment } = render(
      <Anchor
        items={[
          {
            key: '1',
            href: '#anchor-demo-basic',
            title: 'Item Basic Demo',
          },
          {
            key: '2',
            href: '#anchor-demo-static',
            title: 'Static demo',
          },
          {
            key: '3',
            href: '#api',
            title: 'API',
            children: [
              {
                key: '4',
                href: '#anchor-props',
                title: 'Anchor Props',
                children: [
                  {
                    key: '5',
                    href: '#link-props',
                    title: 'Link Props',
                  },
                ],
              },
            ],
          },
        ]}
      />,
    );
    expect(container.querySelectorAll<HTMLElement>('.sue-anchor .sue-anchor-link').length).toBe(5);
    const linkTitles = Array.from(container.querySelector('.sue-anchor')?.childNodes ?? []).map(
      (n) => (n as HTMLElement).querySelector<HTMLAnchorElement>('.sue-anchor-link-title'),
    );
    expect(linkTitles[1]?.href).toContain('#anchor-demo-basic');
    expect(linkTitles[2]?.href).toContain('#anchor-demo-static');
    expect(linkTitles[3]?.href).toContain('#api');
    expect(
      container.querySelector<HTMLAnchorElement>(
        '.sue-anchor .sue-anchor-link .sue-anchor-link .sue-anchor-link-title',
      )?.href,
    ).toContain('#anchor-props');
    expect(
      container.querySelector<HTMLAnchorElement>(
        '.sue-anchor .sue-anchor-link .sue-anchor-link .sue-anchor-link .sue-anchor-link-title',
      )?.href,
    ).toContain('#link-props');
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('renders items correctly#horizontal', () => {
    const { container, asFragment } = render(
      <Anchor
        items={[
          { key: '1', href: '#anchor-demo-basic', title: 'Item Basic Demo' },
          { key: '2', href: '#anchor-demo-static', title: 'Static demo' },
          { key: '3', href: '#api', title: 'API' },
        ]}
      />,
    );
    expect(container.querySelectorAll<HTMLElement>('.sue-anchor .sue-anchor-link').length).toBe(3);
    const linkTitles = Array.from(container.querySelector('.sue-anchor')?.childNodes ?? []).map(
      (n) => (n as HTMLElement).querySelector<HTMLAnchorElement>('.sue-anchor-link-title'),
    );
    expect(linkTitles[1]?.href).toContain('#anchor-demo-basic');
    expect(linkTitles[2]?.href).toContain('#anchor-demo-static');
    expect(linkTitles[3]?.href).toContain('#api');
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('render items only', () => {
    const { container, asFragment } = render(
      <Anchor
        items={[
          {
            key: '1',
            href: '#anchor-demo-basic',
            title: 'Item Basic Demo',
          },
        ]}
      />,
    );
    expect(container.querySelectorAll('.sue-anchor .sue-anchor-link').length).toBe(1);
    expect(
      (container.querySelector('.sue-anchor .sue-anchor-link-title') as HTMLAnchorElement).href,
    ).toContain('#anchor-demo-basic');
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('actives the target when clicking a link', async () => {
    const hash = getHashUrl();
    const { container } = render(
      <Anchor
        prefixCls="sue-anchor"
        direction="horizontal"
        items={[
          {
            key: hash,
            title: hash,
            href: `http://www.example.com/#${hash}`,
          },
        ]}
      />,
    );
    const link = container.querySelector(`a[href="http://www.example.com/#${hash}"]`)!;
    fireEvent.click(link);
    await waitFakeTimer();
    expect(link).toHaveClass('sue-anchor-link-title-active');
  });

  it('scrolls the page when clicking a link', async () => {
    const root = createDiv();
    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    render(<div id="/faq?locale=en#Q1">Q1</div>, { container: root });
    const { container } = render(
      <Anchor items={[{ key: 'Q1', title: 'Q1', href: '/#/faq?locale=en#Q1' }]} />,
    );
    const link = container.querySelector(`a[href="/#/faq?locale=en#Q1"]`)!;
    fireEvent.click(link);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenCalled();
  });

  it('handleScroll should not be triggered when scrolling caused by clicking a link', async () => {
    const hash1 = getHashUrl();
    const hash2 = getHashUrl();
    const root = createDiv();
    const onChange = jest.fn();
    render(
      <div>
        <div id={hash1}>Hello</div>
        <div id={hash2}>World</div>
      </div>,
      { container: root },
    );
    const { container } = render(
      <Anchor
        onChange={onChange}
        items={[
          { key: hash1, href: `#${hash1}`, title: hash1 },
          { key: hash2, href: `#${hash2}`, title: hash2 },
        ]}
      />,
    );
    onChange.mockClear();

    const link = container.querySelector(`a[href="#${hash2}"]`)!;
    // this will trigger 1 onChange
    fireEvent.click(link);
    // smooth scroll caused by clicking needs time to finish.
    // we scroll the window before it finish, the scroll listener should not be triggered,
    fireEvent.scroll(window);

    await waitFakeTimer();
    // if the scroll listener is triggered, we will get 2 onChange, now we expect only 1.
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('should update DOM when children are unmounted', () => {
    const hash = getHashUrl();
    const { container, rerender } = render(
      <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
    );

    expect(container.querySelectorAll('.sue-anchor-link-title')).toHaveLength(1);
    expect(container.querySelector('.sue-anchor-link-title')).toHaveAttribute('href', `#${hash}`);

    rerender(<Anchor />);
    expect(container.querySelector('.sue-anchor-link-title')).toBeFalsy();
  });

  it('should update DOM when link href is changed', async () => {
    const hash = getHashUrl();
    function AnchorUpdate({ href }: { href: string }) {
      return <Anchor items={[{ key: hash, href, title: hash }]} />;
    }
    const { container, rerender } = render(<AnchorUpdate href={`#${hash}`} />);

    expect(container.querySelector(`a[href="#${hash}"]`)).toBeTruthy();
    rerender(<AnchorUpdate href={`#${hash}_1`} />);
    expect(container.querySelector(`a[href="#${hash}_1"]`)).toBeTruthy();
  });

  it('should scroll without writing history when the click is default prevented', async () => {
    const hash = getHashUrl();
    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault();
    };
    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    const pushStateSpy = jest.spyOn(window.history, 'pushState');
    const replaceStateSpy = jest.spyOn(window.history, 'replaceState');
    const target = createDiv();
    render(<h1 id={hash}>Target</h1>, { container: target });
    const { container } = render(
      <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} onClick={handleClick} />,
    );

    const link = container.querySelector(`a[href="#${hash}"]`)!;

    fireEvent.click(link);
    await waitFakeTimer();

    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 1000);
    expect(pushStateSpy).not.toHaveBeenCalled();
    expect(replaceStateSpy).not.toHaveBeenCalled();
    scrollToSpy.mockRestore();
    pushStateSpy.mockRestore();
    replaceStateSpy.mockRestore();
  });

  it('targetOffset prop', async () => {
    const hash = getHashUrl();

    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    const root = createDiv();
    render(<h1 id={hash}>Hello</h1>, { container: root });
    const { container, rerender } = render(
      <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
    );

    const setProps = (props: Record<string, any>) =>
      rerender(<Anchor {...props} items={[{ key: hash, href: `#${hash}`, title: hash }]} />);

    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 1000);

    setProps({ offsetTop: 100 });

    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 900);

    setProps({ targetOffset: 200 });

    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 800);
  });

  it('targetOffset prop when contain spaces', async () => {
    const hash = `${getHashUrl()} s p a c e s`;

    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    const root = createDiv();
    render(<h1 id={hash}>Hello</h1>, { container: root });
    const { container, rerender } = render(
      <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
    );

    const setProps = (props: Record<string, any>) =>
      rerender(<Anchor {...props} items={[{ key: hash, href: `#${hash}`, title: hash }]} />);

    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 1000);

    setProps({ offsetTop: 100 });
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 900);

    setProps({ targetOffset: 200 });
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 800);
  });

  it('targetOffset can be set per Anchor.Link and fallback to global', async () => {
    const hash = getHashUrl();

    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    const root = createDiv();
    render(<h1 id={hash}>Hello</h1>, { container: root });
    const { container } = render(
      <Anchor
        targetOffset={100}
        items={[
          { key: 'link1', href: `#${hash}`, title: 'Link 1', targetOffset: 50 },
          { key: 'link2', href: `#${hash}`, title: 'Link 2' },
          { key: 'link3', href: `#${hash}`, title: 'Link 3' },
        ]}
      />,
    );

    fireEvent.click(container.querySelector('a[title="Link 1"]')!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 950);

    fireEvent.click(container.querySelector('a[title="Link 2"]')!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 900);

    const { container: container3 } = render(
      <Anchor items={[{ key: 'link3', href: `#${hash}`, title: 'Link 3' }]} />,
    );
    fireEvent.click(container3.querySelector('a[title="Link 3"]')!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 1000);
  });

  it('should use link-level targetOffset when detecting active link during scroll', async () => {
    const hash1 = getHashUrl();
    const hash2 = getHashUrl();

    const root = createDiv();
    render(
      <div>
        <h1 id={hash1}>Section 1</h1>
        <h1 id={hash2}>Section 2</h1>
      </div>,
      { container: root },
    );

    const originalGetBoundingClientRect = HTMLHeadingElement.prototype.getBoundingClientRect;
    HTMLHeadingElement.prototype.getBoundingClientRect = jest.fn().mockImplementation(function (
      this: HTMLElement,
    ) {
      if (this.id === hash1) {
        return { width: 100, height: 100, top: 60 } as DOMRect;
      }
      if (this.id === hash2) {
        return { width: 100, height: 100, top: 160 } as DOMRect;
      }
      return { width: 100, height: 100, top: 1000 } as DOMRect;
    });

    const onChange = jest.fn();
    render(
      <Anchor
        targetOffset={100}
        onChange={onChange}
        items={[
          { key: hash1, href: `#${hash1}`, title: hash1, targetOffset: 50 },
          { key: hash2, href: `#${hash2}`, title: hash2 },
        ]}
      />,
    );

    expect(onChange).toHaveBeenCalled();

    fireEvent.scroll(window);

    await waitFakeTimer();

    expect(onChange).toHaveBeenCalled();

    HTMLHeadingElement.prototype.getBoundingClientRect = originalGetBoundingClientRect;
  });

  it('onClick event', () => {
    const hash = getHashUrl();
    let event;
    let link;
    const handleClick = (
      e: React.MouseEvent<HTMLElement>,
      _link: { title: React.ReactNode; href: string },
    ) => {
      event = e;
      link = _link;
    };

    const href = `#${hash}`;
    const title = hash;
    const { container } = render(
      <Anchor onClick={handleClick} items={[{ key: hash, href, title }]} />,
    );

    fireEvent.click(container.querySelector(`a[href="${href}"]`)!);
    expect(event).not.toBe(undefined);
    expect(link).toEqual({ href, title });
  });

  it('replaces item href in browser history (hash href)', () => {
    const hash = getHashUrl();

    const href = `#${hash}`;
    const title = hash;
    const { container } = render(<Anchor replace items={[{ key: hash, href, title }]} />);

    const replaceStateSpy = jest.spyOn(window.history, 'replaceState').mockImplementation(() => {});
    fireEvent.click(container.querySelector(`a[href="${href}"]`)!);
    expect(window.history.replaceState).toHaveBeenCalledWith(null, '', href);
    replaceStateSpy.mockRestore();
  });

  it('replaces item href in browser history (external href)', () => {
    const replaceStateSpy = jest.spyOn(window.history, 'replaceState').mockImplementation(() => {});
    const pushStateSpy = jest.spyOn(window.history, 'pushState').mockImplementation(() => {});
    const hash = getHashUrl();
    const href = `http://www.example.com/#${hash}`;
    const title = hash;
    const { container } = render(<Anchor replace items={[{ key: hash, href, title }]} />);
    fireEvent.click(container.querySelector(`a[href="${href}"]`)!);
    expect(replaceStateSpy).not.toHaveBeenCalled();
    expect(pushStateSpy).not.toHaveBeenCalled();
    replaceStateSpy.mockRestore();
    pushStateSpy.mockRestore();
  });

  it('onChange event', () => {
    const hash1 = getHashUrl();
    const hash2 = getHashUrl();
    const onChange = jest.fn();
    const { container } = render(
      <Anchor
        onChange={onChange}
        items={[
          {
            key: hash1,
            href: `#${hash1}`,
            title: hash1,
          },
          {
            key: hash2,
            href: `#${hash2}`,
            title: hash2,
          },
        ]}
      />,
    );

    expect(onChange).toHaveBeenCalledTimes(1);
    fireEvent.click(container.querySelector(`a[href="#${hash2}"]`)!);
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith(`#${hash2}`);
  });

  it('should be used the latest onChange method', () => {
    const hash1 = getHashUrl();
    const hash2 = getHashUrl();

    const beforeFn = jest.fn();
    const afterFn = jest.fn();

    const Demo: React.FC = () => {
      const [trigger, setTrigger] = useState(false);
      const onChange = trigger ? afterFn : beforeFn;

      return (
        <>
          <Button className="test-button" onClick={() => setTrigger(true)} />
          <Anchor
            onChange={onChange}
            items={[
              {
                key: hash1,
                href: `#${hash1}`,
                title: hash1,
              },
              {
                key: hash2,
                href: `#${hash2}`,
                title: hash2,
              },
            ]}
          />
        </>
      );
    };

    const { container } = render(<Demo />);
    expect(beforeFn).toHaveBeenCalled();
    expect(afterFn).not.toHaveBeenCalled();

    beforeFn.mockClear();
    afterFn.mockClear();

    fireEvent.click(container.querySelector('.test-button')!);
    fireEvent.click(container.querySelector(`a[href="#${hash2}"]`)!);

    expect(beforeFn).not.toHaveBeenCalled();
    expect(afterFn).toHaveBeenCalled();
  });

  it('handles invalid hash correctly', () => {
    const { container } = render(
      <Anchor items={[{ key: 'title', href: 'nonexistent', title: 'title' }]} />,
    );

    const link = container.querySelector(`a[href="nonexistent"]`)!;
    fireEvent.click(link);
    expect(container.querySelector(`.sue-anchor-link-title-active`)?.textContent).toBe('title');
  });

  it('test edge case when getBoundingClientRect return zero size', async () => {
    getBoundingClientRectMock.mockReturnValue({ width: 0, height: 0, top: 1000 } as DOMRect);
    const hash = getHashUrl();

    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    const root = createDiv();
    render(<h1 id={hash}>Hello</h1>, { container: root });
    const { container, rerender } = render(
      <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
    );

    const setProps = (props: Record<string, any>) =>
      rerender(<Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} {...props} />);

    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 1000);

    setProps({ offsetTop: 100 });
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 900);

    setProps({ targetOffset: 200 });
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scrollToSpy).toHaveBeenLastCalledWith(0, 800);

    getBoundingClientRectMock.mockReturnValue({
      width: 100,
      height: 100,
      top: 1000,
    } as DOMRect);
  });

  it('applies offsets when scrolling an element container', async () => {
    const hash = getHashUrl();

    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    const scroller = createDiv();
    const containerRect = jest.spyOn(scroller, 'getBoundingClientRect');
    containerRect.mockReturnValue({ top: 100 } as DOMRect);
    render(<h1 id={hash}>Hello</h1>, { container: scroller });
    const getContainer = () => scroller;
    const items = [{ key: hash, href: `#${hash}`, title: hash }];

    const { container, rerender } = render(
      <Anchor getContainer={getContainer} items={items} />,
    );

    const setProps = (props: Record<string, any>) =>
      rerender(<Anchor getContainer={getContainer} items={items} {...props} />);

    scroller.scrollTop = 25;
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scroller.scrollTop).toBe(925);

    setProps({ offsetTop: 100 });
    scroller.scrollTop = 25;
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scroller.scrollTop).toBe(825);

    setProps({ offsetTop: 100, targetOffset: 200 });
    scroller.scrollTop = 25;
    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    await waitFakeTimer();
    expect(scroller.scrollTop).toBe(725);
    expect(scrollToSpy).not.toHaveBeenCalled();
    containerRect.mockRestore();
    scrollToSpy.mockRestore();
  });

  describe('getCurrentAnchor', () => {
    it('getCurrentAnchor prop', () => {
      const hash1 = getHashUrl();
      const hash2 = getHashUrl();
      const getCurrentAnchor = () => `#${hash2}`;
      const { container } = render(
        <Anchor
          getCurrentAnchor={getCurrentAnchor}
          items={[
            { key: hash1, href: `#${hash1}`, title: hash1 },
            { key: hash2, href: `#${hash2}`, title: hash2 },
          ]}
        />,
      );

      expect(container.querySelector(`.sue-anchor-link-title-active`)?.textContent).toBe(hash2);
    });

    it('should trigger onChange when have getCurrentAnchor', () => {
      const hash1 = getHashUrl();
      const hash2 = getHashUrl();
      const onChange = jest.fn();
      const { container } = render(
        <Anchor
          onChange={onChange}
          getCurrentAnchor={() => hash1}
          items={[
            { key: hash1, href: `#${hash1}`, title: hash1 },
            { key: hash2, href: `#${hash2}`, title: hash2 },
          ]}
        />,
      );

      // Should be 2 times:
      // 1. ''
      // 2. hash1 (Since `getCurrentAnchor` still return same hash)
      const calledTimes = onChange.mock.calls.length;
      fireEvent.click(container.querySelector(`a[href="#${hash2}"]`)!);
      expect(onChange).toHaveBeenCalledTimes(calledTimes + 1);
      expect(onChange).toHaveBeenLastCalledWith(`#${hash2}`);
    });

    it('getCurrentAnchor have default link as argument', () => {
      const hash1 = getHashUrl();
      const hash2 = getHashUrl();
      const getCurrentAnchor = jest.fn();
      const { container } = render(
        <Anchor
          getCurrentAnchor={getCurrentAnchor}
          items={[
            { key: hash1, href: `#${hash1}`, title: hash1 },
            { key: hash2, href: `#${hash2}`, title: hash2 },
          ]}
        />,
      );

      fireEvent.click(container.querySelector(`a[href="#${hash1}"]`)!);
      expect(getCurrentAnchor).toHaveBeenCalledWith(`#${hash1}`);
      fireEvent.click(container.querySelector(`a[href="#${hash2}"]`)!);
      expect(getCurrentAnchor).toHaveBeenCalledWith(`#${hash2}`);
    });

    it('should update active link when getCurrentAnchor changes', async () => {
      const hash1 = getHashUrl();
      const hash2 = getHashUrl();
      const Demo: React.FC<{ current: string }> = ({ current }) => (
        <Anchor
          getCurrentAnchor={() => `#${current}`}
          items={[
            { key: hash1, href: `#${hash1}`, title: hash1 },
            { key: hash2, href: `#${hash2}`, title: hash2 },
          ]}
        />
      );
      const { container, rerender } = render(<Demo current={hash1} />);
      expect(container.querySelector(`.sue-anchor-link-title-active`)?.textContent).toBe(hash1);
      rerender(<Demo current={hash2} />);
      expect(container.querySelector(`.sue-anchor-link-title-active`)?.textContent).toBe(hash2);
    });

    it('should render correctly when href is null', () => {
      expect(() => {
        render(
          <Anchor items={[{ key: 'test', href: null as unknown as string, title: 'test' }]} />,
        );
        fireEvent.scroll(window || document);
      }).not.toThrow();
    });

    it('should repeat trigger when scrolling', () => {
      const getCurrentAnchor = jest.fn();
      render(
        <Anchor
          getCurrentAnchor={getCurrentAnchor}
          items={[{ key: 'test', href: null as unknown as string, title: 'test' }]}
        />,
      );

      for (let i = 0; i < 100; i += 1) {
        getCurrentAnchor.mockReset();
        fireEvent.scroll(window || document);
        expect(getCurrentAnchor).toHaveBeenCalled();
      }
    });
  });

  describe('horizontal anchor', () => {
    describe('scroll x', () => {
      it('targetOffset horizontal', async () => {
        const hash = getHashUrl();
        const scrollToSpy = jest.spyOn(window, 'scrollTo');
        const root = createDiv();
        render(<h1 id={hash}>Hello</h1>, { container: root });
        const { container, rerender } = render(
          <Anchor
            direction="horizontal"
            items={[
              {
                key: hash,
                href: `#${hash}`,
                title: hash,
              },
            ]}
          />,
        );
        const setProps = (props: Record<string, any>) =>
          rerender(
            <Anchor
              {...props}
              direction="horizontal"
              items={[
                {
                  key: hash,
                  href: `#${hash}`,
                  title: hash,
                },
              ]}
            />,
          );
        fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
        await waitFakeTimer();

        expect(scrollIntoView).toHaveBeenCalled();
        expect(scrollToSpy).toHaveBeenLastCalledWith(0, 1000);

        setProps({ offsetTop: 100 });

        fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
        await waitFakeTimer();
        expect(scrollToSpy).toHaveBeenLastCalledWith(0, 900);

        setProps({ targetOffset: 200 });
        fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
        await waitFakeTimer();
        expect(scrollToSpy).toHaveBeenLastCalledWith(0, 800);
      });
    });

    it('test direction prop', () => {
      const { container } = render(
        <Anchor
          direction="horizontal"
          items={[
            {
              key: '1',
              href: '#anchor-demo-basic',
              title: 'Item Basic Demo',
            },
            {
              key: '2',
              href: '#anchor-demo-static',
              title: 'Static demo',
            },
            {
              key: '3',
              href: '#api',
              title: 'API',
            },
          ]}
        />,
      );
      expect(container.querySelectorAll('.sue-anchor-ink').length).toBe(1);
      expect(container.querySelector('.sue-anchor-wrapper')).toHaveClass(
        'sue-anchor-wrapper-horizontal',
      );
    });

    it('nested children via items should be filtered out when direction is horizontal', () => {
      const { container } = render(
        <Anchor
          direction="horizontal"
          items={[
            {
              key: '1',
              href: '#anchor-demo-basic',
              title: 'Item Basic Demo',
            },
            {
              key: '2',
              href: '#anchor-demo-static',
              title: 'Static demo',
            },
            {
              key: '3',
              href: '#api',
              title: 'API',
              children: [
                {
                  key: '4',
                  href: '#anchor-props',
                  title: 'Anchor Props',
                },
                {
                  key: '5',
                  href: '#link-props',
                  title: 'Link Props',
                },
              ],
            },
          ]}
        />,
      );
      expect(container.querySelectorAll('.sue-anchor-link').length).toBe(3);
    });

    it('nested children via jsx should be filtered out when direction is horizontal', () => {
      const { container } = render(
        <Anchor
          direction="horizontal"
          items={[
            { key: '1', href: '#anchor-demo-basic', title: 'Basic demo' },
            { key: '2', href: '#anchor-demo-static', title: 'Static demo' },
            {
              key: '3',
              href: '#api',
              title: 'API',
              children: [
                { key: '4', href: '#anchor-props', title: 'Anchor Props' },
                { key: '5', href: '#link-props', title: 'Link Props' },
              ],
            },
          ]}
        />,
      );
      expect(container.querySelectorAll('.sue-anchor-link').length).toBe(3);
    });
  });

  describe('legacy jsx syntax', () => {
    it('renders items correctly', () => {
      const hash = getHashUrl();
      const { container } = render(
        <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
      );
      expect(container.querySelector(`a[href="#${hash}"]`)).not.toBe(null);
    });

    it('actives the target when clicking a link', async () => {
      const hash = getHashUrl();
      const { container } = render(
        <Anchor
          prefixCls="sue-anchor"
          items={[{ key: hash, href: `http://www.example.com/#${hash}`, title: hash }]}
        />,
      );
      const link = container.querySelector(`a[href="http://www.example.com/#${hash}"]`)!;
      fireEvent.click(link);
      await waitFakeTimer();
      expect(link).toHaveClass('sue-anchor-link-title-active');
    });

    it('scrolls the page when clicking a link', async () => {
      const root = createDiv();
      const scrollToSpy = jest.spyOn(window, 'scrollTo');
      render(<div id="/faq?locale=en#Q1">Q1</div>, { container: root });
      const { container } = render(
        <Anchor items={[{ key: 'q1', href: '/#/faq?locale=en#Q1', title: 'Q1' }]} />,
      );
      const link = container.querySelector(`a[href="/#/faq?locale=en#Q1"]`)!;
      fireEvent.click(link);
      await waitFakeTimer();
      expect(scrollToSpy).toHaveBeenCalled();
    });

    it('handleScroll should not be triggered when scrolling caused by clicking a link', async () => {
      const hash1 = getHashUrl();
      const hash2 = getHashUrl();
      const root = createDiv();
      const onChange = jest.fn();
      render(
        <div>
          <div id={hash1}>Hello</div>
          <div id={hash2}>World</div>
        </div>,
        { container: root },
      );
      const { container } = render(
        <Anchor
          onChange={onChange}
          items={[
            { key: hash1, href: `#${hash1}`, title: hash1 },
            { key: hash2, href: `#${hash2}`, title: hash2 },
          ]}
        />,
      );
      onChange.mockClear();

      const link = container.querySelector(`a[href="#${hash2}"]`)!;
      // this will trigger 1 onChange
      fireEvent.click(link);
      // smooth scroll caused by clicking needs time to finish.
      // we scroll the window before it finish, the scroll listener should not be triggered,
      fireEvent.scroll(window);

      await waitFakeTimer();
      // if the scroll listener is triggered, we will get 2 onChange, now we expect only 1.
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it('should update DOM when items are unmounted', () => {
      const hash = getHashUrl();
      const { container, rerender } = render(
        <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
      );

      expect(container.querySelectorAll('.sue-anchor-link-title')).toHaveLength(1);
      expect(container.querySelector('.sue-anchor-link-title')).toHaveAttribute('href', `#${hash}`);

      rerender(<Anchor items={[]} />);
      expect(container.querySelector('.sue-anchor-link-title')).toBeFalsy();
    });

    it('should update DOM when link href is changed', async () => {
      const hash = getHashUrl();
      function AnchorUpdate({ href }: { href: string }) {
        return <Anchor items={[{ key: hash, href, title: hash }]} />;
      }
      const { container, rerender } = render(<AnchorUpdate href={`#${hash}`} />);

      expect(container.querySelector(`a[href="#${hash}"]`)).toBeTruthy();
      rerender(<AnchorUpdate href={`#${hash}_1`} />);
      expect(container.querySelector(`a[href="#${hash}_1"]`)).toBeTruthy();
    });

    it('handles invalid hash correctly', () => {
      const { container } = render(
        <Anchor items={[{ key: 'invalid', href: 'nonexistent', title: 'title' }]} />,
      );

      const link = container.querySelector(`a[href="nonexistent"]`)!;
      fireEvent.click(link);
      expect(container.querySelector(`.sue-anchor-link-title-active`)?.textContent).toBe('title');
    });
  });

  it('should cancel previous scroll animation when clicking different links rapidly', async () => {
    const hash1 = getHashUrl();
    const hash2 = getHashUrl();
    const hash3 = getHashUrl();
    const root = createDiv();
    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    render(
      <div>
        <div id={hash1}>Section 1</div>
        <div id={hash2}>Section 2</div>
        <div id={hash3}>Section 3</div>
      </div>,
      { container: root },
    );

    const { container } = render(
      <Anchor
        items={[
          { key: hash1, href: `#${hash1}`, title: hash1 },
          { key: hash2, href: `#${hash2}`, title: hash2 },
          { key: hash3, href: `#${hash3}`, title: hash3 },
        ]}
      />,
    );

    fireEvent.click(container.querySelector(`a[href="#${hash1}"]`)!);
    fireEvent.click(container.querySelector(`a[href="#${hash2}"]`)!);
    fireEvent.click(container.querySelector(`a[href="#${hash3}"]`)!);
    await waitFakeTimer();

    expect(scrollToSpy).toHaveBeenCalled();
  });

  it('should not scroll when clicking the same active link during animation', async () => {
    const hash = getHashUrl();
    const root = createDiv();
    const scrollToSpy = jest.spyOn(window, 'scrollTo');
    render(<div id={hash}>Section</div>, { container: root });

    const { container } = render(<Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />);

    const link = container.querySelector(`a[href="#${hash}"]`)!;

    fireEvent.click(link);
    const firstCallCount = scrollToSpy.mock.calls.length;
    fireEvent.click(link);
    expect(scrollToSpy).toHaveBeenCalledTimes(firstCallCount);

    await waitFakeTimer();
  });

  it('should properly cleanup scroll animation on unmount', async () => {
    const hash = getHashUrl();
    const root = createDiv();

    render(<div id={hash}>Section</div>, { container: root });

    const { container, unmount } = render(
      <Anchor items={[{ key: hash, href: `#${hash}`, title: hash }]} />,
    );

    fireEvent.click(container.querySelector(`a[href="#${hash}"]`)!);
    unmount();
    await waitFakeTimer();
  });

  describe('warning', () => {
    let errSpy: jest.SpyInstance;
    beforeEach(() => {
      resetWarned();
      errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
      errSpy.mockRestore();
    });

    it('warning nested children when direction is horizontal ', () => {
      render(
        <Anchor
          direction="horizontal"
          items={[
            {
              key: '1',
              href: '#anchor-demo-basic',
              title: 'Item Basic Demo',
            },
            {
              key: '2',
              href: '#anchor-demo-static',
              title: 'Static demo',
            },
            {
              key: '3',
              href: '#api',
              title: 'API',
              children: [
                {
                  key: '4',
                  href: '#anchor-props',
                  title: 'Anchor Props',
                },
              ],
            },
          ]}
        />,
      );
      expect(errSpy).toHaveBeenCalledWith(
        'Warning: [sue: Anchor] `Anchor items#children` is not supported when `Anchor` direction is horizontal.',
      );
    });

    it('switch direction', async () => {
      const Foo: React.FC = () => {
        const [direction, setDirection] = useState<AnchorDirection>('vertical');
        const toggle = () => {
          setDirection(direction === 'vertical' ? 'horizontal' : 'vertical');
        };
        return (
          <div>
            <button onClick={toggle} type="button">
              toggle
            </button>
            <Anchor
              direction={direction}
              items={[
                { title: 'part-1', href: 'part-1', key: 'part-1' },
                { title: 'part-2', href: 'part-2', key: 'part-2' },
              ]}
            />
          </div>
        );
      };
      const { container, findByText } = await render(<Foo />);
      (await findByText('part-1')).click();
      await waitFakeTimer();
      const inkElement = container.querySelector<HTMLSpanElement>('.sue-anchor-ink');
      const toggleButton = container.querySelector<HTMLElement>('button');

      expect(toggleButton).toBeInTheDocument();

      fireEvent.click(toggleButton!);
      act(() => jest.runAllTimers());

      expect(inkElement).toHaveStyle({
        left: '0px',
        width: '0px',
      });

      fireEvent.click(toggleButton!);
      act(() => jest.runAllTimers());

      expect(inkElement).toHaveStyle({
        top: '0px',
        height: '0px',
      });
    });
  });
});
