-- Migration: Add Attempt Number to Exam Attempts Table
-- Description: Adds attempt_number field to track first attempt (1) vs retakes (2, 3, etc.)
-- This allows easy differentiation and ensures first attempt data is preserved
-- Date: 2024

-- Add attempt_number column (integer, defaults to 1 for backward compatibility)
ALTER TABLE exam_attempts 
ADD COLUMN IF NOT EXISTS attempt_number INTEGER DEFAULT 1;

-- Add comment to document the field
COMMENT ON COLUMN exam_attempts.attempt_number IS 'Attempt number for this exam: 1 = first attempt, 2+ = retakes. First attempt is never overwritten.';

-- Update existing records to set attempt_number = 1 (all existing attempts are first attempts)
UPDATE exam_attempts 
SET attempt_number = 1 
WHERE attempt_number IS NULL;

-- Create index for faster queries by exam_id, student_id, and attempt_number
CREATE INDEX IF NOT EXISTS idx_exam_attempts_attempt_number 
ON exam_attempts(exam_id, student_id, attempt_number);

