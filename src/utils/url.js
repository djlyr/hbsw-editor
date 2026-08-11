const SAFE_PROTOCOLS = ['http:', 'https:']
const SAFE_DATA_PREFIX = 'data:image/'

// 元数据（metadata）来自外部输入，链接与图片地址在使用前必须校验协议，
// 避免 javascript: / vbscript: / data:text/html 等可执行协议
function isSafeUrl(url) {
    if (typeof url !== 'string') return false

    const value = url.trim()
    if (!value) return false
    if (value.toLowerCase().startsWith(SAFE_DATA_PREFIX)) return true

    // 相对地址与协议相对地址沿用当前页面协议
    if (value.startsWith('/') || value.startsWith('./') || value.startsWith('../')) return true

    try {
        const {protocol} = new URL(value, window.location.href)
        return SAFE_PROTOCOLS.includes(protocol)
    } catch (e) {
        return false
    }
}

// 生成 CSS url() 值，转义引号、括号与换行，避免通过样式串注入额外声明
function cssUrl(url) {
    if (!isSafeUrl(url)) return 'none'
    const escaped = url.trim().replace(/["'()\\\s]/g, encodeURIComponent)
    return `url("${escaped}")`
}

export {isSafeUrl, cssUrl}
