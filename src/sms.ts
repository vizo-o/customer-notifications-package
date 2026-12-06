import { BRAND_DISPLAY_NAMES, type Brand, type SupportedLanguage } from './types'

export function getDefaultFromAddress(env: 'prod' | 'dev'): string {
    return env === 'prod' ? 'noreply@sparkles-adhd.com' : 'dev@vizo-o.com'
}

export function resolveFromAddress(options: {
    env: 'prod' | 'dev'
    messageDefaultFrom?: string
    channelFrom?: string
}): string {
    return (
        options.channelFrom ??
        options.messageDefaultFrom ??
        getDefaultFromAddress(options.env)
    )
}

export function getDefaultAssetBaseUrl(env: 'prod' | 'dev'): string {
    const bucket =
        env === 'prod' ? 'public-documents-vizo' : 'public-documents-vizo-dev'

    return `https://${bucket}.s3.eu-central-1.amazonaws.com`
}

export function formatSms(options: {
    body: string
    language: SupportedLanguage
    brand?: Brand
}): string {
    const name = BRAND_DISPLAY_NAMES[options.brand ?? 'sparkles']
    const footerByLang: Record<SupportedLanguage, string> = {
        he: `תודה, צוות ${name}`,
        en: `${name} Team`,
        de: `${name} Team`,
        it: `Team ${name}`,
    }

    return [
        name,
        '',
        options.body.trim(),
        '',
        footerByLang[options.language],
    ].join('\n')
}

export function substituteParams(
    template: string,
    params: Record<string, string | number>,
): string {
    return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
        const value = params[key]

        return value === undefined ? match : String(value)
    })
}
