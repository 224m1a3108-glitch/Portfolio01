import { motion } from 'framer-motion';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, X, Bot, TrendingUp } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string[];
  technologies: string[];
  category: string;
  icon: React.ReactNode;
  features: string[];
  challenges: string[];
}

const projects: Project[] = [
  {
    id: '1',
    title: 'DocuQuery AI',
    description: 'AI-powered document chatbot using Python, Hugging Face Transformers, and vector databases.',
    longDescription: [
      'Developed an intelligent document chatbot that enables semantic search and Q&A functionality strictly from uploaded PDFs.',
      'Implemented advanced context-aware response handling to ensure accurate answers from documents.',
      'Built fallback mechanisms for out-of-scope queries to maintain conversation flow.',
      'Used cutting-edge transformer models for natural language understanding and processing.'
    ],
    technologies: ['Python', 'Hugging Face', 'Transformers', 'Vector DB', 'NLP', 'Pandas'],
    category: 'AI/ML',
    icon: <Bot size={32} />,
    features: [
      'Semantic document search',
      'Context-aware responses',
      'PDF processing pipeline',
      'Fallback query handling',
      'Real-time chat interface'
    ],
    challenges: [
      'Optimizing vector search performance',
      'Handling multi-page document context',
      'Implementing accurate relevance scoring'
    ]
  },
  {
    id: '2',
    title: 'Finance Tracker',
    description: 'Personal finance management application with interactive data visualization and budget planning.',
    longDescription: [
      'Built a comprehensive personal finance management system to monitor income, expenses, and bills.',
      'Implemented robust transaction categorization and tracking system for accurate financial summaries.',
      'Integrated advanced graphical analytics with charts and graphs for spending pattern insights.',
      'Designed intuitive budget planning features to help users make informed financial decisions.'
    ],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'SQLite', 'Tkinter'],
    category: 'Data Analysis',
    icon: <TrendingUp size={32} />,
    features: [
      'Income & expense tracking',
      'Transaction categorization',
      'Interactive data visualization',
      'Monthly financial summaries',
      'Budget planning tools',
      'Spending pattern analysis'
    ],
    challenges: [
      'Designing intuitive categorization logic',
      'Creating responsive data visualizations',
      'Implementing real-time budget alerts'
    ]
  }
];

export default function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
        <p className="text-xl text-muted-foreground">Innovative solutions built with cutting-edge technology</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({ project, index, onSelect }: { 
  project: Project; 
  index: number; 
  onSelect: () => void; 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -10,
        rotateX: -5,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      className="perspective-1000"
    >
      <Card 
        className="group cursor-pointer overflow-hidden hover-elevate border-border/50 hover:border-primary/50 transition-all duration-500"
        onClick={onSelect}
        data-testid={`card-project-${project.id}`}
      >
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300">
              {project.icon}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <Badge variant="secondary" className="mt-1">
                {project.category}
              </Badge>
            </div>
          </div>

          <p className="text-muted-foreground mb-6 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.technologies.length - 4} more
              </Badge>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 group/btn"
              onClick={(e) => {
                e.stopPropagation();
                console.log(`View ${project.title} details`);
              }}
              data-testid={`button-view-${project.id}`}
            >
              <ExternalLink size={16} className="mr-2 group-hover/btn:rotate-45 transition-transform" />
              View Details
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                console.log(`View ${project.title} source`);
              }}
              data-testid={`button-github-${project.id}`}
            >
              <Github size={16} />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="max-w-4xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="border-border">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  {project.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{project.title}</h2>
                  <Badge variant="secondary">{project.category}</Badge>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-modal">
                <X size={24} />
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Overview</h3>
                  <div className="space-y-3">
                    {project.longDescription.map((desc, index) => (
                      <p key={index} className="text-muted-foreground">{desc}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Technical Challenges</h3>
                  <ul className="space-y-2">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-chart-3 rounded-full" />
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button className="w-full" data-testid={`button-live-demo-${project.id}`}>
                    <ExternalLink size={16} className="mr-2" />
                    Live Demo
                  </Button>
                  <Button variant="outline" className="w-full" data-testid={`button-source-code-${project.id}`}>
                    <Github size={16} className="mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}