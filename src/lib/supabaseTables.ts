/** Prefixed table names for the shared Supabase `audio` project (zcqoxogitimzsudnspgk). */
export const TABLES = {
  works: 'saganomringen_works',
  tracks: 'saganomringen_tracks',
  workComments: 'saganomringen_work_comments',
} as const

export type SaganomringenTable = (typeof TABLES)[keyof typeof TABLES]
