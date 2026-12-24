import {PostPreviewVO} from '@/common/model'
import Link from 'next/link'
import {PostCategory, PostCreateTime, PostTagList} from "@/components/PostMeta"
import PostThumbnail from "@/components/PostThumbnail"

const markStyle = '[&_mark]:bg-primary/20 [&_mark]:text-primary [&_mark]:font-medium [&_mark]:rounded-sm [&_mark]:px-0.5'

export default function PostCard({ postDetailVO, index, className = '', snippet }: { postDetailVO: PostPreviewVO, index: number, className?: string, snippet?: string }) {
    const detailHref = `/detail/${postDetailVO.id}`

    return (
        <div className={`${className} group relative flex items-center justify-between gap-5 w-full px-4 py-4 transition-colors hover:bg-base-200/50 sm:min-h-34 sm:px-5 sm:py-5`}>
            {/* whole-card link; category/tag links sit above it via relative */}
            <Link href={detailHref} aria-label={postDetailVO.title} className='absolute inset-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60'/>
            <div className='flex flex-col flex-1 items-start min-w-0'>
                <h3 className='w-full text-base-content text-[17px] font-semibold tracking-tight leading-6 line-clamp-1 transition-colors group-hover:text-primary'>
                    {postDetailVO.title}
                </h3>
                {snippet ? (
                    <p className={`w-full mt-1.5 text-base-content/65 font-normal leading-6 text-sm line-clamp-1 max-sm:text-xs ${markStyle}`}
                       dangerouslySetInnerHTML={{__html: snippet}}/>
                ) : (
                    <p className='w-full mt-1.5 text-base-content/65 font-normal leading-6 text-sm line-clamp-1 max-sm:text-xs'>{postDetailVO.preview}</p>
                )}
                <div className='mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 w-full'>
                    <PostCreateTime createTime={postDetailVO.create_time}/>
                    <PostCategory category={postDetailVO.category}/>
                    <PostTagList tagList={postDetailVO.tag_list}/>
                </div>
            </div>
            {postDetailVO.cover ? <PostThumbnail cover={postDetailVO.cover} title={postDetailVO.title} index={index}/> : null}
        </div>
    )
}
