'use client'
import type { BlockElement } from '#blocks/types'
import type { FormBlock as FormBlockProps } from '#payload.types'
import type { FormFieldBlock, Form as FormType } from '@payloadcms/plugin-form-builder/types'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'

import { useRouter } from 'next/navigation'
import React, { useCallback, useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'

import { RichText } from '@homestuck/cms/components/rich-text'
import { Button } from '@homestuck/ui/button'

import { getClientURL } from '#utils/getClientURL'

import { formFields } from '../fields'

// export type FormBlock = {
//   blockName?: string
//   blockType?: 'formBlock'
//   enableIntro: boolean
//   form: FormType
//   introContent?: SerializedEditorState
// }

export const FormBlock: BlockElement<FormBlockProps> = (props) => {
  const { enableIntro, form: formFromProps, introContent } = props

  const {
    id: formID,
    fields,
    confirmationType,
    redirect,
    submitButtonLabel,
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  } = formFromProps as FormType

  const confirmationMessage =
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    ((formFromProps as FormType).confirmationMessage as SerializedEditorState | undefined) ?? null

  const formMethods = useForm({
    defaultValues: fields,
  })

  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = formMethods

  const [isLoading, setIsLoading] = useState(false)
  const [hasSubmitted, setHasSubmitted] = useState<boolean>()
  const [error, setError] = useState<{ message: string; status?: string } | undefined>()
  const router = useRouter()

  const onSubmit = useCallback(
    (data: FormFieldBlock[]) => {
      let loadingTimerID: ReturnType<typeof setTimeout>
      const submitForm = async () => {
        setError(undefined)

        const dataToSend = Object.entries(data).map(([name, value]) => ({
          field: name,
          value,
        }))

        // delay loading indicator by 1s
        loadingTimerID = setTimeout(() => {
          setIsLoading(true)
        }, 1000)

        try {
          const res = await fetch(`${getClientURL()}/api/form-submissions`, {
            body: JSON.stringify({
              form: formID,
              submissionData: dataToSend,
            }),
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
          })

          clearTimeout(loadingTimerID)

          if (res.status >= 400) {
            setIsLoading(false)

            setError({
              message: res.statusText ?? 'Internal Server Error',
              status: String(res.status),
            })

            return
          }

          setIsLoading(false)
          setHasSubmitted(true)

          if (confirmationType === 'redirect' && redirect) {
            const { url } = redirect

            const redirectUrl = url

            if (redirectUrl) router.push(redirectUrl)
          }
        } catch (error) {
          // oxlint-disable-next-line no-console
          console.warn(error)
          setIsLoading(false)
          setError({
            message: 'Something went wrong.',
          })
        }
      }

      void submitForm()
    },
    [router, formID, redirect, confirmationType],
  )

  return (
    <div className="container lg:max-w-3xl">
      {enableIntro && introContent && !hasSubmitted && (
        <RichText className="mb-8 lg:mb-12" data={introContent} />
      )}
      <div className="border-border rounded-[0.8rem] border p-4 lg:p-6">
        <FormProvider {...formMethods}>
          {!isLoading && hasSubmitted && confirmationType === 'message' && confirmationMessage && (
            <RichText data={confirmationMessage} />
          )}
          {isLoading && !hasSubmitted && <p>Loading, please wait...</p>}
          {error && <div>{`${error.status ?? '500'}: ${error.message || ''}`}</div>}
          {!hasSubmitted && (
            <form id={formID} onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-4 last:mb-0">
                {fields.map((field, index) => {
                  const Field = formFields?.[field.blockType]
                  if (Field) {
                    return (
                      <div className="mb-6 last:mb-0" key={index}>
                        <Field
                          form={formFromProps}
                          {...field}
                          {...formMethods}
                          control={control}
                          errors={errors}
                          register={register}
                        />
                      </div>
                    )
                  }
                  return null
                })}
              </div>

              <Button form={formID} type="submit" variant="default">
                {submitButtonLabel}
              </Button>
            </form>
          )}
        </FormProvider>
      </div>
    </div>
  )
}
