'use client'

import { useRef, useState } from 'react'
import { X } from 'lucide-react'

export function useLightbox() {
    const [activeSrc, setActiveSrc] = useState<string | null>(null)
    const [activeAlt, setActiveAlt] = useState('preview')
    const dialogRef = useRef<HTMLDialogElement>(null)

    const show = (src: string, alt: string) => {
        setActiveSrc(src)
        setActiveAlt(alt)
        dialogRef.current?.showModal()
    }

    const dialog = (
        <dialog
            ref={dialogRef}
            className='modal'
            onClose={() => setActiveSrc(null)}
        >
            <div
                className='modal-box relative w-[90vw] h-[85vh] max-w-none p-0 bg-transparent shadow-none overflow-hidden flex items-center justify-center'
                onClick={() => dialogRef.current?.close()}
            >
                <button
                    type='button'
                    aria-label='Close preview'
                    className='absolute right-0 top-0 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-base-100/90 text-base-content shadow-lg transition-colors hover:bg-base-100'
                >
                    <X className='h-4 w-4'/>
                </button>
                {activeSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={activeSrc}
                        alt={activeAlt}
                        className='max-w-full max-h-full object-contain cursor-zoom-out rounded-lg'
                    />
                )}
                {activeSrc && activeAlt && (
                    <p className='pointer-events-none absolute bottom-1 left-1/2 max-w-[80vw] -translate-x-1/2 truncate rounded-full bg-base-100/90 px-3 py-1 font-mono text-[11px] text-base-content/75 shadow-lg'>
                        {activeAlt}
                    </p>
                )}
            </div>
            <form method='dialog' className='modal-backdrop'>
                <button>close</button>
            </form>
        </dialog>
    )

    return { show, dialog }
}
