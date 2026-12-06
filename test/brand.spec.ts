import { formatSms } from '../src/sms'
import { resolveBrand } from '../src/render'

describe('brand', () => {
    it('defaults the SMS frame to SPARKLES', () => {
        const sms = formatSms({ body: 'Hi', language: 'en' })

        expect(sms).toBe('SPARKLES\n\nHi\n\nSPARKLES Team')
    })

    it('uses VIZO FOCUS in the SMS frame for that brand', () => {
        expect(
            formatSms({ body: 'Hallo', language: 'de', brand: 'vizoFocus' }),
        ).toBe('VIZO FOCUS\n\nHallo\n\nVIZO FOCUS Team')
        expect(
            formatSms({ body: 'Ciao', language: 'it', brand: 'vizoFocus' }),
        ).not.toContain('SPARKLES')
    })

    it('resolves the brand from the message variant', () => {
        const message = {
            brandForVariant: (variant?: string) =>
                variant === 'eu' ? ('vizoFocus' as const) : ('sparkles' as const),
        }

        expect(resolveBrand(message, 'eu')).toBe('vizoFocus')
        expect(resolveBrand(message, 'il')).toBe('sparkles')
        expect(resolveBrand({}, 'eu')).toBe('sparkles')
    })
})
