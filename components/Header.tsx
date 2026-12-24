'use client'

import {useRef, useState} from 'react'
import {House, Info, List, Search, Tags} from 'lucide-react'
import {usePathname, useRouter} from "next/navigation"
import Link from "next/link"
import {SearchUrl} from "@/common/common"
import {SiteVO} from "@/common/model"
import AboutDialog from "@/components/AboutDialog"

const headers = [
    { url: '/', label: 'Home', Icon: House },
    { url: '/categories', label: 'Categories', Icon: List },
    { url: '/tags', label: 'Tags', Icon: Tags, iconClassName: 'relative top-[0.75px] transform scale-x-[-1]'},
]

const itemClass = 'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm transition-colors max-sm:px-2'

export default function Header({site}: { site: SiteVO }) {
    const pathname = usePathname()
    const router = useRouter()
    const searchRef = useRef<HTMLDialogElement>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [term, setTerm] = useState('')
    const currentRoute = pathname || '/'
    const isActive = (path?: string) => isModalOpen ? path == null
        : path != null && (path === '/' ? currentRoute === '/' : currentRoute === path || currentRoute.startsWith(`${path}/`))

    const getItemStyle = (path?: string) =>
        `${itemClass} ${isActive(path) ? 'bg-primary/10 font-medium text-primary' : 'text-base-content/70 hover:bg-base-300/50 hover:text-base-content'}`

    const getIconStyle = (path?: string) =>
        `w-4 h-4 shrink-0 ${isActive(path) ? 'stroke-primary' : 'stroke-current'}`

    return (
        <>
            <header className='sticky z-50 top-0 flex justify-between items-center gap-2 h-12 px-3 bg-base-200/85 backdrop-blur border-b border-base-300'>
                <Link href='/' className='shrink-0 text-[20px] font-bold leading-none tracking-tight text-base-content transition-colors hover:text-primary'>
                    {site.title}
                </Link>
                <nav className='flex items-center gap-0.5'>
                    {
                        headers.map(({url, label, Icon, iconClassName}) =>
                            <Link key={url} href={url} aria-label={label} className={getItemStyle(url)}>
                                <Icon className={`${getIconStyle(url)} ${iconClassName ?? ''}`}/>
                                <span className='max-sm:hidden'>{label}</span>
                            </Link>
                        )
                    }
                    <button
                        className={getItemStyle(`/${SearchUrl}`)}
                        onClick={() => { setTerm(new URLSearchParams(window.location.search).get('keyword') ?? ''); searchRef.current?.showModal() }}
                        aria-label='Search'
                    >
                        <Search className={getIconStyle(`/${SearchUrl}`)}/>
                        <span className='max-sm:hidden'>Search</span>
                    </button>
                    <button
                        className={getItemStyle()}
                        onClick={() => setIsModalOpen(true)}
                        aria-label='About'
                    >
                        <Info className={getIconStyle()}/>
                        <span className='max-sm:hidden'>About</span>
                    </button>
                </nav>
            </header>
            <dialog ref={searchRef} className='modal'>
                <div className='modal-box bg-base-100 ring-1 ring-base-300 w-full max-w-sm rounded-2xl p-4 shadow-2xl'>
                    <form
                        className='flex items-center gap-2'
                        onSubmit={(e) => {
                            e.preventDefault()
                            const keyword = term.trim()
                            if (!keyword) return
                            searchRef.current?.close()
                            router.push(`/${SearchUrl}?keyword=${encodeURIComponent(keyword)}`)
                        }}
                    >
                        <label className='flex grow items-center gap-2 px-3 h-10 rounded-lg bg-base-200 ring-1 ring-base-300/70 transition-shadow focus-within:ring-primary/50'>
                            <Search className='w-4 h-4 stroke-base-content/50 shrink-0'/>
                            <input
                                type='text'
                                name='keyword'
                                maxLength={128}
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                                placeholder='Search…'
                                className='grow min-w-0 bg-transparent text-sm text-base-content placeholder:text-base-content/45 outline-none'
                            />
                        </label>
                        <button type='submit' className='btn btn-primary btn-sm h-10 shrink-0 rounded-lg px-4'>Search</button>
                    </form>
                </div>
                <form method='dialog' className='modal-backdrop'>
                    <button>close</button>
                </form>
            </dialog>
            <AboutDialog open={isModalOpen} onClose={() => setIsModalOpen(false)} site={site}/>
        </>
    )
}
