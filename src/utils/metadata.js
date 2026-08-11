import {DEF_METADATA, IS_PROD, LOCAL_STORAGE_KEY} from './constant'

/**
 * 读取页面数据，开发环境下可优先使用编辑器写入的本地缓存
 */
export function loadMetaData({preferLocalStorage = false} = {}) {
    if (preferLocalStorage && !IS_PROD) {
        try {
            const cached = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY))
            if (cached) return cached
        } catch (e) {
            // 缓存不可用时回退到默认数据
        }
    }
    return window.yee_metadata || DEF_METADATA
}
