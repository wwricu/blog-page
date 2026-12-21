'use client'

import Image from 'next/image'
import { useLightbox } from '@/components/Lightbox'

export default function PostCover({ url, name }: { url: string, name: string }) {
    const { show, dialog } = useLightbox()

    return (
        <>
            <button
                type='button'
                onClick={() => show(url, name)}
                aria-label={`View full cover: ${name}`}
                className='group relative block w-full cursor-zoom-in overflow-hidden p-0 text-left'
            >
                <Image
                    priority
                    quality={80}
                    width={1024}
                    height={400}
                    alt={name}
                    src={url}
                    className='w-full h-56 sm:h-80 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]'
                />
            </button>
            {dialog}
        </>
    )
}
