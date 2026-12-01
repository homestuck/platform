'use client'

import type { ColorFormat } from '../types'
import type { TextFieldClientProps, TextFieldValidation, Validate } from 'payload'

import { useState, useCallback, useMemo } from 'react'

import { getTranslation } from '@payloadcms/translations'
import {
  Button,
  fieldBaseClass,
  FieldDescription,
  FieldError,
  FieldLabel,
  isFieldRTL,
  mergeFieldStyles,
  Popup,
  PopupList,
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
import { CheckIcon, CopyIcon } from 'lucide-react'

import {
  ColorPicker,
  ColorPickerAlpha,
  ColorPickerArea,
  ColorPickerHue,
  ColorPickerSwatch,
  formatColor,
  parseColor,
  useColorPicker,
} from '@homestuck/ui/color-picker'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@homestuck/ui/input-group'

import { COLOR_FORMATS } from '../constants'

const InnerColorField: React.FC<TextFieldClientProps> = (props) => {
  const {
    field: {
      admin: { autoComplete, description, placeholder: placeholderFromProps, rtl } = {},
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

  const { color, update } = useColorPicker()

  const locale = useLocale()
  const {
    config: { localization: localizationConfig },
  } = useConfig()
  const { i18n } = useTranslation()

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
  } = useField<string>({
    potentiallyStalePath: pathFromProps,
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    validate: memoizedValidate as Validate,
  })

  const { uuid } = useForm()
  const editDepth = useEditDepth()
  const [format, setFormat] = useState<ColorFormat>('hex')
  const [copied, setCopied] = useState(false)

  const renderRTL = isFieldRTL({
    fieldLocalized: localized,
    fieldRTL: rtl,
    locale,
    localizationConfig: localizationConfig || undefined,
  })

  const inputID = generateFieldID(path, editDepth, uuid)

  const errorID = showError
    ? (generateFieldID(path, editDepth, uuid, 'field-error') ??
      `field-error-${path.replaceAll('.', '__')}`)
    : undefined

  const placeholder = placeholderFromProps ? getTranslation(placeholderFromProps, i18n) : undefined

  const readOnly = readOnlyFromProps ?? disabled

  const formatLabel = COLOR_FORMATS.find((item) => item.value === format)?.label

  const handleOnChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement> = (event) => {
    const parsed = parseColor(event.target.value, color.h)

    if (parsed) {
      update(parsed)
      setValue(parsed)
    }
  }

  const cycleFormat = () => {
    const index = COLOR_FORMATS.findIndex((item) => item.value === format)

    const newIndex = (index + 1) % COLOR_FORMATS.length

    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    setFormat((COLOR_FORMATS[newIndex] as (typeof COLOR_FORMATS)[number]).value)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(formatColor(color, format))
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 1500)
  }

  return (
    <>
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
        <InputGroup
          className={
            'has-[[data-slot=input-group-control]:focus-visible]:border-red-500 has-[[data-slot=input-group-control]:focus-visible]:ring-0'
          }>
          <InputGroupAddon>
            <Popup
              button={
                <Button aria-label="Open color picker" className={'p-0'} buttonStyle={'ghost'}>
                  <ColorPickerSwatch className="size-6 rounded-md" />
                </Button>
              }
              buttonType="custom"
              horizontalAlign="center"
              popupType="dialog"
              render={() => (
                <div className={'w-64'}>
                  <PopupList.ButtonGroup className={'gap-3'}>
                    <ColorPickerArea className="h-32 rounded-lg" />
                    <ColorPickerHue />
                    <ColorPickerAlpha />
                  </PopupList.ButtonGroup>
                </div>
              )}
            />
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
            onChange={handleOnChange}
            placeholder={placeholder}
            ref={inputRef}
            spellCheck={false}
            type="text"
            value={value ?? formatColor(color, format)}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="xs" title="Change color format" onClick={cycleFormat}>
              {formatLabel}
            </InputGroupButton>
            <InputGroupButton size="icon-xs" onClick={copy}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span className="sr-only">Copy color value</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
        {AfterInput}
        <RenderCustomComponent
          CustomComponent={Description}
          Fallback={<FieldDescription description={description} path={path} />}
        />
      </div>
    </>
  )
}

export const ColorField: React.FC<TextFieldClientProps> = (props) => {
  const {
    field,
    field: { admin: { className } = {} },
    path: pathFromProps,
    readOnly: readOnlyFromProps,
  } = props
  const { disabled, showError, value } = useField<string>({
    potentiallyStalePath: pathFromProps,
  })
  const [color, setColor] = useState<string | null | undefined>(value)

  const styles = useMemo(() => mergeFieldStyles(field), [field])

  const readOnly = readOnlyFromProps ?? disabled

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
      <ColorPicker value={color ?? undefined} onValueChange={setColor} className={'w-auto'}>
        <InnerColorField {...props} />
      </ColorPicker>
    </div>
  )
}

// </div><div className={cn('field-type', className)} style={inputStyle}></div>
