-- Portfolio Site — Initial Schema
-- Tables: projects, contact_submissions, profile_settings

-- ============================================================
-- Projects — portfolio entries visible to all visitors
-- ============================================================
CREATE TABLE IF NOT EXISTS public.projects (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text NOT NULL,
  description text,
  image_url   text,
  tech_stack  text[] DEFAULT '{}',
  live_url    text,
  github_url  text,
  featured    boolean NOT NULL DEFAULT false,
  sort_order  int NOT NULL DEFAULT 0,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Anyone can read projects (public portfolio)
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are viewable by everyone"
  ON public.projects FOR SELECT
  USING (true);

CREATE POLICY "Only authenticated users can manage projects"
  ON public.projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================================
-- Contact Submissions — messages from the public form
-- ============================================================
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name       text NOT NULL,
  email      text NOT NULL,
  message    text NOT NULL,
  status     text NOT NULL DEFAULT 'unread',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone can insert (public contact form)
CREATE POLICY "Anyone can submit contact form"
  ON public.contact_submissions FOR INSERT
  WITH CHECK (true);

-- Only authenticated users (portfolio owner) can read
CREATE POLICY "Only authenticated users can read submissions"
  ON public.contact_submissions FOR SELECT
  USING (auth.role() = 'authenticated');

-- Only authenticated users can update (mark as read)
CREATE POLICY "Only authenticated users can update submissions"
  ON public.contact_submissions FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- ============================================================
-- Profile Settings — portfolio owner's personal info
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profile_settings (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id     uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name         text,
  bio          text,
  title        text,
  avatar_url   text,
  github_url   text,
  linkedin_url text,
  twitter_url  text,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profile_settings ENABLE ROW LEVEL SECURITY;

-- Anyone can read profile (public portfolio)
CREATE POLICY "Profile is viewable by everyone"
  ON public.profile_settings FOR SELECT
  USING (true);

-- Only the owner can update their profile
CREATE POLICY "Owner can update their profile"
  ON public.profile_settings FOR UPDATE
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Authenticated users can insert profile"
  ON public.profile_settings FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');
