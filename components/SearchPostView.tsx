import {SearchBlogPosts} from "@/common/api"
import Link from "next/link"
import {Search} from "lucide-react"
import SearchPostCard from "@/components/SearchPostCard"

export default async function SearchPostView({ keyword }: { keyword: string }) {
    const hits = await SearchBlogPosts(keyword)

    return (
        <div className='flex flex-col items-center gap-4 w-full mt-4 pb-4 px-2 sm:px-4 lg:px-6 md:mt-10 xl:px-0'>
            <div className='flex items-center justify-between gap-3 w-full px-1 sm:px-2 xl:px-0 xl:w-4xl'>
                <div className='breadcrumbs py-0 min-w-0 text-sm text-base-content/55'>
                    <ul>
                        <li><Link className='hover:text-primary' href={'/'}>Home</Link></li>
                        <li>Search</li>
                        <li><span className='block max-w-48 truncate font-medium text-base-content'>{keyword}</span></li>
                    </ul>
                </div>
                {
                    hits.length > 0 ? (
                        <span className='shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-base-content/45 tabular-nums'>
                            {hits.length} {hits.length === 1 ? 'result' : 'results'}
                        </span>
                    ) : null
                }
            </div>
            {
                hits.length > 0 ? (
                    <div className='w-full overflow-hidden rounded-xl bg-base-100 ring-1 ring-base-300/70 divide-y divide-base-300/60 xl:w-4xl'>
                        {
                            hits.map((hit, i) =>
                                <SearchPostCard key={hit.id} index={i} hit={hit}/>
                            )
                        }
                    </div>
                ) : (
                    <div className='w-full rounded-xl bg-base-100 px-6 py-16 text-center ring-1 ring-base-300/70 xl:w-4xl'>
                        <Search className='mx-auto w-5 h-5 stroke-base-content/25'/>
                        <p className='mt-3 text-sm font-medium text-base-content/80'>No matches for “{keyword}”.</p>
                        <p className='mt-1 text-xs text-base-content/55'>Try a different keyword.</p>
                    </div>
                )
            }
            {
                hits.length >= 30 ? (
                    <p className='py-1 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-base-content/45 xl:w-4xl'>
                        Showing the first 30 matches.
                    </p>
                ) : null
            }
        </div>
    )
}
