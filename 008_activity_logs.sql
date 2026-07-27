-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 008_activity_logs.sql
-- Description: Activity Logs / Audit Trail
-- ===========================================

CREATE TABLE activity_logs (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID
        REFERENCES users(id)
        ON DELETE SET NULL,

    action TEXT NOT NULL,

    module TEXT NOT NULL,

    description TEXT,

    ip_address TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_activity_logs_user
ON activity_logs(user_id);

CREATE INDEX idx_activity_logs_module
ON activity_logs(module);

CREATE INDEX idx_activity_logs_created_at
ON activity_logs(created_at DESC);