import { ComponentProps } from 'react'
import { twMerge } from 'tailwind-merge'

export type ActionButtonProps = ComponentProps<'button'>

export const ActionButton = ({ className, children, ...props }: ActionButtonProps) => {
  return (
    <button className={twMerge('neo-action-btn neo-focus group', className)} {...props}>
      <div className="relative z-10 transition-transform duration-200 group-hover:scale-110">
        {children}
      </div>
    </button>
  )
}
