import eventMixin from '@/mixins/event'

const {formatEvent} = eventMixin.methods

describe('mixins/event', () => {
    it('declares an eventObj prop defaulting to an empty object', () => {
        expect(eventMixin.props.eventObj.type).toBe(Object)
        expect(eventMixin.props.eventObj.default()).toEqual({})
    })

    it('returns an empty handler map without an event', () => {
        expect(formatEvent.call({isEditMode: false}, null)).toEqual({})
    })

    it('returns an empty handler map in edit mode', () => {
        expect(formatEvent.call({isEditMode: true}, {type: 'click', name: 'jump', value: 1})).toEqual({})
    })

    it('maps the event type to a handler calling the named vm method', () => {
        const jump = jest.fn()
        const vm = {isEditMode: false, jump}
        const handlers = formatEvent.call(vm, {type: 'click', name: 'jump', value: 2})
        expect(Object.keys(handlers)).toEqual(['click'])
        const evt = {target: null}
        handlers.click(evt)
        expect(jump).toHaveBeenCalledWith(evt, 2)
        expect(jump.mock.instances[0]).toBe(vm)
    })
})
