
-- DEBRIEFED SUPABASE SCHEMA

-- 1. Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'paid')),
  analysis_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Note: No update policy for users on plan/analysis_count to prevent tampering.
-- These are updated via service_role in Edge Functions.

-- 2. Videos table
CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  storage_path TEXT NOT NULL,
  duration NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can access their own videos"
  ON videos FOR ALL
  USING (auth.uid() = user_id);

-- 3. Analyses table
CREATE TABLE analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id UUID REFERENCES videos(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  results_json JSONB NOT NULL,
  quality_level TEXT DEFAULT 'low' CHECK (quality_level IN ('low', 'high')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own analyses"
  ON analyses FOR SELECT
  USING (auth.uid() = user_id);

-- Inserts only via Edge Functions (using service_role)

-- 4. Subscriptions table
CREATE TABLE subscriptions (
  user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT,
  current_period_end TIMESTAMP WITH TIME ZONE
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own subscription status"
  ON subscriptions FOR SELECT
  USING (auth.uid() = user_id);

-- 5. Storage Buckets
-- Set up a bucket 'videos' and make it private.
-- Create RLS for storage:
-- CREATE POLICY "User video access" ON storage.objects FOR ALL USING (bucket_id = 'videos' AND auth.uid()::text = (storage.foldername(name))[1]);
