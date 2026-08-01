// Generated for shared Supabase project `audio` (zcqoxogitimzsudnspgk).
// Regenerate: MCP `generate_typescript_types` on project zcqoxogitimzsudnspgk.
// App code uses only saganomringen_* tables via src/lib/supabaseTables.ts.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      saganomringen_works: {
        Row: {
          slug: string
          title_sv: string
          original_title_en: string | null
          description_sv: string
          sort_order: number
          cover_filename: string | null
          created_at: string
        }
        Insert: {
          slug: string
          title_sv: string
          original_title_en?: string | null
          description_sv: string
          sort_order: number
          cover_filename?: string | null
          created_at?: string
        }
        Update: {
          slug?: string
          title_sv?: string
          original_title_en?: string | null
          description_sv?: string
          sort_order?: number
          cover_filename?: string | null
          created_at?: string
        }
        Relationships: []
      }
      saganomringen_tracks: {
        Row: {
          id: number
          work_slug: string
          sort_order: number
          filename: string
          title_sv: string
        }
        Insert: {
          id?: never
          work_slug: string
          sort_order: number
          filename: string
          title_sv: string
        }
        Update: {
          id?: never
          work_slug?: string
          sort_order?: number
          filename?: string
          title_sv?: string
        }
        Relationships: [
          {
            foreignKeyName: 'saganomringen_tracks_work_slug_fkey'
            columns: ['work_slug']
            isOneToOne: false
            referencedRelation: 'saganomringen_works'
            referencedColumns: ['slug']
          },
        ]
      }
      saganomringen_work_comments: {
        Row: {
          id: string
          work_slug: string
          client_id: string
          author_display_name: string
          body: string
          created_at: string
        }
        Insert: {
          id?: string
          work_slug: string
          client_id: string
          author_display_name: string
          body: string
          created_at?: string
        }
        Update: {
          id?: string
          work_slug?: string
          client_id?: string
          author_display_name?: string
          body?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
