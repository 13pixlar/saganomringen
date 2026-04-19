import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { buildAboutWebPageJsonLd } from '@/lib/jsonLd'
import {
  ABOUT_PAGE_META_DESCRIPTION,
  WIKIPEDIA_ARTICLE_URL,
  SMDB_SEARCH_URL,
  aboutBroadcastNote,
  aboutCdNote,
  aboutChoirNote,
  aboutIntro,
  cast,
  episodesAbout,
  productionTeam,
  seeAlsoNote,
} from '@/lib/radioteaterAbout'
import { SITE_NAME } from '@/lib/siteConstants'
import { absoluteUrl } from '@/lib/siteUrl'
import { trimMetaDescription } from '@/lib/seoText'
import { cn } from '@/lib/utils'

export function AboutRadioteaterPage() {
  const pagePath = '/om'
  const canonical = absoluteUrl(pagePath)
  const siteUrl = absoluteUrl('/')
  const ogImage = absoluteUrl('/og-default.png')
  const pageTitle = `Om radioteatern · ${SITE_NAME}`
  const pageDesc = trimMetaDescription(ABOUT_PAGE_META_DESCRIPTION)
  const webPageLd = buildAboutWebPageJsonLd({
    url: canonical,
    siteUrl,
    name: pageTitle,
    description: ABOUT_PAGE_META_DESCRIPTION,
    sameAs: [WIKIPEDIA_ARTICLE_URL],
  })

  return (
    <div className="space-y-10">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:locale" content="sv_SE" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(webPageLd)}</script>
      </Helmet>

      <div className="space-y-3">
        <p className="text-muted-foreground font-sans text-xs font-medium uppercase tracking-wider">
          Sveriges Radio · P1 · 1995
        </p>
        <h1 className="font-serif text-3xl tracking-tight md:text-4xl">Om radioteatern</h1>
        <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed md:text-base">
          {aboutIntro}
        </p>
        <p className="text-muted-foreground max-w-2xl text-sm leading-relaxed">
          {aboutBroadcastNote} {aboutCdNote}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-xl">Produktionsteam</CardTitle>
          <CardDescription>Dramatisering, teknik och ledning enligt originalproduktionen.</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {productionTeam.map((row) => (
            <div
              key={row.role}
              className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:gap-6"
            >
              <div className="text-muted-foreground w-full shrink-0 text-sm sm:w-48">{row.role}</div>
              <div className="text-foreground text-sm leading-relaxed">{row.names}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-xl">Rollbesättning</CardTitle>
          <CardDescription>Roller och röster i broadcastordning.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-0 sm:grid-cols-2">
            {cast.map((c) => (
              <li
                key={`${c.role}-${c.actor}`}
                className={cn(
                  'border-border/60 flex flex-col gap-0.5 border-b py-2.5 sm:pr-4',
                  c.narrator && 'bg-primary/5 -mx-4 px-4 sm:col-span-2',
                )}
              >
                <span className="text-foreground text-sm font-medium">{c.role}</span>
                <span className="text-muted-foreground text-sm">{c.actor}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-6 border-t border-border/60 pt-6 text-sm leading-relaxed">
            {aboutChoirNote}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-xl">Avsnitt</CardTitle>
          <CardDescription>
            Speltider enligt källan nedan. Klicka på titeln för att öppna verket i biblioteket.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Nr</th>
                <th className="pb-3 pr-4 font-medium">Titel</th>
                <th className="pb-3 font-medium">Speltid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/80">
              {episodesAbout.map((ep) => (
                <tr key={ep.slug}>
                  <td className="text-muted-foreground py-3 pr-4 tabular-nums">{ep.number}</td>
                  <td className="py-3 pr-4">
                    <Link
                      to={`/verk/${ep.slug}`}
                      className="text-primary font-medium underline-offset-4 transition-colors hover:underline"
                    >
                      {ep.title}
                    </Link>
                  </td>
                  <td className="text-muted-foreground py-3 tabular-nums">{ep.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card className="border-dashed bg-muted/20">
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Fakta om produktionen är hämtade från den svenskspråkiga Wikipedia-artikeln{' '}
            <a
              href={WIKIPEDIA_ARTICLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary inline-flex items-center gap-1 underline-offset-4 hover:underline"
            >
              Sagan om Ringen (radioteater, 1995)
              <ExternalLink className="size-3.5 shrink-0 opacity-70" aria-hidden />
            </a>
            , licensierad under{' '}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/deed.sv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              CC BY-SA 4.0
            </a>
            . Mer metadata finns i{' '}
            <a
              href={SMDB_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary inline-flex items-center gap-1 underline-offset-4 hover:underline"
            >
              Svensk mediedatabas
              <ExternalLink className="size-3.5 shrink-0 opacity-70" aria-hidden />
            </a>
            .
          </p>
          <p className="text-muted-foreground mt-4 text-sm">{seeAlsoNote}</p>
        </CardContent>
      </Card>
    </div>
  )
}
