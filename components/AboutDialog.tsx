'use client'

import {useEffect, useMemo, useRef} from 'react'
import Link from 'next/link'
import {Mail, X} from 'lucide-react'
import {SiteVO} from '@/common/model'
import {IconClassNames} from '@/common/common'
import {sanitizeHtml} from '@/common/sanitize'
import GithubIcon from '@/components/GithubIcon'

type AboutDialogProps = {
    open: boolean
    onClose: () => void
    site: SiteVO
}

export default function AboutDialog({ open, onClose, site }: AboutDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const safeContent = useMemo(() => sanitizeHtml(site.content), [site.content])

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) {
            return
        }
        if (open && !dialog.open) {
            dialog.showModal()
        } else if (!open && dialog.open) {
            dialog.close()
        }
    }, [open])

    return (
        <dialog className='modal' ref={dialogRef} onClose={onClose}>
            <div className='modal-box bg-base-100 relative w-full max-w-md rounded-2xl p-0 shadow-2xl ring-1 ring-base-300/70'>
                <button
                    type='button'
                    aria-label='Close'
                    onClick={() => dialogRef.current?.close()}
                    className='btn btn-ghost btn-sm btn-circle absolute right-3 top-3 z-10 text-base-content/40 hover:text-base-content'
                >
                    <X className='w-4 h-4'/>
                </button>
                <div
                    className='prose prose-sm max-w-none max-h-60 overflow-y-auto px-7 pt-7 empty:hidden'
                    dangerouslySetInnerHTML={{__html: safeContent}}
                />
                <div className='grid grid-cols-3 divide-x divide-base-300/70 mx-7 my-5 border-y border-base-300/70'>
                    {
                        [
                            {title: 'Posts', value: site.post_count},
                            {title: 'Categories', value: site.category_count},
                            {title: 'Tags', value: site.tag_count},
                        ].map(
                            (stat) => (
                                <div key={stat.title} className='py-4 text-center'>
                                    <div className='text-[10px] uppercase tracking-wider text-base-content/45'>{stat.title}</div>
                                    <div className='mt-1.5 text-xl leading-none font-semibold tabular-nums text-base-content'>{stat.value}</div>
                                </div>
                            )
                        )
                    }
                </div>
                <div className='grid grid-cols-2 gap-2.5 px-7 pb-7 text-xs'>
                    <Link className='btn btn-ghost btn-sm rounded-lg border border-base-300 text-base-content/75 gap-1.5 transition-colors hover:border-primary/40 hover:text-primary'
                          href='https://github.com/wwricu' target='_blank' rel='noopener noreferrer'>
                        <GithubIcon className={IconClassNames}/>GitHub
                    </Link>
                    <Link className='btn btn-ghost btn-sm rounded-lg border border-base-300 text-base-content/75 gap-1.5 transition-colors hover:border-primary/40 hover:text-primary'
                          href='mailto:me@wwr.icu'>
                        <Mail className={IconClassNames}/>Mail me
                    </Link>
                </div>
            </div>
            <form method='dialog' className='modal-backdrop'>
                <button>close</button>
            </form>
        </dialog>
    )
}
