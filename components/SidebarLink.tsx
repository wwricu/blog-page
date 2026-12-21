'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import React from 'react'

const decode = (path: string) => {
    try {
        return decodeURIComponent(path)
    } catch {
        return path
    }
}

const activeClass = 'bg-base-100 font-medium text-base-content ring-1 ring-base-300/70 shadow-sm'

export default function SidebarLink({href, className, children}: { href: string, className: string, children: React.ReactNode }) {
    const active = decode(usePathname()) === decode(href)
    return (
        <Link href={href} aria-current={active ? 'page' : undefined} className={`${className} ${active ? activeClass : ''}`}>
            {children}
        </Link>
    )
}
