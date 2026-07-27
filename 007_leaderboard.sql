-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 007_leaderboard.sql
-- Description: Leaderboard
-- ===========================================

CREATE TABLE leaderboard (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    student_id UUID NOT NULL UNIQUE
        REFERENCES users(id)
        ON DELETE CASCADE,

    total_points INTEGER NOT NULL DEFAULT 0,

    rank INTEGER,

    last_updated TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_leaderboard_points
ON leaderboard(total_points DESC);

CREATE INDEX idx_leaderboard_rank
ON leaderboard(rank);