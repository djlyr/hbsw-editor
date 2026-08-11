describe('utils/debug', () => {
    const OLD_ENV = process.env.NODE_ENV

    function loadDebug(env) {
        let mod
        jest.isolateModules(() => {
            process.env.NODE_ENV = env
            mod = require('@/utils/debug').default
        })
        return mod
    }

    beforeEach(() => {
        jest.spyOn(console, 'log').mockImplementation(() => {})
        jest.spyOn(console, 'warn').mockImplementation(() => {})
        jest.spyOn(console, 'error').mockImplementation(() => {})
    })

    afterEach(() => {
        jest.restoreAllMocks()
        process.env.NODE_ENV = OLD_ENV
    })

    it('logs in development', () => {
        loadDebug('development').log('hello')
        expect(console.log).toHaveBeenCalledWith('hello')
    })

    it('does not log outside development', () => {
        loadDebug('production').log('hello')
        expect(console.log).not.toHaveBeenCalled()
    })

    it('warns only when the condition is truthy', () => {
        const Debug = loadDebug('production')
        Debug.warn(false, 'nope')
        expect(console.warn).not.toHaveBeenCalled()
        Debug.warn(true, 'yep')
        expect(console.warn).toHaveBeenCalledWith('yep')
    })

    it('always forwards errors', () => {
        loadDebug('production').error('boom')
        expect(console.error).toHaveBeenCalledWith('boom')
    })
})
