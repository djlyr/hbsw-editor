const X_SCALED_KEYS = ['width', 'left', 'fontSize']
const Y_SCALED_KEYS = ['height', 'top']
const PX_KEYS = ['borderWidth']

const CSS_KEY_ALIAS = {
    radius: 'borderRadius',
    animationCount: 'animation-iteration-count'
}

function formatCtrlRectStyle({width = 'auto', height = 'auto', top = 0, left = 0, angel = 0}) {
    return {width: `${width}px`, height: `${height}px`, top: `${top}px`, left: `${left}px`, transform: `rotateZ(${angel}deg)`}
}

function formatPageStyle({backgroundColor = 'unset', backgroundImage, backgroundSize = 'contain', backgroundRepeat = 'no-repeat', backgroundPosition = 'center center'}) {
    backgroundImage = backgroundImage ? `url(${backgroundImage})` : 'none'
    return {backgroundColor, backgroundImage, backgroundSize, backgroundRepeat, backgroundPosition}
}

/**
 * 生成组件的行内样式格式化函数
 * defaults 决定了输出哪些样式，其中排版相关的值会按画布缩放比例换算
 * rawSize 为 true 时宽高不参与缩放
 */
function createElementStyleFormatter(defaults, {rawSize = false} = {}) {
    return function formatElementStyle(styleObj = {}, extra) {
        const style = {}
        Object.keys(defaults).forEach(key => {
            const value = styleObj[key] === undefined ? defaults[key] : styleObj[key]
            const cssKey = CSS_KEY_ALIAS[key] || key
            if (key === 'angel') {
                style.transform = `rotateZ(${value}deg)`
            } else if (key === 'animationCount') {
                style[cssKey] = `${value}`
            } else if (rawSize && (key === 'width' || key === 'height')) {
                style[cssKey] = `${value}px`
            } else if (X_SCALED_KEYS.includes(key)) {
                style[cssKey] = `${this.calcXAttr(value)}px`
            } else if (Y_SCALED_KEYS.includes(key)) {
                style[cssKey] = `${this.calcYAttr(value)}px`
            } else if (PX_KEYS.includes(key) || key === 'radius') {
                style[cssKey] = `${value}px`
            } else {
                style[cssKey] = value
            }
        })
        return Object.assign(style, extra)
    }
}

export {formatCtrlRectStyle, formatPageStyle, createElementStyleFormatter}
