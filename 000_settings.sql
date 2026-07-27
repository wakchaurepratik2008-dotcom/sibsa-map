-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 000_settings.sql
-- Description: System settings table
-- ===========================================

CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default settings
INSERT INTO settings (key, value, description) VALUES
('records_password', 'SIBSA2025', 'Password to unlock the Records Vault'),
('website_offline', 'false', 'Maintenance mode status');
