import {random} from '@/utils/math'

describe('utils/math', () => {
    afterEach(() => {
        jest.spyOn(Math, 'random').mockRestore()
    })

    it('returns min when Math.random is 0', () => {
        jest.spyOn(Math, 'random').mockReturnValue(0)
        expect(random(2, 5)).toBe(2)
    })

    it('returns max + 1 when Math.random approaches 1', () => {
        jest.spyOn(Math, 'random').mockReturnValue(1)
        expect(random(2, 5)).toBe(6)
    })

    it('stays inside [min, max + 1) for arbitrary values', () => {
        for (let i = 0; i < 100; i++) {
            const value = random(-10, 10)
            expect(value).toBeGreaterThanOrEqual(-10)
            expect(value).toBeLessThan(11)
        }
    })

    it('supports an equal min and max', () => {
        jest.spyOn(Math, 'random').mockReturnValue(0.5)
        expect(random(3, 3)).toBe(3.5)
    })
})
