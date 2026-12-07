import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('affix', {
  testRootProps: false,
});

rootPropsTest('affix', (Affix, props) => <Affix {...props}>Bamboo</Affix>);
