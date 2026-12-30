import DOMPurify from 'isomorphic-dompurify'

DOMPurify.addHook('uponSanitizeAttribute', (node, data) => {
    const attr = data.attrName.toLowerCase()
    if ((attr === 'src' || attr === 'href') && /^data:/i.test(data.attrValue.replace(/[\u0000-\u0020]+/g, ''))) {
        data.keepAttr = false
    }
})

DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A' && node.getAttribute('target') === '_blank') {
        node.setAttribute('rel', 'noopener noreferrer')
    }
})

export const sanitizeHtml = (html: string) => DOMPurify.sanitize(html, {ADD_ATTR: ['target']})
