import Clone from '@/utils/clone'

describe('utils/clone', () => {
    it('returns primitives untouched', () => {
        expect(Clone(1)).toBe(1)
        expect(Clone('a')).toBe('a')
        expect(Clone(undefined)).toBeUndefined()
        expect(Clone(true)).toBe(true)
    })

    it('deep clones plain objects', () => {
        const source = {a: 1, b: {c: 2}}
        const copy = Clone(source)
        expect(copy).toEqual(source)
        expect(copy).not.toBe(source)
        expect(copy.b).not.toBe(source.b)
        copy.b.c = 3
        expect(source.b.c).toBe(2)
    })

    it('deep clones arrays and keeps them arrays', () => {
        const source = [1, {a: 2}, [3]]
        const copy = Clone(source)
        expect(Array.isArray(copy)).toBe(true)
        expect(copy).toEqual(source)
        expect(copy[1]).not.toBe(source[1])
        expect(copy[2]).not.toBe(source[2])
    })

    it('clones null to null', () => {
        expect(Clone(null)).toBeNull()
    })

    it('skips the vue reactivity __ob__ key', () => {
        const source = {a: 1}
        Object.defineProperty(source, '__ob__', {value: {dep: 1}, enumerable: true})
        const copy = Clone(source)
        expect(copy).toEqual({a: 1})
        expect('__ob__' in copy).toBe(false)
    })

    it('clones nested nulls without recursing into them', () => {
        const copy = Clone({a: null, b: {c: null}})
        expect(copy).toEqual({a: null, b: {c: null}})
    })
})
