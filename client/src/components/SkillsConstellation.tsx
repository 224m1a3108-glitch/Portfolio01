import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/badge';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number; // 1-5
  x: number;
  y: number;
  connections: string[];
}

const skillsData: Skill[] = [
  { id: '1', name: 'Python', category: 'Programming', level: 5, x: 0.3, y: 0.2, connections: ['2', '3', '5', '6'] },
  { id: '2', name: 'C', category: 'Programming', level: 4, x: 0.5, y: 0.15, connections: ['1'] },
  { id: '3', name: 'HTML', category: 'Web Tech', level: 4, x: 0.7, y: 0.3, connections: ['1', '4'] },
  { id: '4', name: 'CSS', category: 'Web Tech', level: 4, x: 0.8, y: 0.4, connections: ['3'] },
  { id: '5', name: 'NumPy', category: 'Libraries', level: 4, x: 0.2, y: 0.4, connections: ['1', '6', '7'] },
  { id: '6', name: 'Pandas', category: 'Libraries', level: 4, x: 0.4, y: 0.5, connections: ['1', '5', '7'] },
  { id: '7', name: 'TensorFlow', category: 'AI/ML', level: 4, x: 0.15, y: 0.6, connections: ['5', '6', '8'] },
  { id: '8', name: 'Keras', category: 'AI/ML', level: 4, x: 0.35, y: 0.7, connections: ['7'] },
  { id: '9', name: 'MySQL', category: 'Database', level: 4, x: 0.6, y: 0.6, connections: ['10'] },
  { id: '10', name: 'SQL', category: 'Database', level: 5, x: 0.75, y: 0.7, connections: ['9'] },
  { id: '11', name: 'Git', category: 'Tools', level: 4, x: 0.5, y: 0.8, connections: ['12'] },
  { id: '12', name: 'VS Code', category: 'Tools', level: 5, x: 0.65, y: 0.85, connections: ['11'] },
];

const categoryColors = {
  'Programming': '#00D4FF',
  'Web Tech': '#10B981',
  'Libraries': '#8B5CF6',
  'AI/ML': '#F59E0B',
  'Database': '#EF4444',
  'Tools': '#6B7280'
};

export default function SkillsConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    const drawConnections = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      skillsData.forEach(skill => {
        const skillX = skill.x * canvas.width;
        const skillY = skill.y * canvas.height;
        
        skill.connections.forEach(connId => {
          const connectedSkill = skillsData.find(s => s.id === connId);
          if (connectedSkill) {
            const connX = connectedSkill.x * canvas.width;
            const connY = connectedSkill.y * canvas.height;
            
            const isHighlighted = hoveredSkill === skill.id || hoveredSkill === connId;
            
            ctx.strokeStyle = isHighlighted 
              ? 'rgba(0, 212, 255, 0.8)' 
              : 'rgba(0, 212, 255, 0.2)';
            ctx.lineWidth = isHighlighted ? 2 : 1;
            ctx.beginPath();
            ctx.moveTo(skillX, skillY);
            ctx.lineTo(connX, connY);
            ctx.stroke();
          }
        });
      });
    };

    drawConnections();
  }, [dimensions, hoveredSkill]);

  const getSkillPosition = (skill: Skill) => ({
    left: `${skill.x * 100}%`,
    top: `${skill.y * 100}%`,
  });

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Technologies</h2>
        <p className="text-xl text-muted-foreground">My technical expertise constellation</p>
      </motion.div>

      <div className="mb-12">
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {Object.entries(categoryColors).map(([category, color]) => (
            <Badge 
              key={category} 
              variant="outline" 
              className="text-sm"
              style={{ borderColor: color, color: color }}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full h-96 border border-border/30 rounded-lg overflow-hidden bg-card/30"
        data-testid="skills-constellation"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
        />
        
        {skillsData.map((skill, index) => (
          <SkillNode
            key={skill.id}
            skill={skill}
            index={index}
            position={getSkillPosition(skill)}
            isHovered={hoveredSkill === skill.id}
            onHover={() => setHoveredSkill(skill.id)}
            onLeave={() => setHoveredSkill(null)}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {Object.entries(
          skillsData.reduce((acc, skill) => {
            if (!acc[skill.category]) acc[skill.category] = [];
            acc[skill.category].push(skill);
            return acc;
          }, {} as Record<string, Skill[]>)
        ).map(([category, skills]) => (
          <SkillCategory key={category} category={category} skills={skills} />
        ))}
      </motion.div>
    </section>
  );
}

function SkillNode({ 
  skill, 
  index, 
  position, 
  isHovered, 
  onHover, 
  onLeave 
}: { 
  skill: Skill; 
  index: number;
  position: { left: string; top: string };
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const categoryColor = categoryColors[skill.category as keyof typeof categoryColors];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
      style={position}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      data-testid={`skill-node-${skill.id}`}
    >
      <div 
        className={`
          w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300
          ${isHovered ? 'scale-125 shadow-lg' : 'scale-100'}
        `}
        style={{ 
          borderColor: categoryColor,
          backgroundColor: isHovered ? `${categoryColor}20` : 'transparent'
        }}
      >
        <div 
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: categoryColor }}
        />
        
        {/* Skill level indicator */}
        <div className="absolute -bottom-1 -right-1 flex gap-0.5">
          {[...Array(skill.level)].map((_, i) => (
            <div 
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: categoryColor }}
            />
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg px-3 py-2 z-10 whitespace-nowrap shadow-lg"
        >
          <p className="text-sm font-medium text-foreground">{skill.name}</p>
          <p className="text-xs text-muted-foreground">{skill.category}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

function SkillCategory({ category, skills }: { category: string; skills: Skill[] }) {
  const categoryColor = categoryColors[category as keyof typeof categoryColors];

  return (
    <div className="space-y-3">
      <h3 
        className="font-semibold text-lg"
        style={{ color: categoryColor }}
      >
        {category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skills.map(skill => (
          <Badge 
            key={skill.id}
            variant="outline"
            className="text-xs"
            style={{ borderColor: categoryColor, color: categoryColor }}
          >
            {skill.name}
            <span className="ml-1 opacity-60">
              {'★'.repeat(skill.level)}
            </span>
          </Badge>
        ))}
      </div>
    </div>
  );
}