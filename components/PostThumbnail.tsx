import Image from 'next/image'
import {PostResourceVO} from '@/common/model'

export default function PostThumbnail({ cover, title, index }: { cover: PostResourceVO, title: string, index: number }) {
    if (!cover.url) return null
    return (
        <div className='relative w-48 h-21.5 shrink-0 max-md:hidden overflow-hidden rounded-lg ring-1 ring-base-300/60'>
            <Image
                priority={ index < 3 }
                loading={ index < 3 ? 'eager' : 'lazy' }
                fetchPriority={ index < 3 ? 'high' : 'auto' }
                quality={75}
                width={192}
                height={86}
                alt={cover.name ?? title}
                src={cover.url}
                className='object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]'
            />
        </div>
    )
}
