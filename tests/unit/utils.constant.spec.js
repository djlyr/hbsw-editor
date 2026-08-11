import * as constant from '@/utils/constant'

describe('utils/constant', () => {
    it('exposes the drawing rect size and modes', () => {
        expect(constant.DRAW_RECT_WIDTH).toBe(375)
        expect(constant.DRAW_RECT_HEIGHT).toBe(667)
        expect(constant.MODE_EDIT).toBe('edit')
        expect(constant.MODE_VIEW).toBe('view')
        expect(constant.LOCAL_STORAGE_KEY).toBe('yee-metadata')
    })

    it('derives IS_PROD from NODE_ENV', () => {
        expect(constant.IS_PROD).toBe(process.env.NODE_ENV === 'production')
    })

    it('ships a default metadata with a single empty page', () => {
        const {DEF_METADATA} = constant
        expect(DEF_METADATA.bgm).toBeNull()
        expect(DEF_METADATA.script).toBeNull()
        expect(DEF_METADATA.pages).toHaveLength(1)
        expect(DEF_METADATA.pages[0]).toMatchObject({eIndex: 0, elements: []})
        expect(DEF_METADATA.pages[0].style.backgroundSize).toBe('cover')
    })
})
