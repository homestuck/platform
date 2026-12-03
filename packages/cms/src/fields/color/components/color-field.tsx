'use client'

import type { TextFieldClientProps, TextFieldValidation, Validate } from 'payload'

import { useCallback, useMemo } from 'react'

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
  ColorPickerSwatch,
  ColorPickerTrigger,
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
  const editDepth = useEditDepth()
  const locale = useLocale()
  const { i18n } = useTranslation()
  const {
    config: { localization: localizationConfig },
  } = useConfig()
  const { uuid } = useForm()
  // const [color, setColor] = useState<string | null | undefined>(value)
  const styles = useMemo(() => mergeFieldStyles(field), [field])

  const readOnly = readOnlyFromProps ?? disabled

  const renderRTL = isFieldRTL({
    fieldLocalized: localized,
    fieldRTL: rtl,
    locale,
    localizationConfig: localizationConfig || undefined,
  })
  const placeholder = placeholderFromProps ? getTranslation(placeholderFromProps, i18n) : undefined
  const inputID = generateFieldID(path, editDepth, uuid)
  const errorID =
    (showError ? generateFieldID(path, editDepth, uuid, 'field-error') : undefined) ??
    `field-error-${path.replaceAll('.', '__')}`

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
          Fallback={<FieldError /* id={errorID} */ path={path} showError={showError} />}
        />
        {BeforeInput}
        <ColorPicker value={value} onValueChange={setValue} className={'w-auto'}>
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
              data-rtl={renderRTL}
              disabled={readOnly}
              id={inputID}
              name={path}
              onBlur={() => {
                setValue(null)
              }}
              // onChange={handleOnChange}
              placeholder={placeholder}
              ref={inputRef}
              spellCheck={false}
              type="text"
              value={value ?? ''}
            />
          </InputGroup>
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
