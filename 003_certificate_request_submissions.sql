-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 003_certificate_request_submissions.sql
-- ===========================================

CREATE TABLE certificate_request_submissions (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    request_id UUID, -- Optional for regular submissions

    title TEXT,
    category TEXT,

    request_id UUID,

    organizer TEXT NOT NULL,

    event_date DATE,

    issue_date DATE,

    drive_link TEXT NOT NULL,

    remarks TEXT,

    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (
            status IN (
                'PENDING',
                'APPROVED',
                'REJECTED'
            )
        ),

    verified_by UUID,

    verification_remarks TEXT,

    verified_at TIMESTAMPTZ,

    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_submission_request
        FOREIGN KEY (request_id)
        REFERENCES certificate_requests(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_submission_student
        FOREIGN KEY (student_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_submission_verified_by
        FOREIGN KEY (verified_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_submission_request
ON certificate_request_submissions(request_id);

CREATE INDEX idx_submission_student
ON certificate_request_submissions(student_id);

CREATE INDEX idx_submission_status
ON certificate_request_submissions(status);

CREATE INDEX idx_submission_verified_by
ON certificate_request_submissions(verified_by);