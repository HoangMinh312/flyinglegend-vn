-- Setup Supabase schema for the Dynamic Article System

-- Create articles table
CREATE TABLE IF NOT EXISTS public.articles (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    title text NOT NULL,
    cover_image text,
    content jsonb,
    published_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS Policies for articles
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Allow public read access to articles
CREATE POLICY "Public articles are viewable by everyone."
ON public.articles FOR SELECT
USING (true);

-- Allow authenticated admins full access
CREATE POLICY "Admins have full access to articles."
ON public.articles FOR ALL
USING (auth.role() = 'authenticated');

-- Create storage bucket for article assets
INSERT INTO storage.buckets (id, name, public)
VALUES ('article-assets', 'article-assets', true)
ON CONFLICT (id) DO NOTHING;

-- RLS Policies for storage bucket
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
USING (bucket_id = 'article-assets');

CREATE POLICY "Admin Upload Access"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'article-assets' AND auth.role() = 'authenticated');

CREATE POLICY "Admin Update Access"
ON storage.objects FOR UPDATE
USING (bucket_id = 'article-assets' AND auth.role() = 'authenticated');

CREATE POLICY "Admin Delete Access"
ON storage.objects FOR DELETE
USING (bucket_id = 'article-assets' AND auth.role() = 'authenticated');

-- Explicitly grant permissions to standard Supabase roles
GRANT ALL ON TABLE public.articles TO anon, authenticated, service_role;
