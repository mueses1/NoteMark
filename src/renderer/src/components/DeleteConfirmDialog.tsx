import { ComponentProps, useEffect } from 'react'
import { LuAlertTriangle, LuTrash2, LuX } from 'react-icons/lu'
import { twMerge } from 'tailwind-merge'

export interface DeleteConfirmDialogProps extends ComponentProps<'div'> {
    isOpen: boolean
    noteTitle: string
    onConfirm: () => void
    onCancel: () => void
}

export const DeleteConfirmDialog = ({
    isOpen,
    noteTitle,
    onConfirm,
    onCancel,
    className,
    ...props
}: DeleteConfirmDialogProps) => {
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) onCancel()
        }

        if (isOpen) {
            document.addEventListener('keydown', handleEscape)
            document.body.style.overflow = 'hidden'
        }

        return () => {
            document.removeEventListener('keydown', handleEscape)
            document.body.style.overflow = 'unset'
        }
    }, [isOpen, onCancel])

    if (!isOpen) return null

    return (
        <div
            className={twMerge(
                'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4',
                className
            )}
            {...props}
        >
            <div className="relative bg-[#101010] text-gray-200 rounded-2xl shadow-2xl w-full max-w-md p-6 transition-all duration-300 scale-100 animate-fade-in">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center">
                            <LuAlertTriangle className="w-6 h-6 text-red-500" />
                        </div>
                        <h2 className="text-lg font-semibold text-white">Eliminar nota</h2>
                    </div>

                    <button
                        onClick={onCancel}
                        className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                        <LuX className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
                    </button>
                </div>

                {/* Content */}
                <div className="mb-8">
                    <p className="text-gray-300 mb-4 leading-relaxed text-base">
                        ¿Estás seguro de que deseas eliminar la nota{' '}
                        <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                            "{noteTitle}"
                        </span>
                        ?
                    </p>

                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                        <div className="flex items-start gap-3">
                            <LuAlertTriangle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-red-300 text-sm font-medium mb-1">
                                    ⚠️ Esta acción no se puede deshacer
                                </p>
                                <p className="text-red-400/90 text-sm">
                                    La nota será eliminada permanentemente y no podrás recuperarla.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-3 rounded-xl font-medium bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-all duration-200"
                    >
                        Cancelar
                    </button>

                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 rounded-xl font-semibold bg-gradient-to-r from-red-500 to-rose-600 text-white hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                        <LuTrash2 className="w-5 h-5" />
                        Eliminar
                    </button>
                </div>
            </div>
        </div>
    )
}
