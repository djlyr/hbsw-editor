import {MODE_EDIT, MODE_VIEW} from '@/utils/constant'

function createStore() {
    let store
    jest.isolateModules(() => {
        store = require('@/store').default
    })
    return store
}

function pageWithElements(elements = []) {
    return {name: 'p', eIndex: 0, style: {}, elements}
}

describe('store', () => {
    let store

    beforeEach(() => {
        store = createStore()
    })

    afterEach(() => {
        delete window.yee_metadata
    })

    it('uses the default metadata and edit mode initially', () => {
        expect(store.state.mode).toBe(MODE_EDIT)
        expect(store.state.currentPageIndex).toBe(0)
        expect(store.state.currentHistoryIndex).toBe(-1)
        expect(store.getters.getMetaData.pages).toHaveLength(1)
    })

    it('prefers metadata injected on window', () => {
        window.yee_metadata = {bgm: null, script: null, pages: [pageWithElements()]}
        const injected = createStore()
        expect(injected.getters.getMetaData).toBe(window.yee_metadata)
    })

    describe('getters', () => {
        it('getVm returns a registered vm and warns for unknown uids', () => {
            const vm = {_uid: 7}
            store.commit('setVms', vm)
            expect(store.getters.getVm(7)).toBe(vm)
            expect(store.getters.getVm(8)).toBeUndefined()
        })

        it('getCurPageData returns an empty object for a missing page', () => {
            store.commit('setPageIndex', 99)
            expect(store.getters.getCurPageData).toEqual({})
        })

        it('exposes mode, element, histories and cached ctrl data', () => {
            store.commit('setMode', MODE_VIEW)
            store.commit('setElement', {type: 'w-text'})
            expect(store.getters.getMode).toBe(MODE_VIEW)
            expect(store.getters.getElement).toEqual({type: 'w-text'})
            expect(store.getters.getHistories).toEqual([])
            expect(store.getters.getCacheCtrlData).toBeNull()
            expect(store.getters.getCurHistoryIndex).toBe(-1)
            expect(store.getters.getPageData).toBe(store.state.metadata.pages)
            expect(store.getters.getCurPageIndex).toBe(0)
        })
    })

    describe('updateCacheCtrlData', () => {
        it('keeps only the geometry keys', () => {
            store.commit('updateCacheCtrlData', {styleObj: {width: 1, height: 2, left: 3, top: 4, angel: 5, color: 'red'}})
            expect(store.state.cacheCtrlData).toEqual({width: 1, height: 2, left: 3, top: 4, angel: 5})
        })

        it('defaults the angel to 0', () => {
            store.commit('updateCacheCtrlData', {styleObj: {width: 1, height: 2, left: 3, top: 4}})
            expect(store.state.cacheCtrlData.angel).toBe(0)
        })

        it('clears the cache without a styleObj', () => {
            store.commit('updateCacheCtrlData', {styleObj: {width: 1, height: 2, left: 3, top: 4}})
            store.commit('updateCacheCtrlData', {styleObj: null})
            expect(store.state.cacheCtrlData).toBeNull()
        })
    })

    describe('pages', () => {
        it('addPage clones the data and selects the new page', () => {
            const data = pageWithElements()
            store.commit('addPage', data)
            expect(store.state.metadata.pages).toHaveLength(2)
            expect(store.state.metadata.pages[1]).not.toBe(data)
            expect(store.state.currentPageIndex).toBe(1)
            expect(store.state.currentElement).toBeNull()
        })

        it('delPage removes the page and selects the previous one', () => {
            store.commit('addPage', pageWithElements())
            store.commit('addPage', pageWithElements())
            store.commit('delPage', 2)
            expect(store.state.metadata.pages).toHaveLength(2)
            expect(store.state.currentPageIndex).toBe(1)
        })

        it('delPage never selects a negative index', () => {
            store.commit('addPage', pageWithElements())
            store.commit('delPage', 0)
            expect(store.state.currentPageIndex).toBe(0)
        })

        it('setPageIndex clears the current element', () => {
            store.commit('setElement', {type: 'w-text'})
            store.commit('setPageIndex', 0)
            expect(store.state.currentElement).toBeNull()
        })
    })

    describe('widgets', () => {
        it('addWidget clones the widget, assigns a zIndex and a uid', () => {
            const data = {type: 'w-text', styleObj: {}}
            store.commit('addWidget', data)
            const [element] = store.state.metadata.pages[0].elements
            expect(element).not.toBe(data)
            expect(element.styleObj.zIndex).toBe(1)
            expect(element.uid).toBe('0_1')
            expect(store.state.metadata.pages[0].eIndex).toBe(1)
            expect(store.state.currentElement).toBe(element)
        })

        it('addWidget increments eIndex for every widget on the page', () => {
            store.commit('addWidget', {type: 'w-text', styleObj: {}})
            store.commit('addWidget', {type: 'w-rect', styleObj: {}})
            expect(store.state.metadata.pages[0].elements.map(e => e.uid)).toEqual(['0_1', '0_2'])
        })

        it('addWidget stores config widgets on the metadata root', () => {
            const bgm = {type: 'w-music', isConfig: true, configName: 'bgm'}
            store.commit('addWidget', bgm)
            expect(store.state.metadata.bgm).toBe(bgm)
            expect(store.state.currentElement).toBe(bgm)
            expect(store.state.metadata.pages[0].elements).toHaveLength(0)
        })

        it('delWidget removes the element from the current page', () => {
            store.commit('addWidget', {type: 'w-text', styleObj: {}})
            store.commit('addWidget', {type: 'w-rect', styleObj: {}})
            const [first] = store.state.metadata.pages[0].elements
            store.commit('delWidget', first)
            expect(store.state.metadata.pages[0].elements.map(e => e.type)).toEqual(['w-rect'])
            expect(store.state.currentElement).toBeNull()
        })

        it('delWidget clears a config widget', () => {
            const bgm = {type: 'w-music', isConfig: true, configName: 'bgm'}
            store.commit('addWidget', bgm)
            store.commit('delWidget', bgm)
            expect(store.state.metadata.bgm).toBeNull()
            expect(store.state.currentElement).toBeNull()
        })
    })

    describe('history', () => {
        it('pushHistory snapshots the metadata and moves the index', () => {
            store.commit('pushHistory', 'init')
            expect(store.state.histories).toHaveLength(1)
            expect(store.state.histories[0].desc).toBe('init')
            expect(store.state.histories[0].data).not.toBe(store.state.metadata)
            expect(store.state.currentHistoryIndex).toBe(0)
        })

        it('pushHistory drops the redo tail', () => {
            store.commit('pushHistory', 'first')
            store.commit('addPage', pageWithElements())
            store.commit('pushHistory', 'second')
            store.commit('setHistoryIndexMinus')
            store.commit('pushHistory', 'third')
            expect(store.state.histories.map(h => h.desc)).toEqual(['first', 'third'])
            expect(store.state.currentHistoryIndex).toBe(1)
        })

        it('undo and redo restore the snapshotted metadata', () => {
            store.commit('pushHistory', 'one page')
            store.commit('addPage', pageWithElements())
            store.commit('pushHistory', 'two pages')

            store.commit('setHistoryIndexMinus')
            expect(store.state.currentHistoryIndex).toBe(0)
            expect(store.state.metadata.pages).toHaveLength(1)

            store.commit('setHistoryIndexPlus')
            expect(store.state.currentHistoryIndex).toBe(1)
            expect(store.state.metadata.pages).toHaveLength(2)
            expect(store.state.currentElement).toBeNull()
        })
    })

    it('setMetadata replaces the whole metadata', () => {
        const metadata = {bgm: null, script: null, pages: [pageWithElements()]}
        store.commit('setMetadata', metadata)
        expect(store.getters.getMetaData).toBe(metadata)
    })
})
