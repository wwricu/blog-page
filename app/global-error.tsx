"use client"

import '@/styles/globals.css'

export default function GlobalError() {
    return (
        <html lang="zh-CN">
            <body className='flex min-h-screen flex-col items-center justify-center bg-base-200 px-4 text-center antialiased'>
                <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-primary'>Error</p>
                <p className='mt-3 font-serif text-4xl font-medium tracking-tight text-base-content'>Under maintenance</p>
                <p className='mt-2 text-sm text-base-content/55'>The site is temporarily unavailable. Please check back soon.</p>
            </body>
        </html>
    )
}
