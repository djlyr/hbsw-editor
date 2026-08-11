import Debug from '@/utils/debug'

export default {
    props: {
        eventObj: {
            type: Object,
            default: () => ({})
        }
    },
    methods: {
        formatEvent(event) {
            let ret = {}
            let self = this
            if (!event || this.isEditMode) return ret
            let {type, name, value} = event
            ret[type] = function(evt) {
                if (typeof self[name] !== 'function') {
                    Debug.error(`事件处理方法[${name}]不存在`)
                    return false
                }
                try {
                    self[name](evt, value)
                } catch(e) {
                    Debug.error(e)
                }
            }
            return ret
        }
    }
}