-- Portfolio Site — Seed Data
-- Sample projects and profile settings for development

-- ============================================================
-- Sample Projects
-- ============================================================
INSERT INTO public.projects (title, description, image_url, tech_stack, live_url, github_url, featured, sort_order)
VALUES
  (
    'CloudSync Dashboard',
    'Real-time cloud infrastructure monitoring dashboard with live metrics, alerting, and team collaboration. Handles 10K+ events/sec with sub-second latency.',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
    ARRAY['React', 'TypeScript', 'D3.js', 'WebSocket', 'Tailwind CSS'],
    'https://cloudsync-demo.example.com',
    'https://github.com/example/cloudsync',
    true,
    1
  ),
  (
    'Marketer AI',
    'AI-powered content generation platform that creates SEO-optimized blog posts, social media copy, and email campaigns using GPT-4 and custom fine-tuned models.',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600',
    ARRAY['Next.js', 'Python', 'FastAPI', 'OpenAI', 'PostgreSQL'],
    'https://marketer-ai.example.com',
    'https://github.com/example/marketer-ai',
    true,
    2
  ),
  (
    'DevFlow CLI',
    'Developer workflow automation tool that manages git branching strategies, PR templates, automated code reviews, and deployment pipelines from the terminal.',
    'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=600',
    ARRAY['Rust', 'CLI', 'GitHub API', 'TOML'],
    NULL,
    'https://github.com/example/devflow',
    true,
    3
  ),
  (
    'Recipe Graph',
    'Social recipe sharing platform with ingredient-based search, nutritional analysis, meal planning, and a recommendation engine powered by a knowledge graph.',
    'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600',
    ARRAY['Vue.js', 'Node.js', 'Neo4j', 'GraphQL', 'Docker'],
    'https://recipe-graph.example.com',
    'https://github.com/example/recipe-graph',
    false,
    4
  ),
  (
    'Pixel Palette',
    'Browser-based collaborative pixel art editor with real-time multiplayer, animation timeline, and sprite sheet export. Built for game developers and pixel artists.',
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600',
    ARRAY['Canvas API', 'TypeScript', 'Socket.io', 'Redis', 'Vite'],
    'https://pixel-palette.example.com',
    'https://github.com/example/pixel-palette',
    false,
    5
  );

-- ============================================================
-- Default Profile Settings (no owner_id — public profile for demo)
-- ============================================================
INSERT INTO public.profile_settings (name, bio, title, avatar_url, github_url, linkedin_url, twitter_url)
VALUES (
  'Alex Chen',
  'Full-stack developer passionate about building tools that make developers more productive. I specialize in React, TypeScript, and cloud-native architectures. When I''m not coding, you''ll find me contributing to open source or writing technical blog posts.',
  'Full-Stack Developer & Open Source Contributor',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
  'https://github.com/alexchen',
  'https://linkedin.com/in/alexchen',
  'https://twitter.com/alexchen'
);
