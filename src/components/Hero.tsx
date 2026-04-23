import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import type { ProfileSettings } from '../types/database';

const fallbackProfile: Pick<ProfileSettings, 'name' | 'bio' | 'title' | 'github_url' | 'linkedin_url' | 'twitter_url'> = {
  name: "Hi, I'm a Developer",
  bio: 'Building great things with code.',
  title: null,
  github_url: null,
  linkedin_url: null,
  twitter_url: null,
};

export default function Hero() {
  const [profile, setProfile] = useState<ProfileSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProfile() {
      try {
        const { data, error: fetchError } = await supabase
          .from('profile_settings')
          .select('*')
          .limit(1)
          .single();

        if (!cancelled) {
          if (fetchError) {
            // Not-found is acceptable — use fallback
            if (fetchError.code === 'PGRST116') {
              setProfile(null);
            } else {
              setError(fetchError.message);
            }
          } else {
            setProfile(data as ProfileSettings);
          }
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError('Failed to load profile');
          setLoading(false);
        }
      }
    }

    fetchProfile();
    return () => { cancelled = true; };
  }, []);

  const display = profile ?? fallbackProfile;

  return (
    <section className="min-h-screen flex items-center justify-center px-4" aria-label="Hero">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-2xl"
      >
        {loading ? (
          <div className="animate-pulse space-y-4" aria-label="Loading profile">
            <div className="h-12 bg-gray-200 rounded w-3/4 mx-auto" />
            <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto" />
            <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto" />
          </div>
        ) : error ? (
          <div role="alert" className="text-red-600">
            <p>Could not load profile. Please try again later.</p>
          </div>
        ) : (
          <>
            {profile?.avatar_url && (
              <img
                src={profile.avatar_url}
                alt={`${display.name ?? 'Profile'} avatar`}
                className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
              />
            )}
            <h1 className="text-5xl font-bold">{display.name}</h1>
            {display.title && (
              <p className="text-xl text-indigo-600 mt-2 font-medium">{display.title}</p>
            )}
            <p className="text-xl text-gray-600 mt-4">{display.bio}</p>
            <div className="flex justify-center gap-4 mt-6">
              {display.github_url && (
                <a
                  href={display.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  aria-label="GitHub profile"
                >
                  GitHub
                </a>
              )}
              {display.linkedin_url && (
                <a
                  href={display.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  aria-label="LinkedIn profile"
                >
                  LinkedIn
                </a>
              )}
              {display.twitter_url && (
                <a
                  href={display.twitter_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                  aria-label="Twitter profile"
                >
                  Twitter
                </a>
              )}
            </div>
          </>
        )}
      </motion.div>
    </section>
  );
}
