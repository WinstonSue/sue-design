export function omit<T extends object, K extends PropertyKey>(
  obj: T,
  keys: readonly K[],
): Omit<T, Extract<K, keyof T>> {
  const result: Partial<T> = { ...obj }

  keys.forEach((key) => {
    delete result[key as unknown as keyof T]
  })

  return result as Omit<T, Extract<K, keyof T>>
}
