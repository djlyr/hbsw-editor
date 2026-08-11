import {ParseImgsFromPages} from '@/utils/images'

describe('utils/images', () => {
    it('returns an empty list for non-array input', () => {
        expect(ParseImgsFromPages(null)).toEqual([])
        expect(ParseImgsFromPages(undefined)).toEqual([])
        expect(ParseImgsFromPages({})).toEqual([])
    })

    it('collects page background images', () => {
        const pages = [{style: {backgroundImage: 'bg.png'}}, {style: {}}]
        expect(ParseImgsFromPages(pages)).toEqual(['bg.png'])
    })

    it('collects images of w-image elements only', () => {
        const pages = [{
            style: {},
            elements: [
                {type: 'w-image', img: 'a.png'},
                {type: 'w-text'},
                {type: 'w-image', img: 'b.png'}
            ]
        }]
        expect(ParseImgsFromPages(pages)).toEqual(['a.png', 'b.png'])
    })

    it('keeps the page background before its element images', () => {
        const pages = [{style: {backgroundImage: 'bg.png'}, elements: [{type: 'w-image', img: 'a.png'}]}]
        expect(ParseImgsFromPages(pages)).toEqual(['bg.png', 'a.png'])
    })

    it('tolerates pages without elements or style', () => {
        expect(ParseImgsFromPages([{}])).toEqual([])
    })
})
