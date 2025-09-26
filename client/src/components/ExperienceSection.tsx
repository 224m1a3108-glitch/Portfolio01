import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Briefcase, Building } from 'lucide-react';

interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type: string;
}

const experienceData: ExperienceItem[] = [
  {
    id: '1',
    title: 'Data Analyst Intern',
    company: 'Rooman Technology',
    location: 'Bangalore, Karnataka',
    period: 'May 2025 - Jul 2025',
    type: 'Internship',
    description: [
      'Gained hands-on exposure to SQL and Python for data handling and reporting',
      'Explored structured data usage for meaningful business insights generation',
      'Assisted in dataset preparation, validation, and real-world case studies',
      'Strengthened analytical thinking, teamwork, and problem-solving skills',
      'Collaborated with experienced data scientists on live projects'
    ]
  },
  {
    id: '2',
    title: 'AI Intern',
    company: 'Skill Forge',
    location: 'Remote',
    period: 'Aug 2023 - Oct 2023',
    type: 'Internship',
    description: [
      'Participated in online AI internship focused on Python development',
      'Gained practical exposure to ML libraries and software development lifecycle',
      'Contributed to collaborative coding sessions and real-time AI applications',
      'Applied coding standards while working in team environment',
      'Built and deployed machine learning models for real-world applications'
    ]
  }
];

export default function ExperienceSection() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">Work Experience</h2>
        <p className="text-xl text-muted-foreground">Professional internships and practical learning</p>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

        <div className="space-y-12">
          {experienceData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative flex items-start gap-6"
            >
              {/* Timeline node */}
              <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-primary rounded-full border-4 border-background shadow-lg">
                <Briefcase size={20} className="text-primary-foreground" />
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-primary opacity-30 animate-pulse" />
              </div>

              {/* Content card */}
              <Card className="flex-1 group hover-elevate transition-all duration-300" data-testid={`card-experience-${item.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-lg text-primary font-medium">{item.company}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="mb-2 border-primary/30 text-primary">
                        {item.type}
                      </Badge>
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
                    <div className="flex items-center gap-2">
                      <Building size={16} />
                      <span>{item.company}</span>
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
          ))}
        </div>
      </div>
    </section>
  );
}