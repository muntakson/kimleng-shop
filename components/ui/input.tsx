import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-10 w-full rounded-md border border-brown/20 bg-white px-3 py-2 text-sm text-brown ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-brown/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-kimleng focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
