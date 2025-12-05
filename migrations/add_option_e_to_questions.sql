-- Migration: Add Option E to Questions Table
-- Description: Adds option_e and option_e_image_url columns to support 5 answer choices instead of 4
-- Date: 2024

-- Add option_e column (text field for option E text)
ALTER TABLE questions 
ADD COLUMN IF NOT EXISTS option_e TEXT;

-- Add option_e_image_url column (text field for option E image URL)
ALTER TABLE questions 
ADD COLUMN IF NOT EXISTS option_e_image_url TEXT;

-- Add comment to document the change
COMMENT ON COLUMN questions.option_e IS 'Text for the fifth answer option (Option E)';
COMMENT ON COLUMN questions.option_e_image_url IS 'URL to image for the fifth answer option (Option E)';

