import elementMixin from '@/mixins/element'

describe('mixins/element', () => {
    it('declares the expected props', () => {
        expect(elementMixin.props.isEditMode).toBe(Boolean)
        expect(elementMixin.props.xRatio).toBe(Number)
        expect(elementMixin.props.yRatio).toBe(Number)
        expect(elementMixin.props.styleObj.type).toBe(Object)
        expect(elementMixin.props.styleObj.default()).toEqual({})
    })

    it('scales and rounds x attributes', () => {
        const vm = {xRatio: 2}
        expect(elementMixin.methods.calcXAttr.call(vm, 10)).toBe(20)
        expect(elementMixin.methods.calcXAttr.call({xRatio: 0.5}, 5)).toBe(3)
    })

    it('scales and rounds y attributes', () => {
        expect(elementMixin.methods.calcYAttr.call({yRatio: 1.5}, 3)).toBe(5)
        expect(elementMixin.methods.calcYAttr.call({yRatio: 0}, 100)).toBe(0)
    })
})
