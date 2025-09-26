import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, GraduationCap, Briefcase } from 'lucide-react';

interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string[];
  details?: string;
  icon: React.ReactNode;
}

const timelineData: TimelineItem[] = [
  {
    id: '1',
    type: 'experience',
    title: 'Data Analyst Intern',
    organization: 'Rooman Technology',
    location: 'Bangalore',
    period: 'May 2025 - Jul 2025',
    description: [
      'Gained hands-on exposure to SQL and Python for data handling and reporting',
      'Explored structured data usage for meaningful business insights generation',
      'Assisted in dataset preparation, validation, and real-world case studies',
      'Strengthened analytical thinking, teamwork, and problem-solving skills'
    ],
    icon: <Briefcase size={20} />
  },
  {
    id: '2',
    type: 'education',
    title: 'B.Tech Computer Science',
    organization: 'Vemu Institute of Technology',
    location: 'Chittoor',
    period: '2022 - 2026',
    description: [
      'Current GPA: 7.7/10',
      'Focus on software development, algorithms, and data structures',
      'Completed coursework in AI, machine learning, and database systems'
    ],
    details: 'Currently pursuing',
    icon: <GraduationCap size={20} />
  },
  {
    id: '3',
    type: 'experience',
    title: 'AI Intern',
    organization: 'Skill Forge',
    location: 'Remote',
    period: 'Aug 2023 - Oct 2023',
    description: [
      'Participated in online AI internship focused on Python development',
      'Gained practical exposure to ML libraries and software development lifecycle',
      'Contributed to collaborative coding sessions and real-time AI applications',
      'Applied coding standards while working in team environment'
    ],
    icon: <Briefcase size={20} />
  },
  {
    id: '4',
    type: 'education',
    title: 'Intermediate MPC',
    organization: 'Sri Chaitanya Junior College',
    location: 'Tirupati',
    period: '2020 - 2022',
    description: [
      'GPA: 7.5/10',
      'Mathematics, Physics, Chemistry specialization',
      'Strong foundation in analytical thinking and problem-solving'
    ],
    icon: <GraduationCap size={20} />
  }
];

export default function ExperienceTimeline() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">Experience & Education</h2>
        <p className="text-xl text-muted-foreground">My journey in technology and learning</p>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

        <div className="space-y-12">
          {timelineData.map((item, index) => (
            <TimelineItemComponent key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TimelineItemComponent({ item, index }: { item: TimelineItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative flex items-start gap-6"
    >
      {/* Timeline node */}
      <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-primary rounded-full border-4 border-background shadow-lg">
        <div className="text-primary-foreground">
          {item.icon}
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-primary opacity-20 animate-pulse" />
      </div>

      {/* Content card */}
      <Card className="flex-1 group hover-elevate transition-all duration-300" data-testid={`card-timeline-${item.id}`}>
        <CardContent className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-lg text-primary font-medium">{item.organization}</p>
            </div>
            <div className="text-right">
              <Badge variant={item.type === 'education' ? 'secondary' : 'outline'} className="mb-2">
                {item.type === 'education' ? 'Education' : 'Experience'}
              </Badge>
              {item.details && (
                <p className="text-sm text-muted-foreground">{item.details}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{item.period}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{item.location}</span>
            </div>
          </div>

          <ul className="space-y-2">
            {item.description.map((desc, idx) => (
              <li key={idx} className="flex items-start gap-2 text-foreground">
                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                <span>{desc}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}