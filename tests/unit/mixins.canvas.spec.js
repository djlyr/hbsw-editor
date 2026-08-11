import canvasMixin from '@/mixins/canvas'

const {init} = canvasMixin.methods

function createVm({width = 200, height = 100} = {}) {
    const ctx = {scale: jest.fn()}
    const can = {
        getBoundingClientRect: () => ({width, height}),
        getContext: jest.fn(() => ctx)
    }
    return {vm: {$refs: {wrap: can}}, can, ctx}
}

describe('mixins/canvas', () => {
    const dpr = window.devicePixelRatio

    afterEach(() => {
        window.devicePixelRatio = dpr
    })

    it('sizes the canvas by the device pixel ratio and scales the context', () => {
        window.devicePixelRatio = 2
        const {vm, can, ctx} = createVm({width: 200, height: 100})
        init.call(vm)
        expect(vm.width).toBe(200)
        expect(vm.height).toBe(100)
        expect(can.width).toBe(400)
        expect(can.height).toBe(200)
        expect(can.getContext).toHaveBeenCalledWith('2d')
        expect(ctx.scale).toHaveBeenCalledWith(2, 2)
        expect(vm.ctx).toBe(ctx)
    })

    it('falls back to a ratio of 1 when devicePixelRatio is unset', () => {
        window.devicePixelRatio = 0
        const {vm, can, ctx} = createVm({width: 50, height: 25})
        init.call(vm)
        expect(can.width).toBe(50)
        expect(can.height).toBe(25)
        expect(ctx.scale).toHaveBeenCalledWith(1, 1)
    })
})
