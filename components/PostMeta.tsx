import Link from "next/link"
import {TagVO} from "@/common/model"

export const PostCreateTime = ({ createTime }: { createTime: string }) => (
    <span className='text-[13px] text-base-content/65 tabular-nums'>
        {createTime.slice(0, 10)}
    </span>
)

export const PostCategory = ({ category }: { category: TagVO | null }) => {
    if (!category) {
        return null
    }

    return (
        <Link
            href={`/categories/${encodeURIComponent(category.name)}`}
            className='relative shrink-0 rounded-md bg-secondary/10 px-1.5 py-px text-xs font-medium leading-5 tracking-wide text-secondary ring-1 ring-secondary/20
                transition-colors hover:bg-secondary hover:text-secondary-content hover:ring-secondary'
        >
            {category.name}
        </Link>
    )
}

export const PostTagList = ({ tagList }: { tagList: TagVO[] }) => {
    if (tagList.length === 0) {
        return null
    }
    return (
        <>
            {
                tagList.map((tag: TagVO) => (
                    <Link
                        key={tag.id}
                        href={`/tags/${encodeURIComponent(tag.name)}`}
                        className='relative rounded-md bg-base-200 px-1.5 py-px text-xs leading-5 text-base-content/70 transition-colors hover:bg-base-300/60 hover:text-base-content'
                    >
                        #{tag.name}
                    </Link>
                ))
            }
        </>
    )
}
