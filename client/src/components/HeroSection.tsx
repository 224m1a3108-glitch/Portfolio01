import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import ParticleBackground from './ParticleBackground';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function HeroSection() {
  const [glitchText, setGlitchText] = useState("GIRIDHAR K");
  const [showTypewriter, setShowTypewriter] = useState(false);
  const typewriterText = "Computer Science Engineer | AI Enthusiast | Problem Solver";

  useEffect(() => {
    // Glitch effect on the name
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    let glitchInterval: NodeJS.Timeout;

    const startGlitch = () => {
      let iteration = 0;
      glitchInterval = setInterval(() => {
        const originalText = "GIRIDHAR K";
        let glitched = "";
        
        for (let i = 0; i < originalText.length; i++) {
          if (iteration > i) {
            glitched += originalText[i];
          } else {
            glitched += glitchChars[Math.floor(Math.random() * glitchChars.length)];
          }
        }
        
        setGlitchText(glitched);
        iteration++;
        
        if (iteration > originalText.length + 5) {
          clearInterval(glitchInterval);
          setGlitchText("GIRIDHAR K");
          setShowTypewriter(true);
        }
      }, 100);
    };

    const timer = setTimeout(startGlitch, 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(glitchInterval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold text-foreground mb-6 font-mono tracking-wider">
            <span className="text-primary" style={{ textShadow: '0 0 10px #00D4FF, 0 0 20px #00D4FF, 0 0 30px #00D4FF' }}>
              {glitchText}
            </span>
          </h1>
        </motion.div>

        {showTypewriter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <TypewriterText text={typewriterText} />
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Passionate about building AI-powered solutions and creating innovative software experiences. 
          Currently pursuing B.Tech in Computer Science with expertise in Python, Machine Learning, and Data Analysis.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <Button 
            size="lg" 
            className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-view-projects"
            onClick={() => console.log('View Projects clicked')}
          >
            <span className="relative z-10">View My Projects</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="group border-primary text-primary hover:bg-primary/10"
            data-testid="button-contact"
            onClick={() => console.log('Contact clicked')}
          >
            Get In Touch
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex gap-6 justify-center"
        >
          <SocialIcon href="mailto:giridhar.cseai@gmail.com" icon={<Mail size={24} />} label="Email" />
          <SocialIcon href="https://linkedin.com" icon={<Linkedin size={24} />} label="LinkedIn" />
          <SocialIcon href="https://github.com" icon={<Github size={24} />} label="GitHub" />
        </motion.div>
      </div>
    </section>
  );
}

function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(currentIndex + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, text]);

  return (
    <p className="text-2xl text-primary mb-8 font-mono">
      {displayText}
      <span className="animate-pulse">|</span>
    </p>
  );
}

function SocialIcon({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-12 h-12 border border-primary/30 rounded-lg flex items-center justify-center text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300 hover-elevate"
      data-testid={`link-${label.toLowerCase()}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {icon}
    </motion.a>
  );
}