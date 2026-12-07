
import { render } from '../../../tests/utils';
import Spin from '..';
import type { SpinProps } from '..';

describe('Spin.Semantic', () => {
  it('supports object classNames and styles for default mode', () => {
    const classNames = {
      root: 'custom-root',
      indicator: 'custom-indicator',
      section: 'custom-section',
    } as const;
    const styles = {
      root: { backgroundColor: 'rgb(255, 0, 0)' },
      indicator: { color: 'rgb(0, 0, 255)' },
      section: { display: 'grid' },
    } as const;

    const { container } = render(<Spin spinning classNames={classNames} styles={styles} />);

    const root = container.querySelector(`.${classNames.root}`)!;
    const section = container.querySelector(`.${classNames.section}`)!;
    const indicator = container.querySelector(`.${classNames.indicator}`)!;

    expect(root).toHaveClass('sue-spin');
    expect(root).toHaveStyle(styles.root);
    expect(section).toHaveClass('sue-spin-section');
    expect(section).toHaveStyle(styles.section);
    expect(indicator).toHaveStyle(styles.indicator);
  });

  it('supports object classNames and styles for nested mode', () => {
    const classNames = {
      root: 'custom-root',
      section: 'custom-section',
      indicator: 'custom-indicator',
      container: 'custom-container',
      description: 'custom-description',
    } as const;
    const styles = {
      root: { backgroundColor: 'rgb(255, 0, 0)' },
      section: { display: 'grid' },
      indicator: { color: 'rgb(0, 0, 255)' },
      container: { opacity: 0.5 },
      description: { fontSize: '20px' },
    } as const;

    const { container } = render(
      <Spin spinning classNames={classNames} styles={styles} description="Loading">
        <div style={{ width: 100, height: 100 }} />
      </Spin>,
    );

    const root = container.querySelector(`.${classNames.root}`)!;
    const section = container.querySelector(`.${classNames.section}`)!;
    const indicator = container.querySelector(`.${classNames.indicator}`)!;
    const containerEl = container.querySelector(`.${classNames.container}`)!;
    const description = container.querySelector(`.${classNames.description}`)!;

    expect(root).toHaveClass('sue-spin');
    expect(root).toHaveStyle(styles.root);
    expect(section).toHaveClass('sue-spin-section');
    expect(section).toHaveStyle(styles.section);
    expect(indicator).toHaveStyle(styles.indicator);
    expect(containerEl).toHaveClass('sue-spin-container');
    expect(containerEl).toHaveStyle(styles.container);
    expect(description).toHaveClass('sue-spin-description');
    expect(description).toHaveStyle(styles.description);
  });

  it('supports object classNames and styles for fullscreen mask', () => {
    const classNames = {
      root: 'custom-root',
      section: 'custom-section',
      indicator: 'custom-indicator',
      description: 'custom-description',
    } as const;
    const styles = {
      root: { backgroundColor: 'rgb(255, 0, 0)' },
      section: { display: 'grid' },
      indicator: { color: 'rgb(0, 0, 255)' },
      description: { fontSize: '20px' },
    } as const;

    const { baseElement } = render(
      <Spin spinning fullscreen classNames={classNames} styles={styles} description="Loading" />,
    );

    const root = baseElement.querySelector(`.${classNames.root}`)!;
    const section = baseElement.querySelector(`.${classNames.section}`)!;
    const indicator = baseElement.querySelector(`.${classNames.indicator}`)!;
    const description = baseElement.querySelector(`.${classNames.description}`)!;

    expect(root).toHaveClass('sue-spin');
    expect(root).toHaveClass('sue-spin-fullscreen');
    expect(root).toHaveStyle(styles.root);
    expect(section).toHaveClass('sue-spin-section');
    expect(section).toHaveStyle(styles.section);
    expect(indicator).toHaveStyle(styles.indicator);
    expect(description).toHaveClass('sue-spin-description');
    expect(description).toHaveStyle(styles.description);
  });

  it('supports function classNames and styles', () => {
    const classNamesFn: SpinProps['classNames'] = (info) => {
      if (info.props.fullscreen) {
        return {
          root: 'fn-root-full',
          section: 'fn-section-full',
          description: 'fn-desc-full',
        };
      }
      return {
        root: 'fn-root',
        section: 'fn-section',
      };
    };
    const stylesFn: SpinProps['styles'] = () => ({
      indicator: { color: 'rgb(255, 0, 0)' },
      description: { fontSize: '20px' },
    });

    const { baseElement, container, rerender } = render(
      <Spin spinning size="small" classNames={classNamesFn} styles={stylesFn} />,
    );
    expect(container.querySelector('.fn-root')).toBeTruthy();
    expect(container.querySelector('.fn-section')).toBeTruthy();
    expect(container.querySelector('.sue-spin-dot')).toHaveStyle({ color: 'rgb(255, 0, 0)' });

    rerender(
      <Spin
        spinning
        fullscreen
        classNames={classNamesFn}
        styles={stylesFn}
        description="Loading"
      />,
    );
    expect(baseElement.querySelector('.fn-root-full')).toBeTruthy();
    expect(baseElement.querySelector('.fn-section-full')).toBeTruthy();
    expect(baseElement.querySelector('.fn-desc-full')).toBeTruthy();
    expect(baseElement.querySelector('.sue-spin-dot')).toHaveStyle({ color: 'rgb(255, 0, 0)' });
  });

  it('classNames.root and styles.root apply on fullscreen spin', () => {
    const classNames = {
      root: 'custom-root',
      description: 'custom-description',
      indicator: 'custom-indicator',
    } as const;
    const styles = {
      root: { backgroundColor: 'rgb(0, 255, 0)' },
      description: { fontSize: '20px' },
      indicator: { color: 'rgb(0, 0, 255)' },
    } as const;

    const { baseElement } = render(
      <Spin
        spinning
        fullscreen
        classNames={classNames}
        styles={styles}
        description="Loading"
      />,
    );

    const root = baseElement.querySelector('.sue-spin')!;
    const indicator = baseElement.querySelector(`.${classNames.indicator}`)!;

    expect(root).toHaveClass('custom-root');
    expect(root).toHaveStyle(styles.root);
    expect(root).toHaveClass('sue-spin-fullscreen');
    expect(baseElement.querySelector('.sue-spin-description')).toHaveClass('custom-description');
    expect(baseElement.querySelector('.sue-spin-description')).toHaveStyle(styles.description);
    expect(indicator).toHaveStyle(styles.indicator);
  });
});
