-- ===========================================
-- SIBSA Student Mapping Portal
-- Migration: 006_student_points.sql
-- Description: Student Earned Points
-- ===========================================

CREATE TABLE student_points (

    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    student_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    rule_id UUID
        REFERENCES point_rules(id)
        ON DELETE SET NULL,

    submission_id UUID
        REFERENCES certificate_request_submissions(id)
        ON DELETE SET NULL,

    activity_name TEXT NOT NULL,

    points INTEGER NOT NULL CHECK (points >= 0),

    awarded_by UUID
        REFERENCES users(id)
        ON DELETE SET NULL,

    awarded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    remarks TEXT
);

CREATE INDEX idx_student_points_student
ON student_points(student_id);

CREATE INDEX idx_student_points_rule
ON student_points(rule_id);

CREATE INDEX idx_student_points_submission
ON student_points(submission_id);

CREATE INDEX idx_student_points_awarded_by
ON student_points(awarded_by);