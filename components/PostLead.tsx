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
            {/* whole-card link; category/tag links sit above it via pointer-events-auto */}
            <Link href={detailHref} aria-label={postDetailVO.title} className='absolute inset-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80'/>
            {
                cover?.url ? (
                    <Image
                        priority
                        fill
                        quality={80}
                        sizes='(min-width: 1280px) 896px, 100vw'
                        alt={cover.name ?? postDetailVO.title}
                        src={cover.url}
                        className='object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                    />
                ) : null
            }
            <div className='absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent'/>
            <div className='absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/45 to-transparent'/>
            <div className='relative flex flex-1 flex-col justify-between gap-6 p-5 text-white pointer-events-none sm:p-8'>
                <div className='flex items-baseline justify-between gap-3'>
                    <span className='relative pl-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90'>
                        <span className='absolute left-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-white'/>Latest
                    </span>
                    <PostCreateTime createTime={postDetailVO.create_time} onImage/>
                </div>
                <div>
                    <h2 className='text-[22px] sm:text-[28px] font-bold tracking-tight leading-[1.3] line-clamp-2'>
                        {postDetailVO.title}
                    </h2>
                    <p className='mt-2.5 max-w-2xl text-sm leading-6 text-white/80 line-clamp-2'>
                        {postDetailVO.preview}
                    </p>
                    {
                        hasMeta ? (
                            <div className='mt-4 flex flex-wrap items-center gap-2 pointer-events-auto'>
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
