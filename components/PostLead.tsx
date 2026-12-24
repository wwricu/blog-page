import {PostPreviewVO} from '@/common/model'
import Image from 'next/image'
import Link from 'next/link'
import {ArrowRight} from 'lucide-react'
import {PostCategory, PostCreateTime, PostTagList} from "@/components/PostMeta"

export default function PostLead({ postDetailVO }: { postDetailVO: PostPreviewVO }) {
    const cover = postDetailVO.cover
    const detailHref = `/detail/${postDetailVO.id}`

    return (
        <div className={
            `group relative flex flex-col lg:flex-row-reverse w-full overflow-hidden rounded-xl
            bg-base-100 ring-1 ring-base-300/70 transition-shadow duration-200
            hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.25)] hover:ring-base-content/20
            xl:w-4xl`
        }>
            {/* whole-card link; category/tag links sit above it via relative */}
            <Link href={detailHref} aria-label={postDetailVO.title} className='absolute inset-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60'/>
            {
                cover?.url ? (
                    <div className='relative w-full aspect-[5/2] lg:aspect-auto lg:min-h-72 lg:w-7/12 shrink-0 self-stretch overflow-hidden bg-base-200'>
                        <Image
                            priority
                            fill
                            quality={80}
                            sizes='(min-width: 1280px) 522px, (min-width: 1024px) 58vw, 100vw'
                            alt={cover.name ?? postDetailVO.title}
                            src={cover.url}
                            className='object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]'
                        />
                    </div>
                ) : null
            }
            <div className='flex flex-1 flex-col justify-center gap-3 px-5 py-5 sm:px-7 sm:py-7'>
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
                    <p className='mt-2 text-base-content/70 font-normal leading-6 text-sm line-clamp-2 lg:line-clamp-3'>
                        {postDetailVO.preview}
                    </p>
                </div>
                <div className='flex min-h-5.5 items-center gap-2'>
                    <div className='flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1'>
                        <PostCategory category={postDetailVO.category}/>
                        <PostTagList tagList={postDetailVO.tag_list}/>
                    </div>
                    <ArrowRight className='ml-auto h-4 w-4 shrink-0 stroke-base-content/25 transition-all duration-200 group-hover:translate-x-1 group-hover:stroke-primary'/>
                </div>
            </div>
        </div>
    )
}
