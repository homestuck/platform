import * as React from 'react'

import { cn } from 'cn'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        [
          'border-input dark:bg-input/30 placeholder:text-muted-foreground flex field-sizing-content min-h-16 w-full rounded-lg border-2 bg-transparent px-2.5 py-2 text-base transition-colors outline-none md:text-sm',
          'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 aria-invalid:ring-2', //aria-invalid: styles
          'disabled:bg-input/50 dark:disabled:bg-input/80 disabled:cursor-not-allowed disabled:opacity-50', // disabled: styles
          'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-2', // focus-visible: styles
        ],
        className,
      )}
      data-slot="textarea"
      {...props}
    />
  )
}

export { Textarea }
