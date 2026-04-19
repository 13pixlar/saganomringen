import { trimMetaDescription } from '@/lib/seoText'
import { SITE_NAME } from '@/lib/siteConstants'

const AUTHOR = { '@type': 'Person' as const, name: 'J. R. R. Tolkien' }

export function buildWebSiteJsonLd(siteUrl: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
    inLanguage: 'sv',
    description: trimMetaDescription(description, 300),
  }
}

export function buildAudiobookJsonLd(opts: {
  url: string
  name: string
  description: string
  imageAbsolute: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Audiobook',
    name: opts.name,
    author: AUTHOR,
    url: opts.url,
    inLanguage: 'sv',
    description: trimMetaDescription(opts.description, 300),
    ...(opts.imageAbsolute ? { image: opts.imageAbsolute } : {}),
  }
}

export function buildAboutWebPageJsonLd(opts: {
  url: string
  siteUrl: string
  name: string
  description: string
  sameAs: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: opts.name,
    url: opts.url,
    inLanguage: 'sv',
    description: trimMetaDescription(opts.description, 300),
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: opts.siteUrl },
    sameAs: opts.sameAs,
  }
}
