import {PostDetailVO} from "@/common/model"
import {PostCategory, PostCreateTime, PostTagList} from "@/components/PostMeta"
import { notFound } from "next/navigation"
import ImageLightbox from "@/components/ImageLightbox"
import PostCover from "@/components/PostCover"

export default async function PostDetailView({ postDetailVO }: { postDetailVO: PostDetailVO | null }) {
    if (!postDetailVO) {
        notFound()
    }
    const coverUrl = postDetailVO.cover?.url
    const coverName = postDetailVO.cover?.name
    const cover = coverUrl ? { url: coverUrl, name: coverName ?? postDetailVO.title } : null

    return (
        <div className='flex flex-1 flex-col w-full px-2 sm:px-4 lg:px-6 mt-3 pb-4 md:mt-4 xl:px-0 xl:w-4xl'>
            <article className='flex-1 w-full overflow-hidden rounded-xl bg-base-100 ring-1 ring-base-300/70'>
                {cover ? <PostCover url={cover.url} name={cover.name}/> : null}
                <div className='px-4 pt-6 pb-8 sm:px-8 sm:pt-9 sm:pb-12'>
                    <header className='pb-5 border-b border-base-300/70'>
                        <h1 className='text-base-content text-[26px] sm:text-[34px] font-bold tracking-tight leading-[1.25] sm:leading-[1.2]'>
                            {postDetailVO.title}
                        </h1>
                        <div className='mt-4 flex items-center flex-wrap gap-x-3 gap-y-1.5'>
                            <PostCreateTime createTime={postDetailVO.create_time}/>
                            <PostCategory category={postDetailVO.category}/>
                            <PostTagList tagList={postDetailVO.tag_list}/>
                        </div>
                    </header>
                    <div className='pt-6'>
                        <ImageLightbox html={postDetailVO.content}/>
                    </div>
                </div>
            </article>
        </div>
    )
}
