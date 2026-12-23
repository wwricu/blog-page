import {JetBrains_Mono, Newsreader, Noto_Sans} from "next/font/google"

export const TagsUrl = 'tags'
export const CategoriesURL = 'categories'
export const SearchUrl = 'search'
export const SiteUrl = process.env.SITE_URL || 'https://wwr.icu'
export const IconClassNames = 'inline stroke-2 w-3.75 h-3.75'
export const LightTheme = 'paper'
export const DarkTheme = 'night'

export const sansSerif = Noto_Sans({
    subsets: ['latin', 'latin-ext', 'greek', 'cyrillic'],
    // font-light, font-normal, font-medium, font-semibold, font-bold
    weight: ['300', '400', '500', '600', '700'],
    display: 'swap',
    variable: '--font-noto',
})

export const monospace = JetBrains_Mono({
    subsets: ['latin', 'latin-ext'],
    display: 'swap',
    variable: '--font-jetbrains',
})

export const displaySerif = Newsreader({
    subsets: ['latin', 'latin-ext'],
    weight: ['400', '500'],
    display: 'swap',
    variable: '--font-newsreader',
})
