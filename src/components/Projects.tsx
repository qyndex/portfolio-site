import { motion } from 'framer-motion';

interface Project { title: string; description: string; tech: string[] }

const projects: Project[] = [
  { title: 'Project Alpha', description: 'A web application built with React.', tech: ['React', 'TypeScript'] },
  { title: 'Project Beta', description: 'A mobile-first dashboard.', tech: ['Vite', 'Tailwind'] },
];

export default function Projects() {
  return (
    <section className="py-20 px-8">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <motion.div key={p.title} whileHover={{ scale: 1.02 }} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-600 mt-2">{p.description}</p>
            <div className="flex gap-2 mt-4">
              {p.tech.map((t) => <span key={t} className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-sm">{t}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
