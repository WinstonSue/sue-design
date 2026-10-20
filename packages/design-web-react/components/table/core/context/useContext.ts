import { useContext as useSelectorContext } from '@rc-component/context';
import type { SelectorContext, Selector } from '@rc-component/context/es/context';

// Array selectors preserve the required fields supplied by the table provider.
export function useContext<T>(context: SelectorContext<T>): T;
export function useContext<T, K extends keyof T>(context: SelectorContext<T>, keys: K[]): Pick<T, K>;
export function useContext<T, K extends keyof T>(context: SelectorContext<T>, key: K): T[K];
export function useContext<T, V>(context: SelectorContext<T>, selector: Selector<T, V>): V;
export function useContext<T>(context: SelectorContext<T>, selector?: keyof T | (keyof T)[] | Selector<T, unknown>): unknown {
  return useSelectorContext(context, selector as Selector<T, unknown>);
}
