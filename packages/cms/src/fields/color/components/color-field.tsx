'use client'

import type { TextFieldClientProps, TextFieldValidation, Validate } from 'payload'

import { useCallback, useMemo, useState } from 'react'

import { getTranslation } from '@payloadcms/translations'
import {
  fieldBaseClass,
  FieldDescription,
  FieldError,
  FieldLabel,
  isFieldRTL,
  mergeFieldStyles,
  Popup,
  RenderCustomComponent,
  useConfig,
  useEditDepth,
  useField,
  useForm,
  useLocale,
  useTranslation,
} from '@payloadcms/ui'
import { generateFieldID } from '@payloadcms/ui/utilities/generateFieldID'
import { cn } from 'cn'

import {
  ColorPicker,
  ColorPickerContent,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerTrigger,
  parseColor,
} from '@homestuck/ui/color-picker'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@homestuck/ui/input-group'

export const ColorField: React.FC<TextFieldClientProps> = (props) => {
  const {
    field,
    field: {
      admin: { autoComplete, className, description, placeholder: placeholderFromProps, rtl } = {},
      label,
      localized,
      maxLength,
      minLength,
      required,
    },
    inputRef,
    path: pathFromProps,
    readOnly: readOnlyFromProps,
    validate,
  } = props

  const locale = useLocale()

  const {
    config: { localization: localizationConfig },
  } = useConfig()

  const memoizedValidate = useCallback<TextFieldValidation>(
    (value, options) => {
      return typeof validate === 'function'
        ? validate(value, { ...options, maxLength, minLength, required })
        : true
    },
    [validate, minLength, maxLength, required],
  )

  const {
    customComponents: { AfterInput, BeforeInput, Description, Error, Label } = {},
    disabled,
    path,
    setValue,
    showError,
    value,
  } = useField<string | null | undefined>({
    potentiallyStalePath: pathFromProps,
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    validate: memoizedValidate as Validate,
  })
  const [color, setColor] = useState<string | null | undefined>(value)

  const renderRTL = isFieldRTL({
    fieldLocalized: localized,
    fieldRTL: rtl,
    locale,
    localizationConfig: localizationConfig || undefined,
  })

  const { uuid } = useForm()
  const editDepth = useEditDepth()
  const inputID = generateFieldID(path, editDepth, uuid) ?? `field-${path.replaceAll('.', '__')}`
  const errorID = showError
    ? (generateFieldID(path, editDepth, uuid, 'field-error') ??
      `field-error-${path.replaceAll('.', '__')}`)
    : undefined

  const styles = useMemo(() => mergeFieldStyles(field), [field])

  const { i18n } = useTranslation()

  const readOnly = readOnlyFromProps ?? disabled

  const placeholder = placeholderFromProps ? getTranslation(placeholderFromProps, i18n) : undefined

  return (
    <div
      className={cn(
        fieldBaseClass,
        'text',
        className,
        showError && 'error',
        readOnly && 'read-only',
      )}
      data-size={'large'}
      style={styles}>
      <RenderCustomComponent
        CustomComponent={Label}
        Fallback={
          <FieldLabel
            hasRequiredAccessibleState
            htmlFor={inputID}
            label={label}
            localized={localized}
            path={path}
            required={required}
          />
        }
      />
      <div className={`${fieldBaseClass}__wrap`}>
        <RenderCustomComponent
          CustomComponent={Error}
          Fallback={
            <FieldError
              // @ts-expect-error -- Incoming type fix from PayloadCMS
              id={errorID}
              path={path}
              showError={showError}
            />
          }
        />
        {BeforeInput}
        {/* <ColorPicker
          value={color}
          onValueChange={setColor}
          className={'w-auto'}
          format="hex"
          onValueCommit={(value) => setValue(value)}>
          <InputGroup
            className={
              'has-[[data-slot=input-group-control]:focus-visible]:border-(--field-color-border-focus) has-[[data-slot=input-group-control]:focus-visible]:ring-0'
            }>
            <InputGroupAddon>
              <Popup
                button={
                  <ColorPickerTrigger
                    aria-label="Open color picker"
                    size="icon-sm"
                    className={'btn btn--style-ghost p-0'}>
                    <ColorPickerSwatch className="size-6 rounded-md" />
                  </ColorPickerTrigger>
                }
                buttonType="custom"
                horizontalAlign="center"
                popupType="dialog">
                <ColorPickerContent />
              </Popup>
            </InputGroupAddon>
            <InputGroupInput
              aria-describedby={errorID}
              aria-invalid={showError || undefined}
              aria-required={required}
              autoComplete={autoComplete}
              className={'form-input'}
              data-rtl={renderRTL}
              disabled={readOnly}
              id={inputID}
              name={path}
              onChange={(e) => {
                const color = parseColor(e.target.value)
                if (color !== null) setValue(color.toRgbString())
              }}
              placeholder={placeholder}
              ref={inputRef}
              type="text"
              value={value ?? undefined}
            />
          </InputGroup>
        </ColorPicker> */}
        <ColorPicker id="canvas-background" value={color} onValueChange={setColor}>
          <ColorPickerInput aria-describedby="canvas-background-description" />
          <ColorPickerContent />
        </ColorPicker>
        {AfterInput}
        <RenderCustomComponent
          CustomComponent={Description}
          Fallback={<FieldDescription description={description} path={path} />}
        />
      </div>
    </div>
  )
}
