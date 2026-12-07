import React from 'react';

import { render } from '../../../tests/utils';
import useResponsiveObserver from '../responsiveObserver';

describe('Test ResponsiveObserve', () => {
  it('test ResponsiveObserve subscribe and unsubscribe', () => {
    const { innerWidth, innerHeight } = window;
    window.resizeTo(500, innerHeight);
    const responsiveRef = React.createRef<ReturnType<typeof useResponsiveObserver>>();
    const Demo: React.FC = () => {
      const responsiveObserver = useResponsiveObserver();
      (responsiveRef as React.MutableRefObject<ReturnType<typeof useResponsiveObserver> | null>).current =
        responsiveObserver;
      return null;
    };
    render(<Demo />);
    const subscribeFunc = jest.fn();
    const instance = responsiveRef.current!;
    const token = instance.subscribe(subscribeFunc);
    const { mql, listener } = instance.matchHandlers[instance.responsiveMap.xs];
    try {
      expect(mql.matches).toBe(true);
      expect(subscribeFunc).toHaveBeenCalledTimes(1);
      expect(subscribeFunc).toHaveBeenCalledWith(expect.objectContaining({ xs: true }));
    } finally {
      instance.unsubscribe(token);
      window.resizeTo(innerWidth, innerHeight);
    }
    expect(mql.removeEventListener).toHaveBeenCalledWith('change', listener);
  });

  it('should notify subscribers when dispatch is called', () => {
    const responsiveRef = React.createRef<ReturnType<typeof useResponsiveObserver>>();
    const Demo: React.FC = () => {
      const responsiveObserver = useResponsiveObserver();
      (responsiveRef as React.MutableRefObject<ReturnType<typeof useResponsiveObserver> | null>).current =
        responsiveObserver;
      return null;
    };
    render(<Demo />);

    const subscribeFunc = jest.fn();
    const instance = responsiveRef.current;
    const token = instance?.subscribe(subscribeFunc);

    instance?.dispatch({ xs: true });

    // `subscribe` calls once immediately with current screens, then `dispatch` notifies again.
    expect(subscribeFunc).toHaveBeenCalledTimes(2);
    expect(subscribeFunc).toHaveBeenLastCalledWith({ xs: true });

    if (token !== undefined) {
      instance?.unsubscribe(token);
    }
  });
});
