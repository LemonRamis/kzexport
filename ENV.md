# Environment Variables — KZExport

## Required (Supabase)

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Optional

```
NEXT_PUBLIC_SITE_URL=https://kzexport.kz  # used in sitemap, OG tags, canonical
```

## Local Development

Copy `.env.local.example` to `.env.local` and fill in the values.

## Vercel Deploy

1. `vercel --prod`
2. Set environment variables in Vercel dashboard
3. Connect Supabase project via Supabase → Settings → Integrations → Vercel
