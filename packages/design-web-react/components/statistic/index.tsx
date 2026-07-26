import type { StatisticTimerProps } from './Timer';
import Timer from './Timer';
import type { StatisticProps } from './Statistic';
import Statistic from './Statistic';

export type { StatisticProps, StatisticTimerProps };

export type CountdownProps = Omit<StatisticTimerProps, 'type'>;

type CompoundedComponent = {
  Timer: typeof Timer;
};

export type CompoundedStatistic = typeof Statistic & CompoundedComponent;

(Statistic as CompoundedStatistic).Timer = Timer;

export default Statistic as CompoundedStatistic;
