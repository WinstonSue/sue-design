
import { extendTest } from '../../../tests/shared/demoTest';

vi.mock('@rc-component/drawer', async () => {
  const Drawer = await vi.importActual<any>('@rc-component/drawer');
  const MockDrawer = Drawer.default;
  const OpenDrawer = (props: any) => {
    const newProps = {
      ...props,
      open: true,
      getContainer: false,
      maskMotion: null,
      motion: null,
    };
    return <MockDrawer {...newProps} />;
  };
  return { ...Drawer, default: OpenDrawer };
});

extendTest('drawer', {
  testingLib: true,
});
