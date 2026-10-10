export default function omit<T extends object, K extends PropertyKey>(
  obj: T,
  fields: readonly K[],
): Omit<T, Extract<K, keyof T>> {
  const clone: Partial<T> = { ...obj }

  fields.forEach((key) => {
    delete clone[key as unknown as keyof T]
  })

  return clone as Omit<T, Extract<K, keyof T>>
}
