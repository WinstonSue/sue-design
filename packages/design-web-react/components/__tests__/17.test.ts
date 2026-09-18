jest.mock('../_util/getReactMajorVersion', () => {
  return () => 17;
});

describe('antd legacy', () => {
  it('should warn when React version is below 18', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    jest.isolateModules(() => {
      jest.requireActual('..');
    });

    expect(errorSpy).toHaveBeenCalledWith(
      'Warning: [antd: version] @sue/design-web-react no longer supports React versions below 18. Please upgrade to React 18 or higher.',
    );
  });
});
