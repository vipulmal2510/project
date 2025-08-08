/*
  # Fix User References and Create Sample User

  1. Create sample user if not exists
  2. Fix any foreign key constraint issues
  3. Update existing records to reference valid users
  4. Ensure all relationships are properly established
*/

-- First check and create the sample user
INSERT INTO users (id, email, phone_number, preferred_language) 
VALUES ('3fae5936-5224-4f90-be40-ae19a9b80e97', 'sample@phonecompare.com', '+91-9876543210', 'en')
ON CONFLICT (id) DO NOTHING;

-- Create additional sample users for testing
INSERT INTO users (id, email, phone_number, preferred_language) 
VALUES 
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'rajesh@phonecompare.com', '+91-9876543211', 'hi'),
  ('b2c3d4e5-f6g7-8901-bcde-f23456789012', 'priya@phonecompare.com', '+91-9876543212', 'en'),
  ('c3d4e5f6-g7h8-9012-cdef-345678901234', 'arjun@phonecompare.com', '+91-9876543213', 'en')
ON CONFLICT (id) DO NOTHING;

-- Update any existing price alerts to reference valid users
UPDATE price_alerts 
SET user_id = '3fae5936-5224-4f90-be40-ae19a9b80e97' 
WHERE user_id IS NULL OR user_id NOT IN (SELECT id FROM users);

-- Update any existing reviews to reference valid users
UPDATE reviews 
SET user_id = '3fae5936-5224-4f90-be40-ae19a9b80e97' 
WHERE user_id IS NOT NULL AND user_id NOT IN (SELECT id FROM users);

-- Add some sample price alerts for the users
INSERT INTO price_alerts (user_id, phone_id, target_price_inr, email, phone_number, notification_method) 
VALUES 
  ('3fae5936-5224-4f90-be40-ae19a9b80e97', 1, 125000, 'sample@phonecompare.com', '+91-9876543210', 'email'),
  ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 2, 115000, 'rajesh@phonecompare.com', '+91-9876543211', 'sms'),
  ('b2c3d4e5-f6g7-8901-bcde-f23456789012', 3, 60000, 'priya@phonecompare.com', '+91-9876543212', 'email')
ON CONFLICT DO NOTHING;

-- Add some sample reviews from the users
INSERT INTO reviews (phone_id, user_id, rating, comment, is_verified_purchase, helpful_count) 
VALUES 
  (1, '3fae5936-5224-4f90-be40-ae19a9b80e97', 5, 'Excellent phone! Camera quality is outstanding and build quality is premium. Worth the price!', true, 45),
  (2, 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 4, 'Great performance and display. S Pen is very useful for work. Battery life could be better.', true, 32),
  (3, 'b2c3d4e5-f6g7-8901-bcde-f23456789012', 4, 'Smooth performance and fast charging. Good value for money. Camera quality is impressive.', true, 28),
  (4, 'c3d4e5f6-g7h8-9012-cdef-345678901234', 4, 'Compact design with flagship performance. Leica cameras are excellent. Battery life is decent.', false, 15),
  (5, '3fae5936-5224-4f90-be40-ae19a9b80e97', 4, 'Great gaming phone with excellent display. Fast charging is a game changer. Good build quality.', true, 22),
  (6, 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', 4, 'Unique design with great software experience. Good performance for the price. Camera is decent.', true, 18)
ON CONFLICT DO NOTHING;

-- Verify all foreign key relationships are working
DO $$
BEGIN
  -- Check if all price_alerts have valid user references
  IF EXISTS (
    SELECT 1 FROM price_alerts pa 
    LEFT JOIN users u ON pa.user_id = u.id 
    WHERE u.id IS NULL
  ) THEN
    RAISE EXCEPTION 'Found price_alerts with invalid user references';
  END IF;

  -- Check if all reviews have valid user references (where not null)
  IF EXISTS (
    SELECT 1 FROM reviews r 
    LEFT JOIN users u ON r.user_id = u.id 
    WHERE r.user_id IS NOT NULL AND u.id IS NULL
  ) THEN
    RAISE EXCEPTION 'Found reviews with invalid user references';
  END IF;

  RAISE NOTICE 'All foreign key relationships verified successfully';
END $$;