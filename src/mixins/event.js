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
            if (typeof type !== 'string' || typeof name !== 'string') return ret

            // 事件名来自元数据，只允许调用组件显式声明的处理函数
            const handlers = this.$options.eventHandlers || []
            if (!handlers.includes(name) || typeof this[name] !== 'function') return ret

            ret[type] = function(evt) {
                self[name](evt, value)
            }
            return ret
        }
    }
}
