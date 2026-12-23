import Link from 'next/link'
import {GetAllTagsAPI} from '@/common/api'
import {CategoriesURL, TagsUrl} from '@/common/common'
import {TagTypeEnum, TagVO} from '@/common/model'
import SidebarLink from '@/components/SidebarLink'

const Group = ({ title, tags, base }: { title: string, tags: TagVO[], base: string }) => (
    <div className='pt-5 first:pt-0'>
        <Link
            href={`/${base}`}
            className='flex items-center px-5 pb-2 text-[11px] font-medium tracking-wider text-base-content/60 uppercase transition-colors hover:text-base-content'
        >
            {title}
            <span className='ml-auto pr-1 font-normal tracking-normal tabular-nums text-base-content/35'>{tags.length}</span>
        </Link>
        <nav className='flex flex-col gap-0.5 px-2'>
            {tags.map(tag => (
                <SidebarLink
                    key={tag.id}
                    href={`/${base}/${encodeURIComponent(tag.name)}`}
                    className='group flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-base-content/75 transition-colors hover:bg-base-300/40 hover:text-base-content'
                >
                    <span className='h-1.5 w-1.5 shrink-0 rounded-full bg-base-content/25 transition-colors group-hover:bg-primary group-aria-[current=page]:bg-primary'/>
                    <span className='truncate'>{tag.name}</span>
                    <span className='ml-auto shrink-0 text-xs tabular-nums text-base-content/40 transition-colors group-hover:text-base-content/60'>
                        {tag.count}
                    </span>
                </SidebarLink>
            ))}
        </nav>
    </div>
)

export default async function SidebarBrowse() {
    let categories: TagVO[] = []
    let tags: TagVO[] = []
    try {
        [categories, tags] = await Promise.all([
            GetAllTagsAPI(TagTypeEnum.POST_CAT),
            GetAllTagsAPI(TagTypeEnum.POST_TAG),
        ])
    } catch {
        return null
    }
    if (!categories.length && !tags.length) return null

    return (
        <div className='pb-5'>
            {categories.length ? <Group title='Categories' tags={categories} base={CategoriesURL}/> : null}
            {tags.length ? <Group title='Tags' tags={tags} base={TagsUrl}/> : null}
        </div>
    )
}
