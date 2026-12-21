import {TagTypeEnum, TagVO} from "@/common/model"
import Link from "next/link"
import {ArrowUpRight} from "lucide-react"
import {GetAllTagsAPI} from "@/common/api"
import {CategoriesURL, TagsUrl} from "@/common/common"

export default async function TagView({ tagType }: {  tagType: TagTypeEnum }) {
    const isCategory = tagType === TagTypeEnum.POST_CAT
    const title = isCategory ? 'Categories' : 'Tags'
    const tags: TagVO[] = await GetAllTagsAPI(tagType)

    return (
        <div className='w-full mt-4 mb-6 px-2 sm:px-4 lg:px-6 md:mt-10 xl:px-0 xl:w-4xl'>
            <div className='flex items-end justify-between gap-3'>
                <h1 className='font-serif text-3xl sm:text-4xl font-medium tracking-tight text-base-content'>{title}</h1>
                <span className='pb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-base-content/45 tabular-nums'>
                    {tags.length} {isCategory ? 'categories' : 'tags'}
                </span>
            </div>
            <div className='mt-4 h-px w-full bg-base-300/70'/>
            {
                tags.length ? (
                    <div className='mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
                        {
                            tags.map((tag: TagVO) => (
                                <Link
                                    key={tag.id}
                                    className='group flex flex-col gap-3 rounded-xl bg-base-100 p-5 ring-1 ring-base-300/70 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:ring-base-content/20'
                                    href={`/${isCategory ? CategoriesURL : TagsUrl}/${encodeURIComponent(tag.name)}`}
                                >
                                    <span className='flex items-start justify-between gap-3'>
                                        <span className='min-w-0 text-base-content text-[17px] font-semibold tracking-tight leading-6 break-words transition-colors group-hover:text-primary'>
                                            {tag.name}
                                        </span>
                                        <ArrowUpRight className='mt-1 w-4 h-4 shrink-0 stroke-base-content/25 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:stroke-primary'/>
                                    </span>
                                    <span className='font-mono text-xs tabular-nums text-base-content/50'>
                                        {tag.count} {tag.count === 1 ? 'post' : 'posts'}
                                    </span>
                                </Link>
                            ))
                        }
                    </div>
                ) : (
                    <p className='mt-5 py-14 text-center text-sm text-base-content/55 rounded-xl bg-base-100 ring-1 ring-base-300/70'>Nothing here yet.</p>
                )
            }
        </div>
    )
}
