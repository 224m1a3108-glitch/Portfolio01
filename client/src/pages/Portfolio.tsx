import { useEffect, useState } from 'react';
import CustomCursor from '@/components/CustomCursor';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import EducationSection from '@/components/EducationSection';
import CertificationsSection from '@/components/CertificationsSection';
import ProjectsGrid from '@/components/ProjectsGrid';
import SkillsConstellation from '@/components/SkillsConstellation';
import ContactForm from '@/components/ContactForm';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';

export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Set dark mode by default for the super black theme
    document.documentElement.classList.add('dark');
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Custom Cursor */}
      <CustomCursor />
      

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-primary">GK</div>
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="#home">Home</NavLink>
              <NavLink href="#experience">Experience</NavLink>
              <NavLink href="#education">Education</NavLink>
              <NavLink href="#certifications">Certifications</NavLink>
              <NavLink href="#projects">Projects</NavLink>
              <NavLink href="#skills">Skills</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative">
        <section id="home">
          <HeroSection />
        </section>
        
        <section id="experience" className="bg-card/30">
          <ExperienceSection />
        </section>
        
        <section id="education">
          <EducationSection />
        </section>
        
        <section id="certifications" className="bg-card/30">
          <CertificationsSection />
        </section>
        
        <section id="projects">
          <ProjectsGrid />
        </section>
        
        <section id="skills" className="bg-card/30">
          <SkillsConstellation />
        </section>
        
        <section id="contact">
          <ContactForm />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-muted-foreground mb-4">
            © 2025 Giridhar K. Designed with passion for technology and innovation.
          </p>
          <p className="text-sm text-muted-foreground/70">
            Built with React, TypeScript, Tailwind CSS, and Framer Motion
          </p>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className="text-muted-foreground hover:text-primary transition-colors duration-300 cursor-pointer"
      data-testid={`nav-${href.replace('#', '')}`}
    >
      {children}
    </a>
  );
}