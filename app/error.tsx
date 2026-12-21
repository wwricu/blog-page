"use client"

export default function Error() {
    return (
        <div className='flex-1 flex flex-col w-full max-w-[50rem] my-2 px-3 sm:my-3 sm:px-4 md:my-8'>
            <div className='flex-1 flex flex-col items-center justify-center rounded-xl bg-base-100 ring-1 ring-base-300/70 px-6 py-20 text-center'>
                <p className='font-mono text-[11px] uppercase tracking-[0.2em] text-primary'>Error</p>
                <p className='mt-3 font-serif text-4xl font-medium tracking-tight text-base-content'>Under maintenance</p>
                <p className='mt-2 text-sm text-base-content/55'>The site is temporarily unavailable. Please check back soon.</p>
            </div>
        </div>
    )
}
