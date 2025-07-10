-- Add reset token fields to users table for forgot password functionality
ALTER TABLE users 
ADD COLUMN reset_token VARCHAR(255) NULL,
ADD COLUMN reset_token_expiry DATETIME NULL;

-- Add index for better performance when querying by reset token
CREATE INDEX idx_reset_token ON users(reset_token); 