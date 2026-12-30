'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useLightbox } from '@/components/Lightbox'
import { sanitizeHtml } from '@/common/sanitize'

export default function ImageLightbox({ html }: { html: string }) {
    const { show, dialog } = useLightbox()
    const ref = useRef<HTMLDivElement>(null)
    const safeHtml = useMemo(() => sanitizeHtml(html), [html])

    useEffect(() => {
        ref.current?.querySelectorAll('img').forEach(img => {
            img.tabIndex = 0
            img.setAttribute('role', 'button')
            img.setAttribute('aria-label', img.alt ? `View image: ${img.alt}` : 'View image')
        })
    }, [safeHtml])

    const open = (target: EventTarget | null) => {
        if (target instanceof HTMLImageElement) {
            show(target.src, target.alt)
        }
    }

    return (
        <>
            <div
                ref={ref}
                className='prose max-w-none! leading-[1.8] [&_img]:cursor-zoom-in [&_img]:transition-shadow [&_img]:duration-200 [&_img]:hover:shadow-lg [&_img]:focus-visible:outline-2 [&_img]:focus-visible:outline-offset-2 [&_img]:focus-visible:outline-primary'
                dangerouslySetInnerHTML={{ __html: safeHtml }}
                onClick={(e) => open(e.target)}
                onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof HTMLImageElement) {
                        e.preventDefault()
                        open(e.target)
                    }
                }}
            />
            {dialog}
        </>
    )
}