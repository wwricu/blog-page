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
                    <div className='relative block w-full aspect-[5/2] overflow-hidden bg-base-200'>
                        <Image
                            priority
                            quality={80}
                            width={1024}
                            height={410}
                            alt={cover.name ?? postDetailVO.title}
                            src={cover.url}
                            className='object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.025]'
                        />
                    </div>
                ) : null
            }
            <div className='flex flex-col px-5 py-5 sm:px-8 sm:py-7'>
                <div className='flex items-center justify-between gap-3'>
                    <span className='flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-secondary'>
                        <span className='h-1 w-1 rounded-full bg-secondary'/>Latest
                    </span>
                    <PostCreateTime createTime={postDetailVO.create_time}/>
                </div>
                <h2 className='mt-3 text-base-content text-[22px] sm:text-[27px] font-bold tracking-tight leading-[1.3] line-clamp-2 transition-colors group-hover:text-primary'>
                    {postDetailVO.title}
                </h2>
                <p className='mt-2.5 text-base-content/70 font-normal leading-6 sm:leading-7 text-sm sm:text-base line-clamp-2'>
                    {postDetailVO.preview}
                </p>
                {
                    hasMeta ? (
                        <div className='mt-4 flex items-center gap-2'>
                            <div className='flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1'>
                                <PostCategory category={postDetailVO.category}/>
                                <PostTagList tagList={postDetailVO.tag_list}/>
                            </div>
                            <ArrowRight className='ml-auto h-4 w-4 shrink-0 stroke-base-content/25 transition-all duration-200 group-hover:translate-x-1 group-hover:stroke-primary'/>
                        </div>
                    ) : null
                }
            </div>
        </div>
    )
}
