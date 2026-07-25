import type {
  ButtonEmits,
  ButtonGroupConfirmProps,
  ButtonLoadingProps,
  ButtonSemanticName,
  ButtonSlots,
  LegacyButtonType,
} from '..'
import type {
  ButtonEmits as ComponentsButtonEmits,
  ButtonGroupConfirmProps as ComponentsButtonGroupConfirmProps,
  ButtonLoadingProps as ComponentsButtonLoadingProps,
  ButtonSemanticName as ComponentsButtonSemanticName,
  ButtonSlots as ComponentsButtonSlots,
  LegacyButtonType as ComponentsLegacyButtonType,
} from '../../components'
import { describe, expect, it } from 'vitest'
import Button, { ButtonGroup, ButtonLoading } from '..'

type ExpectTrue<T extends true> = T
type Equal<A, B> = (
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2)
    ? true
    : false
)

const buttonExportAssertions: [
  ExpectTrue<Equal<ButtonEmits, ComponentsButtonEmits>>,
  ExpectTrue<Equal<ButtonLoadingProps, ComponentsButtonLoadingProps>>,
  ExpectTrue<Equal<ButtonGroupConfirmProps, ComponentsButtonGroupConfirmProps>>,
  ExpectTrue<Equal<'loading' extends keyof ButtonLoadingProps ? true : false, false>>,
  ExpectTrue<Equal<'props' extends keyof ButtonLoadingProps ? true : false, false>>,
  ExpectTrue<Equal<'props' extends keyof ButtonGroupConfirmProps ? true : false, false>>,
  ExpectTrue<Equal<'confirmProps' extends keyof ButtonGroupConfirmProps ? true : false, true>>,
  ExpectTrue<Equal<'cancelProps' extends keyof ButtonGroupConfirmProps ? true : false, true>>,
  ExpectTrue<Equal<ButtonSlots, ComponentsButtonSlots>>,
  ExpectTrue<Equal<ButtonSemanticName, ComponentsButtonSemanticName>>,
  ExpectTrue<Equal<LegacyButtonType, ComponentsLegacyButtonType>>,
] = [
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
  true,
]

describe('button.typescript', () => {
  it('exports button helper types through barrel files', () => {
    expect(buttonExportAssertions).toHaveLength(11)
  })

  it('exposes compound runtime members', () => {
    expect(Button.Loading).toBe(ButtonLoading)
    expect(ButtonGroup.Confirm).toBeDefined()
  })
})
