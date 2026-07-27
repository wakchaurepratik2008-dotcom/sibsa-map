-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 002_certificate_requests.sql
-- ===========================================

CREATE TABLE certificate_requests (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title TEXT NOT NULL,

    description TEXT,

    category TEXT NOT NULL,

    deadline DATE NOT NULL,

    target_type TEXT NOT NULL
        CHECK (
            target_type IN (
                'ALL',
                'DEPARTMENT',
                'YEAR',
                'DIVISION',
                'STUDENT'
            )
        ),

    target_value TEXT,

    status TEXT NOT NULL DEFAULT 'ACTIVE'
        CHECK (
            status IN ('ACTIVE', 'CLOSED')
        ),

    created_by UUID NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_certificate_request_creator
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE RESTRICT
);

CREATE INDEX idx_certificate_requests_status
ON certificate_requests(status);

CREATE INDEX idx_certificate_requests_target_type
ON certificate_requests(target_type);

CREATE INDEX idx_certificate_requests_deadline
ON certificate_requests(deadline);

CREATE INDEX idx_certificate_requests_created_by
ON certificate_requests(created_by);