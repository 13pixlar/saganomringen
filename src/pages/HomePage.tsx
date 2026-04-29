import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { BookOpen, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import * as api from '@/lib/api'
import { usePlayer } from '@/context/PlayerContext'
import type { WorkListItem } from '@/lib/types'
import * as storage from '@/lib/storage'
import { buildWebSiteJsonLd } from '@/lib/jsonLd'
import { DEFAULT_META_DESCRIPTION, SITE_NAME } from '@/lib/siteConstants'
import { absoluteUrl } from '@/lib/siteUrl'
import { trimMetaDescription } from '@/lib/seoText'

export function HomePage() {
  const [works, setWorks] = useState<WorkListItem[]>([])
  const [resume, setResume] = useState<storage.PlaybackState | null>(null)
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const { playWork } = usePlayer()

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const data = await api.fetchWorks()
        if (cancelled) return
        setWorks(data.works)
        setResume(storage.loadPlayback())
      } catch {
        setErr(
          'Kunde inte ladda biblioteket. Kontrollera VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY och att databasen är seedad.',
        )
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  async function handleResume() {
    if (!resume?.trackId || !resume.workSlug) return
    const detail = await api.fetchWork(resume.workSlug)
    const idx = detail.tracks.findIndex((t) => t.id === resume.trackId)
    if (idx < 0) return
    playWork(
      detail.work.slug,
      detail.work.title_sv,
      detail.tracks,
      idx,
      resume.positionSeconds,
    )
  }

  async function handleListen(workSlug: string) {
    const detail = await api.fetchWork(workSlug)
    playWork(detail.work.slug, detail.work.title_sv, detail.tracks, 0, 0)
  }

  const siteUrl = absoluteUrl('/')
  const ogImage = absoluteUrl('/og-default.png')
  const pageTitle = `${SITE_NAME} · Radioteater 1995`
  const pageDesc = trimMetaDescription(DEFAULT_META_DESCRIPTION)
  const websiteLd = buildWebSiteJsonLd(siteUrl, DEFAULT_META_DESCRIPTION)

  return (
    <div className="space-y-10">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:locale" content="sv_SE" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(websiteLd)}</script>
      </Helmet>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="space-y-2 sm:w-1/2">
          <p className="text-muted-foreground font-sans text-xs font-medium uppercase tracking-wider">
            Sveriges Radio · P1 · 1995
          </p>
          <h1 className="font-serif text-3xl tracking-tight md:text-4xl">Bibliotek</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Svensk radioteater baserad på Åke Ohlmarks översättning av J.R.R. Tolkiens Sagan om ringen.
            Sändes sommar–höst 1995. Lyssna i webbläsaren; pausa och återuppta när du vill.
          </p>
        </div>

        {resume && resume.trackId && (
          <div className="sm:w-1/2">
            <Card className="border-primary/40 bg-primary/5">
              <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                <div>
                  <CardTitle className="text-lg">Fortsätt lyssna</CardTitle>
                  <CardDescription>
                    {resume.trackTitle ?? 'Senaste avsnitt'} ·{' '}
                    {formatResumeTime(resume.positionSeconds)}
                  </CardDescription>
                </div>
                <Button onClick={handleResume}>
                  <Play className="size-4" />
                  Återuppta
                </Button>
              </CardHeader>
            </Card>
          </div>
        )}
      </div>

      {err && (
        <p className="text-destructive text-sm" role="alert">
          {err}
        </p>
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {works.map((w) => (
            <WorkEpisodeCard key={w.id} w={w} onListen={() => void handleListen(w.slug)} />
          ))}
        </div>
      )}
    </div>
  )
}

function formatResumeTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m} min ${s} s`
}

type WorkEpisodeCardProps = {
  w: WorkListItem
  onListen: () => void
}

function WorkEpisodeCard({ w, onListen }: WorkEpisodeCardProps) {
  const titleCn = cn(
    'font-work-title',
    'text-2xl leading-snug sm:text-3xl md:text-[2rem]',
    w.coverUrl &&
      '[text-shadow:0_1px_3px_rgba(0,0,0,0.88),0_2px_10px_rgba(0,0,0,0.45)]',
  )
  const subtitleCn = cn(
    'font-work-title',
    'text-muted-foreground mt-2 line-clamp-2 text-base italic leading-snug sm:text-lg',
    w.coverUrl &&
      '[text-shadow:0_1px_2px_rgba(0,0,0,0.82),0_2px_8px_rgba(0,0,0,0.42)]',
  )
  const titleCnPlain = cn('font-work-title', 'text-2xl leading-snug sm:text-3xl')
  const subtitleCnPlain = cn(
    'font-work-title text-muted-foreground mt-0.5 text-base italic sm:text-lg',
  )

  return (
    <Card
      className={cn(
        'group border-border/80 hover:border-primary/30 overflow-hidden transition-colors',
        w.coverUrl ? 'gap-0 bg-transparent p-0 ring-1 ring-foreground/10' : 'bg-card/60',
      )}
    >
      {w.coverUrl ? (
        <div className="relative aspect-[10/11] w-full">
          <Link
            to={`/verk/${w.slug}`}
            className="absolute inset-0 z-0 block overflow-hidden rounded-xl"
            aria-label={`Öppna ${w.title_sv}`}
          >
            <img
              src={w.coverUrl}
              alt=""
              className="h-full w-full object-cover object-[center_top] transition-transform duration-300 group-hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-background/78 via-background/30 to-transparent px-4 pb-12 pt-5 text-center">
            <p className="text-primary mb-2 font-sans text-sm font-semibold uppercase tracking-widest [text-shadow:0_1px_3px_rgba(0,0,0,0.88),0_2px_8px_rgba(0,0,0,0.5)] sm:text-base">
              Avsnitt {w.sort_order + 1}
            </p>
            <CardTitle className={titleCn}>{w.title_sv}</CardTitle>
            {w.original_title_en && <p className={subtitleCn}>{w.original_title_en}</p>}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-background/66 via-background/10 to-transparent" />
          <div className="pointer-events-auto absolute inset-x-0 bottom-0 z-10 flex flex-col rounded-b-xl border-t border-border/28 bg-background/38 px-4 pb-3 pt-4 text-card-foreground shadow-[0_-12px_32px_rgba(0,0,0,0.13)] backdrop-blur-sm">
            <CardContent className="flex flex-wrap items-center justify-between gap-2 p-0">
              <span className="text-muted-foreground text-xs">
                {w.track_count} {w.track_count === 1 ? 'spår' : 'spår'}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button size="sm" onClick={onListen}>
                  <Play className="size-4" />
                  Lyssna
                </Button>
                <Button variant="secondary" size="sm" asChild>
                  <Link to={`/verk/${w.slug}`}>
                    <BookOpen className="size-4" />
                    Öppna
                  </Link>
                </Button>
              </div>
            </CardContent>
          </div>
        </div>
      ) : (
        <>
          <CardHeader>
            <p className="text-primary mb-1.5 font-sans text-sm font-semibold uppercase tracking-widest sm:text-base">
              Avsnitt {w.sort_order + 1}
            </p>
            <CardTitle className={titleCnPlain}>{w.title_sv}</CardTitle>
            {w.original_title_en && <p className={subtitleCnPlain}>{w.original_title_en}</p>}
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-muted-foreground text-xs">
              {w.track_count} {w.track_count === 1 ? 'spår' : 'spår'}
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              <Button size="sm" onClick={onListen}>
                <Play className="size-4" />
                Lyssna
              </Button>
              <Button variant="secondary" size="sm" asChild>
                <Link to={`/verk/${w.slug}`}>
                  <BookOpen className="size-4" />
                  Öppna
                </Link>
              </Button>
            </div>
          </CardContent>
        </>
      )}
    </Card>
  )
}
