import { cn, formatDateFromMs } from '@renderer/utils'
import { NoteInfo } from '@shared/models'
import { ComponentProps } from 'react'

export type NotePreviewProps = NoteInfo & {
  isActive?: boolean
} & ComponentProps<'div'>

export const NotePreview = ({
  title,
  lastEditTime,
  isActive = false,
  className,
  ...props
}: NotePreviewProps) => {
  const date = formatDateFromMs(lastEditTime)

  return (
    <div
      className={cn(
        'cursor-pointer p-4 rounded-2xl transition-all duration-300 neo-slide-in group',
        {
          'neo-card-active neo-glow': isActive,
          'neo-card': !isActive
        },
        className
      )}
      {...props}
    >
      <h3
        className={cn('font-semibold text-sm truncate mb-2 transition-colors', {
          'text-white': isActive,
          'text-gray-200 group-hover:text-white': !isActive
        })}
      >
        {title}
      </h3>
      <span
        className={cn('text-xs transition-colors', {
          'text-indigo-200': isActive,
          'text-gray-400 group-hover:text-gray-300': !isActive
        })}
      >
        {date}
      </span>
    </div>
  )
}
