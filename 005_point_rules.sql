-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 005_point_rules.sql
-- Description: Student Mapping / Point Rules
-- ===========================================

CREATE TABLE point_rules (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    activity_name TEXT NOT NULL UNIQUE,

    category TEXT NOT NULL,

    points INTEGER NOT NULL CHECK (points >= 0),

    description TEXT,

    status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE', 'INACTIVE')),

    created_by UUID
        REFERENCES users(id)
        ON DELETE SET NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_point_rules_category
ON point_rules(category);

CREATE INDEX idx_point_rules_status
ON point_rules(status);