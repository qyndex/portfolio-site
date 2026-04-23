/** Row shape for the `projects` table. */
export interface Project {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  tech_stack: string[];
  live_url: string | null;
  github_url: string | null;
  featured: boolean;
  sort_order: number;
  created_at: string;
}

/** Row shape for the `contact_submissions` table. */
export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  status: 'unread' | 'read';
  created_at: string;
}

/** Row shape for the `profile_settings` table. */
export interface ProfileSettings {
  id: string;
  owner_id: string | null;
  name: string | null;
  bio: string | null;
  title: string | null;
  avatar_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  twitter_url: string | null;
  created_at: string;
  updated_at: string;
}
