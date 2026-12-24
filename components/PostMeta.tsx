import Link from "next/link"
import {TagVO} from "@/common/model"

export const PostCreateTime = ({ createTime, onImage }: { createTime: string, onImage?: boolean }) => (
    <span className={`text-[13px] tabular-nums ${onImage ? 'rounded-full bg-black/45 px-2.5 py-1 text-white ring-1 ring-white/15 backdrop-blur-sm' : 'text-base-content/65'}`}>
        {createTime.slice(0, 10)}
    </span>
)

export const PostCategory = ({ category, onImage }: { category: TagVO | null, onImage?: boolean }) => {
    if (!category) {
        return null
    }

    return (
        <Link
            href={`/categories/${encodeURIComponent(category.name)}`}
            className={`relative shrink-0 rounded-md px-1.5 py-px text-xs font-medium leading-5 tracking-wide transition-colors ${
                onImage
                    ? 'bg-white text-neutral-900 hover:bg-white/90 active:bg-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80'
                    : 'bg-secondary/10 text-secondary ring-1 ring-secondary/20 hover:bg-secondary hover:text-secondary-content hover:ring-secondary active:bg-secondary/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50'
            }`}
        >
            {category.name}
        </Link>
    )
}

export const PostTagList = ({ tagList, onImage }: { tagList: TagVO[], onImage?: boolean }) => {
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
                        className={`relative rounded-md px-1.5 py-px text-xs leading-5 transition-colors ${
                            onImage
                                ? 'bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm hover:bg-white/25 active:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80'
                                : 'bg-base-200 text-base-content/70 hover:bg-base-300 hover:text-base-content active:bg-base-300/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary/50'
                        }`}
                    >
                        #{tag.name}
                    </Link>
                ))
            }
        </>
    )
}
