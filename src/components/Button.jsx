import React from 'react'

const buttonVariants = {
  primary: 'bg-amber-500 hover:bg-amber-600 text-white font-semibold',
  secondary: 'bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white/50 font-semibold',
  ghost: 'bg-transparent hover:bg-white/5 text-white font-medium',
  danger: 'bg-red-600 hover:bg-red-700 text-white font-semibold',
  success: 'bg-green-600 hover:bg-green-700 text-white font-semibold',
}

const Button = React.forwardRef(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const baseStyles = 'rounded-full transition inline-flex items-center justify-center font-medium disabled:opacity-50 disabled:cursor-not-allowed'
    
    const sizeStyles = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    }

    const variantStyles = buttonVariants[variant] || buttonVariants.primary

    return (
      <button
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles} ${className || ''}`}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

export default Button
