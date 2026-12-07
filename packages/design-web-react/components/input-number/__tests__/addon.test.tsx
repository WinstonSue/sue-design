
import InputNumber from '..';
import Space from '../../space';
import { render } from '../../../tests/utils';

describe('addon', () => {
  it('disabled status when prefix is active', () => {
    const { container } = render(<InputNumber prefix="¥" defaultValue={100} disabled controls />);
    expect(container.querySelector('.sue-input-number-disabled')).toBeTruthy();
  });

  it('disabled status when addon is active', () => {
    const { container } = render(
      <Space.Compact>
        <Space.Addon disabled>Before</Space.Addon>
        <InputNumber prefix="¥" defaultValue={100} disabled controls />
        <Space.Addon disabled>After</Space.Addon>
      </Space.Compact>,
    );
    expect(container.querySelectorAll('.sue-space-addon-disabled')).toHaveLength(2);
    expect(container.querySelector('.sue-input-number-disabled')).toBeTruthy();
  });
});
