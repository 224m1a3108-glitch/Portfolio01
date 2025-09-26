import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, GraduationCap, Award } from 'lucide-react';

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  description: string[];
  status?: string;
}

const educationData: EducationItem[] = [
  {
    id: '1',
    degree: 'B.Tech Computer Science',
    institution: 'Vemu Institute of Technology',
    location: 'Chittoor, Andhra Pradesh',
    period: '2022 - 2026',
    gpa: '7.7/10',
    status: 'Currently Pursuing',
    description: [
      'Specialized in software development, algorithms, and data structures',
      'Completed coursework in AI, machine learning, and database systems',
      'Active participation in coding competitions and technical workshops',
      'Strong foundation in computer science fundamentals and emerging technologies'
    ]
  },
  {
    id: '2',
    degree: 'Intermediate MPC',
    institution: 'Sri Chaitanya Junior College',
    location: 'Tirupati, Andhra Pradesh',
    period: '2020 - 2022',
    gpa: '7.5/10',
    description: [
      'Mathematics, Physics, Chemistry specialization',
      'Strong foundation in analytical thinking and problem-solving',
      'Developed mathematical reasoning skills essential for programming',
      'Excellent performance in competitive examinations'
    ]
  }
];

export default function EducationSection() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">Education</h2>
        <p className="text-xl text-muted-foreground">Academic journey and learning milestones</p>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-chart-2 via-chart-2/50 to-transparent" />

        <div className="space-y-12">
          {educationData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative flex items-start gap-6"
            >
              {/* Timeline node */}
              <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-chart-2 rounded-full border-4 border-background shadow-lg">
                <GraduationCap size={20} className="text-background" />
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-full bg-chart-2 opacity-30 animate-pulse" />
              </div>

              {/* Content card */}
              <Card className="flex-1 group hover-elevate transition-all duration-300" data-testid={`card-education-${item.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-chart-2 transition-colors">
                        {item.degree}
                      </h3>
                      <p className="text-lg text-chart-2 font-medium">{item.institution}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="mb-2 bg-chart-2/10 text-chart-2 border-chart-2/20">
                        Education
                      </Badge>
                      {item.status && (
                        <p className="text-sm text-muted-foreground">{item.status}</p>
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
                    <div className="flex items-center gap-2">
                      <Award size={16} />
                      <span>GPA: {item.gpa}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {item.description.map((desc, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-foreground">
                        <div className="w-1 h-1 bg-chart-2 rounded-full mt-2 flex-shrink-0" />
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