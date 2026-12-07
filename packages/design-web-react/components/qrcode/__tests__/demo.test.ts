import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('qr-code', { testRootProps: false });
rootPropsTest('qrcode', undefined, { props: { value: 'fixture' } });
