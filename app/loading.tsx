export default function Loading() {
    return (
        <div className='mt-4 flex w-full animate-pulse flex-col items-center gap-4 pb-4 px-2 sm:px-4 lg:px-6 md:mt-10 xl:px-0'>
            <div className='h-64 w-full rounded-xl bg-base-100 ring-1 ring-base-300/70 md:h-80 xl:w-4xl'/>
            <div className='w-full overflow-hidden rounded-xl bg-base-100 ring-1 ring-base-300/70 divide-y divide-base-300/50 xl:w-4xl'>
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className='flex items-center justify-between gap-6 px-5 py-5'>
                        <div className='flex flex-1 flex-col gap-2.5'>
                            <div className='h-4 w-2/5 rounded bg-base-300/70'/>
                            <div className='h-3 w-3/5 rounded bg-base-300/50'/>
                            <div className='h-2.5 w-24 rounded bg-base-300/40'/>
                        </div>
                        <div className='h-24 w-48 shrink-0 rounded-lg bg-base-300/50 max-md:hidden'/>
                    </div>
                ))}
            </div>
        </div>
    )
}
