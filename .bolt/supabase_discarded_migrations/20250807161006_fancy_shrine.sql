/*
  # Seed Sample Users and Test Data

  1. Sample Users
    - Create test users for development
    - Add sample price alerts
    - Add sample reviews

  2. Test Data
    - Realistic user interactions
    - Sample price alerts with different target prices
    - User reviews with ratings and comments
*/

-- Note: In production, users will be created through Supabase Auth
-- This is just for development/testing purposes

-- Insert sample reviews (these will be created by authenticated users in production)
INSERT INTO reviews (phone_id, rating, comment, is_verified_purchase, helpful_count) VALUES
(1, 5, 'Excellent phone! Camera quality is outstanding and build quality is premium. Worth the price for the Pro Max features.', true, 45),
(1, 4, 'Great performance but battery could be better. The titanium build feels amazing in hand.', true, 32),
(2, 4, 'Great performance and display. S Pen is very useful for work. Battery life could be better but overall satisfied.', true, 28),
(2, 5, 'Best Android phone I have used. Camera is incredible and the display is gorgeous. Highly recommended!', true, 41),
(3, 4, 'Smooth performance and fast charging. Good value for money. Camera quality is impressive for the price.', true, 23),
(3, 5, 'OnePlus has done it again! Great phone with excellent performance. OxygenOS is clean and fast.', true, 19),
(4, 4, 'Xiaomi 14 is a solid flagship. Leica cameras are good and performance is smooth. Good value proposition.', true, 15),
(5, 4, 'Realme GT 6 offers great performance for the price. Gaming experience is excellent with good cooling.', true, 12),
(6, 4, 'Nothing Phone 2a is unique with its transparent design. Good performance and clean software experience.', true, 8);

-- Sample data for testing (in production, these would be created through the app)
-- Users will be created through Supabase Auth when they sign up