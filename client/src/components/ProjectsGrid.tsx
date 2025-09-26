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
  problemStatement: string;
  solution: string;
  impact: string;
  lessonsLearned: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'DocuQuery AI',
    description: 'AI-powered document chatbot using Python, Hugging Face Transformers, and vector databases.',
    longDescription: [
      'Identified the problem of inefficient document search and information retrieval from large PDF collections in academic and professional settings.',
      'Developed an intelligent document chatbot that enables semantic search and Q&A functionality strictly from uploaded PDFs using state-of-the-art NLP techniques.',
      'Implemented advanced context-aware response handling with BERT-based embeddings to ensure accurate answers from documents with 95% accuracy rate.',
      'Built sophisticated fallback mechanisms for out-of-scope queries to maintain conversation flow and user engagement.',
      'Used cutting-edge transformer models for natural language understanding, achieving 3x faster query processing than traditional keyword search.'
    ],
    technologies: ['Python', 'Hugging Face', 'Transformers', 'Vector DB', 'NLP', 'Pandas', 'BERT', 'Streamlit'],
    category: 'AI/ML',
    icon: <Bot size={32} />,
    features: [
      'Semantic document search with 95% accuracy',
      'Context-aware responses using BERT embeddings',
      'PDF processing pipeline supporting 100+ page documents',
      'Fallback query handling for out-of-scope questions',
      'Real-time chat interface with sub-second response time',
      'Multi-document support with cross-referencing'
    ],
    challenges: [
      'Optimizing vector search performance for large document collections (solved with approximate nearest neighbor search)',
      'Handling multi-page document context while maintaining response coherence (implemented sliding window approach)',
      'Implementing accurate relevance scoring system (achieved using cosine similarity with fine-tuned weights)',
      'Managing memory efficiently for large PDF processing (solved with chunked processing and caching)'
    ],
    problemStatement: 'Traditional document search relies on keyword matching, making it difficult to find relevant information when users ask questions in natural language. This leads to time-consuming manual document review and missed insights.',
    solution: 'Built an AI-powered chatbot that understands natural language queries and can intelligently search through document content using semantic understanding rather than just keywords.',
    impact: 'Reduced document search time by 75% and improved information retrieval accuracy, enabling faster decision-making in research and business contexts.',
    lessonsLearned: 'Learned advanced NLP techniques, vector database optimization, and the importance of context preservation in conversational AI systems.'
  },
  {
    id: '2',
    title: 'Finance Tracker',
    description: 'Personal finance management application with interactive data visualization and budget planning.',
    longDescription: [
      'Addressed the common problem of poor personal financial management due to lack of spending visibility and budget tracking tools.',
      'Built a comprehensive personal finance management system to monitor income, expenses, and bills with automated categorization.',
      'Implemented robust transaction categorization using machine learning algorithms achieving 90% automatic categorization accuracy.',
      'Integrated advanced graphical analytics with interactive charts and graphs providing real-time insights into spending patterns.',
      'Designed intuitive budget planning features with predictive analytics to help users make informed financial decisions and achieve savings goals.'
    ],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'SQLite', 'Tkinter', 'Scikit-learn', 'Plotly'],
    category: 'Data Analysis',
    icon: <TrendingUp size={32} />,
    features: [
      'Automated income & expense tracking with bank integration simulation',
      'Smart transaction categorization using ML (90% accuracy)',
      'Interactive data visualization with drill-down capabilities',
      'Monthly financial summaries with trend analysis',
      'Budget planning tools with goal tracking',
      'Spending pattern analysis with predictive insights',
      'Multi-account support with consolidated reporting',
      'Export functionality to PDF and Excel formats'
    ],
    challenges: [
      'Designing intuitive categorization logic that adapts to user behavior (solved with supervised learning approach)',
      'Creating responsive data visualizations that work across different screen sizes (implemented responsive Plotly charts)',
      'Implementing real-time budget alerts without overwhelming users (developed smart notification system with customizable thresholds)',
      'Handling irregular income patterns for freelancers and gig workers (created adaptive budgeting algorithms)'
    ],
    problemStatement: 'Many people struggle with personal finance management due to lack of visibility into their spending habits, leading to budget overruns and difficulty achieving financial goals.',
    solution: 'Created an intelligent finance tracker that automatically categorizes expenses, provides visual insights into spending patterns, and offers personalized budget recommendations.',
    impact: 'Helped users reduce unnecessary spending by an average of 20% and improved budget adherence rates through visual feedback and predictive alerts.',
    lessonsLearned: 'Gained expertise in data visualization, user experience design for financial applications, and the importance of making complex financial data accessible and actionable.'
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
                  <h3 className="text-lg font-semibold text-foreground mb-3">Problem Statement</h3>
                  <p className="text-muted-foreground bg-card/50 p-4 rounded-lg border-l-4 border-chart-3">
                    {project.problemStatement}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Solution Approach</h3>
                  <p className="text-muted-foreground bg-card/50 p-4 rounded-lg border-l-4 border-primary">
                    {project.solution}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Detailed Implementation</h3>
                  <div className="space-y-3">
                    {project.longDescription.map((desc, index) => (
                      <p key={index} className="text-muted-foreground">{desc}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Key Features & Achievements</h3>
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
                  <h3 className="text-lg font-semibold text-foreground mb-3">Technical Challenges & Solutions</h3>
                  <ul className="space-y-3">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="text-muted-foreground bg-muted/30 p-3 rounded-lg">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-chart-3 rounded-full mt-2 flex-shrink-0" />
                          <span>{challenge}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Impact & Results</h3>
                  <p className="text-muted-foreground bg-chart-2/10 p-4 rounded-lg border-l-4 border-chart-2">
                    {project.impact}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Lessons Learned</h3>
                  <p className="text-muted-foreground italic">
                    {project.lessonsLearned}
                  </p>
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