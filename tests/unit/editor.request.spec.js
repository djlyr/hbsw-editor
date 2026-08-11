import Request from '@/editor/request'

const successHandler = Request.interceptors.response.handlers[0].fulfilled

describe('editor/request', () => {
    it('creates the axios instance with the expected defaults', () => {
        expect(Request.defaults.baseURL).toBe('/')
        expect(Request.defaults.timeout).toBe(20000)
    })

    it('unwraps the payload of a successful response', async () => {
        await expect(successHandler({data: {code: 10000, msg: 'ok', data: {id: 1}}})).resolves.toEqual({id: 1})
    })

    it('rejects with code and msg for a business error', async () => {
        await expect(successHandler({data: {code: 500, msg: 'boom', data: null}}))
            .rejects.toEqual({code: 500, msg: 'boom'})
    })
})
