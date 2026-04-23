import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';
import type { Project } from '../types/database';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProjects() {
      try {
        const { data, error: fetchError } = await supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true });

        if (!cancelled) {
          if (fetchError) {
            setError(fetchError.message);
          } else {
            setProjects((data as Project[]) ?? []);
          }
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError('Failed to load projects');
          setLoading(false);
        }
      }
    }

    fetchProjects();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="py-20 px-8" aria-label="Projects">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Loading projects">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow p-6 animate-pulse">
              <div className="h-40 bg-gray-200 rounded mb-4" />
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-full mb-4" />
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 rounded w-16" />
                <div className="h-6 bg-gray-200 rounded w-20" />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div role="alert" className="text-red-600 text-center py-8">
          <p>Could not load projects. Please try again later.</p>
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="text-gray-500 text-center py-8">No projects yet.</p>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow overflow-hidden"
            >
              {project.image_url && (
                <img
                  src={project.image_url}
                  alt={`${project.title} screenshot`}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
              )}
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  {project.featured && (
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs font-medium">
                      Featured
                    </span>
                  )}
                </div>
                {project.description && (
                  <p className="text-gray-600 mt-2">{project.description}</p>
                )}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-4">
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition-colors"
                      aria-label={`View ${project.title} live demo`}
                    >
                      Live Demo
                    </a>
                  )}
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-gray-800 text-sm font-medium transition-colors"
                      aria-label={`View ${project.title} source code`}
                    >
                      Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
