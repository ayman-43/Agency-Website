import { MarqueeText } from '@/components/MarqueeText';
import { ProjectCard } from '@/components/ProjectCard';

const featuredProjects = [
  {
    id: 'doodlenath',
    name: 'Doodlenath',
    description:
      'A vibrant illustration portfolio and commission platform for a professional artist — featuring wedding invites, caricatures, and concept art showcase with seamless inquiry flow.',
    image: '/assets/projects/doodlenath.png',
    link: 'https://doodlenathin.wixsite.com/mysite',
    techStack: [
      'Wix',
      'Custom Design',
      'SEO Optimization',
      'Responsive Layout',
      'Commission System',
      'Email Integration',
    ],
  },
  {
    id: 'royalecamera',
    name: 'Royale Camera',
    description:
      'A premium photography & videography business website for Bangalore\'s top wedding and event photographers — featuring service showcases, visual galleries, and WhatsApp booking integration.',
    image: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=80&auto=format',
    link: 'https://www.royalecamera.com',
    techStack: [
      'Wix',
      'Custom Design',
      'SEO Optimization',
      'Responsive Layout',
      'Gallery System',
      'WhatsApp Integration',
    ],
  },
];

export function ProjectsSection() {
  return (
    <section className="relative py-12 sm:py-20 bg-black overflow-hidden">
      {/* Marquee Header */}
      <div className="mb-8">
        <MarqueeText text="PROJECTS" direction="right" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} featured />
        ))}
      </div>
    </section>
  );
}
