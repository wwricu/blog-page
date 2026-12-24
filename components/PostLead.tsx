import {PostPreviewVO} from '@/common/model'
import Image from 'next/image'
import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {PostCategory, PostCreateTime, PostTagList} from "@/components/PostMeta"

export default function PostLead({ postDetailVO }: { postDetailVO: PostPreviewVO }) {
    const cover = postDetailVO.cover
    const detailHref = `/detail/${postDetailVO.id}`
    const hasMeta = postDetailVO.category !== null || postDetailVO.tag_list.length > 0

    return (
        <div className={
            `group relative flex flex-col w-full overflow-hidden rounded-xl
            bg-base-100 ring-1 ring-base-300/70 transition-shadow duration-200
            hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.25)] hover:ring-base-content/20
            xl:w-4xl`
        }>
            {/* whole-card link; category/tag links sit above it via relative */}
            <Link href={detailHref} aria-label={postDetailVO.title} className='absolute inset-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60'/>
            {
                cover?.url ? (
                    <div className='relative w-full aspect-[5/2] overflow-hidden bg-base-200'>
                        <Image
                            priority
                            fill
                            quality={80}
                            sizes='(min-width: 1280px) 896px, 100vw'
                            alt={cover.name ?? postDetailVO.title}
                            src={cover.url}
                            className='object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]'
                        />
                    </div>
                ) : null
            }
            <div className='flex items-center gap-6 px-5 py-5 sm:px-8 sm:py-7'>
                <div className='flex min-w-0 flex-1 flex-col gap-3'>
                    <div className='flex items-baseline justify-between gap-3'>
                        <span className='relative pl-3 text-[11px] font-medium uppercase tracking-[0.14em] text-secondary'>
                            <span className='absolute left-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-secondary'/>Latest
                        </span>
                        <PostCreateTime createTime={postDetailVO.create_time}/>
                    </div>
                    <div>
                        <h2 className='text-base-content text-xl sm:text-2xl font-bold tracking-tight leading-[1.35] line-clamp-2 transition-colors group-hover:text-primary'>
                            {postDetailVO.title}
                        </h2>
                        <p className='mt-2 text-base-content/70 font-normal leading-6 text-sm line-clamp-2'>
                            {postDetailVO.preview}
                        </p>
                    </div>
                    {
                        hasMeta ? (
                            <div className='flex flex-wrap items-center gap-x-2 gap-y-1'>
                                <PostCategory category={postDetailVO.category}/>
                                <PostTagList tagList={postDetailVO.tag_list}/>
                            </div>
                        ) : null
                    }
                </div>
                <span className='hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-base-300 text-base-content/40 transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-content group-hover:ring-primary'>
                    <ArrowRight className='h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5'/>
                </span>
            </div>
        </div>
    )
}
