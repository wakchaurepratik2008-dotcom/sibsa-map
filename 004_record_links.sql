-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 004_record_links.sql
-- Description: Links to MAP documentation on Google Drive
-- ===========================================

CREATE TABLE record_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    link TEXT NOT NULL,
    category TEXT NOT NULL,
    semester INTEGER NOT NULL,
    year INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_record_links_year_semester ON record_links(year DESC, semester DESC);
