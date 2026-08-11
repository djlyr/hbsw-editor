describe('utils/element', () => {
    let element

    beforeEach(() => {
        jest.isolateModules(() => {
            element = require('@/utils/element')
        })
    })

    it('starts with empty registries', () => {
        expect(element.BaseElements).toEqual([])
        expect(element.EffectElements).toEqual([])
        expect(element.ConfigElements).toEqual([])
        expect(element.getIconByType('w-text')).toBeUndefined()
    })

    it('registers base elements and their icons', () => {
        const widget = {type: 'w-text', name: '文本', icon: 'icon-text', eData: {a: 1}}
        element.addBaseElement(widget)
        expect(element.BaseElements).toEqual([widget])
        expect(element.getIconByType('w-text')).toBe('icon-text')
    })

    it('registers effect elements separately from base elements', () => {
        element.addEffectElement({type: 'w-snow', name: '雪花', icon: 'icon-snow', eData: {}})
        expect(element.EffectElements).toHaveLength(1)
        expect(element.BaseElements).toHaveLength(0)
        expect(element.getIconByType('w-snow')).toBe('icon-snow')
    })

    it('registers config elements separately', () => {
        element.addConfigElement({type: 'w-music', name: '音乐', icon: 'icon-music', eData: {}})
        expect(element.ConfigElements).toHaveLength(1)
        expect(element.getIconByType('w-music')).toBe('icon-music')
    })

    it('drops unknown keys when registering', () => {
        element.addBaseElement({type: 'w-rect', name: '矩形', icon: 'icon-rect', eData: {}, extra: 'ignored'})
        expect(element.BaseElements[0]).toEqual({type: 'w-rect', name: '矩形', icon: 'icon-rect', eData: {}})
    })

    it('lets a later registration override the icon of the same type', () => {
        element.addBaseElement({type: 'w-rect', name: '矩形', icon: 'a', eData: {}})
        element.addEffectElement({type: 'w-rect', name: '矩形', icon: 'b', eData: {}})
        expect(element.getIconByType('w-rect')).toBe('b')
    })
})
