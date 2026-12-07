
import Empty from '..';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';
import theme from '../../theme';

describe('Empty', () => {
  mountTest(Empty);
  rtlTest(Empty);

  it('image size should change', () => {
    const { container } = render(<Empty styles={{ image: { height: 20 } }} />);
    expect(container.querySelector<HTMLDivElement>('.sue-empty-image')).toHaveStyle({
      height: '20px',
    });
  });

  it('description can be false', () => {
    const { container } = render(<Empty description={false} />);
    expect(container.querySelector('.sue-empty-description')).toBeFalsy();
  });

  it('should render in RTL direction', () => {
    const { asFragment } = render(
      <ConfigProvider direction="rtl">
        <Empty />
      </ConfigProvider>,
    );
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('dark mode compatible', () => {
    const { asFragment } = render(
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
        }}
      >
        <Empty />
      </ConfigProvider>,
    );

    expect(asFragment().firstChild).toMatchSnapshot();
    expect(asFragment().firstChild).not.toHaveStyle({ opacity: 0.65 });
  });

  it.each([
    ['default illustration', Empty.PRESENTED_IMAGE_DEFAULT],
    ['simple illustration', Empty.PRESENTED_IMAGE_SIMPLE],
  ])('supports CSS variables on the %s', (_name, image) => {
    const { container, getByRole, rerender } = render(
      <Empty image={image} styles={{ image: { color: 'var(--test-color)' } }} />,
    );
    const imageContainer = container.querySelector('.sue-empty-image');
    expect(imageContainer).toHaveAttribute('style', 'color: var(--test-color);');
    expect(getByRole('img')).toHaveAttribute('stroke', 'currentColor');

    rerender(<Empty image={image} styles={{ image: { color: '#f0f0f0' } }} />);
    expect(imageContainer).toHaveStyle({ color: '#f0f0f0' });
    expect(getByRole('img')).toHaveAttribute('stroke', 'currentColor');
  });

  it('PRESENTED_IMAGE_SIMPLE should render default description when locale description is empty', () => {
    const { getByRole } = render(
      <ConfigProvider locale={{ locale: 'en', Empty: { description: '' } } as any}>
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      </ConfigProvider>,
    );
    expect(getByRole('img', { name: 'Empty' })).toBeInTheDocument();
  });

  it('PRESENTED_IMAGE_SIMPLE should render default description when locale is missing', () => {
    const { getByRole } = render(
      <ConfigProvider locale={{ Empty: { description: undefined } } as any}>
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      </ConfigProvider>,
    );
    expect(getByRole('img', { name: 'Empty' })).toBeInTheDocument();
  });

  it('Default image should render default description when locale description is empty', () => {
    const { getByRole } = render(
      <ConfigProvider locale={{ locale: 'en', Empty: { description: '' } } as any}>
        <Empty />
      </ConfigProvider>,
    );
    expect(getByRole('img', { name: 'Empty' })).toBeInTheDocument();
  });

  it('should apply custom styles to Empty', () => {
    const customClassNames = {
      root: 'custom-root',
      description: 'custom-description',
      footer: 'custom-footer',
      image: 'custom-image',
    };

    const customStyles = {
      root: { padding: 10 },
      description: { padding: 20 },
      footer: { padding: 30 },
      image: { padding: 40 },
    };

    const { container } = render(
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        classNames={customClassNames}
        styles={customStyles}
        description={'Description'}
      >
        <div>Create Now</div>
      </Empty>,
    );

    const emptyElement = container.querySelector<HTMLElement>('.sue-empty');
    const emptyFooterElement = container.querySelector<HTMLElement>('.sue-empty-footer');
    const emptyDescriptionElement = container.querySelector<HTMLElement>('.sue-empty-description');
    const emptyImageElement = container.querySelector<HTMLElement>('.sue-empty-image');

    // check classNames
    expect(emptyElement).toHaveClass('custom-root');
    expect(emptyFooterElement).toHaveClass('custom-footer');
    expect(emptyDescriptionElement).toHaveClass('custom-description');
    expect(emptyImageElement).toHaveClass('custom-image');

    // check styles
    expect(emptyElement).toHaveStyle({ padding: '10px' });
    expect(emptyDescriptionElement).toHaveStyle({ padding: '20px' });
    expect(emptyFooterElement).toHaveStyle({ padding: '30px' });
    expect(emptyImageElement).toHaveStyle({ padding: '40px' });
  });

  it('support ConfigProvider image', () => {
    const { container } = render(
      <ConfigProvider empty={{ image: 'https://example.com/foobar.jpg' }}>
        <Empty />
      </ConfigProvider>,
    );
    expect(container.querySelector<HTMLImageElement>('img')).toHaveAttribute(
      'src',
      'https://example.com/foobar.jpg',
    );
  });
});
