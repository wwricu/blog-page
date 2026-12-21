import {PostPreviewPageVO} from "@/common/model"
import PostCard from "@/components/PostCard"
import PostLead from "@/components/PostLead"
import React from "react"
import Pagination from "@/components/Pagination"
import dynamic from 'next/dynamic'

const MobilePagination = dynamic(() => import('@/components/MobilePagination'))

type MobilePaginationParams = {
    category?: string
    tag?: string
    pageIndex: number
}

type PostListProps = {
    page: PostPreviewPageVO
    pageSize: number
    baseUrl: string
    breadcrumb?: React.ReactNode
    mobile?: MobilePaginationParams
}

export default function PostList({ page, pageSize, baseUrl, breadcrumb, mobile }: PostListProps) {
    const lead = !breadcrumb && page.page_index === 1 ? page.data[0] : undefined
    const posts = lead ? page.data.slice(1) : page.data

    return (
        <div className='flex flex-col items-center gap-4 w-full mt-4 pb-4 px-2 sm:px-4 lg:px-6 md:mt-10 xl:px-0'>
            {
                breadcrumb ? (
                    <div className='breadcrumbs py-0 w-full px-1 text-sm text-base-content/55 sm:px-2 xl:px-0 xl:w-4xl'>
                        {breadcrumb}
                    </div>
                ) : null
            }
            {
                lead ? <PostLead postDetailVO={lead}/> : null
            }
            <div className='w-full overflow-hidden rounded-xl bg-base-100 ring-1 ring-base-300/70 divide-y divide-base-300/60 xl:w-4xl'>
                {
                    posts.map((postDetailVO, i) =>
                        <PostCard key={postDetailVO.id} index={i} postDetailVO={postDetailVO}/>
                    )
                }
                {
                    mobile ? (
                        <MobilePagination
                            key={`${mobile.category}/${mobile.tag}/${mobile.pageIndex}`}
                            className='sm:hidden'
                            category={mobile.category}
                            tag={mobile.tag}
                            pageIndex={mobile.pageIndex}
                        />
                    ) : null
                }
            </div>
            <Pagination
                className='max-sm:hidden'
                current={page.page_index}
                total={page.count}
                pageSize={pageSize}
                baseUrl={baseUrl}
            />
        </div>
    )
}
