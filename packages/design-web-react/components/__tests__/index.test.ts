const OLD_NODE_ENV = process.env.NODE_ENV;
process.env.NODE_ENV = 'development';

describe('antd', () => {
  let antd: typeof import('..');

  beforeAll(async () => {
    vi.resetModules();
    antd = await import('..');
  });

  afterAll(() => {
    process.env.NODE_ENV = OLD_NODE_ENV;
  });

  it('exports modules correctly', () => {
    expect(Object.keys(antd)).toMatchSnapshot();
  });

  it('unstableSetRender should show correct warning message', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    antd.unstableSetRender();

    expect(errorSpy).toHaveBeenCalledWith(
      'Warning: [sue: compatible] @w-sue/design-web-react supports React 18+ already; unstableSetRender is a no-op compatibility stub.',
    );

    errorSpy.mockRestore();
  });
});
