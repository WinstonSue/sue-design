
import DatePicker from '..';
import { render } from '../../../tests/utils';

const { QuarterPicker } = DatePicker;

describe('QuarterPicker', () => {
  it('should support style prop', () => {
    const { container } = render(<QuarterPicker style={{ width: 400 }} />);
    expect(container.firstChild).toHaveStyle({ width: '400px' });
    expect(container.firstChild).toMatchSnapshot();
  });
});
