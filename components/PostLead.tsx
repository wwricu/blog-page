import {PostPreviewVO} from '@/common/model'
import Image from 'next/image'
import Link from 'next/link'
import {PostCategory, PostCreateTime, PostTagList} from "@/components/PostMeta"

export default function PostLead({ postDetailVO }: { postDetailVO: PostPreviewVO }) {
    const cover = postDetailVO.cover
    const detailHref = `/detail/${postDetailVO.id}`
    const hasMeta = postDetailVO.category !== null || postDetailVO.tag_list.length > 0

    return (
        <div className={
            `group relative flex min-h-76 sm:min-h-88 lg:min-h-100 xl:min-h-112 w-full overflow-hidden rounded-xl
            ${cover?.url ? 'bg-base-200' : 'bg-neutral'} ring-1 ring-black/10 transition-shadow duration-200
            hover:shadow-[0_18px_44px_-26px_rgba(0,0,0,0.4)] xl:w-4xl`
        }>
            {
                cover?.url ? (
                    <Image
                        preload
                        fill
                        quality={80}
                        sizes='(min-width: 1280px) 896px, 100vw'
                        alt={cover.name ?? postDetailVO.title}
                        src={cover.url}
                        className='object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                    />
                ) : null
            }
            {/* whole-card link sits above the cover (z-10) and below the category/tag links (z-20) */}
            <Link href={detailHref} aria-label={postDetailVO.title} className='absolute inset-0 z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80'/>
            <div className='relative flex flex-1 flex-col justify-between text-white pointer-events-none'>
                <div className='relative z-10 flex items-center justify-between gap-3 p-5 sm:px-8 sm:pt-8'>
                    <span className='inline-flex items-center gap-2 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-900 ring-1 ring-black/10'>
                        <span className='h-1.5 w-1.5 rounded-full bg-secondary'/>Latest
                    </span>
                    <PostCreateTime createTime={postDetailVO.create_time} onImage/>
                </div>
                {/* text block carries its own scrim so it stays readable on light covers */}
                <div className='relative bg-gradient-to-b from-black/60 to-black/85 px-5 pb-5 pt-6 sm:px-8 sm:pb-8
                    before:absolute before:inset-x-0 before:bottom-full before:h-24 before:bg-gradient-to-t before:from-black/60 before:to-transparent sm:before:h-32'>
                    <h2 className='text-[22px] sm:text-[28px] font-bold tracking-tight leading-[1.3] line-clamp-2'>
                        {postDetailVO.title}
                    </h2>
                    <p className='mt-2.5 max-w-2xl text-sm leading-6 text-white/85 line-clamp-2'>
                        {postDetailVO.preview}
                    </p>
                    {
                        hasMeta ? (
                            <div className='relative z-20 mt-4 flex flex-wrap items-center gap-2 pointer-events-auto'>
                                <PostCategory category={postDetailVO.category} onImage/>
                                <PostTagList tagList={postDetailVO.tag_list} onImage/>
                            </div>
                        ) : null
                    }
                </div>
            </div>
        </div>
    )
}
