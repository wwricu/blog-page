import Link from "next/link"
import {House} from "lucide-react"
import {IconClassNames} from "@/common/common"

export const dynamic = 'force-dynamic'

export default function NotFound() {
    return (
        <div className='flex-1 flex flex-col w-full max-w-[50rem] my-2 px-3 sm:my-3 sm:px-4 md:my-8'>
            <div className='flex-1 flex flex-col items-center justify-center rounded-xl bg-base-100 ring-1 ring-base-300/70 px-6 py-20 text-center'>
                <p className='text-[11px] font-medium uppercase tracking-[0.16em] text-primary'>404</p>
                <p className='mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-base-content'>Page not found</p>
                <p className='mt-2 text-sm text-base-content/55'>This page could not be found.</p>
                <Link href='/' className='mt-6 inline-flex items-center gap-1.5 rounded-lg border border-base-300 px-3.5 py-1.5 text-sm text-base-content/75 transition-colors hover:border-primary/40 hover:text-primary'>
                    <House className={IconClassNames}/>Back home
                </Link>
            </div>
        </div>
    )
}
