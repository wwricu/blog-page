import DOMPurify from 'isomorphic-dompurify'

const AllowedTags = [
    'a', 'abbr', 'b', 'blockquote', 'br', 'caption', 'code', 'col', 'colgroup', 'del', 'div',
    'em', 'figcaption', 'figure', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'ins',
    'kbd', 'li', 'mark', 'ol', 'p', 'pre', 'q', 's', 'small', 'span', 'strike', 'strong', 'sub',
    'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul',
]

const AllowedAttributes = [
    'abbr', 'alt', 'class', 'colspan', 'dir', 'height', 'href', 'lang', 'rel', 'reversed',
    'rowspan', 'scope', 'span', 'src', 'start', 'style', 'target', 'title', 'type', 'value', 'width',
]

const UnsafeStyle = /url\s*\(|expression\s*\(|javascript\s*:|@import|behavior\s*:/i

DOMPurify.addHook('uponSanitizeAttribute', (_node, data) => {
    const attr = data.attrName.toLowerCase()
    if ((attr === 'src' || attr === 'href') && /^data:/i.test(data.attrValue.replace(/[\u0000-\u0020]+/g, ''))) {
        data.keepAttr = false
    } else if (attr === 'style' && UnsafeStyle.test(data.attrValue)) {
        data.keepAttr = false
    }
})

export const sanitizeHtml = (html: string) => DOMPurify.sanitize(html, {
    ALLOWED_TAGS: AllowedTags,
    ALLOWED_ATTR: AllowedAttributes,
    ALLOW_DATA_ATTR: false,
})
