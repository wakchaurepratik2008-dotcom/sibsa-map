-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 009_add_invite_code_to_users.sql
-- Description: Add invite_code to users table
-- ===========================================

ALTER TABLE users
ADD COLUMN invite_code TEXT UNIQUE;

-- Optionally, generate invite codes for existing PENDING_ACTIVATION users if needed
-- UPDATE users
-- SET invite_code = gen_random_uuid()
-- WHERE status = 'PENDING_ACTIVATION' AND invite_code IS NULL;
