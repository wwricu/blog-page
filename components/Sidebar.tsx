'use client'

/* eslint-disable react-hooks/set-state-in-effect */

import React, {useEffect, useState} from "react"
import {Info, Moon, Search, Sun, SunMoon} from "lucide-react"
import Link from "next/link"
import {usePathname, useRouter} from "next/navigation"
import {DarkTheme, LightTheme, SearchUrl} from "@/common/common"
import {SiteVO} from "@/common/model"
import AboutDialog from "@/components/AboutDialog"

export default function Sidebar({site, children}: { site: SiteVO, children?: React.ReactNode }) {
    const pathname = usePathname() || '/'
    const router = useRouter()
    const [keyword, setKeyword] = useState('')
    const [theme, setTheme] = useState<string | null>(null)  // null follows the system theme
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        const saved = localStorage.getItem('theme')
        setTheme(saved === LightTheme || saved === DarkTheme ? saved : null)
    }, [])

    useEffect(() => {
        const syncFromUrl = () => {
            if (!window.location.pathname.startsWith(`/${SearchUrl}`)) {
                setKeyword('')
                return
            }
            setKeyword(new URLSearchParams(window.location.search).get('keyword') ?? '')
        }
        syncFromUrl()
        window.addEventListener('popstate', syncFromUrl)
        return () => window.removeEventListener('popstate', syncFromUrl)
    }, [pathname])

    const cycleTheme = () => {
        const next = theme === null ? LightTheme : theme === DarkTheme ? null : DarkTheme
        if (next) {
            document.documentElement.setAttribute('data-theme', next)
            localStorage.setItem('theme', next)
        } else {
            document.documentElement.removeAttribute('data-theme')
            localStorage.removeItem('theme')
        }
        setTheme(next)
    }

    const themeLabel = theme === null ? 'Theme: follow system' : theme === DarkTheme ? 'Theme: dark' : 'Theme: light'

    const submitSearch = () => {
        const trimmed = keyword.trim()
        if (!trimmed) return
        router.push(`/${SearchUrl}?keyword=${encodeURIComponent(trimmed)}`)
    }

    return (
        <aside className='max-lg:hidden sticky top-0 left-0 h-svh w-64 shrink-0 flex flex-col bg-base-200 border-r border-base-300'>
            <Link href='/' className='block px-5 pt-6 pb-5'>
                <div className='font-serif text-[22px] font-medium tracking-tight leading-none text-base-content'>
                    {site.title}
                </div>
                <p className='mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-base-content/50'>{site.tagline}</p>
            </Link>

            <form onSubmit={(e) => { e.preventDefault(); submitSearch() }} className='px-3'>
                <label className='flex items-center gap-2 px-3 h-9 rounded-lg bg-base-100 ring-1 ring-base-300 transition-shadow focus-within:ring-primary/50'>
                    <Search className='w-3.5 h-3.5 stroke-base-content/45 shrink-0'/>
                    <input
                        type='text'
                        maxLength={128}
                        className='grow min-w-0 bg-transparent text-sm text-base-content placeholder:text-base-content/45 outline-none'
                        placeholder='Search…'
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                </label>
            </form>

            <div className='mt-5 min-h-0 flex-1 overflow-y-auto'>
                {children}
            </div>

            <div className='mt-auto px-4 py-3.5 border-t border-base-300 flex items-center justify-between font-mono text-[11px] text-base-content/50'>
                <span>© {new Date().getFullYear()} {site.title}</span>
                <div className='flex items-center gap-0.5'>
                    <button
                        type='button'
                        onClick={cycleTheme}
                        className='inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors hover:bg-base-300/60 hover:text-base-content'
                        aria-label={themeLabel}
                        title={themeLabel}
                    >
                        {theme === null ? <SunMoon className='w-3.5 h-3.5'/> : theme === DarkTheme ? <Moon className='w-3.5 h-3.5'/> : <Sun className='w-3.5 h-3.5'/>}
                    </button>
                    <button
                        type='button'
                        onClick={() => setIsModalOpen(true)}
                        className='inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors hover:bg-base-300/60 hover:text-base-content'
                        aria-label='About'
                        title='About'
                    >
                        <Info className='w-3.5 h-3.5'/>
                    </button>
                </div>
            </div>

            <AboutDialog open={isModalOpen} onClose={() => setIsModalOpen(false)} site={site}/>
        </aside>
    )
}
