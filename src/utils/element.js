import Debug from './debug'

export const CONFIG_CATEGORY = 'config'
export const BASE_CATEGORY = 'base'
export const EFFECT_CATEGORY = 'effect'

export const ConfigElements = []
export const BaseElements = []
export const EffectElements = []

const categories = {
    [CONFIG_CATEGORY]: {label: '配置', elements: ConfigElements},
    [BASE_CATEGORY]: {label: '基础', elements: BaseElements},
    [EFFECT_CATEGORY]: {label: '特效', elements: EffectElements}
}

const elementIcons = {}

export function addElement(category, {type, name, icon, eData}) {
    const {label, elements} = categories[category]
    elements.push({type, name, icon, eData})
    elementIcons[type] = icon
    Debug.log(`注册${label}组件[${name}]`)
}

export function getIconByType(type) {
    return elementIcons[type]
}
