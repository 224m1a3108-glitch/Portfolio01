import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  level: string;
  description: string;
  verificationUrl?: string;
  skills: string[];
  icon: React.ReactNode;
}

const certifications: Certification[] = [
  {
    id: '1',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    date: '2024',
    level: 'Basic',
    description: 'Certified in fundamental SQL concepts including queries, joins, and data manipulation.',
    verificationUrl: 'https://hackerrank.com',
    skills: ['SQL', 'Database Queries', 'Data Filtering', 'JOIN Operations'],
    icon: <Award size={24} />
  },
  {
    id: '2',
    title: 'Introduction to IoT',
    issuer: 'NPTEL',
    date: '2024',
    level: 'Intermediate',
    description: 'Comprehensive course covering Internet of Things fundamentals, protocols, and applications.',
    skills: ['IoT Concepts', 'Sensors', 'Communication Protocols', 'Embedded Systems'],
    icon: <Award size={24} />
  },
  {
    id: '3',
    title: 'Foundation of Python',
    issuer: 'Infosys Springboard',
    date: '2023',
    level: 'Beginner',
    description: 'Strong foundation in Python programming covering syntax, data structures, and basic algorithms.',
    skills: ['Python Programming', 'Data Structures', 'Control Flow', 'Functions'],
    icon: <Award size={24} />
  },
  {
    id: '4',
    title: 'AI Essentials',
    issuer: 'Google',
    date: '2024',
    level: 'Intermediate',
    description: 'Essential artificial intelligence concepts and practical applications in modern technology.',
    skills: ['Machine Learning', 'AI Fundamentals', 'Neural Networks', 'Data Science'],
    icon: <Award size={24} />
  },
  {
    id: '5',
    title: 'AI Foundations Associate',
    issuer: 'Oracle',
    date: '2024',
    level: 'Associate',
    description: 'Professional certification in AI foundations covering enterprise AI solutions and implementation.',
    skills: ['Enterprise AI', 'Cloud AI Services', 'AI Strategy', 'Implementation'],
    icon: <Award size={24} />
  }
];

export default function CertificationsSection() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">Certifications & Achievements</h2>
        <p className="text-xl text-muted-foreground">Professional certifications validating my technical expertise</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <CertificationCard key={cert.id} certification={cert} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <p className="text-muted-foreground mb-4">
          Continuously learning and earning certifications to stay current with technology trends
        </p>
        <div className="flex justify-center items-center gap-2 text-primary">
          <CheckCircle size={20} />
          <span className="font-semibold">5 Professional Certifications Earned</span>
        </div>
      </motion.div>
    </section>
  );
}

function CertificationCard({ certification, index }: { certification: Certification; index: number }) {
  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner': return 'bg-chart-2/10 text-chart-2 border-chart-2/20';
      case 'intermediate': return 'bg-chart-3/10 text-chart-3 border-chart-3/20';
      case 'associate': 
      case 'advanced': return 'bg-primary/10 text-primary border-primary/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card 
        className="group hover-elevate transition-all duration-300 h-full border-border/50 hover:border-primary/30"
        data-testid={`card-certification-${certification.id}`}
      >
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
              {certification.icon}
            </div>
            {certification.verificationUrl && (
              <a
                href={certification.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                data-testid={`link-verify-${certification.id}`}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>

          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {certification.title}
          </h3>

          <div className="flex items-center justify-between mb-3">
            <p className="text-primary font-medium">{certification.issuer}</p>
            <Badge variant="outline" className={getLevelColor(certification.level)}>
              {certification.level}
            </Badge>
          </div>

          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {certification.description}
          </p>

          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">
              Earned: {certification.date}
            </p>

            <div className="flex flex-wrap gap-1">
              {certification.skills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {certification.skills.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{certification.skills.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}