import {formatCtrlRectStyle, formatPageStyle} from '@/utils/style'

describe('utils/style', () => {
    describe('formatCtrlRectStyle', () => {
        it('falls back to defaults for an empty object', () => {
            expect(formatCtrlRectStyle({})).toEqual({
                width: 'autopx',
                height: 'autopx',
                top: '0px',
                left: '0px',
                transform: 'rotateZ(0deg)'
            })
        })

        it('formats provided values as pixels and a rotation', () => {
            expect(formatCtrlRectStyle({width: 100, height: 50, top: 10, left: 20, angel: 45})).toEqual({
                width: '100px',
                height: '50px',
                top: '10px',
                left: '20px',
                transform: 'rotateZ(45deg)'
            })
        })

        it('keeps explicit zero values instead of defaults', () => {
            const style = formatCtrlRectStyle({width: 0, height: 0, top: 0, left: 0, angel: 0})
            expect(style.width).toBe('0px')
            expect(style.height).toBe('0px')
        })
    })

    describe('formatPageStyle', () => {
        it('uses defaults and no background image when none is given', () => {
            expect(formatPageStyle({})).toEqual({
                backgroundColor: 'unset',
                backgroundImage: 'none',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center center'
            })
        })

        it('wraps a background image in url()', () => {
            expect(formatPageStyle({backgroundImage: 'a.png'}).backgroundImage).toBe('url(a.png)')
        })

        it('treats an empty background image as none', () => {
            expect(formatPageStyle({backgroundImage: ''}).backgroundImage).toBe('none')
        })

        it('passes through overrides', () => {
            expect(formatPageStyle({
                backgroundColor: '#fff',
                backgroundSize: 'cover',
                backgroundRepeat: 'repeat',
                backgroundPosition: 'top left'
            })).toEqual({
                backgroundColor: '#fff',
                backgroundImage: 'none',
                backgroundSize: 'cover',
                backgroundRepeat: 'repeat',
                backgroundPosition: 'top left'
            })
        })
    })
})
