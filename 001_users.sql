-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 001_users.sql
-- ===========================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE users (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL,

    email TEXT UNIQUE,
    email_lower TEXT UNIQUE,

    prn TEXT UNIQUE,
    prn_lower TEXT UNIQUE,

    password_hash TEXT,
    password_salt TEXT,

    role TEXT NOT NULL
        CHECK (role IN ('ADMIN','COORDINATOR','STUDENT')),

    department TEXT,

    year INTEGER,

    division TEXT,

    roll_no TEXT,

    phone TEXT,

    status TEXT NOT NULL DEFAULT 'PENDING_ACTIVATION'
        CHECK (status IN ('ACTIVE','INACTIVE','PENDING_ACTIVATION')),

    profile_photo TEXT,

    drive_folder_link TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW(),

    last_login TIMESTAMPTZ
);

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_department ON users(department);
CREATE INDEX idx_users_year ON users(year);
CREATE INDEX idx_users_prn ON users(prn);
CREATE INDEX idx_users_email ON users(email);
