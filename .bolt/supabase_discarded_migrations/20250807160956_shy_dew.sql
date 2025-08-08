/*
  # Setup Authentication and Row Level Security

  1. Authentication Setup
    - Enable email/password authentication
    - Configure user profiles
    - Set up proper RLS policies

  2. Row Level Security
    - Enable RLS on all tables
    - Create policies for public read access
    - Create policies for authenticated user actions

  3. Security Policies
    - Public can view phones, retailers, prices, deals
    - Authenticated users can manage their own alerts and reviews
    - Proper data isolation for user-specific content
*/

-- Enable RLS on all tables
ALTER TABLE phones ENABLE ROW LEVEL SECURITY;
ALTER TABLE retailers ENABLE ROW LEVEL SECURITY;
ALTER TABLE prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

-- Create helper function to get current user ID
CREATE OR REPLACE FUNCTION uid() RETURNS UUID AS $$
  SELECT auth.uid();
$$ LANGUAGE SQL STABLE;

-- Policies for phones table (public read access)
CREATE POLICY "Anyone can view phones" ON phones
  FOR SELECT USING (true);

-- Policies for retailers table (public read access)
CREATE POLICY "Anyone can view retailers" ON retailers
  FOR SELECT USING (true);

-- Policies for prices table (public read access)
CREATE POLICY "Anyone can view prices" ON prices
  FOR SELECT USING (true);

-- Policies for deals table (public read access for active deals)
CREATE POLICY "Anyone can view active deals" ON deals
  FOR SELECT USING (is_active = true);

-- Policies for users table (users can only see their own data)
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (uid() = id);

-- Policies for price_alerts table (users can manage their own alerts)
CREATE POLICY "Users can view own alerts" ON price_alerts
  FOR SELECT USING (uid() = user_id);

CREATE POLICY "Users can create alerts" ON price_alerts
  FOR INSERT WITH CHECK (uid() = user_id);

CREATE POLICY "Users can update own alerts" ON price_alerts
  FOR UPDATE USING (uid() = user_id);

CREATE POLICY "Users can delete own alerts" ON price_alerts
  FOR DELETE USING (uid() = user_id);

-- Policies for reviews table
CREATE POLICY "Anyone can view reviews" ON reviews
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can create reviews" ON reviews
  FOR INSERT WITH CHECK (uid() = user_id);

CREATE POLICY "Users can update own reviews" ON reviews
  FOR UPDATE USING (uid() = user_id);

CREATE POLICY "Users can delete own reviews" ON reviews
  FOR DELETE USING (uid() = user_id);