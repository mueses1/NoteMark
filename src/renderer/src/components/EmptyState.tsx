import { ComponentProps } from 'react'
import { LuFileText, LuSparkles } from 'react-icons/lu'
import { twMerge } from 'tailwind-merge'

export const EmptyState = ({ className, ...props }: ComponentProps<'div'>) => {
  return (
    <div
      className={twMerge(
        'flex flex-col items-center justify-center h-full p-8 text-center neo-fade-in',
        className
      )}
      {...props}
    >
      <div className="relative mb-8">
        <div className="neo-floating p-8 neo-float">
          <LuFileText className="w-16 h-16 text-indigo-400 mx-auto" />
        </div>
        <LuSparkles className="w-6 h-6 text-purple-400 absolute -top-2 -right-2 neo-pulse" />
      </div>

      <h2 className="neo-title text-xl mb-4">Comienza tu viaje creativo</h2>

      <p className="neo-subtitle max-w-md mb-8 leading-relaxed">
        Crea tu primera nota y deja que tus ideas fluyan en este espacio minimalista y elegante.
      </p>
    </div>
  )
}
